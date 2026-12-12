"""Gộp data/*.json thành data/bundle.js để trang mở được cả khi không có máy chủ web
(mở thẳng index.html trên máy). Chạy lại mỗi khi sửa file JSON:

    python tools/build_bundle.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAMES = ["vocab", "writing", "listening", "schedule", "tracker", "extra_words", "grammar", "chat_log", "tbcl", "conjunctions", "tbcl_vi", "reading", "textbook"]

bundle = {n: json.loads((ROOT / "data" / f"{n}.json").read_text(encoding="utf-8")) for n in NAMES}
out = ROOT / "data" / "bundle.js"
out.write_text(
    "/* Tự sinh bởi tools/build_bundle.py — đừng sửa tay. */\nwindow.TOCFL_DATA = "
    + json.dumps(bundle, ensure_ascii=False, separators=(",", ":"))
    + ";\n",
    encoding="utf-8",
)
print("Wrote", out, out.stat().st_size, "bytes")
