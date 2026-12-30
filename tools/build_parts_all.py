"""Đưa từ vựng TOCFL mọi cấp (A1–C2+) vào trò 部 Ghép bộ thủ (ForesterX 2026-12-30).
Chạy SAU build_bujian.py và build_games.py (chạy lại nhiều lần được):
  MMH=/tmp/mmh UNIHAN=/tmp/unihan PYTHONPATH=<thư mục có pypinyin> python3 tools/build_parts_all.py
MMH = Make Me a Hanzi (graphics.txt, dictionary.txt), UNIHAN = các file Unihan_*.txt.

1. Chữ trong từ vựng mà bảng CH của build_bujian.py chưa có thì được thêm vào bujian.json với x:1:
   bộ phận lấy từ bảng TAY dưới đây, không có thì theo cây tách chữ của Make Me a Hanzi (đã đối chiếu với 852 chữ soạn tay).
   sem = vị trí bộ phận chỉ nghĩa (theo nguồn trên); s, sm = bộ phận gợi âm, tính như build_bujian.py. Không chắc thì không ghi.
   Chữ tượng hình không tách được (人, 水, 年…) thì không có trong trò.
2. games/data/parts-words.json: mọi từ có ít nhất một chữ ghép được: [từ, pinyin cắt từng âm bằng |, cấp 1–7, nghĩa].
3. games/data/strokes/<mã chữ % 64>.json: nét chữ chia 64 tệp, trò chỉ tải tệp của câu đang hỏi."""
import collections, json, os, re, shutil, sys, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mien_nam import doi  # noqa: E402
from pypinyin import pinyin  # noqa: E402

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
MMH, UNI = os.environ.get('MMH', '/tmp/mmh'), os.environ.get('UNIHAN', '/tmp/unihan')
N_SHARD = 64

