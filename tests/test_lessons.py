"""Unit test cho .claude/skills/fix-and-learn/scripts/lessons.py.

Chạy: python3 -m unittest discover -s tests
"""
import contextlib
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

    def tearDown(self):
        self.tmp.cleanup()
        os.environ.pop("FIX_LEARN_TODAY", None)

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


if __name__ == "__main__":
    unittest.main()
