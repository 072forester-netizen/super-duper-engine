#!/usr/bin/env python3
"""Sinh games/data/conv.json cho trò 播 Nghe hội thoại từ tools/conv/*.txt (Claude soạn, cách viết ở tools/conv/README.md).
Pinyin sinh bằng pypinyin (pip install pypinyin), dùng chung hàm py() của build_talk.py; chữ nhiều âm sửa trong FIX ở đây.
Chạy: python3 tools/build_conv.py   ·   thêm --py để in từng dòng kèm pinyin mà soát."""
import ast, json, os, re, sys
from pypinyin import pinyin, Style, load_phrases_dict   # noqa: F401 (py() dùng pinyin, Style)
HERE = os.path.dirname(os.path.abspath(__file__))
LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

# build_talk.py chạy thẳng khi import, nên chỉ lấy phần hàm pinyin (từ NEUTRAL tới hết py)
src = open(os.path.join(HERE, 'build_talk.py'), encoding='utf-8').read()
want = {'NEUTRAL', 'TONE', 'PLAIN', 'FIX', 'tone', 'plain', 'mark', 'py'}
def name(n): return n.name if isinstance(n, ast.FunctionDef) else n.targets[0].id if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name) else ''
exec(compile(ast.Module([n for n in ast.parse(src).body if name(n) in want], []), 'build_talk.py', 'exec'))

# Chữ nhiều âm gặp trong bài nghe (âm Đài Loan). Từ dài viết sau để đè từ ngắn.
FIX.update({k: v for k, v in (x.split('=') for x in '''
姊姊=jiě jie|的耶=de ye|長度=cháng dù|太長=tài cháng|照片=zhào piàn|目的地=mù dì dì|好意思=hǎo yì si|昏倒=hūn dǎo|倒閉=dǎo bì|跌倒=dié dǎo|倒是=dào shì|教她=jiāo tā|教別人=jiāo bié rén
重新=chóng xīn|重複=chóng fù|重來=chóng lái|重創=zhòng chuāng|長得=zhǎng de|班長=bān zhǎng|長相=zhǎng xiàng|處得=chǔ de|處不好=chǔ bù hǎo
急著=jí zhe|看著=kàn zhe|留著=liú zhe|亮著=liàng zhe|靠著=kào zhe|睡著=shuì zháo|睡得著=shuì de zháo|好不了=hǎo bù liǎo|過不了=guò bù liǎo|開不了=kāi bù liǎo
以為=yǐ wéi|不以為然=bù yǐ wéi rán|改為=gǎi wéi|為主=wéi zhǔ|左右為難=zuǒ yòu wéi nán|反應=fǎn yìng|回應=huí yìng|答應=dā yìng|適當=shì dàng|當作=dàng zuò|當是=dàng shì
得獎=dé jiǎng|先得=xiān dé|得不到=dé bú dào|聽得到=tīng de dào|買得到=mǎi de dào|得重新=děi chóng xīn|得找=děi zhǎo|得先=děi xiān|得看他=děi kàn tā
還你=huán nǐ|還回來=huán huí lái|還這份=huán zhè fèn|調解=tiáo jiě|協調=xié tiáo|身分=shēn fèn|悶得=mèn de|結帳=jié zhàng
變長=biàn cháng|趕著=gǎn zhe|擺著=bǎi zhe|抱著=bào zhe|處罰=chǔ fá|應付=yìng fù|應用=yìng yòng|取得=qǔ dé|教我們=jiāo wǒ men|干擾=gān rǎo|看似=kàn sì|種了=zhòng le|多種一些=duō zhòng yì xiē|為限=wéi xiàn|為止=wéi zhǐ
借過=jiè guo|判錯過=pàn cuò guo|買過=mǎi guo|動過=dòng guo|學過=xué guo|問過=wèn guo|帶著=dài zhe|陪著=péi zhe|照著=zhào zhe|紅著=hóng zhe|看得到=kàn de dào|多多教我=duō duō jiāo wǒ|也得聽=yě děi tīng|做過=zuò guo|當過=dāng guo|按過=àn guo|錯過錢=cuò guo qián|用過=yòng guo|念過=niàn guo|住過=zhù guo|全長=quán cháng|長十公尺=cháng shí gōng chǐ|差不多長=chà bu duō cháng|垃圾=lè sè|在轉=zài zhuàn|水電行=shuǐ diàn háng
漫長=màn cháng|長遠=cháng yuǎn|一趟得跑=yí tàng děi pǎo|付款卻得=fù kuǎn què děi|乾乾淨淨=gān gān jìng jìng|旦旦地=dàn dàn de|星期六=xīng qī liù|星期天=xīng qī tiān|挨罵=ái mà|拿著=ná zhe|貼著=tiē zhe|寫著=xiě zhe|衝著=chòng zhe|教妳=jiāo nǐ|便宜一點=pián yi yì diǎn
'''.strip().replace('\n', '|').split('|'))})

def pinyin_of(zh):
    return py(zh)

def build():
    units, seen = [], set()
    for lv in LV:
        body = open(os.path.join(HERE, 'conv', lv.lower() + '.txt'), encoding='utf-8').read()
        for b in re.split(r'(?m)^# ', body)[1:]:
            head, *rows = b.strip().split('\n')
            uid, ulv, kind, *title = head.split(' ', 3)
            assert ulv == lv and kind in 'rdp' and uid not in seen, head
            seen.add(uid)
            marks = ''.join(r[0] for r in rows)
            assert re.fullmatch(r'[mf]+((\?)?\*---!){1,3}', marks) and (kind == 'r') == ('?' not in marks), (uid, marks)
            u, q = dict(id=uid, lv=LV.index(lv) + 1, k=kind, s=[], q=[]), None
            if title: u['t'] = title[0]
            for r in rows:
                c, txt = r[0], r[2:].strip()
                if c == '!': q['why'] = txt; q = None; continue
                zh, vi = (x.strip() for x in txt.split('='))
                line = [zh, pinyin_of(zh), vi]
                if c in 'mf': u['s'].append([c] + line); continue
                if q is None: q = dict(o=[]); u['q'].append(q)
                if c == '?': q['q'] = line
                else: q['o'].append(line)       # đáp án đúng luôn đứng đầu, trò tự xáo trộn
            for q in u['q']: assert len({o[0] for o in q['o']}) == 4, (uid, 'trùng lựa chọn')
            units.append(u)
    return units

if __name__ == '__main__':
    units = build()
    if '--py' in sys.argv:
        for u in units:
            for l in [x[1:] for x in u['s']] + [x for q in u['q'] for x in ([q['q']] if 'q' in q else []) + q['o']]: print(u['id'], l[0], '|', l[1])
        sys.exit()
    dst = os.path.join(HERE, '..', 'games', 'data', 'conv.json')
    json.dump(dict(v=1, units=units), open(dst, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(len(units), 'bài,', sum(len(u['q']) for u in units), 'câu hỏi →', os.path.relpath(dst))
