def apply_discount(price, percent):
    """Giá sau khi giảm `percent` phần trăm, làm tròn 2 chữ số."""
    if not 0 <= percent <= 100:
        raise ValueError("percent must be between 0 and 100")
    return round(price * percent / 100, 2)
