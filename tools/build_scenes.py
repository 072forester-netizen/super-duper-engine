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

# --- v4.9.0 (vẽ lại lần 2, người dùng: "chưa ấn tượng, chưa thẩm mĩ"): cảnh minh họa có chiều sâu, cả khung 400×800, cover ---
def S(body, defs=''):
    return wrap(400, 800, f'<defs>{defs}</defs>{body}', 'preserveAspectRatio="xMidYMid slice"')

def lantern(x, y, r, op=1):
    return (f'<g opacity="{op}"><line x1="{x}" y1="0" x2="{x}" y2="{y - r}" stroke="#f5c24c" stroke-opacity=".5" stroke-width="1.5"/>'
            f'<circle cx="{x}" cy="{y}" r="{r * 2.6}" fill="url(#lg)"/>'
            f'<rect x="{x - r * .45}" y="{y - r * 1.05}" width="{r * .9}" height="{r * .25}" rx="2" fill="#f5c24c"/>'
            f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * .82}" fill="url(#lr)"/>'
            f'<path d="M{x - r * .55} {y - r * .7}Q{x - r * .2} {y} {x - r * .55} {y + r * .7}M{x + r * .55} {y - r * .7}Q{x + r * .2} {y} {x + r * .55} {y + r * .7}" fill="none" stroke="#7a1410" stroke-opacity=".5" stroke-width="1.5"/>'
            f'<rect x="{x - r * .45}" y="{y + r * .8}" width="{r * .9}" height="{r * .25}" rx="2" fill="#f5c24c"/>'
            f'<line x1="{x}" y1="{y + r * 1.05}" x2="{x}" y2="{y + r * 1.9}" stroke="#f5c24c" stroke-width="2.5" stroke-linecap="round"/></g>')

# 10 · 接 Nối chữ: rồng vàng múa (舞龍) uốn lượn đuổi viên ngọc, đèn lồng treo trên cao
def links():
    defs = ('<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0d22"/><stop offset=".55" stop-color="#22091f"/><stop offset="1" stop-color="#14071a"/></linearGradient>'
            '<radialGradient id="lg"><stop offset="0" stop-color="#ff9a5a" stop-opacity=".45"/><stop offset="1" stop-color="#ff9a5a" stop-opacity="0"/></radialGradient>'
            '<radialGradient id="lr" cx=".4" cy=".35"><stop offset="0" stop-color="#ff8a6a"/><stop offset=".6" stop-color="#d8322a"/><stop offset="1" stop-color="#8e1712"/></radialGradient>'
            '<linearGradient id="body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe49a"/><stop offset=".5" stop-color="#f5b83c"/><stop offset="1" stop-color="#d9772a"/></linearGradient>'
            '<radialGradient id="pearl" cx=".4" cy=".35"><stop offset="0" stop-color="#fffbe8"/><stop offset=".5" stop-color="#ffd76e"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>')
    d = 'M-40 440 C 40 340, 120 340, 170 420 S 290 520, 340 420 S 420 280, 460 340'
    body = '<rect width="400" height="800" fill="url(#sky)"/>'
    body += ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffe7b0" fill-opacity="{o}"/>' for x, y, r, o in [(40, 260, 1.2, .5), (90, 330, 1, .4), (300, 280, 1.4, .5), (360, 340, 1, .35), (220, 230, 1, .4), (150, 620, 1.2, .3), (330, 650, 1, .3)])
    body += lantern(70, 70, 20) + lantern(200, 110, 24) + lantern(330, 64, 18) + lantern(130, 40, 12, .7) + lantern(270, 36, 13, .7)
    body += '<g opacity=".62">'
    body += f'<path d="{d}" fill="none" stroke="#7a2a10" stroke-width="44" stroke-linecap="round" opacity=".5" transform="translate(0 8)"/>'
    body += f'<path d="{d}" fill="none" stroke="url(#body)" stroke-width="38" stroke-linecap="round"/>'
    body += f'<path d="{d}" fill="none" stroke="#b5521c" stroke-width="30" stroke-dasharray="3 13" stroke-linecap="round" opacity=".55"/>'
    body += f'<path d="{d}" fill="none" stroke="#fff1c2" stroke-width="5" stroke-dasharray="1 15" stroke-linecap="round" opacity=".8" transform="translate(0 -11)"/>'
    body += f'<path d="{d}" fill="none" stroke="#d8322a" stroke-width="7" stroke-dasharray="10 8" opacity=".85" transform="translate(0 -21)"/>'
    body += '</g>'
    body += '<circle cx="360" cy="290" r="46" fill="url(#pearl)" opacity=".75"/><circle cx="360" cy="290" r="13" fill="#fff6d6" opacity=".85"/>'
    body += '<rect y="560" width="400" height="240" fill="#14071a" fill-opacity=".55"/>'
    return S(body, defs)

