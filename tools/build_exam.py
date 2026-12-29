#!/usr/bin/env python3
"""Sinh games/data/exam.json cho phòng thi 考 Kỳ thi TOCFL từ tools/exam/*.txt (Claude soạn, cách viết ở tools/exam/README.md).
Chạy: python3 tools/build_exam.py   ·   thêm --py để in pinyin mà soát.
Hình lấy từ bộ Fluent Emoji Flat (Microsoft, giấy phép MIT), chỉ những hình đề dùng, lưu ở tools/exam/hinh.json.
Thêm hình mới: python3 tools/build_exam.py --hinh <icons.json của gói @iconify-json/fluent-emoji-flat>."""
import json, os, re, sys
import build_conv as bc
HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(HERE, 'exam')
bc.FIX.update({k: v for k, v in (x.split('=') for x in '''
不得不=bù dé bù|就得走=jiù děi zǒu|都得走=dōu děi zǒu|客人得=kè rén děi|都得掌握=dōu děi zhǎng wò|一定得在=yí dìng děi zài|仍得=réng děi|都得=dōu děi|不得代替=bù dé dài tì|不得傳送=bù dé chuán sòng|不得受理=bù dé shòu lǐ|得以=dé yǐ|得當=dé dàng|得宜=dé yí|得出=dé chū|懂得=dǒng de|值得=zhí de|顯得=xiǎn de|取得=qǔ dé|容得下=róng de xià|站得住=zhàn de zhù|拿得到=ná de dào
睡不著=shuì bù zháo|睡著=shuì zháo|接著=jiē zhe|空格=kòng gé|空白=kòng bái|留白=liú bái|有空=yǒu kòng|填補空虛=tián bǔ kōng xū|閒置=xián zhì|一間=yì jiān|幾間=jǐ jiān|整間=zhěng jiān|空間=kōng jiān|房間=fáng jiān
重音=zhòng yīn|重情=zhòng qíng|看重=kàn zhòng|缺課逾=quē kè yú|弔詭=diào guǐ|數量=shù liàng|大得離譜=dà de lí pǔ|調查=diào chá|腔調=qiāng diào|強調=qiáng diào|單調=dān diào|折衷=zhé zhōng|分崩離析=fēn bēng lí xī|勢必=shì bì
刻著=kè zhe|一味著=yí wèi zhe|坐著=zuò zhe|帶著=dài zhe|忙著=máng zhe|想著=xiǎng zhe|搬著=bān zhe|瞞著=mán zhe|等著=děng zhe|試著=shì zhe|開著=kāi zhe|隔著=gé zhe|隨著=suí zhe|餓著=è zhe|切得=qiē de|興隆=xīng lóng|處於=chǔ yú|身處=shēn chǔ|教英文=jiāo yīng wén|教人整理=jiāo rén zhěng lǐ
上個=shàng ge|因為=yīn wèi|蔚為=wèi wéi|為期=wéi qí|為數=wéi shù|改為=gǎi wéi|視為=shì wéi|稱為=chēng wéi|為之=wéi zhī|頗為=pǒ wéi|為了=wèi le|誤以為=wù yǐ wéi|變為=biàn wéi|為何=wèi hé|成為=chéng wéi
曝光=pù guāng|處理=chǔ lǐ|相處=xiāng chǔ|待人處事=dài rén chǔ shì|好處=hǎo chù|用處=yòng chù|難處=nán chù|何處=hé chù|之處=zhī chù|深處=shēn chù|教人=jiào rén|教他=jiāo tā|教我=jiāo wǒ|不教=bù jiāo
闔上=hé shàng|沒把握=méi bǎ wò|薄一點=báo yì diǎn|越薄=yuè báo|吃力=chī lì|誰=shéi|垃圾=lè sè|咬過=yǎo guo|吃過=chī guo|做過=zuò guo|見過=jiàn guo|喝過=hē guo|收過=shōu guo|看過=kàn guo|換過=huàn guo|找過=zhǎo guo|去過=qù guo|當過=dāng guo|想過=xiǎng guo|曾經=céng jīng|還給=huán gěi|歸還=guī huán|借還=jiè huán|不還=bù huán|沒還=méi huán|把傘還=bǎ sǎn huán|用完還到=yòng wán huán dào|以後還，=yǐ hòu huán，
戴著=dài zhe|笑著=xiào zhe|照著=zhào zhe|訴過=sù guo|認真地=rèn zhēn de|再種=zài zhòng|只能種=zhǐ néng zhòng|代種下去=dài zhòng xià qù|晒乾=shài gān|做得到=zuò de dào|數杯子=shǔ bēi zi|不見得=bú jiàn dé|星期一直接=xīng qí yī zhí jiē|星期一下午=xīng qí yī xià wǔ|買一送一=mǎi yī sòng yī|尚有=shàng yǒu|供給=gōng jǐ|給予=jǐ yǔ|頭髮=tóu fǎ|剪頭髮=jiǎn tóu fǎ|星期=xīng qí|長輩=zhǎng bèi|年長=nián zhǎng|鄉長=xiāng zhǎng|執行長=zhí xíng zhǎng|長大=zhǎng dà|長得=zhǎng de|越長=yuè cháng|變長=biàn cháng|行人=xíng rén|同行=tóng xíng|業者=yè zhě|並行=bìng xíng|一行=yì háng|銀行=yín háng|著急=zhāo jí|停擺=tíng bǎi|還好=hái hǎo|便宜=pián yí|為什麼=wèi shén me|一撮=yì cuō|刷白=shuā bái|沒有乾=méi yǒu gān|看中文=kàn zhōng wén|站著=zhàn zhe|記錄著=jì lù zhe|出現過=chū xiàn guo|應徵=yìng zhēng|以得一=yǐ dé yì|者得真正=zhě děi zhēn zhèng'''.strip().replace('\n', '|').split('|')) if len(k) == len([s for s in re.split(r'\s+|，', v) if s]) or '，' in k})
bc.FIX.pop('以後還，', None)
py = bc.py

