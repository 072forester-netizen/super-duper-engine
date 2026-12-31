#!/usr/bin/env python3
"""Sinh games/data/hinh.json cho trang "Bộ thủ bằng hình" (#/hinh của /choi).
Nguồn: tools/hinh/bo-*.txt (hình + lời, tự vẽ), tools/hinh/dau.txt (hình dùng chung),
Make Me a Hanzi graphics.txt (nét chữ). Chạy: MMH=/thư/mục python3 -I tools/build_hinh.py

Mỗi bộ:  @số nhóm | lời gốc chữ     (lời bắt đầu bằng ~ là mẹo nhớ, không phải gốc chữ)
         nền [+]                      (tên trong BG của games/hinh.js; '+' = vẽ có sáng tối: mảng tô chuyển sắc)
         các hình, cách nhau bằng ';' hoặc xuống dòng
Hình:    p màu d…              mảng        l màu dày d…  nét ('6~' = nét đứt đang chảy)
         c màu x y r           tròn        e màu x y rx ry
         q màu x y w h bo      chữ nhật    u tên x y cỡ [xoay]
         ( kiểu ox oy [giây] [biên độ] [trễ]  … )   nhóm cử động quanh điểm ox oy
         = màu dày d ; màu dày d …     hình uốn thành chữ: mỗi nét chữ một đường có sẵn trong hình,
                                        đúng thứ tự và chiều viết (bộ không có dòng này thì chữ viết đè lên)
Màu: chữ trong MAU, thêm /.5 để mờ."""
import glob, json, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
MMH = os.environ.get('MMH', '/tmp/mmh')
MAU = dict(r='#ef5b57', o='#ff9b42', y='#ffd35c', g='#62c987', G='#2f8f63', b='#5db2f7', B='#2c69c4', t='#4fd0c2', p='#a58bf5',
           k='#ff9dbb', w='#fbf8ef', s='#ffd0a8', S='#e39f70', n='#b57a49', N='#74492b', x='#a3b2c7', X='#5c6c86', K='#1d2740', m='#ffe7b8')
ANIM = {'sway', 'bob', 'slide', 'go', 'fall', 'rise', 'pulse', 'blink', 'spin', 'grow', 'pop', 'hit', 'fade', 'shake', 'open', 'land', 'puff', 'dip', 'dye', 'turn'}
DEF_A = dict(sway=6, bob=5, slide=8, go=60, fall=40, rise=30, pulse=8, hit=30, shake=2, land=120, dip=26)
num = lambda s: re.sub(r'(\.\d*?)0+(?=\D|$)', r'\1', s).replace('.-', '-')

def fill(c, k='fill', sang=''):
    c, _, o = c.partition('/')
    if sang and not o: return f'{k}="url(#h{sang}-{c})"'
    return f'{k}="{MAU[c]}"' + (f' {k}-opacity="{o}"' if o else '')

