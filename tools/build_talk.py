#!/usr/bin/env python3
"""Sinh games/data/talk.json cho trò 話 Giao tiếp từ tools/talk/t*.py (Claude soạn).
Pinyin tự sinh bằng pypinyin (pip install pypinyin), sửa thanh nhẹ và biến điệu 一 / 不;
dòng nào cần sửa tay thì viết "中文=nghĩa=pinyin". Chạy: python3 -I tools/build_talk.py"""
import json, os, re, sys, glob, importlib
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, 'talk'))
from pypinyin import pinyin, Style
import talk_lib

THEMES = [['eat', '吃', 'Ăn uống'], ['shop', '買', 'Mua sắm'], ['move', '行', 'Đi lại'], ['home', '住', 'Nhà ở'],
          ['school', '學', 'Trường học'], ['work', '工', 'Công việc'], ['health', '醫', 'Sức khỏe'], ['bank', '郵', 'Ngân hàng, bưu điện'],
          ['travel', '旅', 'Du lịch'], ['friend', '友', 'Bạn bè'], ['phone', '網', 'Điện thoại, mạng'], ['help', '警', 'Gặp sự cố']]

NEUTRAL = set('們嗎吧呢的了啊喔呀嘛囉')
TONE = {'ā': 1, 'á': 2, 'ǎ': 3, 'à': 4, 'ē': 1, 'é': 2, 'ě': 3, 'è': 4, 'ī': 1, 'í': 2, 'ǐ': 3, 'ì': 4,
        'ō': 1, 'ó': 2, 'ǒ': 3, 'ò': 4, 'ū': 1, 'ú': 2, 'ǔ': 3, 'ù': 4, 'ǖ': 1, 'ǘ': 2, 'ǚ': 3, 'ǜ': 4}
PLAIN = str.maketrans('āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ', 'aaaaeeeeiiiioooouuuuüüüü')
def tone(s): return next((TONE[c] for c in s if c in TONE), 5)
def plain(s): return s.translate(PLAIN)
def mark(s, t):
    if t == 5: return plain(s)
    base = plain(s)
    marks = {'a': 'āáǎà', 'e': 'ēéěè', 'i': 'īíǐì', 'o': 'ōóǒò', 'u': 'ūúǔù', 'ü': 'ǖǘǚǜ'}
    for v in ('a', 'e'):
        if v in base: i = base.index(v); return base[:i] + marks[v][t - 1] + base[i + 1:]
    if 'ou' in base: i = base.index('o'); return base[:i] + marks['o'][t - 1] + base[i + 1:]
    i = max(base.rfind(v) for v in 'iouü')
    return base[:i] + marks[base[i]][t - 1] + base[i + 1:]

FIX = {'睡覺': 'shuì jiào', '銀行': 'yín háng', '長的': 'cháng de', '處理': 'chǔ lǐ', '得到': 'dé dào', '記得': 'jì de', '覺得': 'jué de',
       '東西': 'dōng xi', '乾杯': 'gān bēi', '乾淨': 'gān jìng', '得知': 'dé zhī', '得跟': 'děi gēn', '不得不': 'bù dé bù', '跟著': 'gēn zhe', '壓著': 'yā zhe', '市長': 'shì zhǎng', '長期': 'cháng qī', '延長': 'yán cháng', '全部還我': 'quán bù huán wǒ', '還給您': 'huán gěi nín', '還本': 'huán běn', '攤還': 'tān huán', '還完': 'huán wán', '不用還': 'bú yòng huán', '一萬一': 'yí wàn yī', '一萬零一': 'yí wàn líng yī', '為由': 'wéi yóu', '此為': 'cǐ wéi', '延長為': 'yán cháng wéi', '成為': 'chéng wéi', '以為繼': 'yǐ wéi jì', '認為': 'rèn wéi', '分析': 'fēn xī', '重入國': 'chóng rù guó', '盡興': 'jìn xìng', '調整': 'tiáo zhěng', '調幅': 'tiáo fú', '調漲': 'tiáo zhǎng', '調薪': 'tiáo xīn', '調一': 'tiáo yí', '調多少': 'tiáo duō shǎo', '調百': 'tiáo bǎi', '阮先生': 'Ruǎn xiān shēng', '阿明': 'Ā Míng'}  # v5.14.0: thêm từ đa âm gặp ở cảnh cấp C