# chữ=bộ phận + kiểu: không ghi = trái phải, | = trên dưới, o = bao ngoài, x = lồng vào nhau
TAY = """
百=一白| 東=木日x 來=木从x 坐=土从x 夾=大从x 爽=大爻爻x 巫=工从x 高=亠口冋| 學=臼爻冖子| 覺=臼爻冖見| 天=一大| 沒=氵几又
有=𠂇月o 友=𠂇又o 右=𠂇口o 左=𠂇工o 布=𠂇巾o 灰=𠂇火o 那=冄阝 前=䒑月刂| 聽=耳王十罒一心 德=彳十罒一心 出=屮凵| 貴=中一貝| 畫=聿田一|
每=𠂉母| 亮=亠口冖几| 變=䜌攵| 春=三人日| 泰=三人氺| 奏=三人天| 戴=十戈異x 旅=方𠂉氏 族=方𠂉矢 旗=方𠂉其 旋=方𠂉疋 施=方𠂉也 乞=𠂉乙|
飾=飠𠂉巾 傷=亻𠂉昜 監=臣𠂉皿| 鹽=臣𠂉鹵皿| 臨=臣𠂉品 興=臼同八| 或=戈口一x 單=口口田十| 其=甘一八| 市=亠巾| 條=攸木o 夏=一自夂|
重=千里x 備=亻艹厂用 商=亠丷冏| 番=釆田| 鳳=几一鳥o 育=亠厶月| 流=氵㐬 衛=行韋x 危=厃㔾| 直=十目一| 光=⺌兀| 具=目一八|
散=龷月攵 鎖=釒⺌貝 瑣=王⺌貝 雜=亠从木隹 正=一止| 趁=走㐱o 充=亠厶儿| 享=亠口子| 豐=丰丰山豆| 乖=千北x 器=口口犬口口| 囂=口口頁口口|
繼=糹㡭 卷=龹㔾| 寬=宀艹見| 幸=土丷干| 贏=亡口月貝凡| 裹=衣果x 哀=衣口x 衷=衣中x 範=竹車㔾| 負=⺈貝| 善=羊䒑口| 官=宀㠯| 遣=辶中一㠯o
疑=匕矢龴疋 既=皀旡 即=皀卩 鄉=乡皀阝 戀=䜌心| 彎=䜌弓| 蠻=䜌虫| 攣=䜌手| 巒=䜌山| 梳=木㐬 疏=疋㐬 周=冂土口o 旦=日一| 扁=戶冊o
斷=㡭斤 靈=雨口口口巫| 毫=亠口冖毛| 顯=㬎頁 衡=行角大x 衍=行氵x 銜=行金x 牽=玄冖牛| 探=扌罙 徵=彳山一王攵 威=戌女x 武=一弋止x 羨=羊㳄|
幽=山幺幺x 鬱=林缶冖鬯彡| 占=卜口| 貞=卜貝| 卓=卜早| 柺=木另 拐=扌另 髓=骨遀 隆=阝夂一生 徬=彳旁 稟=亠回禾| 繭=艹冂糹虫| 搥=扌追 鍍=釒度
厄=厂㔾o 寢=宀爿彐冖又| 亢=亠几| 譁=言華 綑=糹困 釐=未攵厂里| 軋=車乚 玄=亠幺| 兀=一儿| 褻=衣埶x 膺=䧹月o 殷=㐆殳 雍=亠乡隹| 縝=糹真 獰=犭寧
鏗=釒堅 鏘=釒將 嬤=女麼 齣=齒句 痠=疒夋o 夷=大弓x 亨=亠口了| 媲=女囟比 夜=亠亻夕| 言=亠二口| 師=𠂤帀 帥=𠂤巾 追=辶𠂤o 歸=𠂤止帚 派=氵𠂢 亂=𤔔乚 辭=𤔔辛
從=彳从止 縱=糹從 務=矛攵力 勝=月龹力 算=竹目廾| 祭=月又示| 肘=月寸 壺=士冖亞| 薩=艹阝產| 竊=穴釆禼| 荒=艹亡川| 莫=艹日大| 聖=耳口王| 果=日木|
"""
# tách của nguồn sai hoặc dễ hiểu lầm mà không có cách tách nào rõ hơn: không đưa vào trò
BO = set('賽真桌華斤寒會丟同帝倉嗇辰目石甘表赤囊口一二三')
# bộ phận viết theo dạng đã dùng trong bảng soạn tay
VAR = {'⺼': '月', '⺮': '竹', '户': '戶', '黄': '黃', '奥': '奧', '虚': '虛', '産': '產', '吕': '呂', '兹': '茲', '册': '冊', '录': '彔', '彦': '彥',
       '内': '內', '吴': '吳', '囱': '囪', '亚': '亞', '为': '為', '术': '朮', '卄': '艹', '攴': '攵', '⺳': '罒', '徴': '徵', '产': '產', '玨': '珏'}
LE = set('？丿丶丨丷亅乚乛⺈⺊⺌㇏乀乁𠂉亠一冂凵')   # nét lẻ: chỉ nhận khi ghi ở TAY
# âm Đài Loan của phần gợi âm, bộ phận hay gặp mà từ điển ghi khác
PY = {'亻': 'rén', '扌': 'shǒu', '氵': 'shuǐ', '𠂇': 'zuǒ', '𠂤': 'duī', '㐬': 'liú', '㐱': 'zhěn', '䍃': 'yáo', '䜌': 'luán', '㠯': 'yǐ'}
# từ ngoài danh sách cho chữ soạn tay không nằm trong từ nào của danh sách
THEM = [['葡萄', 'pú|táo', 3, 'nho, trái nho'], ['蝴蝶', 'hú|dié', 5, 'con bướm']]


def rd(p): return json.load(open(os.path.join(ROOT, 'games/data', p), encoding='utf-8'))
def wr(p, o):
    p = os.path.join(ROOT, 'games/data', p)
    with open(p, 'w', encoding='utf-8') as f: json.dump(o, f, ensure_ascii=False, separators=(',', ':'))
    return os.path.getsize(p)


# ---------- pinyin liền → từng âm ----------
TONE = {'\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4}
def plain(s): return unicodedata.normalize('NFC', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c not in TONE))
def tone(s): return next((TONE[c] for c in unicodedata.normalize('NFD', s) if c in TONE), 5)


