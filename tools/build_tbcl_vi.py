"""Điền nghĩa tiếng Việt còn thiếu trong data/tbcl_vi.json từ từ điển CVDICT (v5.4.0).

data/tbcl_vi.json là bản gốc: mọi nghĩa đã được đọc từng từ và sửa thẳng trong tệp đó (cấp 1–4 ở
v5.18.0, cấp 5–7 ở v5.19.0), nên nghĩa đang có luôn được giữ nguyên. Chỉ từ chưa có nghĩa mới lấy từ CVDICT
(https://github.com/ph0ngp/CVDICT, Phong Phan, giấy phép CC BY-SA 4.0, dịch từ CC-CEDICT).
Nghĩa còn theo CVDICT được ghi số seq trong "cvdict" để biết nguồn và ghi công.

    curl -sL https://raw.githubusercontent.com/ph0ngp/CVDICT/main/CVDICT.u8 -o /tmp/cvd/CVDICT.u8
    python3 -I tools/build_tbcl_vi.py /tmp/cvd/CVDICT.u8
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
D = ROOT / 'data'

# CVDICT: "Phồn Giản [pin1 yin1] /nghĩa 1/nghĩa 2/"
dic = {}
for line in open(sys.argv[1], encoding='utf-8'):
    if line.startswith('#'):
        continue
    m = re.match(r'(\S+) (\S+) \[([^\]]*)\] /(.*)/\s*$', line)
    if not m:
        continue
    trad, _simp, py, body = m.groups()
    dic.setdefault(trad, []).append((py, body.split('/')))


def short(entries):
    """Gom tối đa 3 nghĩa ngắn, bỏ lượng từ (LT:), dạng 'biến thể của…', nghĩa tên riêng viết hoa pinyin."""
    out = []
    # ưu tiên mục pinyin viết thường (từ thường), mục tên riêng (pinyin viết hoa) để sau
    for py, senses in sorted(entries, key=lambda e: e[0][:1].isupper()):
        for s in senses:
            s = s.strip()
            if not s or s.startswith(('LT:', 'Lượng từ:')) or re.match(r'^(biến thể|dạng (phồn|giản)|xem |cũng viết|viết tắt của|cách viết)', s, re.I):
                continue
            if re.search(r'(quận|huyện|thị trấn|thành phố|tỉnh|làng|xã|họ) [A-ZĐ]', s) or re.match(r'^họ\b', s):
                continue                                    # bỏ nghĩa địa danh / họ người
            s = re.sub(r'\(hình vị hạn chế\)\s*', '', s)
            s = re.sub(r'\s*\[[^\]]*\]', '', s)          # bỏ pinyin tham chiếu
            s = re.sub(r'\S+\|\S+', '', s).strip(' ,;')   # bỏ chữ phồn|giản tham chiếu
            if s and s not in out:
                out.append(s)
            if len(out) >= 3:
                break
        if len(out) >= 3:
            break
    txt = '; '.join(out)
    return txt if len(txt) <= 80 else txt[:78].rsplit(' ', 1)[0] + '…'


# chữ viết theo chuẩn Đài Loan mà CVDICT ghi dạng khác
VAR = dict(zip('畫祕臺布汙晒痠脣盡凶占夥傢噁楣蹟采氾柺藉瀰徬洩鍊齣欲鋒',
               '劃秘台佈污曬酸唇儘兇佔伙家惡霉跡彩泛拐借彌彷泄鏈出慾風'))


def variant(w):
    return ''.join(VAR.get(c, c) for c in w)


words = json.loads((D / 'tbcl.json').read_text(encoding='utf-8'))['words']
vp = D / 'tbcl_vi.json'
vi = json.loads(vp.read_text(encoding='utf-8'))
mean = vi['meanings']
src = set(vi.get('cvdict', []))
# nghĩa Claude viết cho từ CVDICT không có
for line in (ROOT / 'tools' / 'tbcl_vi_claude.txt').read_text(encoding='utf-8').splitlines():
    if line and not line.startswith('#'):
        k, v = line.split('=', 1)
        mean.setdefault(k, v)
# nghĩa Claude đã soạn sẵn ở chỗ khác trên web (từ vựng theo chủ đề, từ thêm, từ giáo trình) đứng trước CVDICT
OWN = {}
for w in json.loads((D / 'vocab.json').read_text(encoding='utf-8'))['words']:
    OWN.setdefault(w['hanzi'], w['meaning_vi'])
for w in json.loads((D / 'extra_words.json').read_text(encoding='utf-8'))['words'].values():
    OWN.setdefault(w['hanzi'], w['meaning_vi'])
for b in json.loads((D / 'textbook.json').read_text(encoding='utf-8'))['books']:
    for les in b['lessons']:
        for w in les['words']:
            if w.get('vi'):
                OWN.setdefault(w['hz'], w['vi'])
miss, nown = [], 0
for seq, hz, py, lv, star in words:
    k = str(seq)
    if mean.get(k):
        continue
    forms = [f.strip().rstrip('0123456789') for f in re.split(r'[／/]', hz)]
    forms += [variant(f) for f in forms if variant(f) != f]
    own = next((OWN[f] for f in forms if OWN.get(f)), '')
    if own:
        mean[k] = own
        src.discard(k)
        nown += 1
        continue
    got = ''
    for f in forms:
        if f in dic:
            got = short(dic[f])
            if got:
                break
    if got:
        mean[k] = got
        src.add(k)
    else:
        miss.append(hz)
# nghĩa một từ đơn đã làm rõ (tools/vi_ro.txt, v5.8.0)
for line in (ROOT / 'tools' / 'vi_ro.txt').read_text(encoding='utf-8').splitlines():
    if line and not line.startswith('#'):
        k, rest = line.split('|', 1)
        old, new = rest.split('=', 1)
        for seq, hz, *_ in words:
            if hz == k and mean.get(str(seq)) == old:
                mean[str(seq)] = new
vi['meanings'] = dict(sorted(mean.items(), key=lambda kv: int(kv[0])))
vi['cvdict'] = sorted(src, key=int)
vi['note_vi'] = ('Nghĩa tiếng Việt. Claude soạn và đọc lại từng từ. Từ có số seq trong "cvdict": theo từ điển CVDICT '
                 '(Phong Phan, https://github.com/ph0ngp/CVDICT, CC BY-SA 4.0). Khóa = số thứ tự (seq) trong tbcl.json.')
vp.write_text(json.dumps(vi, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(f'tbcl_vi.json: {len(mean)}/{len(words)} từ có nghĩa · {nown} từ lấy nghĩa đã soạn trên web · {len(src)} từ CVDICT · thiếu {len(miss)}: {" ".join(miss[:80])}')
