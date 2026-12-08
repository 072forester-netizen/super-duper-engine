"""Unit test cho .claude/skills/fix-and-learn/scripts/install.py.

Chạy: python3 -m unittest discover -s tests
"""
import contextlib
import importlib.util
import io
import json
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / ".claude/skills/fix-and-learn/scripts/install.py"
spec = importlib.util.spec_from_file_location("install", SCRIPT)
install = importlib.util.module_from_spec(spec)
spec.loader.exec_module(install)


def run(*argv):
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        rc = install.main(list(argv))
    return rc, out.getvalue()


class TestInstall(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.proj = Path(self.tmp.name)
        self.settings = self.proj / ".claude" / "settings.json"

    def tearDown(self):
        self.tmp.cleanup()

    def load(self, path=None):
        return json.loads((path or self.settings).read_text(encoding="utf-8"))

    def ours(self, data):
        return [h["command"] for groups in data.get("hooks", {}).values() for g in groups for h in g["hooks"]
                if "hook_lookup.py" in h["command"]]

    def test_fresh_install(self):
        rc, _ = run("--project", str(self.proj))
        self.assertEqual(rc, 0)
        data = self.load()
        self.assertEqual(set(data["hooks"]), {"PostToolUse", "PostToolUseFailure", "Stop"})
        self.assertEqual(data["hooks"]["PostToolUse"][0]["matcher"], "Bash")
        self.assertTrue(data["hooks"]["Stop"][0]["hooks"][0]["command"].endswith(" stop"))

    def test_idempotent_and_keeps_other_settings(self):
        self.settings.parent.mkdir(parents=True)
        other = {"type": "command", "command": "prettier --write x"}
        self.settings.write_text(json.dumps({"permissions": {"allow": ["Bash(npm *)"]},
                                             "hooks": {"PostToolUse": [{"matcher": "Edit", "hooks": [other]}]}}))
        run("--project", str(self.proj))
        run("--project", str(self.proj))
        data = self.load()
        self.assertEqual(data["permissions"], {"allow": ["Bash(npm *)"]})
        self.assertEqual(len(self.ours(data)), 3)
        self.assertIn({"matcher": "Edit", "hooks": [other]}, data["hooks"]["PostToolUse"])

    def test_uninstall_leaves_others(self):
        self.settings.parent.mkdir(parents=True)
        self.settings.write_text(json.dumps({"hooks": {"Stop": [{"hooks": [{"type": "command", "command": "echo hi"}]}]}}))
        run("--project", str(self.proj))
        run("--project", str(self.proj), "--uninstall")
        data = self.load()
        self.assertEqual(self.ours(data), [])
        self.assertEqual(data["hooks"], {"Stop": [{"hooks": [{"type": "command", "command": "echo hi"}]}]})

    def test_uninstall_removes_empty_hooks_key(self):
        run("--project", str(self.proj))
        run("--project", str(self.proj), "--uninstall")
        self.assertEqual(self.load(), {})

    def test_invalid_json_not_touched(self):
        self.settings.parent.mkdir(parents=True)
        self.settings.write_text("{ broken")
        rc, out = run("--project", str(self.proj))
        self.assertEqual(rc, 2)
        self.assertEqual(self.settings.read_text(), "{ broken")

    def test_local_is_gitignored(self):
        run("--project", str(self.proj), "--local")
        self.assertEqual(len(self.ours(self.load(self.proj / ".claude/settings.local.json"))), 3)
        self.assertIn(".claude/settings.local.json", (self.proj / ".gitignore").read_text().splitlines())
        self.assertFalse(self.settings.exists())

    def test_dry_run_writes_nothing(self):
        rc, out = run("--project", str(self.proj), "--dry-run")
        self.assertEqual(rc, 0)
        self.assertIn("hook_lookup.py", out)
        self.assertFalse(self.settings.exists())

    def test_repo_settings_match_installer(self):
        """.claude/settings.json của repo này phải đúng như install.py sinh ra."""
        expected = install.apply({}, ROOT, uninstall=False)
        self.assertEqual(json.loads((ROOT / ".claude/settings.json").read_text(encoding="utf-8")), expected)
        self.assertIn("$CLAUDE_PROJECT_DIR/.claude/skills/fix-and-learn/scripts/hook_lookup.py",
                      expected["hooks"]["Stop"][0]["hooks"][0]["command"])


if __name__ == "__main__":
    unittest.main()