def cut(py, digits, syl):
    """'wèi shénme' + '425' → 'wèi |shén|me'; không đúng một cách tách thì None"""
    res = []

    def go(at, acc):
        if len(acc) == len(digits):
            if at == len(py): res.append(acc)
            return
        j = at
        while j < len(py) and py[j] in " '’-": j += 1
        for k in range(1, 7):
            x = py[j:j + k]
            if len(x) == k and plain(x) in syl and str(tone(x)) == digits[len(acc)] and not (acc and j == at and plain(x)[0] in 'aeo'):
                go(j + k, acc + [py[at:j + k]])
    go(0, [])
    return '|'.join(res[0]) if len(res) == 1 else None


# ---------- gợi âm: cùng luật với build_bujian.py ----------
INI = ('zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w')
def match(a, b):
    a, b = (re.sub('[^a-z]', '', plain(x).replace('ü', 'v')) for x in (a, b))
    if a == b: return 2
    (ia, fa), (ib, fb) = (next(((i, x[len(i):]) for i in INI if x.startswith(i)), ('', x)) for x in (a, b))
    return 1 if fa == fb or (ia and ia == ib) else 0


D, G = {}, {}
for l in open(os.path.join(MMH, 'dictionary.txt'), encoding='utf-8'):
    o = json.loads(l); D[o['character']] = o
for l in open(os.path.join(MMH, 'graphics.txt'), encoding='utf-8'):
    o = json.loads(l); G[o['character']] = o
RS, ST = {}, {}
for l in open(os.path.join(UNI, 'Unihan_IRGSources.txt'), encoding='utf-8'):
    f = l.rstrip('\n').split('\t')
    if len(f) == 3 and f[1] == 'kRSUnicode': RS[chr(int(f[0][2:], 16))] = int(re.match(r'\d+', f[2])[0])
    if len(f) == 3 and f[1] == 'kTotalStrokes': ST[chr(int(f[0][2:], 16))] = int(f[2].split()[0])

BYD = collections.defaultdict(list)
for c, o in D.items(): BYD[o['decomposition']].append(c)
def ok(x): return x not in LE and x not in ('？',) and not '⿰' <= x <= '⿻'
def flat(t): return t if isinstance(t, str) else t[0] + ''.join(map(flat, t[1:]))
def parse(s):
    it = iter(s)
    def r():
        c = next(it)
        return (c,) + tuple(r() for _ in range(3 if c in '⿲⿳' else 2)) if '⿰' <= c <= '⿻' else c
    return r()


def split(t, path):
    """nút của cây tách chữ → [(bộ phận, đường dẫn trong cây)]: gộp về một chữ có sẵn nếu được, không thì tách tiếp"""
    if isinstance(t, str): return [(VAR.get(t, t), path)] if ok(t) else None
    c = [x for x in BYD[flat(t)] if ok(x)]
    if c: return [(VAR.get(c[0], c[0]), path)]
    if t[0] == '⿻': return None
    r = [split(x, path + [i]) for i, x in enumerate(t[1:])]
    return None if None in r else sum(r, [])


def auto(ch):
    t = parse(D[ch]['decomposition']) if ch in D else ''
    if isinstance(t, str) or t[0] == '⿻': return None
    r = [split(x, [i]) for i, x in enumerate(t[1:])]
    if None in r: return None
    r = sum(r, [])
    return ([p for p, _ in r], {'⿰': 'lr', '⿲': 'lr', '⿱': 'tb', '⿳': 'tb'}.get(t[0], 'out'), [q for _, q in r]) if 2 <= len(r) <= 4 else None


bj = rd('bujian.json')
bj['chars'] = [c for c in bj['chars'] if not c.get('x')]
bj['bs'] = {k: v for k, v in bj['bs'].items() if not v.get('x')}
OLD, SUB = {c['hz']: c for c in bj['chars']}, bj['sub']
hand = {}
for tok in TAY.split():
    ch, p = tok.split('=')
    lay = {'|': 'tb', 'o': 'out', 'x': 'mix'}.get(p[-1], 'lr')
    hand[ch] = ([*(p if lay == 'lr' else p[:-1])], lay, None)