def py(zh):
    chars = list(zh)
    syl = [p[0] for p in pinyin(zh, style=Style.TONE, errors=lambda x: list(x), strict=False)]
    for i, c in enumerate(chars):
        if c == '得' and zh[i:i + 2] != '得到': syl[i] = 'de'
    for w, r in FIX.items():
        for m in re.finditer(w, zh):
            syl[m.start():m.start() + len(w)] = r.split()
    # pinyin() trả về từng chữ Hán; ký tự khác trả về từng ký tự
    out = []
    for i, (c, s) in enumerate(zip(chars, syl)):
        if not re.match(r'[\u4e00-\u9fff]', c): out.append(c); continue
        nx = syl[i + 1] if i + 1 < len(syl) and re.match(r'[\u4e00-\u9fff]', chars[i + 1]) else None
        prev = chars[i - 1] if i else ''
        if c in NEUTRAL and not (c == '了' and nx and plain(nx) == 'jie'): s = plain(s if c != '了' else 'le')
        elif c == '個' and prev and (prev in '一兩三四五六七八九十幾這那每哪半整' or prev.isdigit()): s = 'ge'
        elif c == '子' and prev and re.match(r'[\u4e00-\u9fff]', prev) and prev not in '孩男女電種': s = 'zi'
        elif c == '一':
            if prev == '零' or (prev == '萬' and zh[i + 1:i + 2] not in '千百'): s = 'yī'   # 萬一 wàn yī, 一萬一 yí wàn yī, 零一 líng yī
            elif nx and not (prev and prev in '第十'):
                s = 'yí' if tone(nx) == 4 else 'yì'
            else: s = 'yī'
        elif c == '不' and nx and tone(nx) == 4: s = 'bú'
        elif c == prev and c in '謝媽爸哥姊弟妹看試想聽': s = plain(s)   # 謝謝 xièxie
        out.append(s)
    # ghép: chữ Hán cách nhau một khoảng, dấu câu dính vào chữ trước
    txt = ''
    for i, (c, s) in enumerate(zip(chars, out)):
        han = re.match(r'[\u4e00-\u9fff]', c)
        if han: txt += (' ' if txt and not txt.endswith(' ') else '') + s
        elif c in '，。？！、：；…（）「」': txt += {'，': ',', '。': '.', '？': '?', '！': '!', '、': ',', '：': ':', '；': ';', '…': '…', '（': ' (', '）': ')', '「': ' "', '」': '"'}[c] + ('' if c in '（「' else '')
        else: txt += c if not (txt and re.match(r'[\u4e00-\u9fff]', chars[i - 1])) else ' ' + c
    txt = re.sub(r'\s+', ' ', txt).strip()
    txt = re.sub(r'([,.?!:;])(?=[A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü0-9])', r'\1 ', txt)
    txt = re.sub(r'([.?!] )([a-zāáǎàēéěèīíǐìōóǒòūúǔùü])', lambda m: m.group(1) + m.group(2).upper(), txt)
    txt = txt.replace('ruǎn míng', 'Ruǎn Míng')   # tên riêng
    return txt[:1].upper() + txt[1:]

def line(s, why=None):
    p = s.split('=')
    zh, vi = p[0].strip(), p[1].strip()
    r = [zh, p[2].strip() if len(p) > 2 else py(zh), vi]
    if why is not None: r.append(why)
    return r

for f in sorted(glob.glob(os.path.join(HERE, 'talk', 't*.py'))):
    importlib.import_module(os.path.basename(f)[:-3])
ids = set(); out = []
for s in talk_lib.SITS:
    assert s['id'] not in ids, s['id']; ids.add(s['id'])
    assert s['th'] in [t[0] for t in THEMES], s['th']
    assert s['lv'] in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'C2+'), s['lv']
    turns = []
    for t in s['turns']:
        assert t['n'] and t['o'] and len(t['x']) >= 2, (s['id'], t)
        turns.append(dict(n=[line(x) for x in t['n']], o=[line(x) for x in t['o']], x=[line(a, b) for a, b in t['x']], tip=t['tip']))
    out.append(dict(id=s['id'], th=s['th'], lv=s['lv'], pl=s['pl'], zh=s['zh'], vi=s['vi'], who=s['who'], ctx=s['ctx'], turns=turns))
dst = os.path.join(HERE, '..', 'games', 'data', 'talk.json')
json.dump(dict(themes=THEMES, sits=out), open(dst, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'cảnh,', sum(len(s['turns']) for s in out), 'lượt →', os.path.relpath(dst))
