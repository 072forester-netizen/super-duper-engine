#!/usr/bin/env python3
"""Sinh games/data/strokes.json: nét chữ (thứ tự viết) cho trò Ghép chữ trên ô ly.

Nguồn: Make Me a Hanzi (https://github.com/skishore/makemeahanzi)
  - graphics.txt  (Arphic Public License): hình từng nét + đường giữa nét (median) để vẽ dần
  - dictionary.txt (LGPL 3+): "matches" cho biết nét nào thuộc bộ phận nào
Tải hai file về một thư mục rồi chạy:
  MMH=/tmp/mmh python3 -I tools/build_strokes.py
Lưu ý: thứ tự nét của nguồn này theo chuẩn đại lục; đa số chữ trùng chuẩn Đài Loan, vài chữ khác.

Đầu ra mỗi chữ: {"s": [path nét], "m": [[x,y]... median], "g": {"0": [chỉ số nét], "1": [...], "1.0": [...]}}
"g" ghép theo đúng cách tách của bujian.json (parts + bảng sub nhiều tầng): khóa là đường dẫn bộ phận.
Nét nào không xác định được bộ phận thì không vào nhóm nào: trò chơi viết nó khi xong cả tầng.
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MMH = os.environ.get('MMH', '/tmp/mmh')

G, D = {}, {}
for line in open(os.path.join(MMH, 'graphics.txt'), encoding='utf-8'):
    o = json.loads(line); G[o['character']] = o
for line in open(os.path.join(MMH, 'dictionary.txt'), encoding='utf-8'):
    o = json.loads(line); D[o['character']] = o

bj = json.load(open(os.path.join(ROOT, 'games/data/bujian.json'), encoding='utf-8'))
SUB = bj.get('sub', {})


def nstroke(x):
    """số nét của một bộ phận, nếu biết"""
    return len(G[x]['strokes']) if x in G else None


def build(hz, parts):
    g = G[hz]
    mt = D.get(hz, {}).get('matches') or [None] * len(g['strokes'])
    groups = {}

    def assign(path, idxs, ps):
        """chia các nét idxs (của bộ phận ở path) cho ps theo matches; sai số nét thì chia tuần tự"""
        d = len(path)
        cand = []
        for j, p in enumerate(ps):
            want = path + [j]
            cand.append([i for i in idxs if mt[i] and len(mt[i]) > d and mt[i][:d + 1] == want])
        cnt = [nstroke(p) for p in ps]
        known = all(c is not None for c in cnt) and sum(cnt) == len(idxs)
        if known and any(c != len(x) for c, x in zip(cnt, cand)):
            # số nét từng bộ phận khớp tổng mà matches chia khác (nguồn tách chữ khác ta, vd 章 = 音+十): chia tuần tự
            cand, k = [], 0
            for c in cnt:
                cand.append(idxs[k:k + c]); k += c
        elif not all(cand):
            return
        for j, p in enumerate(ps):
            key = '.'.join(map(str, path + [j]))
            groups[key] = cand[j]
            sb = SUB.get(p)
            if sb and len(path) < 4:
                assign(path + [j], cand[j], sb[:2])

    assign([], list(range(len(g['strokes']))), parts)
    return {'s': g['strokes'], 'm': g['medians'], 'g': groups}


out, miss, partial = {}, [], []
for c in bj['chars']:
    if c['hz'] not in G:
        miss.append(c['hz']); continue
    r = build(c['hz'], c['parts'])
    if not ('0' in r['g'] and '1' in r['g']):
        partial.append(c['hz'])
    out[c['hz']] = r

dst = os.path.join(ROOT, 'games/data/strokes.json')
with open(dst, 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
print('strokes.json', os.path.getsize(dst), 'byte ·', len(out), 'chữ · thiếu', ''.join(miss) or '-', '· không chia được bộ:', ''.join(partial) or '-')