# ---------- từ vựng ----------
src = [w for w in rd('games.json')['tones'] + rd('words-c.json')['tones'] if re.fullmatch('[\u4e00-\u9fff]+', w[0])]
syl = {plain(w[1]) for w in src if len(w[0]) == 1} | {plain(p[0]) for w in src for p in pinyin(w[0])} | {'me', 'er', 'sou', 'zen', 'men', 'lüe', 'nüe', 'cen', 'yai'}
words, bad = [], []
for hz, py, tn, lv, vi in src:
    s = cut(py, tn, syl) if len(tn) == len(hz) else None
    if hz == '高爾夫球': s = 'gāo|ěr|fū |qiú'
    if s: words.append([hz, s, lv, vi])
    else: bad.append(f'{hz} {py} {tn}')
words += THEM
read = collections.defaultdict(collections.Counter)   # âm của chữ trong các từ
clv, own = {}, {}
for hz, py, lv, vi in words:
    for ch, s in zip(hz, py.split('|')):
        read[ch][s.strip(" '’-").lower()] += 1
        clv[ch] = min(clv.get(ch, 9), lv)
    if len(hz) == 1 and (hz not in own or lv < own[hz][1]): own[hz] = (vi, lv, py.lower())
first = {}
for hz, py, lv, vi in sorted(words, key=lambda w: (w[2], len(w[0]))):
    for ch in hz:
        if len(hz) > 1: first.setdefault(ch, (hz, vi))


def ppy(p):
    if p in PY: return PY[p]
    if p in bj['py']: return bj['py'][p]
    x = pinyin(p)[0][0]
    return '' if x == p else x


# ---------- chữ mới ----------
new, no = [], []
for ch in sorted(clv, key=lambda c: (clv[c], c)):
    if ch in OLD: continue
    if ch in hand: parts, lay, paths = hand[ch]
    elif ch in SUB: parts, lay, paths = SUB[ch][:2], SUB[ch][2], None
    else:
        r = None if ch in BO else auto(ch)
        if not r: no.append(ch); continue
        parts, lay, paths = r
    py = own[ch][2] if ch in own else read[ch].most_common(1)[0][0]
    vi = own[ch][0] if ch in own else '{}: {}'.format(*first[ch])
    e = {'hz': ch, 'py': py, 'vi': vi, 'parts': list(parts), 'lay': lay, 'r': RS[ch], 'st': ST[ch], 'lv': clv[ch], 'x': 1}
    ety = D.get(ch, {}).get('etymology') or {}
    if ety.get('type') == 'pictophonetic':
        ph, se = (VAR.get(ety.get(k), ety.get(k)) for k in ('phonetic', 'semantic'))
        if se in parts and parts.count(se) == 1: e['sem'] = parts.index(se)
        if ph in parts and parts.count(ph) == 1 and parts.index(ph) != e.get('sem'):
            sm = match(py, ppy(ph)) if ppy(ph) else 0
            if sm: e['s'], e['sm'] = parts.index(ph), sm
    new.append((e, paths))


def played(parts):   # như trò chơi: tách thêm một tầng theo SUB
    return sum((SUB[p][:2] if p in SUB else [p] for p in parts), [])
def deep(x, d=0): return deep(SUB[x][0], d + 1) + deep(SUB[x][1], d + 1) if x in SUB and d < 4 else 1
for e, _ in new:
    if len(played(e['parts'])) > max(5, len(e['parts'])): e['f'] = 1   # đã đủ nhỏ, không tách thêm
    n = len(e['parts']) if e.get('f') else sum(map(deep, e['parts']))
    e['cx'] = 1 if n == 2 else 2 if n == 3 else 3
