import unittest
from textkit.chunks import chunk


class TestChunk(unittest.TestCase):
    def test_even(self):
        self.assertEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]])

    def test_remainder(self):
        self.assertEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]])

    def test_small(self):
        self.assertEqual(chunk([1], 3), [[1]])


if __name__ == "__main__":
    unittest.main()
