"""Sinh games/scenes.css: nền cảnh riêng trong sân chơi của từng trò (v4.6.0).
Vẽ bằng SVG nhúng (data URI) + gradient, cùng tông đêm hội, độ đậm thấp để khối nổi vẫn rõ.
Chạy: python3 -I tools/build_scenes.py"""
import os, math, urllib.parse

def uri(svg):
    return 'url("data:image/svg+xml,' + urllib.parse.quote(svg.strip().replace('"', "'"), safe=" =:/';,.-#()") .replace('#', '%23') + '")'

def wrap(w, h, body, extra=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" {extra}>{body}</svg>'

# 1 · 聲 sóng âm 4 màu thanh điệu ở phía xa
def waves():
    cols = ['#6fb6ff', '#5fdc8e', '#ffb24d', '#ff6f68']
    body = ''
    for i, c in enumerate(cols):
        pts = []
        for x in range(0, 401, 8):
            y = 40 + i * 22 + math.sin(x / 40 + i * 1.3) * (10 + i * 2) * math.sin(x / 400 * math.pi)
            pts.append(f'{x},{y:.1f}')
        body += f'<polyline points="{" ".join(pts)}" fill="none" stroke="{c}" stroke-width="2" stroke-opacity=".45"/>'
    return wrap(400, 140, body, 'preserveAspectRatio="none"')

# 2 · 句 tường gạch thành (so le) cho nửa trên, nền đá cho đáy
def bricks():
    body = ''
    for r in range(4):
        off = 0 if r % 2 == 0 else -24
        for c in range(-1, 4):
            body += f'<rect x="{c * 48 + off + 2}" y="{r * 24 + 2}" width="44" height="20" rx="3" fill="#7a2f22" fill-opacity=".22" stroke="#f5c24c" stroke-opacity=".10"/>'
    return wrap(144, 96, body)

# 3 · 對 hoa văn mây vàng viền bàn sơn mài
def clouds():
    p = 'M8 30c0-8 7-13 14-11 2-7 13-9 17-2 7-2 13 4 11 11 6 1 8 10 1 12H12c-5 0-7-5-4-10z'
    body = f'<path d="{p}" fill="none" stroke="#f5c24c" stroke-opacity=".22" stroke-width="1.5"/>'
    body += '<circle cx="64" cy="20" r="3" fill="none" stroke="#f5c24c" stroke-opacity=".18"/>'
    return wrap(80, 48, body)

# 4 · 聽 gợn sóng hồ đêm
def ripples():
    body = ''.join(f'<ellipse cx="200" cy="90" rx="{40 + i * 34}" ry="{10 + i * 8}" fill="none" stroke="#8fd3ff" stroke-opacity="{.30 - i * .05:.2f}" stroke-width="1.5"/>' for i in range(5))
    body += ''.join(f'<rect x="{180 + (i % 3) * 8}" y="{40 + i * 9}" width="{30 - i * 3}" height="2" rx="1" fill="#fff6d8" fill-opacity="{.35 - i * .05:.2f}"/>' for i in range(5))
    return wrap(400, 180, body, 'preserveAspectRatio="xMidYMid meet"')

# 5 · 部 giấy tập viết ô 米字格
def mizige():
    s = 120
    body = f'<rect x="1" y="1" width="{s - 2}" height="{s - 2}" fill="none" stroke="#e8473c" stroke-opacity=".35" stroke-width="1.5"/>'
    d = 'stroke="#e8473c" stroke-opacity=".22" stroke-dasharray="4 4"'
    body += f'<line x1="{s/2}" y1="0" x2="{s/2}" y2="{s}" {d}/><line x1="0" y1="{s/2}" x2="{s}" y2="{s/2}" {d}/>'
    body += f'<line x1="0" y1="0" x2="{s}" y2="{s}" {d}/><line x1="{s}" y1="0" x2="0" y2="{s}" {d}/>'
    return wrap(s, s, body)

# 8 · 量 kệ hàng tạp hóa: kệ gỗ, sách, ly, chai, hộp mờ
def shelves():
    body = ''
    for r in range(2):
        y = 70 + r * 80
        body += f'<rect x="0" y="{y}" width="240" height="5" fill="#f5c24c" fill-opacity=".14"/>'
        x = 8 + r * 20
        for k, shape in enumerate(['book', 'cup', 'bottle', 'box', 'book', 'cup']):
            c = 'fill="none" stroke="#f5c24c" stroke-opacity=".16" stroke-width="2"'
            if shape == 'book':
                body += f'<rect x="{x}" y="{y - 34}" width="10" height="34" rx="1" {c}/><rect x="{x + 12}" y="{y - 28}" width="10" height="28" rx="1" {c}/>'; x += 30
            elif shape == 'cup':
                body += f'<path d="M{x} {y - 22}h16l-2 22h-12z" {c}/>'; x += 26
            elif shape == 'bottle':
                body += f'<path d="M{x + 5} {y - 40}h6v8l4 6v26h-14v-26l4-6z" {c}/>'; x += 26
            else:
                body += f'<rect x="{x}" y="{y - 18}" width="22" height="18" rx="2" {c}/>'; x += 32
    return wrap(240, 160, body)

# 9 · 填 bảng đen lớp học: dòng kẻ phấn mờ + vết phấn
def chalk():
    body = ''.join(f'<line x1="0" y1="{20 + i * 40}" x2="200" y2="{20 + i * 40}" stroke="#e9f5ec" stroke-opacity=".06" stroke-width="1.5"/>' for i in range(4))
    body += '<path d="M30 70q30-6 60 0M120 130q24-5 50 0" fill="none" stroke="#e9f5ec" stroke-opacity=".08" stroke-width="3" stroke-linecap="round"/>'
    return wrap(200, 160, body)

# 7 · 北 đường chân trời Đài Bắc với tòa 101
def skyline():
    b = '<g fill="#0b0920" fill-opacity=".85">'
    xs = [(0, 60, 40), (36, 80, 30), (62, 50, 36), (96, 90, 26), (230, 70, 34), (262, 46, 40), (300, 84, 30), (330, 58, 44), (372, 40, 30)]
    for x, h, w in xs:
        b += f'<rect x="{x}" y="{140 - h}" width="{w}" height="{h}"/>'
    # 101: các tầng loe như đốt tre
    x0 = 180
    for k in range(8):
        y = 130 - k * 13
        b += f'<path d="M{x0 - 14} {y}l3 -12h22l3 12z"/>'
    b += f'<rect x="{x0 - 16}" y="128" width="32" height="12"/><rect x="{x0 - 2}" y="6" width="4" height="22"/></g>'
    win = ''.join(f'<rect x="{x}" y="{y}" width="3" height="4" fill="#f5c24c" fill-opacity=".45"/>' for x, y in [(8, 90), (20, 102), (44, 70), (70, 100), (104, 60), (110, 80), (240, 80), (250, 96), (270, 104), (308, 70), (316, 90), (340, 92), (352, 110), (380, 110)])
    return wrap(400, 140, b + win, 'preserveAspectRatio="xMidYMax meet"')

# 10 · 接 một sợi dây uốn chữ S xâu các hạt (mỗi hạt = một từ được nối), đuôi nhạt dần — v4.9.0 vẽ lại
def links():
    pts = []
    for k in range(0, 101):
        t = k / 100
        x = 20 + t * 360
        y = 70 + math.sin(t * math.pi * 2.2 - .6) * 34
        pts.append((x, y))
    d = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)
    body = f'<path d="{d}" fill="none" stroke="#f5c24c" stroke-opacity=".22" stroke-width="2" stroke-linecap="round"/>'
    for n, k in enumerate(range(6, 100, 12)):
        x, y = pts[k]
        op = .16 + .04 * (n % 3)
        body += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{9 if n % 2 else 7}" fill="#f5c24c" fill-opacity="{op:.2f}"/>'
        body += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{14 if n % 2 else 11}" fill="none" stroke="#f5c24c" stroke-opacity=".08"/>'
    return wrap(400, 140, body, 'preserveAspectRatio="xMidYMid meet"')

