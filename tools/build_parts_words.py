"""Từ vựng làm đề cho 拼 Ghép chữ (trò 部 Ghép bộ thủ): ghi trường w vào từng chữ của games/data/bujian.json.
w = [[từ, âm của chữ cần ghép trong từ, pinyin cả từ, nghĩa], …], nhiều nhất 4 từ, từ dễ trước.
Đề hiện âm của chữ cần ghép, các chữ còn lại của từ hiện chữ Hán: 朋友 → péng 友.
Nguồn: games.json (TBCL cấp 1–4), words-c.json (cấp 5–7), rồi bảng TAY do Claude soạn cho chữ chưa có từ.
Chữ không có từ nào (喂) thì web hỏi bằng pinyin và nghĩa của riêng chữ đó.
Chạy SAU build_bujian.py, build_games.py: python3 -I tools/build_parts_words.py"""
import json, os, re, sys, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mien_nam import doi  # noqa: E402

# từ | pinyin (cách từng âm) | nghĩa
TAY = """
好吧|hǎo ba|được thôi
是嗎|shì ma|vậy hả?
你呢|nǐ ne|còn bạn thì sao?
是啊|shì a|đúng vậy đó
她們|tā men|các cô ấy, họ (toàn nữ)
誰的|shéi de|của ai
送給|sòng gěi|tặng cho
很多|hěn duō|rất nhiều
貓咪|māo mī|mèo con (gọi cưng)
都是|dōu shì|đều là
炒飯|chǎo fàn|cơm chiên
您好|nín hǎo|kính chào ông, bà
老爸|lǎo bà|ba (gọi thân mật)
飯碗|fàn wǎn|chén ăn cơm
豬肉|zhū ròu|thịt heo
爺爺|yé ye|ông nội, ông
來呀|lái ya|tới đây đi!
好啦|hǎo la|được rồi mà
手錶|shǒu biǎo|đồng hồ đeo tay
炸雞|zhá jī|gà rán
葡萄|pú táo|nho, trái nho
大嫂|dà sǎo|chị dâu (vợ anh cả)
娃娃車|wá wa chē|xe đẩy em bé
妳們|nǐ men|các bạn (toàn nữ)
它們|tā men|chúng nó (đồ vật)
臭豆腐|chòu dòu fu|đậu hũ thúi
鹹魚|xián yú|cá mặn
蝴蝶|hú dié|con bướm
傍晚|bàng wǎn|chiều tối
踩到|cǎi dào|đạp trúng
跌倒|diē dǎo|té ngã
盯著|dīng zhe|nhìn chằm chằm
削皮|xuē pí|gọt vỏ
使勁|shǐ jìn|ráng sức
磅秤|bàng chèng|cái cân
捶背|chuí bèi|đấm lưng
水缸|shuǐ gāng|lu nước
魚鉤|yú gōu|lưỡi câu
扒開|bā kāi|vạch ra, bới ra
彬彬有禮|bīn bīn yǒu lǐ|lịch sự, nhã nhặn
彩虹|cǎi hóng|cầu vồng
帳棚|zhàng péng|cái lều
紗布|shā bù|băng gạc
"""
# âm chuẩn Đài Loan của chữ trong từ khác âm ghi ở bujian.json: đề theo âm của từ
DL = {'期': 'qí', '息': 'xí', '識': 'shì', '究': 'jiù', '髮': 'fǎ', '熟': 'shóu', '垃': 'lè', '圾': 'sè', '括': 'guā', '叔': 'shú'}
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rd = lambda p: json.load(open(os.path.join(root, 'games/data', p), encoding='utf-8'))
TONE = {'\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4}


def plain(s):  # bỏ dấu thanh, giữ ü
    return unicodedata.normalize('NFC', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c not in TONE))


def tone(s):
    return next((TONE[c] for c in unicodedata.normalize('NFD', s) if c in TONE), 5)


data, GA, WC = rd('bujian.json'), rd('games.json')['tones'], rd('words-c.json')['tones']
SYL = {plain(w[1]) for w in GA + WC if len(w[0]) == 1} | {plain(c['py']) for c in data['chars']}
SYL |= set('er sou sen zeng fou run mie rui nüe qia sang ang cen dou jiong cuan weng me le min nin mei men xi shen ren ou huan su zen ne ma ga la kua za'.split())


def split(py, digits):
    """pinyin liền → từng âm, khớp với dãy số thanh của từ; không chắc chắn một cách tách thì trả về None"""
    res = []

    def go(at, acc):
        if len(acc) == len(digits):
            if at == len(py): res.append(acc)
            return
        j = at
        while j < len(py) and py[j] in " '’-": j += 1
        for k in range(1, 7):
            x = py[j:j + k]
            # âm bắt đầu bằng a, e, o đứng giữa từ phải có dấu ' hoặc khoảng trắng ở trước
            if len(x) == k and plain(x) in SYL and str(tone(x)) == digits[len(acc)] and not (acc and j == at and plain(x)[0] in 'aeo'):
                go(j + k, acc + [x])
    go(0, [])
    return res[0] if len(res) == 1 else None


words, bad = [], []
for hz, py, tn, lv, vi in GA + WC:
    if len(hz) < 2 or not re.fullmatch('[\u4e00-\u9fff]+', hz): continue
    s = split(py, tn) if len(tn) == len(hz) else None
    if s: words.append((hz, s, py, lv, vi, 0))
    else: bad.append(hz + ' ' + py)
for line in TAY.strip().splitlines():
    hz, py, vi = line.split('|'); s = py.split()
    assert len(s) == len(hz), line
    words.append((hz, s, ''.join(("'" if i and plain(x)[0] in 'aeo' else '') + x for i, x in enumerate(s)), 0, vi, 1))

miss = []
for c in data['chars']:
    got = {}
    for tay in (0, 1):
        for hz, s, py, lv, vi, t in words:
            if t != tay or c['hz'] not in hz or hz in got: continue
            # chữ xuất hiện hai lần (爸爸) thì phần còn lại lộ đáp án: chỉ nhận ở bảng TAY, web hiện pinyin cả hai chỗ
            if hz.count(c['hz']) > 1 and not t: continue
            am = s[hz.index(c['hz'])].lower()
            if am != c['py'].lower() and am != DL.get(c['hz']): continue   # âm trong từ phải đúng âm đã dạy của chữ
            got[hz] = (lv, len(hz), len(got), [hz, am, py, vi])
        if got: break   # có từ trong kho thì khỏi dùng bảng TAY
    ws = sorted(got.values())
    c['w'] = [g[3] for g in ws if g[0] <= max(c['lv'], ws[0][0]) + 1][:4]
    if not c['w']: miss.append(c)
with open(os.path.join(root, 'games/data/bujian.json'), 'w', encoding='utf-8') as f:
    json.dump(doi(data), f, ensure_ascii=False, separators=(',', ':'))
print(len(data['chars']) - len(miss), 'chữ có từ; chưa tách được pinyin:', len(bad), bad)
print('thiếu', len(miss), ' '.join(f"{c['hz']}{c['py']}" for c in miss))
