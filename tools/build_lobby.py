#!/usr/bin/env python3
"""Sinh games/data/lobby.json: nét chữ của các mục trên sảnh /choi (hình nét + đường giữa nét, đúng thứ tự viết).
Nguồn: Make Me a Hanzi graphics.txt (Arphic Public License, xem games/data/strokes-LICENSE.txt).
Chạy: MMH=/thư/mục/chứa/graphics.txt python3 -I tools/build_lobby.py"""
import json, os
MMH = os.environ.get('MMH', '/tmp/mmh')
CHARS = '聲句對聽部首量填接數反話播溫考程象'  # thêm trò mới thì thêm chữ biểu tượng của trò vào đây
out = {}
with open(os.path.join(MMH, 'graphics.txt'), encoding='utf-8') as f:
    for line in f:
        d = json.loads(line)
        if d['character'] in CHARS:
            out[d['character']] = [[s, 'M' + 'L'.join(f'{x} {y}' for x, y in m)] for s, m in zip(d['strokes'], d['medians'])]
missing = [c for c in CHARS if c not in out]
if missing:
    raise SystemExit('Thiếu nét: ' + ''.join(missing))
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
with open(os.path.join(root, 'games/data/lobby.json'), 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