# 11 · 數 một bàn tính (算盤) gọn ở phía trên, hạt xếp như đang tính — v4.9.0 vẽ lại
def abacus():
    c = '#9fe3d1'
    body = f'<rect x="12" y="10" width="376" height="120" rx="10" fill="none" stroke="{c}" stroke-opacity=".20" stroke-width="3"/>'
    body += f'<line x1="12" y1="46" x2="388" y2="46" stroke="{c}" stroke-opacity=".20" stroke-width="3"/>'
    ups = [1, 0, 0, 1, 0, 1, 0, 0, 1]
    lows = [3, 1, 4, 0, 2, 2, 1, 3, 0]
    for r in range(9):
        x = 36 + r * 41
        body += f'<line x1="{x}" y1="12" x2="{x}" y2="128" stroke="{c}" stroke-opacity=".12" stroke-width="2"/>'
        y = 38 if ups[r] else 22
        body += f'<rect x="{x - 14}" y="{y - 6}" width="28" height="12" rx="6" fill="{c}" fill-opacity=".16"/>'
        for k in range(4):
            yy = 58 + k * 13 if k < lows[r] else 72 + k * 13
            body += f'<rect x="{x - 14}" y="{yy - 6}" width="28" height="12" rx="6" fill="{c}" fill-opacity=".13"/>'
    return wrap(400, 140, body, 'preserveAspectRatio="xMidYMid meet"')

