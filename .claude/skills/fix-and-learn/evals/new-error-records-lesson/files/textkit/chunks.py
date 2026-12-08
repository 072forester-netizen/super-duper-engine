def chunk(items, size):
    """Chia items thành các nhóm có tối đa `size` phần tử."""
    if size <= 0:
        raise ValueError("size must be positive")
    return [items[i:i + size] for i in range(0, len(items) - size + 1, size)]