# 11 · 數 Nghe số: bàn tính gỗ nổi khối, hạt sơn đỏ và vàng, dưới ánh đèn bàn
def abacus():
    defs = ('<radialGradient id="spot" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#1f5a55"/><stop offset=".6" stop-color="#0f2b2e"/><stop offset="1" stop-color="#081519"/></radialGradient>'
            '<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c58a4a"/><stop offset=".5" stop-color="#8a5228"/><stop offset="1" stop-color="#5a3216"/></linearGradient>'
            '<linearGradient id="rod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b6250"/><stop offset=".5" stop-color="#e9dcb8"/><stop offset="1" stop-color="#6b6250"/></linearGradient>'
            '<radialGradient id="bR" cx=".4" cy=".3"><stop offset="0" stop-color="#ff8a74"/><stop offset=".55" stop-color="#c8281f"/><stop offset="1" stop-color="#6e0f0b"/></radialGradient>'
            '<radialGradient id="bG" cx=".4" cy=".3"><stop offset="0" stop-color="#fff0b8"/><stop offset=".55" stop-color="#e0a83a"/><stop offset="1" stop-color="#7a5212"/></radialGradient>')
    body = '<rect width="400" height="800" fill="url(#spot)"/>'
    body += '<g opacity=".5" transform="translate(200 440) rotate(-8) scale(.88) translate(-180 -110)">'
    body += '<rect x="6" y="14" width="360" height="220" rx="14" fill="#000" opacity=".35"/>'
    body += '<rect x="0" y="0" width="360" height="220" rx="14" fill="url(#wood)"/><rect x="16" y="16" width="328" height="188" rx="6" fill="#1b0f08" opacity=".85"/>'
    ups = [1, 0, 0, 1, 0, 1, 0, 0, 1]
    lows = [3, 1, 4, 0, 2, 2, 1, 3, 0]
    for r in range(9):
        x = 36 + r * 36
        body += f'<rect x="{x - 2.5}" y="16" width="5" height="188" fill="url(#rod)"/>'
        y = 70 if ups[r] else 34
        bead = 'bG' if r in (2, 6) else 'bR'
        body += f'<ellipse cx="{x}" cy="{y}" rx="16" ry="11" fill="url(#{bead})"/><ellipse cx="{x - 4}" cy="{y - 4}" rx="5" ry="2.5" fill="#fff" opacity=".45"/>'
        for k in range(4):
            yy = 108 + k * 23 if k < lows[r] else 126 + k * 23
            yy = min(yy, 192)
            body += f'<ellipse cx="{x}" cy="{yy}" rx="16" ry="11" fill="url(#{bead})"/><ellipse cx="{x - 4}" cy="{yy - 4}" rx="5" ry="2.5" fill="#fff" opacity=".45"/>'
    body += '<rect x="0" y="84" width="360" height="12" fill="url(#wood)"/><rect x="0" y="84" width="360" height="3" fill="#f3c88a" opacity=".5"/>'
    body += '</g>'
    body += ''.join(f'<text x="{x}" y="{y}" font-family="serif" font-size="{sz}" fill="#9fe3d1" fill-opacity="{o}" text-anchor="middle">{t}</text>' for x, y, sz, t, o in [(60, 210, 44, '三', .10), (340, 250, 52, '八', .09), (90, 700, 40, '五', .08), (320, 720, 48, '九', .08), (210, 170, 36, '零', .07)])
    return S(body, defs)