# 12 · 反 vòng thái cực mảnh, nửa ấm nửa lạnh — v4.9.0 vẽ lại (không còn nền cắt chéo)
def yinyang():
    body = ('<circle cx="100" cy="100" r="92" fill="none" stroke="#f5c24c" stroke-opacity=".18" stroke-width="1.5"/>'
            '<path d="M100 8a46 46 0 0 1 0 92a46 46 0 0 0 0 92a92 92 0 0 1 0 -184z" fill="#ffd58a" fill-opacity=".07"/>'
            '<path d="M100 8a46 46 0 0 1 0 92a46 46 0 0 0 0 92" fill="none" stroke="#f5c24c" stroke-opacity=".18" stroke-width="1.5"/>'
            '<circle cx="100" cy="54" r="8" fill="#9fc8ff" fill-opacity=".16"/><circle cx="100" cy="146" r="8" fill="#ffd58a" fill-opacity=".16"/>')
    return wrap(200, 200, body)

css = """/* 華語遊戲 · nền cảnh riêng trong sân chơi (v4.6.0). File SINH TỰ ĐỘNG bởi tools/build_scenes.py: sửa ở đó rồi chạy lại.
   Đây là hình vẽ trang trí, không phải màu khối: nằm ngoài luật màu --k-* của games.css (DESIGN.md §9). */
.gm-arena.sc-tones::before { background: %(waves)s top 8%% center / 100%% 45%% no-repeat, linear-gradient(180deg, rgba(79, 168, 255, .10), rgba(232, 71, 60, .06)); }
.gm-arena.sc-order::before { background: %(bricks)s top left / 144px 96px repeat-x, linear-gradient(180deg, rgba(122, 47, 34, .16), rgba(11, 9, 32, .55) 60%%); background-size: 144px 96px, auto; }
.gm-arena.sc-order::before { -webkit-mask-image: linear-gradient(to bottom, #000 0, #000 55%%, transparent 85%%); mask-image: linear-gradient(to bottom, #000 0, #000 55%%, transparent 85%%); }
.gm-arena.sc-pairs::before { background: %(clouds)s top left / 80px 48px repeat, radial-gradient(120%% 90%% at 50%% 40%%, #5a1712 0%%, #2b0b10 70%%, #170818 100%%); }
.gm-arena.sc-pairs::after { content: ""; position: absolute; inset: 8px; z-index: -1; border: 1.5px solid rgba(245, 194, 76, .35); border-radius: var(--r-m); pointer-events: none; }
.gm-arena.sc-listen::before { background: %(ripples)s center 18%% / 100%% auto no-repeat, linear-gradient(180deg, #0f1d3d 0%%, #0b1530 45%%, #08102a 100%%); }
.gm-arena.sc-parts .pt-stage, .gm-arena.sc-parts .sd-q { position: relative; isolation: isolate; }
.gm-arena.sc-parts .pt-stage::before, .gm-arena.sc-parts .sd-q::before { content: ""; position: absolute; left: 50%%; top: 50%%; width: 256px; height: 256px; transform: translate(-50%%, -50%%); z-index: -1; pointer-events: none; background: %(mizige)s center / 100%% 100%% no-repeat; }
.gm-arena.sc-parts .sd-q::before { top: 68px; width: 184px; height: 184px; }
.gm-arena.sc-parts::before { background: repeating-linear-gradient(95deg, rgba(122, 78, 40, .10) 0 3px, rgba(60, 34, 20, .10) 3px 11px), linear-gradient(180deg, #2a1a14, #160f14); }
.gm-arena.sc-measure::before { background: %(shelves)s top left / 240px 160px repeat, linear-gradient(180deg, #2a1d12, #1a1210 60%%, #140d14); }
.gm-arena.sc-fill::before { background: %(chalk)s top left / 200px 160px repeat, radial-gradient(120%% 80%% at 50%% 30%%, #1f3a2e, #142820 70%%, #0e1c18); }
.gm-arena.sc-chain::before { background: %(links)s center 6%% / 100%% auto no-repeat, radial-gradient(90%% 60%% at 50%% 0%%, rgba(232, 71, 60, .22), transparent 70%%), linear-gradient(180deg, #2a0f24, #1b0c22 60%%, #120a1e); }
.gm-arena.sc-nums::before { background: %(abacus)s center 56%% / 92%% auto no-repeat, radial-gradient(80%% 50%% at 50%% 55%%, rgba(95, 220, 180, .12), transparent 70%%), linear-gradient(180deg, #0e2a2e, #0b1d26 55%%, #0a1420); }
.gm-arena.sc-opp::before { background: %(yinyang)s center 14%% / 200px 200px no-repeat, radial-gradient(70%% 55%% at 15%% 10%%, rgba(255, 178, 77, .16), transparent 70%%), radial-gradient(70%% 55%% at 85%% 90%%, rgba(111, 182, 255, .16), transparent 70%%), linear-gradient(180deg, #1d1638, #151030); }
.gm-arena.sc-rad::before { background: repeating-linear-gradient(180deg, transparent 0 92px, rgba(245, 194, 76, .16) 92px 94px, rgba(0, 0, 0, .35) 94px 100px), linear-gradient(180deg, #231a2e, #140f22); }
.gm-arena.sc-rad::after { content: "氵 木 口 扌 艹 心 亻 言 糹 日 月 土 宀 辶 金 火"; position: absolute; inset: 12px; z-index: -1; font-family: var(--zh); font-size: var(--zh-l); line-height: 2.1; letter-spacing: 12px; color: rgba(245, 194, 76, .07); overflow: hidden; pointer-events: none; text-align: center; }
.gm-arena.sc-taipei::before { background: %(skyline)s bottom center / 100%% auto no-repeat, radial-gradient(60%% 40%% at 70%% 15%%, rgba(255, 220, 150, .12), transparent 70%%), linear-gradient(180deg, #1c1442 0%%, #2b1145 60%%, #3a1d3f 100%%); }
""" % {'waves': uri(waves()), 'bricks': uri(bricks()), 'clouds': uri(clouds()), 'ripples': uri(ripples()), 'mizige': uri(mizige()), 'skyline': uri(skyline()), 'shelves': uri(shelves()), 'chalk': uri(chalk()), 'links': uri(links()), 'abacus': uri(abacus()), 'yinyang': uri(yinyang())}
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
open(os.path.join(root, 'games/scenes.css'), 'w', encoding='utf-8').write(css)
print('scenes.css', len(css), 'byte')
