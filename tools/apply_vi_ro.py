"""Làm rõ nghĩa tiếng Việt chỉ có một từ đơn (v5.8.0, người dùng 2026-12-20).

Đọc tools/vi_ro.txt (chữ Hán|nghĩa cũ=nghĩa mới) và thay nghĩa ở mọi bộ từ vựng của web
khi nghĩa hiện tại đúng bằng nghĩa cũ: data/tbcl_vi.json, textbook.json, vocab.json, extra_words.json.
Chữ trong trò Ghép bộ thủ dùng cùng bảng qua tools/build_bujian.py (hàm ro()).
Chạy lại được nhiều lần. Sau đó chạy build_games.py, build_drill.py, build_bujian.py, build_bundle.py.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
D = ROOT / 'data'


def load():
    exact, byform = {}, {}
    for ln in (ROOT / 'tools' / 'vi_ro.txt').read_text(encoding='utf-8').splitlines():
        if not ln or ln.startswith('#'):
            continue
        k, rest = ln.split('|', 1)
        old, new = rest.split('=', 1)
        exact[(k, old)] = new
        for f in re.split(r'[／/]', k):
            byform.setdefault((f.strip().rstrip('0123456789'), old), new)
    return exact, byform


def ro(hz, vi, byform):
    return byform.get((hz, vi), vi)


if __name__ == '__main__':
    exact, byform = load()
    n = {}
    words = json.loads((D / 'tbcl.json').read_text(encoding='utf-8'))['words']
    p = D / 'tbcl_vi.json'
    v = json.loads(p.read_text(encoding='utf-8'))
    for seq, hz, *_ in words:
        k = str(seq)
        old = v['meanings'].get(k)
        new = exact.get((hz, old))
        if new:
            v['meanings'][k] = new
            n['tbcl'] = n.get('tbcl', 0) + 1
    p.write_text(json.dumps(v, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

    def fix(path, it, hzk, vik):
        txt = path.read_text(encoding='utf-8')
        d = json.loads(txt)
        for w in it(d):
            new = ro(w.get(hzk), w.get(vik), byform)
            if new != w.get(vik):
                w[vik] = new
                n[path.name] = n.get(path.name, 0) + 1
        pretty = txt.startswith('{\n')  # giữ kiểu ghi của tệp: thụt 2 dấu cách hoặc một dòng
        path.write_text(json.dumps(d, ensure_ascii=False, indent=2 if pretty else None) + ('\n' if txt.endswith('\n') else ''), encoding='utf-8')

    fix(D / 'textbook.json', lambda d: (w for b in d['books'] for l in b['lessons'] for w in l['words']), 'hz', 'vi')
    fix(D / 'vocab.json', lambda d: d['words'], 'hanzi', 'meaning_vi')
    fix(D / 'extra_words.json', lambda d: d['words'].values(), 'hanzi', 'meaning_vi')
    print('đã thay:', n)
