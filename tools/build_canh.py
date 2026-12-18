"""Sinh games/data/canh.json cho trò 景 Khung cảnh (v4.7.0).
Mỗi cảnh là một bức tranh SVG tự vẽ (khung 360×440). Mỗi đồ vật là một nhóm <g data-o="id"> chạm được.
Đồ vật có chữ Hán, pinyin (cách đọc Đài Loan, viết biến điệu 一/不 như các trò khác), nghĩa,
và các câu hợp với cảnh đó (ai nói, chữ, pinyin, nghĩa). Cùng một từ ở cảnh khác sẽ có câu khác.
Cấp từ lấy từ data/tbcl.json (từ ngoài TBCL để cấp 0 = "ngoài danh sách").
Chạy: python3 -I tools/build_canh.py"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TB = {w[1]: w[3] for w in json.load(open(os.path.join(ROOT, 'data/tbcl.json'), encoding='utf-8'))['words']}

W, H = 360, 440

# ---------- nét vẽ dùng chung ----------
def rect(x, y, w, h, fill, rx=0, extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" {extra}/>'

def poly(pts, fill, extra=''):
    return f'<polygon points="{" ".join(f"{a},{b}" for a, b in pts)}" fill="{fill}" {extra}/>'

def box(x, y, w, h, d, front, top, side, rx=0):
    """Khối giả 3D: mặt trước + mặt trên + mặt bên phải (chiều sâu d lệch lên phải)."""
    dx, dy = d * .6, -d * .5
    return (poly([(x, y), (x + dx, y + dy), (x + w + dx, y + dy), (x + w, y)], top)
            + poly([(x + w, y), (x + w + dx, y + dy), (x + w + dx, y + h + dy), (x + w, y + h)], side)
            + rect(x, y, w, h, front, rx))

def obj(oid, body):
    return f'<g class="cj-o" data-o="{oid}">{body}</g>'

def shadow(cx, cy, rx, ry=6):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#000" fill-opacity=".18"/>'

def person(cx, top, shirt, hair='#2a1c14', skin='#f1c9a5', apron=None, cap=None):
    """Người đứng sau quầy (chỉ thấy nửa trên)."""
    s = rect(cx - 30, top + 52, 60, 80, shirt, 18)
    if apron:
        s += rect(cx - 20, top + 62, 40, 70, apron, 6)
    s += rect(cx - 7, top + 40, 14, 14, skin)
    s += f'<circle cx="{cx}" cy="{top + 24}" r="22" fill="{skin}"/>'
    s += f'<path d="M{cx - 23} {top + 22}c0-16 10-24 23-24s23 8 23 24c-6-8-14-10-23-10s-17 2-23 10z" fill="{hair}"/>'
    if cap:
        s += f'<path d="M{cx - 24} {top + 14}c2-14 12-20 24-20s22 6 24 20z" fill="{cap}"/>' + rect(cx - 2, top + 8, 34, 6, cap, 3)
    s += f'<circle cx="{cx - 8}" cy="{top + 26}" r="2.4" fill="#2a1c14"/><circle cx="{cx + 8}" cy="{top + 26}" r="2.4" fill="#2a1c14"/>'
    s += f'<path d="M{cx - 7} {top + 35}q7 6 14 0" fill="none" stroke="#a3533d" stroke-width="2.2" stroke-linecap="round"/>'
    return s

def bottle(x, y, h, c, cap='#e9e9e9', w=10):
    return rect(x, y + 8, w, h - 8, c, 3) + rect(x + w * .25, y, w * .5, 9, cap, 1.5) + rect(x + 1.5, y + h * .45, w - 3, h * .22, '#fff', 1, 'fill-opacity=".55"')

# ---------- cảnh 1 · 便利商店 cửa hàng tiện lợi ----------
def store_svg():
    s = ''
    # trần, tường, sàn
    s += rect(0, 0, W, 44, '#2c3446')
    for x in (30, 150, 270):
        s += rect(x, 14, 70, 10, '#fffbe6', 4) + rect(x - 6, 24, 82, 18, '#fffbe6', 0, 'fill-opacity=".10"')
    s += rect(0, 44, W, 236, '#f3ede0')
    s += rect(0, 44, W, 20, '#3a6f9e') + rect(0, 64, W, 3, '#f2c94c')
    s += poly([(0, 280), (W, 280), (W, H), (0, H)], '#d9d2c3')
    for i in range(1, 6):
        y = 280 + i * i * 5.6
        s += f'<line x1="0" y1="{y:.0f}" x2="{W}" y2="{y:.0f}" stroke="#c4bba9" stroke-width="1.2"/>'
    for i in range(-6, 13):
        x0 = 180 + i * 30
        s += f'<line x1="{x0}" y1="280" x2="{180 + (x0 - 180) * 2.4:.0f}" y2="{H}" stroke="#c4bba9" stroke-width="1.2"/>'
    # tủ lạnh 冰箱 (trái)
    f = box(6, 84, 104, 206, 14, '#8f99a8', '#b8c0cc', '#6c7584', 4)
    f += rect(14, 92, 88, 188, '#bfe3f5', 3)
    for i, row in enumerate([['#e5533d', '#2f9e6e', '#e5533d', '#f2b632', '#2f9e6e'], ['#ffffff', '#9fd1ec', '#ffffff', '#9fd1ec', '#ffffff'], ['#7b4a2c', '#f2b632', '#7b4a2c', '#f2b632', '#7b4a2c'], ['#3d7fd1', '#3d7fd1', '#e88bb0', '#3d7fd1', '#e88bb0']]):
        y = 100 + i * 45
        f += rect(14, y + 38, 88, 4, '#8f99a8')
        for k, c in enumerate(row):
            f += bottle(19 + k * 17, y + 6, 32, c, w=11)
    f += rect(56, 92, 3, 188, '#8f99a8') + rect(48, 170, 4, 30, '#dfe5ec', 2) + rect(62, 170, 4, 30, '#dfe5ec', 2)
    f += '<path d="M18 96l22 0-30 60z" fill="#fff" fill-opacity=".28"/>'
    s += obj('bingxiang', f)
    # kệ tạp chí 雜誌 (tường giữa)
    m = rect(124, 86, 96, 74, '#c9a36b', 3) + rect(124, 120, 96, 4, '#9c7a48') + rect(124, 156, 96, 4, '#9c7a48')
    for k, c in enumerate(['#e5533d', '#3d7fd1', '#f2b632', '#2f9e6e', '#e88bb0']):
        m += rect(128 + k * 18, 90 + (k % 2) * 2, 16, 30, c, 1.5) + rect(131 + k * 18, 96 + (k % 2) * 2, 10, 3, '#fff', 0, 'fill-opacity=".8"')
    for k, c in enumerate(['#7d5ba6', '#f08a3a', '#3fa7a0', '#d94f6b', '#4b6cb7']):
        m += rect(128 + k * 18, 126 + (k % 2) * 2, 16, 30, c, 1.5) + rect(131 + k * 18, 140 + (k % 2) * 2, 10, 3, '#fff', 0, 'fill-opacity=".8"')
    s += obj('zazhi', m)
    # tủ mát mở bán 便當 (dưới kệ tạp chí)
    b = box(122, 196, 100, 82, 10, '#5d7b8f', '#8fb0c2', '#46606f', 3)
    b += rect(128, 202, 88, 30, '#dff1f7', 2)
    for k in range(3):
        x = 131 + k * 28
        b += rect(x, 210, 25, 18, '#2a2a2a', 2) + rect(x + 2, 212, 12, 14, '#fbf8ef', 2) + f'<ellipse cx="{x + 19}" cy="216" rx="4" ry="3" fill="#b8642e"/>' + rect(x + 15, 221, 8, 4, '#6cbf5a', 1.5)
    b += rect(128, 240, 88, 4, '#46606f')
    s += obj('biandang', b)
    # quầy sau: máy pha cà phê 咖啡機 + lò vi sóng 微波爐
    s += box(232, 156, 124, 124, 10, '#a9825a', '#c79f74', '#8a6844')
    c = box(240, 92, 44, 64, 8, '#3a3a3a', '#585858', '#262626', 4)
    c += rect(246, 100, 32, 16, '#8fd3ff', 2) + rect(250, 126, 24, 8, '#1a1a1a', 2) + rect(254, 140, 16, 14, '#ffffff', 2) + rect(256, 143, 12, 3, '#7b4a2c')
    s += obj('kafeiji', c)
    w = box(292, 112, 56, 42, 8, '#e8e8e8', '#ffffff', '#c2c2c2', 3)
    w += rect(297, 117, 34, 32, '#3a3f45', 2) + rect(336, 118, 8, 6, '#2f9e6e', 1) + rect(336, 128, 8, 4, '#9aa0a6', 1) + rect(336, 135, 8, 4, '#9aa0a6', 1)
    s += obj('weibolu', w)
    # nhân viên 店員
    s += obj('dianyuan', person(262, 168, '#ffffff', apron='#3a6f9e', cap='#3a6f9e'))
    # máy rút tiền 提款機 (giữa, trước tủ mát)
    a = shadow(150, 384, 30) + box(122, 270, 54, 112, 10, '#4a5a6e', '#6f8197', '#36434f', 4)
    a += rect(128, 278, 42, 30, '#9fe0d0', 2) + rect(132, 284, 26, 3, '#2f6e60') + rect(132, 291, 18, 3, '#2f6e60')
    a += rect(130, 316, 38, 6, '#1f2630', 2) + ''.join(rect(132 + (k % 3) * 12, 328 + (k // 3) * 9, 9, 6, '#dfe5ec', 1.5) for k in range(9)) + rect(134, 360, 30, 4, '#1f2630', 2)
    s += obj('tikuanji', a)
    # thùng ô 雨傘 (trái trước)
    u = shadow(40, 410, 26)
    for x, col in ((26, '#e5533d'), (38, '#3d7fd1'), (50, '#f2b632')):
        u += f'<path d="M{x} 330c-8 6-9 18-6 34h12c3-16 2-28-6-34z" fill="{col}"/>' + rect(x - 1, 318, 2, 14, '#5a5a5a') + f'<path d="M{x - 1} 318q0-6 5-6" fill="none" stroke="#5a5a5a" stroke-width="2"/>'
    u += box(18, 358, 44, 50, 8, '#7f8c99', '#a2adb8', '#64707c', 3)
    s += obj('yusan', u)
    # thùng rác 垃圾桶
    t = shadow(92, 414, 22) + box(72, 360, 40, 52, 8, '#2f9e6e', '#4fbf8c', '#23795a', 4) + rect(80, 368, 24, 6, '#1d5c43', 3)
    t += f'<path d="M86 384l4 8 4-8m-8 10h8" fill="none" stroke="#fff" stroke-width="2" stroke-opacity=".8"/>'
    s += obj('lesetong', t)
    # quầy tính tiền (mặt trước)
    s += box(186, 300, 174, 80, 14, '#c98d5a', '#efe6d4', '#a06c40')
    s += rect(186, 300, 174, 8, '#3a6f9e') + ''.join(rect(196 + k * 42, 318, 32, 52, '#b67d4c', 3) for k in range(4))
    # máy tính tiền 收銀機 + hóa đơn 發票
    r = box(300, 262, 54, 36, 8, '#3a3f45', '#585f67', '#262a2f', 3) + rect(306, 268, 30, 14, '#7ff0b4', 2) + rect(309, 272, 20, 3, '#1c5b3c')
    r += box(310, 242, 26, 20, 4, '#5a6068', '#767d86', '#40454b', 2)
    s += obj('shouyinji', r)
    p = f'<path d="M316 216h16v26h-16z" fill="#ffffff"/><path d="M316 216l3-3 3 3 3-3 3 3 3-3 1 3" fill="#ffffff"/>' + ''.join(rect(318, 222 + k * 5, 12 - (k % 2) * 4, 1.6, '#8a8a8a') for k in range(4))
    s += obj('fapiao', p)
    # nồi trứng trà 茶葉蛋
    e = f'<ellipse cx="208" cy="298" rx="22" ry="6" fill="#2a2a2a"/>' + rect(186, 270, 44, 28, '#4a4a4a', 4) + f'<ellipse cx="208" cy="270" rx="22" ry="7" fill="#5b3a22"/>'
    for ex, ey in ((198, 268), (210, 266), (219, 270), (204, 272)):
        e += f'<ellipse cx="{ex}" cy="{ey}" rx="6" ry="4.5" fill="#a0643a"/><path d="M{ex - 4} {ey}l3-2 2 2 3-2" fill="none" stroke="#5b3a22" stroke-width=".8"/>'
    e += '<path d="M200 258c-2-6 3-8 1-14M212 256c-2-6 3-8 1-14" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>'
    s += obj('chayedan', e)
    # chai nước khoáng 礦泉水
    s += obj('kuangquanshui', bottle(240, 252, 46, '#cde9f7', '#3d7fd1', 14) + rect(242, 270, 10, 8, '#3d7fd1', 1))
    # túi 袋子
    g = f'<path d="M262 260h30l3 38h-36z" fill="#f7f7f2" stroke="#d0cfc6"/><path d="M268 260c0-12 18-12 18 0" fill="none" stroke="#d0cfc6" stroke-width="3"/>' + rect(270, 274, 14, 10, '#2f9e6e', 2)
    s += obj('daizi', g)
    return f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="便利商店">{s}</svg>'

L = lambda who, zh, py, vi: {'who': who, 'zh': zh, 'py': py, 'vi': vi}
YOU, CLERK = 'Bạn', '店員'

STORE = {
    'id': 'store', 'zh': '便利商店', 'py': 'biànlì shāngdiàn', 'vi': 'Cửa hàng tiện lợi', 'place': '店',
    'intro': 'Ghé cửa hàng tiện lợi ở Đài Bắc: mua đồ ăn, hâm nóng cơm hộp, trả tiền, lấy hóa đơn.',
    'svg': store_svg(),
    'objs': [
        {'id': 'bingxiang', 'hz': '冰箱', 'py': 'bīngxiāng', 'vi': 'tủ lạnh, tủ mát', 'lines': [
            L(CLERK, '飲料都在冰箱裡，您自己拿。', 'Yǐnliào dōu zài bīngxiāng lǐ, nín zìjǐ ná.', 'Đồ uống đều ở trong tủ mát, anh/chị tự lấy nhé.'),
            L(YOU, '冰箱裡的牛奶是今天的嗎？', 'Bīngxiāng lǐ de niúnǎi shì jīntiān de ma?', 'Sữa trong tủ mát là sữa hôm nay à?')]},
        {'id': 'zazhi', 'hz': '雜誌', 'py': 'zázhì', 'vi': 'tạp chí', 'lines': [
            L(YOU, '這本雜誌是這個月的嗎？', 'Zhè běn zázhì shì zhège yuè de ma?', 'Cuốn tạp chí này là số tháng này à?'),
            L(CLERK, '雜誌不能拆開看喔。', 'Zázhì bù néng chāikāi kàn o.', 'Tạp chí không được bóc ra xem đâu nhé.')]},
        {'id': 'biandang', 'hz': '便當', 'py': 'biàndāng', 'vi': 'cơm hộp', 'lines': [
            L(CLERK, '便當要加熱嗎？', 'Biàndāng yào jiārè ma?', 'Cơm hộp có cần hâm nóng không?'),
            L(YOU, '我要這個雞腿便當。', 'Wǒ yào zhège jītuǐ biàndāng.', 'Cho tôi hộp cơm đùi gà này.')]},
        {'id': 'kafeiji', 'hz': '咖啡機', 'py': 'kāfēijī', 'vi': 'máy pha cà phê', 'lines': [
            L(CLERK, '咖啡機在洗，要等五分鐘。', 'Kāfēijī zài xǐ, yào děng wǔ fēnzhōng.', 'Máy pha cà phê đang được rửa, phải đợi năm phút.'),
            L(YOU, '我要一杯大杯熱拿鐵。', 'Wǒ yào yì bēi dà bēi rè nátiě.', 'Cho tôi một ly latte nóng cỡ lớn.')]},
        {'id': 'weibolu', 'hz': '微波爐', 'py': 'wéibōlú', 'vi': 'lò vi sóng', 'lines': [
            L(CLERK, '微波爐在那邊，您可以自己熱。', 'Wéibōlú zài nàbiān, nín kěyǐ zìjǐ rè.', 'Lò vi sóng ở đằng kia, anh/chị có thể tự hâm.'),
            L(YOU, '這個要用微波爐熱幾分鐘？', 'Zhège yào yòng wéibōlú rè jǐ fēnzhōng?', 'Món này phải hâm lò vi sóng mấy phút?')]},
        {'id': 'dianyuan', 'hz': '店員', 'py': 'diànyuán', 'vi': 'nhân viên cửa hàng', 'lines': [
            L(CLERK, '歡迎光臨！', 'Huānyíng guānglín!', 'Xin chào quý khách! (câu chào khi khách bước vào)'),
            L(YOU, '不好意思，我想問一下店員，這裡有賣電池嗎？', 'Bù hǎoyìsi, wǒ xiǎng wèn yíxià diànyuán, zhèlǐ yǒu mài diànchí ma?', 'Xin lỗi, cho tôi hỏi nhân viên một chút, ở đây có bán pin không?')]},
        {'id': 'shouyinji', 'hz': '收銀機', 'py': 'shōuyínjī', 'vi': 'máy tính tiền', 'lines': [
            L(CLERK, '一共一百二十五元。', 'Yígòng yìbǎi èrshíwǔ yuán.', 'Tổng cộng một trăm hai mươi lăm đồng.'),
            L(CLERK, '這台收銀機壞了，請到旁邊結帳。', 'Zhè tái shōuyínjī huài le, qǐng dào pángbiān jiézhàng.', 'Máy tính tiền này hỏng rồi, mời qua bên cạnh thanh toán.')]},
        {'id': 'fapiao', 'hz': '發票', 'py': 'fāpiào', 'vi': 'hóa đơn', 'lines': [
            L(CLERK, '發票要存載具嗎？', 'Fāpiào yào cún zàijù ma?', 'Hóa đơn có lưu vào mã hóa đơn điện tử (載具) không?'),
            L(YOU, '發票不用了，謝謝。', 'Fāpiào búyòng le, xièxie.', 'Hóa đơn thì thôi, cảm ơn.')]},
        {'id': 'chayedan', 'hz': '茶葉蛋', 'py': 'cháyèdàn', 'vi': 'trứng luộc trà', 'lines': [
            L(YOU, '茶葉蛋一顆多少錢？', 'Cháyèdàn yì kē duōshǎo qián?', 'Trứng trà bao nhiêu tiền một quả?'),
            L(YOU, '我要兩顆茶葉蛋。', 'Wǒ yào liǎng kē cháyèdàn.', 'Cho tôi hai quả trứng trà.')]},
        {'id': 'kuangquanshui', 'hz': '礦泉水', 'py': 'kuàngquánshuǐ', 'vi': 'nước khoáng', 'lines': [
            L(YOU, '有沒有冰的礦泉水？', 'Yǒu méiyǒu bīng de kuàngquánshuǐ?', 'Có nước khoáng lạnh không?'),
            L(YOU, '我只買一瓶礦泉水。', 'Wǒ zhǐ mǎi yì píng kuàngquánshuǐ.', 'Tôi chỉ mua một chai nước khoáng.')]},
        {'id': 'daizi', 'hz': '袋子', 'py': 'dàizi', 'vi': 'túi', 'lines': [
            L(CLERK, '需要袋子嗎？', 'Xūyào dàizi ma?', 'Có cần túi không?'),
            L(YOU, '不用袋子，我自己有。', 'Búyòng dàizi, wǒ zìjǐ yǒu.', 'Không cần túi, tôi có túi rồi.')]},
        {'id': 'tikuanji', 'hz': '提款機', 'py': 'tíkuǎnjī', 'vi': 'máy rút tiền (ATM)', 'lines': [
            L(YOU, '請問這裡有提款機嗎？', 'Qǐngwèn zhèlǐ yǒu tíkuǎnjī ma?', 'Cho hỏi ở đây có máy rút tiền không?'),
            L(YOU, '我先去提款機領錢。', 'Wǒ xiān qù tíkuǎnjī lǐng qián.', 'Tôi ra máy ATM rút tiền trước đã.')]},
        {'id': 'yusan', 'hz': '雨傘', 'py': 'yǔsǎn', 'vi': 'ô, dù', 'lines': [
            L(YOU, '外面下雨了，我想買一把雨傘。', 'Wàimiàn xià yǔ le, wǒ xiǎng mǎi yì bǎ yǔsǎn.', 'Ngoài trời mưa rồi, tôi muốn mua một cái ô.'),
            L(CLERK, '雨傘可以放在門口。', 'Yǔsǎn kěyǐ fàng zài ménkǒu.', 'Ô có thể để ở cửa.')]},
        {'id': 'lesetong', 'hz': '垃圾桶', 'py': 'lèsètǒng', 'vi': 'thùng rác', 'lines': [
            L(YOU, '請問垃圾桶在哪裡？', 'Qǐngwèn lèsètǒng zài nǎlǐ?', 'Cho hỏi thùng rác ở đâu?'),
            L(CLERK, '垃圾桶要分類，瓶子丟這邊。', 'Lèsètǒng yào fēnlèi, píngzi diū zhèbiān.', 'Thùng rác có phân loại, chai thì bỏ bên này.')]},
    ]}

SCENES = [STORE]

def main():
    out = []
    for sc in SCENES:
        for o in sc['objs']:
            o['lv'] = TB.get(o['hz'], 0)
            assert any(o['hz'] in l['zh'] for l in o['lines']), o['hz']
        out.append(sc)
    path = os.path.join(ROOT, 'games/data/canh.json')
    with open(path, 'w', encoding='utf-8') as f:
        json.dump({'note': 'Sinh bởi tools/build_canh.py. Tranh tự vẽ; câu do Claude soạn.', 'scenes': out}, f, ensure_ascii=False, separators=(',', ':'))
    print(path, os.path.getsize(path), 'bytes,', sum(len(s['objs']) for s in out), 'đồ vật')

if __name__ == '__main__':
    main()