bj['chars'] += [e for e, _ in new]
for c in bj['chars']: c.pop('w', None)
allp = sorted({p for c in bj['chars'] for p in played(c['parts']) + c['parts']})
for l in open(os.path.join(ROOT, 'tools/parts_nghia.txt'), encoding='utf-8'):
    if l[0] == '#': continue
    p, hv, vi = l.rstrip('\n').split('|')
    if p in allp and (p not in bj['bs'] or bj['bs'][p].get('x')): bj['bs'][p] = {'hv': '' if hv == '-' else hv, 'vi': vi, 'x': 1}
for p in allp:
    if p not in bj['py'] and ppy(p): bj['py'][p] = ppy(p)
radform = ''.join(str(r['zh']) + ''.join(v['f'] for v in r.get('var', [])) for r in bj['rad'].values())
bj['pv'] = {p: own[p][0] for p in allp if p not in bj['bs'] and p not in radform and p in own}

have = {c['hz'] for c in bj['chars']}
use = [w for w in words if any(ch in have for ch in w[0])]
print('chữ', len(OLD), '+', len(new), '· không tách được', len(no), ''.join(no))
print('từ dùng được', len(use), '/', len(words), collections.Counter(w[2] for w in use), 'pinyin chưa cắt được', len(bad), bad)
left = [w for w in words if w not in use]
print('từ không có chữ nào ghép được', len(left), collections.Counter(w[2] for w in left), ' '.join(w[0] for w in left)[:900])
print('bujian', wr('bujian.json', doi(bj)), 'parts-words', wr('parts-words.json', {'note': 'Sinh bởi tools/build_parts_all.py: [từ, pinyin cắt từng âm, cấp 1–7, nghĩa]', 'w': doi(use)}))

# ---------- nét ----------
def ns(x):
    x = {'月': '月'}.get(x, x)
    return len(G[x]['strokes']) if x in G else ST.get(x)


def groups(c, paths):
    g = G[c['hz']]; n = len(g['strokes']); mt = D.get(c['hz'], {}).get('matches') or [None] * n; out = {}
    if c['lay'] == 'mix': return out   # nét của các bộ phận xen nhau: ghép đủ thì viết cả chữ

    def assign(path, idx, ps, tree):
        cand = [[i for i in idx if mt[i] and mt[i][:len(t)] == t] for t in tree] if tree else [[] for _ in ps]
        cnt = [ns(p) for p in ps]
        known = None not in cnt and sum(cnt) == len(idx)
        if known and any(a != len(b) for a, b in zip(cnt, cand)):
            cand, k = [], 0
            for a in cnt: cand.append(idx[k:k + a]); k += a
        elif not all(cand): return
        for j, p in enumerate(ps):
            out['.'.join(map(str, path + [j]))] = cand[j]
            if p in SUB and len(path) < 4 and not c.get('f'):
                assign(path + [j], cand[j], SUB[p][:2], [tree[j] + [0], tree[j] + [1]] if tree else None)
    assign([], list(range(n)), c['parts'], paths or (None if c.get('x') else [[j] for j in range(len(c['parts']))]))
    return out


P = {e['hz']: p for e, p in new}
shard, miss, part = [{} for _ in range(N_SHARD)], [], []
for c in bj['chars']:
    if c['hz'] not in G: miss.append(c['hz']); continue
    g = groups(c, P.get(c['hz']))
    if not g and c['lay'] != 'mix': part.append(c['hz'])
    shard[ord(c['hz']) % N_SHARD][c['hz']] = {'s': [re.sub(r' ?([A-Z]) ?', r'\1', s) for s in G[c['hz']]['strokes']], 'm': G[c['hz']]['medians'], 'g': g}
d = os.path.join(ROOT, 'games/data/strokes')
shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
sz = [wr(f'strokes/{i}.json', s) for i, s in enumerate(shard)]
print('nét', sum(map(len, shard)), 'chữ', sum(sz), 'byte, tệp lớn nhất', max(sz), '· thiếu nét', ''.join(miss), '· không chia được bộ', len(part), ''.join(part))
open('/tmp/allparts.txt', 'w').write(''.join(allp))
noex = [p for p in allp if p not in bj['bs'] and p not in radform and p not in bj['pv']]
print('bộ phận', len(allp), 'chưa có nghĩa', len(noex), ''.join(noex))
