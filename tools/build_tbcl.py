"""Tạo data/tbcl.json từ file TBCL華語文詞表2026修訂版 (.xlsx) của 國家教育研究院
(https://coct.naer.edu.tw/page.jsp?ID=41) và gắn cấp TBCL cho từng từ trong data/vocab.json.

    pip install openpyxl
    python tools/build_tbcl.py "đường/dẫn/TBCL華語文詞表2026修訂版(含主詞表與附錄)_1130.xlsx"
"""
import json
import re
import sys
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
MAX_LEVEL = 7  # cả 7 cấp (người dùng 2026-12-19: "nạp đến cấp 7"); cấp 1–4 ≈ Band A–B, 5–7 = Band C

wb = openpyxl.load_workbook(sys.argv[1], read_only=True)
rows = list(wb.worksheets[0].iter_rows(values_only=True))[1:]

def level_of(s):
    m = re.search(r"第(\d)(\*?)級", str(s))
    return (int(m.group(1)), m.group(2) == "*") if m else (None, False)

words, index = [], {}
for r in rows:
    seq, hz, lv_raw, _zhuyin, py = r[0], str(r[1]).strip(), r[2], r[3], r[4]
    lv, star = level_of(lv_raw)
    if lv is None:
        continue
    for form in re.split(r"[／/]", hz):
        form = form.strip()
        if form and form not in index:
            index[form] = lv
    if lv <= MAX_LEVEL:
        words.append([int(seq), hz, str(py or "").strip(), lv, 1 if star else 0])

out = {
    "source": "TBCL華語文詞表2026修訂版（國家教育研究院，coct.naer.edu.tw）",
    "note_vi": "Toàn bộ 7 cấp của danh sách chính thức TBCL 2026. Cấp TBCL ↔ TOCFL: 1 A1, 2 A2, 3 B1, 4 B2, 5 C1, 6 C2, 7 trên C2. Dấu * là từ thường dùng trong khẩu ngữ / bối cảnh cụ thể.",
    "fields": ["seq", "hanzi", "pinyin", "level", "star"],
    "words": words,
}
(ROOT / "data" / "tbcl.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

vocab_path = ROOT / "data" / "vocab.json"
vocab = json.loads(vocab_path.read_text(encoding="utf-8"))
for w in vocab["words"]:
    w["tbcl_level"] = index.get(w["hanzi"]) or index.get(w["hanzi"].replace("污", "汙"))
vocab_path.write_text(json.dumps(vocab, ensure_ascii=False, indent=2), encoding="utf-8")

missing = [w["hanzi"] for w in vocab["words"] if not w["tbcl_level"]]
print("tbcl words (lv<=%d):" % MAX_LEVEL, len(words), "| vocab not in list:", len(missing), " ".join(missing))
