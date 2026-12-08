"""Sinh mylib/_version.py từ file VERSION. Chạy: python build.py"""
from pathlib import Path
v = Path("VERSION").read_text().strip()
Path("mylib/_version.py").write_text(f'__version__ = "{v}"\n')
print("generated mylib/_version.py ->", v)
