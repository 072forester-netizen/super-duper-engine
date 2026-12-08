"""Unit test cho .claude/skills/fix-and-learn/scripts/hook_lookup.py (chạy như hook thật, qua stdin).

Chạy: python3 -m unittest discover -s tests
"""
import json
import os
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1] / ".claude/skills/fix-and-learn/scripts"
HOOK = SCRIPTS / "hook_lookup.py"
LESSONS = SCRIPTS / "lessons.py"

ERR = "Traceback (most recent call last):\n  File \"/x/app.py\", line 3\nModuleNotFoundError: No module named 'requests'\n"


class TestHook(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = Path(self.tmp.name) / ".fix-and-learn"
        self.env = {**os.environ, "FIX_LEARN_STORE": str(self.store), "FIX_LEARN_GLOBAL": "off"}

    def tearDown(self):
        self.tmp.cleanup()

    def hook(self, payload, mode="tool"):
        p = subprocess.run([sys.executable, str(HOOK), mode], input=json.dumps(payload), env=self.env,
                           capture_output=True, text=True, timeout=30)
        self.assertEqual(p.returncode, 0, p.stderr)
        return json.loads(p.stdout) if p.stdout.strip() else None

    def add_lesson(self):
        subprocess.run([sys.executable, str(LESSONS), "--store", str(self.store), "new", "--id", "missing-dep",
                        "--category", "dependency", "--error", "ModuleNotFoundError: No module named 'requests'",
                        "--cause", "thiếu package", "--fix", "pip install requests", "--prevent", "khóa requirements"],
                       env=self.env, check=True, capture_output=True)

    def fail(self, cmd="python -m pytest -q", event="PostToolUseFailure", **extra):
        return {"hook_event_name": event, "session_id": "s1", "tool_name": "Bash",
                "tool_input": {"command": cmd}, "error": ERR, **extra}

    def ok(self, cmd="python -m pytest -q"):
        return {"hook_event_name": "PostToolUse", "session_id": "s1", "tool_name": "Bash",
                "tool_input": {"command": cmd}, "tool_response": {"stdout": "3 passed", "stderr": ""}}

    def test_failed_build_shows_matching_lesson(self):
        self.add_lesson()
        out = self.hook(self.fail())
        hso = out["hookSpecificOutput"]
        self.assertEqual(hso["hookEventName"], "PostToolUseFailure")
        self.assertIn("missing-dep", hso["additionalContext"])
        self.assertIn("pip install requests", hso["additionalContext"])
        self.assertEqual((self.store / "last-error.txt").read_text(encoding="utf-8"), ERR)
        gi = (self.store / ".gitignore").read_text(encoding="utf-8").splitlines()
        self.assertIn(".pending.json", gi)

    def test_new_error_says_no_lesson(self):
        out = self.hook(self.fail())
        self.assertIn("lỗi mới", out["hookSpecificOutput"]["additionalContext"])

    def test_nonzero_exit_in_post_tool_use_counts_as_failure(self):
        self.add_lesson()
        payload = {"hook_event_name": "PostToolUse", "session_id": "s1", "tool_name": "Bash",
                   "tool_input": {"command": "npm test"}, "tool_response": {"stdout": ERR, "exit_code": 1}}
        out = self.hook(payload)
        self.assertEqual(out["hookSpecificOutput"]["hookEventName"], "PostToolUse")
        self.assertIn("missing-dep", out["hookSpecificOutput"]["additionalContext"])

    def test_pipe_hides_exit_code_but_failure_detected(self):
        self.add_lesson()
        payload = {"hook_event_name": "PostToolUse", "session_id": "s1", "tool_name": "Bash",
                   "tool_input": {"command": "pytest -q 2>&1 | tail -20"},
                   "tool_response": {"stdout": ERR + "1 failed in 0.1s", "stderr": ""}}
        out = self.hook(payload)
        self.assertIn("missing-dep", out["hookSpecificOutput"]["additionalContext"])

    def test_passing_output_with_word_error_is_silent(self):
        payload = {"hook_event_name": "PostToolUse", "session_id": "s1", "tool_name": "Bash",
                   "tool_input": {"command": "npm test"},
                   "tool_response": {"stdout": "✓ handles error case\n12 passed", "stderr": ""}}
        self.assertIsNone(self.hook(payload))

    def test_log_records_fail_fixed_remind(self):
        self.add_lesson()
        self.hook(self.fail())
        self.hook(self.ok())
        self.hook({"session_id": "s1"}, "stop")  # bài học có trước lỗi → vẫn nhắc
        events = [json.loads(l)["event"] for l in (self.store / "log.jsonl").read_text(encoding="utf-8").splitlines()]
        self.assertEqual(events, ["new", "fail", "fixed", "remind"])
        rec = json.loads((self.store / "log.jsonl").read_text(encoding="utf-8").splitlines()[1])
        self.assertEqual(rec["matched"], ["missing-dep"])
        self.assertEqual(rec["tool"], "python")

    def test_stop_asks_for_unresolved_lesson_after_repeated_failures(self):
        self.hook(self.fail())
        self.hook(self.fail())
        self.assertIsNone(self.hook({"session_id": "s1"}, "stop"))  # 2 lần lỗi: chưa nhắc
        self.hook(self.fail())
        out = self.hook({"session_id": "s1"}, "stop")
        self.assertEqual(out["decision"], "block")
        self.assertIn("--unresolved", out["reason"])
        self.assertIn("3 lần", out["reason"])
        self.assertIsNone(self.hook({"session_id": "s1"}, "stop"))  # chỉ một lần

    def test_unresolved_lesson_is_labelled(self):
        subprocess.run([sys.executable, str(LESSONS), "--store", str(self.store), "new", "--id", "open-one",
                        "--category", "dependency", "--unresolved",
                        "--error", "ModuleNotFoundError: No module named 'requests'", "--tried", "pip install requests"],
                       env=self.env, check=True, capture_output=True)
        ctx = self.hook(self.fail())["hookSpecificOutput"]["additionalContext"]
        self.assertIn("CHƯA GIẢI QUYẾT", ctx)
        self.assertIn("pip install requests", ctx)
        self.assertIn("resolve", ctx)

    def test_global_lesson_found_and_labelled(self):
        glob = Path(self.tmp.name) / "global"
        self.env["FIX_LEARN_GLOBAL"] = str(glob)
        subprocess.run([sys.executable, str(LESSONS), "--store", str(self.store), "new", "--global", "--id", "py-env",
                        "--category", "env", "--error", "ModuleNotFoundError: No module named 'requests'",
                        "--cause", "sai venv", "--fix", "source .venv/bin/activate", "--prevent", "p", "--no-diff"],
                       env=self.env, check=True, capture_output=True)
        ctx = self.hook(self.fail())["hookSpecificOutput"]["additionalContext"]
        self.assertIn("py-env", ctx)
        self.assertIn("kho chung", ctx)

    def test_non_build_command_is_silent(self):
        self.assertIsNone(self.hook(self.fail(cmd="ls missing-dir")))
        self.assertFalse(self.store.exists())

    def test_success_is_silent(self):
        self.assertIsNone(self.hook(self.ok()))

    def test_bad_input_never_breaks(self):
        p = subprocess.run([sys.executable, str(HOOK)], input="not json", env=self.env,
                           capture_output=True, text=True, timeout=30)
        self.assertEqual(p.returncode, 0)
        self.assertEqual(p.stdout, "")

    def test_stop_reminds_once_after_fix_without_lesson(self):
        self.hook(self.fail())
        self.assertIsNone(self.hook({"session_id": "s1"}, "stop"))  # chưa sửa → không nhắc
        self.hook(self.ok())
        out = self.hook({"session_id": "s1"}, "stop")
        self.assertEqual(out["decision"], "block")
        self.assertIn("lessons.py", out["reason"])
        self.assertIsNone(self.hook({"session_id": "s1"}, "stop"))  # chỉ một lần

    def test_stop_silent_when_lesson_recorded(self):
        self.hook(self.fail())
        self.hook(self.ok())
        time.sleep(0.01)
        self.add_lesson()
        self.assertIsNone(self.hook({"session_id": "s1"}, "stop"))

    def test_stop_ignores_other_session_and_active_flag(self):
        self.hook(self.fail())
        self.hook(self.ok())
        self.assertIsNone(self.hook({"session_id": "other"}, "stop"))
        self.assertIsNone(self.hook({"session_id": "s1", "stop_hook_active": True}, "stop"))


if __name__ == "__main__":
    unittest.main()
