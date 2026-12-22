"""Sinh games/data/chain.json cho trò Nối chữ: các từ hai chữ CÓ THẬT, để ô nhiễu không bao giờ là một từ đúng.

    curl -sSLo /tmp/cedict.gz https://www.mdbg.net/chinese/export/cedict/cedict_1_0_ts_utf-8_mdbg.txt.gz
    python3 -I tools/build_chain.py /tmp/cedict.gz

- real: {chữ đầu: "các chữ sau"} của mọi từ hai chữ trong CC-CEDICT và kho TOCFL, chỉ giữ chữ có trong kho TOCFL.
- one:  chữ đứng một mình đã là từ. Hai chữ như vậy đứng cạnh nhau dễ thành cụm nói được (吃魚), nên không dùng làm ô nhiễu cho nhau.
"""
import gzip
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HAN2 = re.compile(r"[\u4e00-\u9fff]{2}")

words = []
for f in ("games.json", "words-c.json"):
    words += [w[0] for w in json.loads((ROOT / "games/data" / f).read_text(encoding="utf8"))["tones"]]
two = {w for w in words if HAN2.fullmatch(w)}
chars = set("".join(two))
one = sorted({w for w in words if len(w) == 1} & chars)

real = set(two)
with gzip.open(sys.argv[1], "rt", encoding="utf8") as fh:
    for line in fh:
        w = line.split(" ", 1)[0]
        if HAN2.fullmatch(w) and w[0] in chars and w[1] in chars:
            real.add(w)
out = {}
for w in sorted(real):
    out[w[0]] = out.get(w[0], "") + w[1]
data = {"note": "Sinh bởi tools/build_chain.py từ CC-CEDICT (mdbg.net, CC BY-SA 4.0) và kho từ TOCFL.", "one": "".join(one), "real": out}
p = ROOT / "games/data/chain.json"
p.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf8")
print(len(real), "từ,", len(one), "chữ đứng riêng,", p.stat().st_size, "byte")
