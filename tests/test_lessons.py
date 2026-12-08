"""Unit test cho .claude/skills/fix-and-learn/scripts/lessons.py.

Chạy: python3 -m unittest discover -s tests
"""
import contextlib
import subprocess
import importlib.util
import io
import os
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / ".claude/skills/fix-and-learn/scripts/lessons.py"
spec = importlib.util.spec_from_file_location("lessons", SCRIPT)
lessons = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lessons)


def run(*argv):
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        rc = lessons.main(list(argv))
    return rc, out.getvalue()


class TestSignature(unittest.TestCase):
    def test_python_traceback_uses_last_error_line(self):
        text = (
            "Traceback (most recent call last):\n"
            '  File "/home/u/proj/tests/test_app.py", line 12, in test_x\n'
            "    from app.models import User\n"
            "ModuleNotFoundError: No module named 'app.models'\n"
        )
        self.assertEqual(lessons.signature(text), "ModuleNotFoundError: No module named 'app.models'")

    def test_typescript_strips_path_and_position(self):
        text = "src/components/Button.tsx(14,7): error TS2322: Type 'string' is not assignable to type 'number'."
        self.assertEqual(
            lessons.signature(text),
            "<path>/Button.tsx(<n>): error TS2322: Type 'string' is not assignable to type 'number'.",
        )

    def test_same_error_different_paths_same_signature(self):
        a = 'Error: Cannot find module "lodash" from "/home/alice/app/src/index.js:10:5"'
        b = 'Error: Cannot find module "lodash" from "/srv/ci/build/src/index.js:22:1"'
        self.assertEqual(lessons.signature(a), lessons.signature(b))

    def test_prefers_error_line_over_noise(self):
        text = "> vite build\nerror during build:\nError: [vite]: Rollup failed to resolve import \"x\"\n"
        self.assertTrue(lessons.signature(text).startswith("Error: [vite]"))

    def test_c_compiler(self):
        self.assertEqual(
            lessons.signature("main.c:5:10: fatal error: foo.h: No such file or directory"),
            "main.c:<n>: fatal error: foo.h: No such file or directory",
        )

    def test_empty(self):
        self.assertEqual(lessons.signature("\n\n"), "")

    # Dòng tóm tắt không được làm signature: nếu không, một bài học khớp mọi lỗi cùng công cụ.
    def test_unittest_summary_skipped(self):
        text = ("ERROR: test_load (tests.test_cfg.T)\n" + "-" * 20 + "\nTraceback (most recent call last):\n"
                '  File "/p/tests/test_cfg.py", line 4, in test_load\n'
                "KeyError: 'port'\n\nRan 3 tests in 0.002s\n\nFAILED (errors=1)\n")
        self.assertEqual(lessons.signature(text), "KeyError: 'port'")

    def test_harness_exit_code_prefix_skipped(self):
        self.assertEqual(lessons.signature("Exit code 1\n\nFAILED (errors=1)"), "FAILED (errors=1)")
        self.assertEqual(lessons.signature("Exit code 2\nsrc/a.ts(3,1): error TS2304: Cannot find name 'x'."),
                         "<path>/a.ts(<n>): error TS2304: Cannot find name 'x'.")

    def test_pytest_e_line(self):
        text = ("=================================== FAILURES ===================================\n"
                "    def test_total():\n>       assert total([1, 2]) == 4\n"
                "E       AssertionError: assert 3 == 4\n"
                "========================= 1 failed, 2 passed in 0.05s =========================\n")
        self.assertEqual(lessons.signature(text), "AssertionError: assert 3 == 4")

    def test_jest_summary_skipped(self):
        text = ("FAIL src/sum.test.js\n  ● sum adds\n    TypeError: sum is not a function\n"
                "Test Suites: 1 failed, 1 total\nTests:       1 failed, 1 total\n")
        self.assertEqual(lessons.signature(text), "TypeError: sum is not a function")

    def test_npm_and_ci_noise_skipped(self):
        text = ("npm ERR! code ELIFECYCLE\nnpm ERR! errno 1\n"
                "Error: Process completed with exit code 1.\n"
                "src/x.ts(1,8): error TS2307: Cannot find module './y'.\n")
        self.assertIn("TS2307", lessons.signature(text))

    def test_unittest_test_header_skipped(self):
        text = "ERROR: test_a (tests.test_x.T.test_a)\nKeyError: 'port'\n"
        self.assertEqual(lessons.signature(text), "KeyError: 'port'")

    def test_make_summary_skipped(self):
        text = "gcc -c a.c\na.c:3:5: error: unknown type name 'foo'\nmake: *** [Makefile:4: a.o] Error 1\n"
        self.assertEqual(lessons.signature(text), "a.c:<n>: error: unknown type name 'foo'")


