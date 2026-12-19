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

# 10 · 接 Nối chữ: dòng sông đêm thả đèn hoa đăng. Cầu đá vòm và phố cổ ở bờ xa, ánh đèn soi bóng xuống nước.
#      Đèn hoa đăng của chuỗi nối là lớp động .ch-river trong games.js (đúng thì thả thêm một chiếc, sai thì cả chuỗi tắt).
def river():
    defs = ('<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0826"/><stop offset=".6" stop-color="#1d1245"/><stop offset="1" stop-color="#3a1a4a"/></linearGradient>'
            '<linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1748"/><stop offset=".25" stop-color="#160f3a"/><stop offset="1" stop-color="#070618"/></linearGradient>'
            '<linearGradient id="refl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb35a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></linearGradient>'
            '<radialGradient id="glow"><stop offset="0" stop-color="#ffb35a" stop-opacity=".5"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient>'
            '<radialGradient id="leaf" cx=".45" cy=".4"><stop offset="0" stop-color="#2f6b4a"/><stop offset="1" stop-color="#123424"/></radialGradient>'
            '<style>.rp{animation:rp 6s ease-in-out infinite alternate}.rp2{animation-delay:-3s}.tw{animation:tw 3.4s ease-in-out infinite}'
            '@keyframes rp{to{transform:translateX(18px)}}@keyframes tw{50%{opacity:.25}}'
            '@media (prefers-reduced-motion:reduce){.rp,.tw{animation:none}}</style>')
    H = 400  # mặt nước
    body = '<rect width="400" height="800" fill="url(#sky)"/>'
    body += ''.join(f'<circle class="tw" cx="{x}" cy="{y}" r="{r}" fill="#fff4d8" opacity="{o}" style="animation-delay:-{d}s"/>' for x, y, r, o, d in
                    [(30, 40, 1.2, .8, 0), (80, 120, 1, .6, 1.1), (150, 60, 1.4, .8, 2), (240, 30, 1, .6, .5), (300, 100, 1.3, .8, 1.6), (370, 50, 1, .7, 2.6), (200, 150, .9, .5, .9), (340, 180, 1, .5, 2.2), (60, 210, .9, .5, 1.4)])
    # núi xa
    body += f'<path d="M0 {H - 40} L50 {H - 78} L95 {H - 52} L150 {H - 96} L210 {H - 58} L260 {H - 84} L320 {H - 50} L370 {H - 72} L400 {H - 60} L400 {H} L0 {H}z" fill="#241640" opacity=".9"/>'
    # phố cổ bờ xa: mái cong + cửa sổ ấm
    houses = [(0, 34, 26), (30, 40, 34), (66, 30, 22), (280, 36, 30), (312, 44, 38), (352, 48, 28)]
    for x, w, h in houses:
        y = H - h
        body += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#130c2c"/>'
        body += f'<path d="M{x - 5} {y + 2} Q{x + w / 2} {y - 10} {x + w + 5} {y + 2} L{x + w} {y + 6} L{x} {y + 6}z" fill="#0d0822"/>'
        for k in range(int(w // 12)):
            body += f'<rect x="{x + 5 + k * 12}" y="{y + 12}" width="6" height="7" rx="1" fill="#ffc46a" opacity=".85"/>'
    # cầu đá vòm ở giữa, đèn lồng trên lan can
    bx0, bx1, by = 96, 284, H - 34
    body += f'<path d="M{bx0} {H} L{bx0} {by} Q200 {by - 26} {bx1} {by} L{bx1} {H} L{bx1 - 22} {H} Q200 {by - 2} {bx0 + 22} {H}z" fill="#1a1036"/>'
    body += f'<path d="M{bx0} {by} Q200 {by - 26} {bx1} {by}" fill="none" stroke="#3a2758" stroke-width="2"/>'
    for k in range(7):
        t = (k + .5) / 7; x = bx0 + (bx1 - bx0) * t; y = by - 26 * 4 * t * (1 - t) - 8
        body += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="11" fill="url(#glow)"/><ellipse cx="{x:.1f}" cy="{y:.1f}" rx="3.6" ry="3" fill="#ff7a4a"/>'
    # mặt sông + bóng đèn kéo dài
    body += f'<rect y="{H}" width="400" height="{800 - H}" fill="url(#wat)"/>'
    body += f'<path d="M96 {H} Q200 {H + 40} 284 {H} Q200 {H + 18} 96 {H}z" fill="#120a2a" opacity=".8"/>'
    for x, w in [(17, 10), (47, 12), (84, 8), (298, 10), (333, 12), (369, 10), (200, 16)]:   # bóng đèn vỡ thành vệt sóng ngắn
        for k in range(9):
            ww = w * (1 + (k % 3) * .35); y = H + 6 + k * 13
            body += f'<rect x="{x - ww / 2 + (k % 2) * 3:.1f}" y="{y}" width="{ww:.1f}" height="2.2" rx="1.1" fill="#ffb35a" opacity="{.5 - k * .05:.2f}"/>'
    for k in range(14):
        y = H + 14 + k * k * 2.6 + k * 8
        w = 60 + k * 14
        x = (k * 97) % 300 - 20
        body += f'<g class="rp{" rp2" if k % 2 else ""}"><rect x="{x}" y="{y:.0f}" width="{w}" height="1.6" rx="1" fill="#c9b6ff" opacity="{.28 - k * .012:.3f}"/></g>'
    # lá sen hai mép
    for x, y, r, rot in [(18, 520, 34, -10), (380, 560, 40, 20), (34, 640, 28, 30), (360, 470, 22, -30)]:
        body += f'<g transform="translate({x} {y}) rotate({rot})"><ellipse rx="{r}" ry="{r * .42}" fill="url(#leaf)" opacity=".85"/><path d="M0 0 L{r} {-r * .1}" stroke="#0c2418" stroke-width="2"/></g>'
    body += f'<rect y="{H}" width="400" height="{800 - H}" fill="#070618" opacity=".15"/>'
    return S(body, defs)

# 11 · 數 Nghe số: sân ga tàu đêm, đường ray hội tụ về một điểm sáng, mái che có đèn treo, đèn sân ga chạy nối tiếp
#      về phía xa. Bảng giờ lật số là lớp động .nm-board trong games.js.
def station():
    VX, VY = 200, 370
    defs = ('<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061317"/><stop offset=".45" stop-color="#0d2a30"/><stop offset="1" stop-color="#123a3c"/></linearGradient>'
            '<radialGradient id="vp"><stop offset="0" stop-color="#fff2c8" stop-opacity=".95"/><stop offset=".25" stop-color="#ffd27a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>'
            '<radialGradient id="lamp"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".7"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></radialGradient>'
            '<linearGradient id="plat" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2c4a4a"/><stop offset="1" stop-color="#173032"/></linearGradient>'
            '<linearGradient id="bed" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0b1517"/><stop offset="1" stop-color="#0f2224"/></linearGradient>'
            '<style>.ch{animation:ch 2.4s linear infinite;opacity:.15}.vp{animation:vp 3.6s ease-in-out infinite alternate}.fl{animation:fl 5s steps(1) infinite}'
            '@keyframes ch{0%{opacity:1}30%,100%{opacity:.15}}@keyframes vp{to{opacity:.55}}@keyframes fl{0%,92%,96%{opacity:1}94%{opacity:.4}}'
            '@media (prefers-reduced-motion:reduce){.ch,.vp,.fl{animation:none;opacity:.8}}</style>')
    body = '<rect width="400" height="800" fill="url(#sky)"/>'
    # thành phố xa ở chân trời
    for x, w, h in [(0, 40, 60), (36, 30, 90), (64, 46, 50), (106, 28, 74), (262, 34, 70), (292, 44, 104), (332, 30, 58), (360, 40, 82)]:
        body += f'<rect x="{x}" y="{VY - h}" width="{w}" height="{h}" fill="#0a1d21"/>'
        for r in range(int(h // 16)):
            for c in range(int(w // 10)):
                if (x + r * 7 + c * 3) % 5 < 2:
                    body += f'<rect x="{x + 3 + c * 10}" y="{VY - h + 6 + r * 16}" width="4" height="6" fill="#ffd98a" opacity=".55"/>'
    body += f'<circle class="vp" cx="{VX}" cy="{VY}" r="90" fill="url(#vp)"/>'
    # nền ray (lòng đường) và hai sân ga
    body += f'<path d="M{VX - 6} {VY} L{VX + 6} {VY} L330 800 L70 800z" fill="url(#bed)"/>'
    body += f'<path d="M0 {VY + 40} L{VX - 8} {VY} L70 800 L0 800z" fill="url(#plat)"/>'
    body += f'<path d="M400 {VY + 40} L{VX + 8} {VY} L330 800 L400 800z" fill="url(#plat)"/>'
    # vạch vàng mép sân ga
    body += f'<path d="M{VX - 8} {VY} L70 800" stroke="#e8c050" stroke-width="5" opacity=".75"/><path d="M{VX + 8} {VY} L330 800" stroke="#e8c050" stroke-width="5" opacity=".75"/>'
    # ray + tà vẹt theo phối cảnh
    for k in range(18):
        t = (k / 18) ** 2
        y = VY + (800 - VY) * t; hw = 6 + (130 - 6) * t
        body += f'<rect x="{VX - hw * 1.05:.1f}" y="{y:.1f}" width="{hw * 2.1:.1f}" height="{1 + 9 * t:.1f}" fill="#3a2a1c" opacity=".8"/>'
    for sx in (-1, 1):
        body += f'<path d="M{VX + sx * 2} {VY} L{VX + sx * 86} 800" stroke="#9fb7b5" stroke-width="3" opacity=".8"/>'
        body += f'<path d="M{VX + sx * 5} {VY} L{VX + sx * 128} 800" stroke="#9fb7b5" stroke-width="3" opacity=".8"/>'
    # đèn sân ga chạy nối tiếp về phía điểm sáng
    for sx, ex in ((-1, 70), (1, 330)):
        for k in range(12):
            t = 1 - (k / 12) ** 1.6
            x = VX + sx * 10 + (ex - VX - sx * 10) * t; y = VY + (800 - VY) * t
            r = 1.2 + 4.5 * t
            body += f'<circle class="ch" cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="#7ff0d4" style="animation-delay:{k * .2:.1f}s"/>'
    # cột sân ga
    for t in (.12, .3, .6, 1.0):
        for sx, ex in ((-1, -20), (1, 420)):
            x = VX + sx * 30 + (ex - VX - sx * 30) * t; yb = VY + 20 + (800 - VY) * t
            h = 30 + 520 * t; w = 2 + 14 * t
            body += f'<rect x="{x - w / 2:.1f}" y="{yb - h:.1f}" width="{w:.1f}" height="{h:.1f}" fill="#0b1c1f" opacity=".9"/>'
    # mái che + đèn treo
    body += '<path d="M0 0 L400 0 L400 120 L270 170 L130 170 L0 120z" fill="#071012"/>'
    body += ''.join(f'<path d="M{x} 0 L{x2} 170" stroke="#16272a" stroke-width="3"/>' for x, x2 in [(40, 150), (120, 175), (200, 200), (280, 225), (360, 250)])
    for x, y in [(70, 150), (200, 182), (330, 150)]:
        body += f'<line x1="{x}" y1="{y - 30}" x2="{x}" y2="{y - 8}" stroke="#2a3a3c" stroke-width="2"/><g class="fl"><circle cx="{x}" cy="{y}" r="60" fill="url(#lamp)"/><path d="M{x - 14} {y - 6} L{x + 14} {y - 6} L{x + 9} {y + 4} L{x - 9} {y + 4}z" fill="#ffe7b0"/></g>'
    body += '<rect y="620" width="400" height="180" fill="#061012" opacity=".35"/>'
    return S(body, defs)

# 12 · 反 Trái nghĩa: nửa trái ngày, nửa phải đêm, chung một dải núi. Mặt trời, trăng, sao, mây là lớp động .op-sky
#      trong games.js (đổi chỗ theo vòng cung mỗi câu); lớp ::after là cảnh lật gương để chuyển ngày ↔ đêm mượt (v4.9.0).
def yinyang():
    def hg(i, l, m, r):  # gradient ngang: trái (ngày) → phải (đêm)
        return f'<linearGradient id="{i}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0"><stop offset="0" stop-color="{l}"/><stop offset=".45" stop-color="{m}"/><stop offset=".55" stop-color="{m}"/><stop offset="1" stop-color="{r}"/></linearGradient>'
    defs = (hg('sky', '#e9a15c', '#7a5a78', '#151a4a') + hg('sky2', '#ffd9a0', '#a88aa0', '#2a3470')
            + hg('m1', '#c98a6e', '#6e5a80', '#2c3266') + hg('m2', '#8e5a4a', '#46395e', '#1c2050')
            + hg('m3', '#5a3328', '#2a2240', '#10123a') + hg('m4', '#2e1a16', '#171228', '#080a22')
            + hg('lake', '#c88a5e', '#5a4a70', '#141a46')
            + '<linearGradient id="vs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient>'
            '<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe9d6" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
            '<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0820" stop-opacity="0"/><stop offset="1" stop-color="#0b0820" stop-opacity=".85"/></linearGradient>'
            '<style>.ms{animation:ms 14s ease-in-out infinite alternate}.ms2{animation-duration:19s;animation-direction:alternate-reverse}.wv{animation:wv 5s ease-in-out infinite alternate}'
            '@keyframes ms{to{transform:translateX(34px)}}@keyframes wv{to{transform:translateX(-14px)}}'
            '@media (prefers-reduced-motion:reduce){.ms,.wv{animation:none}}</style>')
    def ridge(base, amp, seed, step=20):
        pts = []
        for x in range(-20, 421, step):
            y = base - amp * (0.55 * math.sin(x / 47 + seed) + 0.3 * math.sin(x / 19 + seed * 2.3) + 0.15 * math.sin(x / 9 + seed * 5))
            pts.append(f'{x},{y:.0f}')
        return 'M-20 800 L' + ' L'.join(pts) + ' L420 800z'
    W = 520  # mặt hồ
    body = '<rect width="400" height="800" fill="url(#sky)"/><rect width="400" height="560" fill="url(#vs)"/>'
    # 4 lớp núi, xa nhạt → gần đậm (phối cảnh không khí)
    body += f'<path d="{ridge(360, 60, 0.4, 14)}" fill="url(#m1)" opacity=".55"/>'
    body += f'<rect class="ms" x="-40" y="340" width="480" height="70" fill="url(#mist)"/>'
    body += f'<path d="{ridge(410, 54, 2.1, 16)}" fill="url(#m2)" opacity=".8"/>'
    # chùa trên đỉnh lớp giữa
    px, py = 286, 364
    for k, (w, h) in enumerate([(30, 10), (24, 9), (18, 8)]):
        y = py - k * 14
        body += f'<path d="M{px - w} {y} Q{px} {y - 6} {px + w} {y} L{px + w - 6} {y - 4} L{px - w + 6} {y - 4}z" fill="#1a1636"/><rect x="{px - w * .55:.1f}" y="{y}" width="{w * 1.1:.1f}" height="{h}" fill="#1a1636"/>'
    body += f'<line x1="{px}" y1="{py - 42}" x2="{px}" y2="{py - 56}" stroke="#1a1636" stroke-width="2"/>'
    body += f'<rect class="ms ms2" x="-60" y="410" width="520" height="60" fill="url(#mist)"/>'
    body += f'<path d="{ridge(465, 40, 4.2, 18)}" fill="url(#m3)"/>'
    # mặt hồ + bóng núi soi ngược
    body += f'<rect y="{W}" width="400" height="{800 - W}" fill="url(#lake)"/>'
    rf = ridge(465, 40, 4.2, 18).replace('M-20 800 L', f'M-20 {W} L').replace(' L420 800z', f' L420 {W}z')
    body += f'<g transform="translate(0 {2 * W}) scale(1 -1)" opacity=".35"><path d="{rf}" fill="url(#m3)"/></g>'
    for k in range(10):
        y = W + 8 + k * k * 2.2 + k * 6
        body += f'<g class="wv"><rect x="{(k * 83) % 260 - 10}" y="{y:.0f}" width="{90 + k * 16}" height="1.6" rx=".8" fill="#fff" opacity="{.3 - k * .022:.2f}"/></g>'
    # bờ gần + rặng thông hai bên
    body += f'<path d="M-20 800 L-20 {W + 40} Q60 {W + 20} 120 {W + 70} Q150 {W + 110} 130 800z" fill="url(#m4)"/>'
    body += f'<path d="M420 800 L420 {W + 30} Q340 {W + 10} 290 {W + 80} Q260 {W + 120} 280 800z" fill="url(#m4)"/>'
    def pine(x, y, h, c):
        t = ''
        for k in range(4):
            yy = y - h * k / 4; w = h * (0.32 - k * 0.06)
            t += f'<path d="M{x - w:.1f} {yy:.1f} L{x} {yy - h * 0.42:.1f} L{x + w:.1f} {yy:.1f}z" fill="{c}"/>'
        return t + f'<rect x="{x - 2}" y="{y}" width="4" height="{h * .12:.0f}" fill="{c}"/>'
    for x, y, h in [(18, W + 48, 110), (52, W + 40, 80), (88, W + 62, 64)]:
        body += pine(x, y, h, '#1c1210')
    for x, y, h in [(384, W + 38, 118), (348, W + 34, 84), (312, W + 60, 62)]:
        body += pine(x, y, h, '#080a22')
    body += '<rect y="600" width="400" height="200" fill="url(#fade)"/>'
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
.gm-arena.sc-chain::before { background: %(river)s center / cover no-repeat, #070618; }
.gm-arena.sc-nums::before { background: %(station)s center / cover no-repeat, #061317; }
.gm-arena.sc-opp::before, .gm-arena.sc-opp::after { background: %(yinyang)s center / cover no-repeat, #0b0820; }
.gm-arena.sc-opp::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; transform: scaleX(-1); opacity: 0; transition: opacity 1.6s ease-in-out; }
.gm-arena.sc-opp.flip::after { opacity: 1; }
.gm-arena.sc-rad::before { background: repeating-linear-gradient(180deg, transparent 0 92px, rgba(245, 194, 76, .16) 92px 94px, rgba(0, 0, 0, .35) 94px 100px), linear-gradient(180deg, #231a2e, #140f22); }
.gm-arena.sc-rad::after { content: "氵 木 口 扌 艹 心 亻 言 糹 日 月 土 宀 辶 金 火"; position: absolute; inset: 12px; z-index: -1; font-family: var(--zh); font-size: var(--zh-l); line-height: 2.1; letter-spacing: 12px; color: rgba(245, 194, 76, .07); overflow: hidden; pointer-events: none; text-align: center; }
.gm-arena.sc-taipei::before { background: %(skyline)s bottom center / 100%% auto no-repeat, radial-gradient(60%% 40%% at 70%% 15%%, rgba(255, 220, 150, .12), transparent 70%%), linear-gradient(180deg, #1c1442 0%%, #2b1145 60%%, #3a1d3f 100%%); }
""" % {'waves': uri(waves()), 'bricks': uri(bricks()), 'clouds': uri(clouds()), 'ripples': uri(ripples()), 'mizige': uri(mizige()), 'skyline': uri(skyline()), 'shelves': uri(shelves()), 'chalk': uri(chalk()), 'river': uri(river()), 'station': uri(station()), 'yinyang': uri(yinyang())}
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
open(os.path.join(root, 'games/scenes.css'), 'w', encoding='utf-8').write(css)
print('scenes.css', len(css), 'byte')