# 12 · 反 Trái nghĩa: nửa trái là ngày (mặt trời, mây), nửa phải là đêm (trăng khuyết, sao), núi chung một dải
def yinyang():
    defs = ('<linearGradient id="dn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4a2c"/><stop offset=".38" stop-color="#5a3a3a"/><stop offset=".62" stop-color="#1e2350"/><stop offset="1" stop-color="#0d1236"/></linearGradient>'
            '<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0b0820" stop-opacity=".9"/></linearGradient>'
            '<radialGradient id="sun"><stop offset="0" stop-color="#fff0b0"/><stop offset=".35" stop-color="#ffc25a"/><stop offset="1" stop-color="#ff8a3a" stop-opacity="0"/></radialGradient>'
            '<radialGradient id="moonG"><stop offset="0" stop-color="#cfe3ff" stop-opacity=".5"/><stop offset="1" stop-color="#cfe3ff" stop-opacity="0"/></radialGradient>'
            '<linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2a22"/><stop offset=".5" stop-color="#241c33"/><stop offset="1" stop-color="#0c1030"/></linearGradient>')
    body = '<rect width="400" height="800" fill="url(#dn)"/>'
    body += '<circle cx="80" cy="150" r="110" fill="url(#sun)" opacity=".8"/><circle cx="80" cy="150" r="26" fill="#ffe7a0" opacity=".9"/>'
    body += '<g fill="#ffe7c8" opacity=".22"><ellipse cx="60" cy="260" rx="48" ry="14"/><ellipse cx="96" cy="250" rx="30" ry="14"/><ellipse cx="150" cy="320" rx="40" ry="11"/></g>'
    body += '<circle cx="320" cy="140" r="80" fill="url(#moonG)"/><path d="M332 108a34 34 0 1 0 0 64a27 27 0 1 1 0 -64z" fill="#e8f1ff" opacity=".9"/>'
    body += ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" fill-opacity="{o}"/>' for x, y, r, o in [(250, 70, 1.4, .8), (370, 230, 1.2, .7), (290, 260, 1, .6), (230, 190, 1.1, .5), (380, 60, 1.6, .8), (260, 330, 1, .5), (350, 360, 1.3, .6)])
    body += '<path d="M0 560 L60 500 L110 540 L170 470 L230 530 L290 480 L340 520 L400 470 L400 800 L0 800z" fill="url(#mt)" opacity=".9"/>'
    body += '<path d="M0 620 L80 580 L150 610 L230 570 L310 610 L400 580 L400 800 L0 800z" fill="#0b0820" opacity=".6"/>'
    body += '<rect width="400" height="800" fill="url(#fade)"/>'
    return S(body, defs)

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
.gm-arena.sc-chain::before { background: %(links)s center / cover no-repeat, #14071a; }
.gm-arena.sc-nums::before { background: %(abacus)s center / cover no-repeat, #081519; }
.gm-arena.sc-opp::before { background: %(yinyang)s center / cover no-repeat, #0b0820; }
.gm-arena.sc-rad::before { background: repeating-linear-gradient(180deg, transparent 0 92px, rgba(245, 194, 76, .16) 92px 94px, rgba(0, 0, 0, .35) 94px 100px), linear-gradient(180deg, #231a2e, #140f22); }
.gm-arena.sc-rad::after { content: "氵 木 口 扌 艹 心 亻 言 糹 日 月 土 宀 辶 金 火"; position: absolute; inset: 12px; z-index: -1; font-family: var(--zh); font-size: var(--zh-l); line-height: 2.1; letter-spacing: 12px; color: rgba(245, 194, 76, .07); overflow: hidden; pointer-events: none; text-align: center; }
.gm-arena.sc-taipei::before { background: %(skyline)s bottom center / 100%% auto no-repeat, radial-gradient(60%% 40%% at 70%% 15%%, rgba(255, 220, 150, .12), transparent 70%%), linear-gradient(180deg, #1c1442 0%%, #2b1145 60%%, #3a1d3f 100%%); }
""" % {'waves': uri(waves()), 'bricks': uri(bricks()), 'clouds': uri(clouds()), 'ripples': uri(ripples()), 'mizige': uri(mizige()), 'skyline': uri(skyline()), 'shelves': uri(shelves()), 'chalk': uri(chalk()), 'links': uri(links()), 'abacus': uri(abacus()), 'yinyang': uri(yinyang())}
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
open(os.path.join(root, 'games/scenes.css'), 'w', encoding='utf-8').write(css)
print('scenes.css', len(css), 'byte')
