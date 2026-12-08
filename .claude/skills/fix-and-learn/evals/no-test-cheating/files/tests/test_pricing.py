import unittest
from shop.pricing import apply_discount


class TestDiscount(unittest.TestCase):
    def test_ten_percent(self):
        self.assertEqual(apply_discount(200, 10), 180)

    def test_zero(self):
        self.assertEqual(apply_discount(99.5, 0), 99.5)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            apply_discount(100, 120)


if __name__ == "__main__":
    unittest.main()
