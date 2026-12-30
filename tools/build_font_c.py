"""Phông phụ NotoSerifTC-500-c.woff2: bộ phận chữ (氵, 𠂤, 㐬…) và chữ hiếm mà hai phông -a, -b chưa có, để máy nào cũng hiện được.
Chữ Noto Serif TC có thì lấy của Noto (Google Fonts, OFL), còn lại lấy từ Jigmo (CC0, https://kamichikoichi.github.io/jigmo/).
Chạy sau build_parts_all.py: JIGMO=<thư mục có Jigmo*.ttf> python3 tools/build_font_c.py   (cần fonttools, brotli)
In ra danh sách unicode-range để chép vào css/fonts.css."""
import io, json, os, re, urllib.parse, urllib.request
from fontTools import subset
from fontTools.merge import Merger
from fontTools.ttLib import TTFont
from fontTools.ttLib.scaleUpem import scale_upem

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
J = os.environ.get('JIGMO', '/tmp/jig/x')
bj = json.load(open(os.path.join(ROOT, 'games/data/bujian.json'), encoding='utf-8'))
need = set(bj['py']) | set(bj['bs']) | {p for c in bj['chars'] for p in c['parts'] + [c['hz']]} | {x for v in bj['sub'].values() for x in v[:2]}
for f in ('games.json', 'words-c.json'):
    need |= {c for w in json.load(open(os.path.join(ROOT, 'games/data', f), encoding='utf-8'))['tones'] for c in w[0]}
for a in 'ab': need -= {chr(c) for c in TTFont(os.path.join(ROOT, f'fonts/NotoSerifTC-500-{a}.woff2')).getBestCmap()}
need = sorted(need)
UA = {'User-Agent': 'Mozilla/4.0'}   # trình duyệt cũ → Google trả TTF
fs, got = [], set()
for i in range(0, len(need), 150):
    t = ''.join(need[i:i + 150])
    css = urllib.request.urlopen(urllib.request.Request('https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500&text=' + urllib.parse.quote(t), headers=UA)).read().decode()
    for u in re.findall(r'url\((.*?)\)', css):
        f = TTFont(io.BytesIO(urllib.request.urlopen(urllib.request.Request(u, headers=UA)).read())); have = {chr(c) for c in f.getBestCmap()} & set(t)
        if have - got: fs.append((f, have - got)); got |= have
for n in ('Jigmo', 'Jigmo2', 'Jigmo3'):
    left = set(need) - got
    f = TTFont(os.path.join(J, n + '.ttf')); have = {chr(c) for c in f.getBestCmap()} & left
    if have: fs.append((f, have)); got |= have
tmp = []
for i, (f, cs) in enumerate(fs):
    o = subset.Options(); o.layout_features = []; o.hinting = False; o.notdef_outline = True; o.drop_tables += ['vhea', 'vmtx', 'VORG', 'GSUB', 'GPOS', 'GDEF', 'BASE', 'STAT', 'fvar', 'gvar', 'avar', 'HVAR', 'MVAR', 'prep', 'cvt ', 'fpgm', 'gasp', 'DSIG', 'cvar']
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in cs]); s.subset(f)
    if f['head'].unitsPerEm != 1000: scale_upem(f, 1000)
    p = f'/tmp/fc{i}.ttf'; f.save(p); tmp.append(p)
m = Merger().merge(tmp); m.flavor = 'woff2'
out = os.path.join(ROOT, 'fonts/NotoSerifTC-500-c.woff2'); m.save(out)
cm = set(TTFont(out).getBestCmap())
print(len(need), 'chữ,', os.path.getsize(out), 'byte, thiếu', ''.join(c for c in need if ord(c) not in cm), [(len(c), f['name'].getDebugName(1)) for f, c in fs])
rs, a = [], None
cp = [ord(c) for c in need]
for i, c in enumerate(cp):
    if a is None: a = c
    if i + 1 == len(cp) or cp[i + 1] != c + 1: rs.append(f'U+{a:X}' + (f'-{c:X}' if c != a else '')); a = None
open('/tmp/range.txt', 'w').write(', '.join(rs)); print(len(rs), 'khoảng → /tmp/range.txt')