SK = {'ct': 'chi tiết', 'yc': 'ý chính', 'ld': 'lý do', 'sl': 'suy luận', 'td': 'ý định, thái độ', 'nt': 'nghĩa từ trong bài'}
LV = {'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5, 'C2': 6}
used = set()
def pic(t, uid):
    """'a b*2 ; !c' → các hàng, mỗi hàng là các hình; !x = gạch chéo đỏ; time= price= date= là hình vẽ bằng số."""
    rows = []
    for row in re.split(r'\s*[;/]\s*(?!\d)', t.strip()) if 'date=' not in t else [t.strip()]:
        out = []
        for k in row.split():
            n = 1; m = re.fullmatch(r'(.+)\*(\d)', k)
            if m: k, n = m[1], int(m[2])
            if '=' not in k: used.add(k.lstrip('!'))
            out += [k] * n
        rows.append(out)
    assert all(rows), (uid, t)
    return rows
def pair(t, uid):
    a = [x.strip() for x in t.split('=')]; assert len(a) == 2 and all(a), (uid, t); return a

def read(fn, kind):
    units = []; txt = open(os.path.join(D, fn), encoding='utf-8').read()
    txt = re.sub(r'(?m)^//.*\n', '', txt)
    for b in re.split(r'(?m)^# ', txt)[1:]:
        head, *rows = b.strip().split('\n'); uid, lv, part = head.split(' ')
        u = dict(id=uid, lv=LV[lv], p=part if part[0] == 'p' else 'p6', q=[]); q = None
        if part[0] != 'p': u['t'] = part
        for r in rows:
            if r.startswith('[] '): u.setdefault('card', []).append(r[3:].split('｜')); continue
            if r.startswith('| '): u.setdefault('zh', []).append(r[2:]); continue
            c, t = r[0], r[2:].strip()
            if c == '~': u['pic'] = pic(t, uid)
            elif c == '=': u['vi'] = t
            elif c in 'mf': zh, vi = pair(t, uid); u.setdefault('s', []).append([c, zh, py(zh), vi])
            elif c == '+': u.setdefault('o', []).append([t, py(t)])
            elif c == '?':
                m = re.search(r' @(\w+)$', t); q = dict(o=[]); u['q'].append(q)
                if m: assert m[1] in SK, uid; q['k'] = m[1]; t = t[:m.start()]
                zh, vi = pair(t, uid); q['q'] = [zh, py(zh), vi]
            elif c in '*-':
                if q is None: q = dict(o=[]); u['q'].append(q)
                if t.startswith('~'): q['o'].append(pic(t[1:], uid))
                elif '=' in t: zh, vi = pair(t, uid); q['o'].append([zh, py(zh), vi])
                else: q['o'].append([t, py(t)])
                assert (c == '*') == (len(q['o']) == 1), (uid, 'đáp án đúng phải đứng đầu')
            elif c == '!': (q if q and u['p'] in ('p6', 'p5') else u)['why'] = t
            else: raise SystemExit((uid, r))
        n = 4 if u['p'] in ('p5', 'p6') else 3
        if u['p'] == 'p4': assert len(u['o']) == 6 and all(f'（{i}）' in u['zh'][0] for i in range(1, 6)), uid; u['q'] = [{} for _ in range(5)]
        for q in u['q']:
            if 'o' in q:
                assert len(q['o']) == n and len({json.dumps(o, ensure_ascii=False) for o in q['o']}) == n, (uid, len(q['o']))
                if u['p'] in ('p5', 'p6'): assert q.get('k') and q.get('why'), uid
        if u['p'] in ('p5', 'p6'): assert u.get('vi') and (u.get('zh') or u.get('card')), uid
        if u['p'] == 'p3' and uid.startswith('ra'):
            for q in u['q']: q['q'][1] = py(q['q'][0].replace('＿', q['o'][0][0]))   # pinyin chỉ hiện lúc xem lại, khi đã điền đáp án
        if u.get('zh') and u['p'] != 'p4': u['py'] = [py(z) for z in u['zh']]
        if u['p'] == 'p4': u['py'] = [py(re.sub('（(\\d)）', lambda m: u['o'][int(m[1]) - 1][0], u['zh'][0]))]
        units.append(u)
    ids = [u['id'] for u in units]; assert len(set(ids)) == len(ids), fn
    return units

if __name__ == '__main__':
    data = dict(v=1, la=read('nghe-a.txt', 'l'), ra=read('doc-a.txt', 'r'), rb=read('doc-b.txt', 'r'), rc=read('doc-c.txt', 'r'))
    if '--py' in sys.argv:
        for k in ('la', 'ra', 'rb', 'rc'):
            for u in data[k]:
                for a in [x[1:3] for x in u.get('s', [])] + list(zip(u.get('zh', []), u.get('py', []))) + [q['q'] for q in u['q'] if 'q' in q] + [o for q in u['q'] for o in q.get('o', []) if isinstance(o[0], str)]: print(u['id'], a[0], '|', a[1])
        sys.exit()
    hf = os.path.join(D, 'hinh.json')
    if '--hinh' in sys.argv:
        src = json.load(open(sys.argv[sys.argv.index('--hinh') + 1])); al = src.get('aliases', {})
        miss = [k for k in sorted(used) if k not in src['icons'] and k not in al]; assert not miss, miss
        json.dump({k: src['icons'][k if k in src['icons'] else al[k]['parent']]['body'] for k in sorted(used)}, open(hf, 'w'), indent=0)
    H = json.load(open(hf)); miss = [k for k in used if k not in H]; assert not miss, ('chạy lại với --hinh', miss)
    data['ic'] = {k: H[k] for k in sorted(used)}
    dst = os.path.join(HERE, '..', 'games', 'data', 'exam.json')
    json.dump(data, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    for k in ('la', 'ra', 'rb', 'rc'):
        by = {}; [by.__setitem__((u['p'], u['lv']), by.get((u['p'], u['lv']), 0) + len(u['q'])) for u in data[k]]; print(k, by)
        L = [q for u in data[k] for q in u['q'] if q.get('o') and isinstance(q['o'][0][0], str) and len(q['o']) == 4]
        if L: print('   đáp án đúng dài nhất:', round(sum(len(q['o'][0][0]) > max(len(o[0]) for o in q['o'][1:]) for q in L) / len(L), 2), ' ngắn nhất:', round(sum(len(q['o'][0][0]) < min(len(o[0]) for o in q['o'][1:]) for q in L) / len(L), 2))
    print(os.path.getsize(dst) // 1024, 'KB,', len(used), 'hình')