SYM = {}
def draw(src, where, sang=False):
    m, r = ('m', 'r') if sang else ('', '')  # mảng: sáng từ trên xuống; tròn: sáng từ góc trên trái
    out, depth = [], 0
    for it in re.split(r'[;\n]', src):
        a = it.split()
        if not a:
            continue
        t = a[0]
        try:
            if t == 'p': out.append(f'<path {fill(a[1], sang=m)} d="{" ".join(a[2:])}"/>')
            elif t == 'l':
                fl = a[2].endswith('~')
                out.append(f'<path {"class=hf " if fl else ""}fill="none" {fill(a[1], "stroke")} stroke-width="{a[2].rstrip("~")}" d="{" ".join(a[3:])}"/>')
                if sang and not fl and '/' not in a[1] and float(a[2]) >= 9:  # nét dày thành ống tròn: thêm một vệt sáng lệch lên trên
                    w = float(a[2]); out.append(f'<path fill="none" stroke="#fff" stroke-opacity="{.12 if a[1] == "K" else .26}" stroke-width="{w * .28:.1f}" transform="translate({-w * .15:.1f} {-w * .17:.1f})" d="{" ".join(a[3:])}"/>')
            elif t == 'c': out.append(f'<circle {fill(a[1], sang=r)} cx="{float(a[2]):g}" cy="{float(a[3]):g}" r="{float(a[4]):g}"/>'); assert len(a) == 5
            elif t == 'e': out.append(f'<ellipse {fill(a[1], sang=r)} cx="{float(a[2]):g}" cy="{float(a[3]):g}" rx="{float(a[4]):g}" ry="{float(a[5]):g}"/>'); assert len(a) == 6
            elif t == 'q': out.append(f'<rect {fill(a[1], sang=m)} x="{float(a[2]):g}" y="{float(a[3]):g}" width="{float(a[4]):g}" height="{float(a[5]):g}" rx="{float(a[6]):g}"/>'); assert len(a) == 7
            elif t == 'u':
                x, y, s = a[2], a[3], a[4]
                sc = s if ',' not in s else s.replace(',', ' ')
                rot = f' rotate({a[5]})' if len(a) > 5 else ''
                out.append(f'<g transform="translate({x} {y}){rot} scale({sc})">{SYM[a[1], sang]}</g>')
            elif t == '(':
                k = a[1]; assert k in ANIM, k
                ox, oy = a[2], a[3]
                st = f'transform-origin:{ox}px {oy}px'
                if len(a) > 4: st += f';--d:{float(a[4]):g}s'
                amp = a[5] if len(a) > 5 else DEF_A.get(k)
                if amp is not None: st += f';--a:{amp}'
                if len(a) > 6: st += f';--w:-{float(a[6]):g}s'
                out.append(f'<g class="ha h-{k}" style="{st}">'); depth += 1
            elif t == ')': out.append('</g>'); depth -= 1; assert depth >= 0
            else: raise ValueError('lệnh lạ ' + t)
        except Exception as e:
            raise SystemExit(f'{where}: "{it.strip()}" → {e!r}')
    if depth: raise SystemExit(f'{where}: thiếu {depth} dấu đóng')
    return ''.join(out)

for line in open(os.path.join(ROOT, 'tools/hinh/dau.txt'), encoding='utf-8'):
    m = re.match(r'= (\w+) : (.+)', line)
    if m: SYM[m[1], False], SYM[m[1], True] = draw(m[2], m[1]), draw(m[2], m[1], True)

rad = json.load(open(os.path.join(ROOT, 'games/data/bujian.json'), encoding='utf-8'))['rad']
out = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'tools/hinh/bo-*.txt'))):
    for blk in re.split(r'(?m)^@', open(f, encoding='utf-8').read())[1:]:
        head, bg, *rest = blk.split('\n')
        m = re.match(r'(\d+) (\w+) \| (~?)\s*(.+)', head)
        if not m or m[1] in out: raise SystemExit(f'{f}: đầu bộ sai hoặc trùng: {head}')
        svg = draw('\n'.join(x for x in rest if not x.startswith(('#', '='))), f'bộ {m[1]}', bg.endswith('+'))
        bien = [[MAU[a[0]], float(a[1]), ' '.join(a[2:])] for x in rest if x.startswith('=') for a in (y.split() for y in x[1:].split(';'))]
        out[m[1]] = {'t': m[2], 'y': m[4].strip(), **({'meo': 1} if m[3] else {}), 'bg': bg.split()[0], **({'s': 1} if bg.endswith('+') else {}), 'svg': svg, **({'bien': bien} if bien else {})}

want = {v['zh'].split(' ')[0]: k for k, v in rad.items()}
for line in open(os.path.join(MMH, 'graphics.txt'), encoding='utf-8'):
    d = json.loads(line)
    k = want.get(d['character'])
    if k in out: out[k]['net'] = [[s, 'M' + 'L'.join(f'{x} {y}' for x, y in md)] for s, md in zip(d['strokes'], d['medians'])]
for k, d in out.items():
    if 'bien' in d and len(d['bien']) != len(d['net']): raise SystemExit(f'bộ {k}: {len(d["bien"])} đường uốn, chữ có {len(d["net"])} nét')
miss = [f'{k} {rad[k]["zh"]}' for k in sorted(rad, key=int) if k not in out]
if miss: print('Chưa vẽ:', ', '.join(miss))
json.dump(out, open(os.path.join(ROOT, 'games/data/hinh.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'bộ,', os.path.getsize(os.path.join(ROOT, 'games/data/hinh.json')) // 1024, 'KB')
