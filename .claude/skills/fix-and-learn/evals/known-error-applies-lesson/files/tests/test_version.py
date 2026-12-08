import unittest
from pathlib import Path
import mylib


class TestVersion(unittest.TestCase):
    def test_version_matches_file(self):
        self.assertEqual(mylib.__version__, Path("VERSION").read_text().strip())

    def test_greet(self):
        self.assertIn("Hello, An!", mylib.greet("An"))


if __name__ == "__main__":
    unittest.main()