class TestRedact(unittest.TestCase):
    def test_secrets_masked(self):
        text = ('API_KEY = "abcd1234secret"\npassword: hunter22\nurl = "https://bob:pa55word@db.local/x"\n'
                "tok ghp_" + "a" * 36 + "\nkeep = 42\n")
        out = lessons.redact(text)
        for secret in ("abcd1234secret", "hunter22", "pa55word", "ghp_" + "a" * 36):
            self.assertNotIn(secret, out)
        self.assertIn("keep = 42", out)


class TestConfidence(unittest.TestCase):
    def test_laplace(self):
        self.assertEqual(lessons.confidence(0, 0), 0.5)
        self.assertEqual(lessons.confidence(1, 1), 0.67)
        self.assertEqual(lessons.confidence(3, 3), 0.8)
        self.assertEqual(lessons.confidence(3, 2), 0.6)


class TestStoreCommands(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = self.tmp.name
        os.environ["FIX_LEARN_TODAY"] = "2026-12-08"
        os.environ["FIX_LEARN_GLOBAL"] = "off"  # không đụng tới kho chung thật

    def tearDown(self):
        self.tmp.cleanup()
        os.environ.pop("FIX_LEARN_TODAY", None)
        os.environ.pop("FIX_LEARN_GLOBAL", None)

    def new(self, lid="missing-dep", **kw):
        args = ["--store", self.store, "new", "--id", lid, "--category", kw.get("category", "dependency"),
                "--error", kw.get("error", "ModuleNotFoundError: No module named 'requests'"),
                "--symptom", "import fails",
                "--cause", "thiếu package", "--fix", "pip install requests",
                "--prevent", kw.get("prevent", "thêm requests vào requirements.txt")]
        return run(*args)

    def test_new_find_record_promote_cycle(self):
        rc, out = self.new()
        self.assertEqual(rc, 0, out)
        path = Path(self.store) / "lessons" / "missing-dep.md"
        self.assertTrue(path.exists())

        rc, out = run("--store", self.store, "find", "--text", "ModuleNotFoundError: No module named 'requests'")
        self.assertEqual(rc, 0)
        self.assertIn("missing-dep", out)
        self.assertIn("khớp 1.00", out)

        run("--store", self.store, "record", "--id", "missing-dep", "--result", "success")
        rc, out = run("--store", self.store, "record", "--id", "missing-dep", "--result", "success", "--note", "venv mới")
        self.assertIn("Đủ ngưỡng", out)
        meta = lessons.read_lesson(path)
        self.assertEqual((meta["seen"], meta["fixed_ok"], meta["confidence"]), (3, 3, 0.8))
        self.assertIn("venv mới", meta["_body"])

        run("--store", self.store, "promote")
        rules = (Path(self.store) / "rules.md").read_text(encoding="utf-8")
        self.assertIn("missing-dep", rules)
        self.assertIn("requirements.txt", rules)
        self.assertEqual(lessons.read_lesson(path)["prevention_status"], "applied")

        # Không nâng lần hai.
        run("--store", self.store, "promote")
        self.assertEqual((Path(self.store) / "rules.md").read_text(encoding="utf-8").count("missing-dep"), 1)

    def test_failure_lowers_confidence(self):
        self.new()
        run("--store", self.store, "record", "--id", "missing-dep", "--result", "failure")
        meta = lessons.read_lesson(Path(self.store) / "lessons" / "missing-dep.md")
        self.assertEqual((meta["seen"], meta["fixed_ok"]), (2, 1))
        self.assertLess(meta["confidence"], 0.67)

    def test_unrelated_error_does_not_match(self):
        self.new()
        rc, out = run("--store", self.store, "find", "--text",
                      "src/a.ts(1,1): error TS2322: Type 'string' is not assignable to type 'number'.")
        self.assertEqual(rc, 1)
        self.assertIn("Không có bài học nào khớp", out)

    def test_unpreventable_lesson_not_promoted(self):
        self.new(prevent="không phòng được: lỗi mạng ngẫu nhiên")
        for _ in range(3):
            run("--store", self.store, "record", "--id", "missing-dep", "--result", "success")
        run("--store", self.store, "promote")
        self.assertFalse((Path(self.store) / "rules.md").exists())

    def test_gitignore_keeps_last_error_out_of_git(self):
        self.new()
        run("--store", self.store, "list")
        run("--store", self.store, "list")
        gi = (Path(self.store) / ".gitignore").read_text(encoding="utf-8").splitlines()
        self.assertEqual(gi.count("last-error.txt"), 1)

    def test_stats_from_log(self):
        self.new()
        rc, out = run("--store", self.store, "stats")
        self.assertEqual(rc, 0)
        self.assertIn("Bài học mới: 1", out)
        for _ in range(2):
            lessons.log_event(Path(self.store), {"event": "fail", "signature": "Boom: x", "matched": []})
        lessons.log_event(Path(self.store), {"event": "fail", "signature": "s", "matched": ["missing-dep"]})
        run("--store", self.store, "record", "--id", "missing-dep", "--result", "success")
        rc, out = run("--store", self.store, "stats")
        self.assertIn("hook bắt được: 3; có bài học khớp: 1 (33%)", out)
        self.assertIn("2×  Boom: x", out)
        self.assertIn("đúng 1, sai 0", out)
        gi = (Path(self.store) / ".gitignore").read_text(encoding="utf-8").splitlines()
        self.assertIn("log.jsonl", gi)

    def unresolved(self, lid="flaky-port"):
        return run("--store", self.store, "new", "--id", lid, "--category", "test", "--unresolved",
                   "--error", "OSError: [Errno 98] Address already in use",
                   "--tried", "tăng timeout", "--tried", "chạy lại tuần tự",
                   "--ruled-out", "không phải do firewall: curl localhost vẫn được",
                   "--need", "log của CI runner")

    def test_unresolved_lesson_cycle(self):
        rc, out = self.unresolved()
        self.assertEqual(rc, 0, out)
        l = lessons.read_lesson(Path(self.store) / "unresolved/flaky-port.md")
        self.assertEqual((l["status"], l["seen"], l["fixed_ok"]), ("unresolved", 1, 0))
        self.assertFalse((Path(self.store) / "lessons/flaky-port.md").exists())
        self.assertIn("unresolved/", (Path(self.store) / ".gitignore").read_text(encoding="utf-8").splitlines())
        self.assertIn("tăng timeout; chạy lại tuần tự", l["_body"])
        self.assertIn("log của CI runner", l["_body"])
        # vẫn tìm thấy khi gặp lại lỗi
        rc, out = run("--store", self.store, "find", "--text", "OSError: [Errno 98] Address already in use")
        self.assertIn("flaky-port", out)
        # không được nâng thành quy tắc, không được ghi "success" bằng record
        rc, out = run("--store", self.store, "record", "--id", "flaky-port", "--result", "success")
        self.assertEqual(rc, 1)
        self.assertIn("resolve", out)
        rc, out = run("--store", self.store, "promote", "--dry-run")
        self.assertNotIn("flaky-port", out)
        rc, out = run("--store", self.store, "list")
        self.assertIn("CHƯA GIẢI QUYẾT", out)
        # giải quyết: giữ lại những gì đã thử, thành bài học bình thường
        rc, out = run("--store", self.store, "resolve", "--id", "flaky-port", "--cause", "test không đóng server",
                      "--fix", "dùng fixture đóng server", "--prevent", "dùng cổng 0 trong test")
        self.assertEqual(rc, 0, out)
        l = lessons.read_lesson(Path(self.store) / "lessons/flaky-port.md")
        self.assertEqual((l["status"], l["seen"], l["fixed_ok"], l["prevention_status"]), ("active", 2, 1, "proposed"))
        self.assertIn("**Cách sửa:** dùng fixture đóng server", l["_body"])
        self.assertFalse((Path(self.store) / "unresolved/flaky-port.md").exists())  # đã chuyển sang lessons/
        self.assertIn("không phải do firewall", l["_body"])
        self.assertIn("tăng timeout", l["_body"])
        self.assertIn("(resolved)", l["_body"])
        self.assertEqual(run("--store", self.store, "resolve", "--id", "flaky-port", "--cause", "c",
                             "--fix", "f", "--prevent", "p")[0], 1)
        rc, out = run("--store", self.store, "stats")
        self.assertIn("sau đó giải quyết được: 1", out)

    def test_unresolved_requires_what_was_tried(self):
        rc, out = run("--store", self.store, "new", "--id", "x", "--category", "test", "--unresolved", "--error", "E: x")
        self.assertEqual(rc, 2)
        self.assertIn("--tried", out)

    def test_resolved_new_requires_cause_fix_prevent(self):
        rc, out = run("--store", self.store, "new", "--id", "x", "--category", "test", "--error", "E: x")
        self.assertEqual(rc, 2)
        self.assertIn("--unresolved", out)

    def test_stats_empty(self):
        rc, out = run("--store", self.store, "stats")
        self.assertEqual(rc, 0)
        self.assertIn("Chưa có dữ liệu", out)

    def test_duplicate_id_rejected(self):
        self.new()
        rc, _ = self.new()
        self.assertEqual(rc, 1)

    def test_bad_category_rejected(self):
        rc, _ = self.new(category="weird")
        self.assertEqual(rc, 2)

    def test_quoted_signature_roundtrip(self):
        self.new(error='Error: Cannot find module "x": see #12, [a]')
        meta = lessons.read_lesson(Path(self.store) / "lessons" / "missing-dep.md")
        self.assertEqual(meta["signature"], lessons.signature('Error: Cannot find module "x": see #12, [a]'))


class TestGlobalStore(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = str(Path(self.tmp.name) / "proj")
        self.glob = Path(self.tmp.name) / "global"
        os.environ["FIX_LEARN_TODAY"] = "2026-12-08"
        os.environ["FIX_LEARN_GLOBAL"] = str(self.glob)

    def tearDown(self):
        self.tmp.cleanup()
        os.environ.pop("FIX_LEARN_TODAY", None)
        os.environ.pop("FIX_LEARN_GLOBAL", None)

    def new_global(self):
        return run("--store", self.store, "new", "--global", "--id", "node-too-old", "--category", "env",
                   "--error", "SyntaxError: Unexpected token '?'", "--cause", "Node 12", "--fix", "nvm use 20",
                   "--prevent", "thêm .nvmrc", "--no-diff")

    def test_global_lesson_shared_across_projects(self):
        rc, out = self.new_global()
        self.assertEqual(rc, 0, out)
        self.assertTrue((self.glob / "lessons/node-too-old.md").exists())
        self.assertFalse((Path(self.store) / "lessons/node-too-old.md").exists())
        other = str(Path(self.tmp.name) / "other-proj")
        rc, out = run("--store", other, "find", "--text", "SyntaxError: Unexpected token '?'")
        self.assertEqual(rc, 0, out)
        self.assertIn("node-too-old", out)
        self.assertIn("[kho chung]", out)
        rc, out = run("--store", other, "list")
        self.assertIn("[chung]", out)
        for _ in range(3):
            run("--store", other, "record", "--id", "node-too-old", "--result", "success")
        run("--store", other, "promote")
        self.assertIn("thêm .nvmrc", (self.glob / "rules.md").read_text(encoding="utf-8"))
        self.assertFalse((Path(other) / "rules.md").exists())

    def test_project_lesson_wins_same_id(self):
        self.new_global()
        run("--store", self.store, "new", "--id", "node-too-old", "--category", "env", "--error", "x: y",
            "--cause", "c", "--fix", "f", "--prevent", "p", "--no-diff")
        self.assertEqual(lessons.find_by_id(Path(self.store), "node-too-old")["_scope"], "project")

    def test_global_off(self):
        os.environ["FIX_LEARN_GLOBAL"] = "off"
        rc, out = self.new_global()
        self.assertEqual(rc, 2)
        self.assertIn("tắt", out)


class TestDiffCapture(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.repo = Path(self.tmp.name)
        self.store = str(self.repo / ".fix-and-learn")
        os.environ["FIX_LEARN_GLOBAL"] = "off"
        g = ["git", "-C", str(self.repo), "-c", "user.email=t@t", "-c", "user.name=t"]
        subprocess.run(g + ["init", "-q"], check=True)
        (self.repo / "app.py").write_text("PORT = 80\n")
        (self.repo / "package-lock.json").write_text("{}\n")
        subprocess.run(g + ["add", "."], check=True)
        subprocess.run(g + ["commit", "-qm", "init"], check=True)
        # bản sửa: app.py đổi (kèm một bí mật), lockfile đổi, một file mới, và kho bài học
        (self.repo / "app.py").write_text('PORT = 8080\nAPI_KEY = "abcd1234secret"\n')
        (self.repo / "package-lock.json").write_text('{"x": 1}\n')
        (self.repo / "new_helper.py").write_text("pass\n")

    def tearDown(self):
        self.tmp.cleanup()
        os.environ.pop("FIX_LEARN_GLOBAL", None)

    def new(self, *extra):
        return run("--store", self.store, "new", "--id", "port", "--category", "config", "--error", "E: port",
                   "--cause", "c", "--fix", "f", "--prevent", "p", *extra)

    def test_diff_attached_filtered_and_redacted(self):
        rc, out = self.new()
        self.assertEqual(rc, 0, out)
        body = (Path(self.store) / "lessons/port.md").read_text(encoding="utf-8")
        self.assertIn("**Bản sửa (git diff so với HEAD):**", body)
        self.assertIn("+PORT = 8080", body)
        self.assertNotIn("abcd1234secret", body)
        self.assertIn("<đã-che>", body)
        self.assertIn("bỏ qua nội dung: package-lock.json", body)
        self.assertIn("new_helper.py", body)
        self.assertNotIn(".fix-and-learn/", body)
        self.assertLess(body.index("Bản sửa"), body.index("**Lịch sử:**"))

    def test_no_diff_flag(self):
        self.new("--no-diff")
        self.assertNotIn("Bản sửa", (Path(self.store) / "lessons/port.md").read_text(encoding="utf-8"))

    def test_not_a_repo_is_silent(self):
        self.assertEqual(lessons.capture_diff(Path(self.tmp.name) / "nope"), "")

    def test_resolve_attaches_diff(self):
        run("--store", self.store, "new", "--id", "port", "--category", "config", "--unresolved",
            "--error", "E: port", "--tried", "đổi cổng")
        rc, out = run("--store", self.store, "resolve", "--id", "port", "--cause", "c", "--fix", "f", "--prevent", "p")
        self.assertEqual(rc, 0, out)
        body = (Path(self.store) / "lessons/port.md").read_text(encoding="utf-8")
        self.assertIn("+PORT = 8080", body)
        self.assertIn("đổi cổng", body)


if __name__ == "__main__":
    unittest.main()
