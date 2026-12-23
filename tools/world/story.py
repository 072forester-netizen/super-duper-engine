"""Truyện nhập vai của trò Giao tiếp: sinh games/world/story.js (cần pypinyin).
Chạy: python tools/world/story.py
Nút N(...): g = việc cần làm; o = các câu đáp; go = nút kế. Câu đáp không có go thì người kia hỏi lại và chọn tiếp.
t: ok = hợp, off = hơi lệch, bad = sai nghĩa. nat = cách người Đài Loan hay nói."""
import json, re, os
from pypinyin import lazy_pinyin, Style, load_phrases_dict
load_phrases_dict({'救難': [['jiù'], ['nàn']], '種了花': [['zhòng'], ['le'], ['huā']], '種了三年': [['zhòng'], ['le'], ['sān'], ['nián']], '空房子': [['kōng'], ['fáng'], ['zi']], '一棟空房子': [['yí'], ['dòng'], ['kōng'], ['fáng'], ['zi']], '查得到嗎': [['chá'], ['de'], ['dào'], ['ma']], '查得到': [['chá'], ['de'], ['dào']], '以事實為標準': [['yǐ'], ['shì'], ['shí'], ['wéi'], ['biāo'], ['zhǔn']], '仔細': [['zǐ'], ['xì']], '調解': [['tiáo'], ['jiě']], '協調': [['xié'], ['tiáo']], '週末了': [['zhōu'], ['mò'], ['le']], '會晃': [['huì'], ['huàng']], '特徵': [['tè'], ['zhēng']], '照片': [['zhào'], ['piàn']], '劈柴': [['pī'], ['chái']], '半匙': [['bàn'], ['chí']], '百一十': [['bǎi'], ['yī'], ['shí']], '會切': [['huì'], ['qiē']], '要切': [['yào'], ['qiē']], '我切': [['wǒ'], ['qiē']], '切一半': [['qiē'], ['yí'], ['bàn']], '差別': [['chā'], ['bié']], '在晃': [['zài'], ['huàng']], '藏人': [['cáng'], ['rén']], '還書': [['huán'], ['shū']], '還的書': [['huán'], ['de'], ['shū']], '你還……': [['nǐ'], ['huán'], ['…'], ['…']], '別人還': [['bié'], ['rén'], ['huán']], '沒有還。': [['méi'], ['yǒu'], ['huán'], ['。']], '來還。': [['lái'], ['huán'], ['。']], '一樣長': [['yí'], ['yàng'], ['cháng']], '三長兩短': [['sān'], ['cháng'], ['liǎng'], ['duǎn']], '長長久久': [['cháng'], ['cháng'], ['jiǔ'], ['jiǔ']], '有多長': [['yǒu'], ['duō'], ['cháng']], '每天量': [['měi'], ['tiān'], ['liáng']], '先量好': [['xiān'], ['liáng'], ['hǎo']], '再量一次': [['zài'], ['liáng'], ['yí'], ['cì']], '量，量，量': [['liáng'], ['，'], ['liáng'], ['，'], ['liáng']], '量體重': [['liáng'], ['tǐ'], ['zhòng']], '種了一輩子': [['zhòng'], ['le'], ['yí'], ['bèi'], ['zi']], '我種的': [['wǒ'], ['zhòng'], ['de']], '自己種的': [['zì'], ['jǐ'], ['zhòng'], ['de']], '數到十': [['shǔ'], ['dào'], ['shí']], '記得數': [['jì'], ['de'], ['shǔ']], '輕輕地': [['qīng'], ['qīng'], ['de']],
  '有空房間': [['yǒu'], ['kōng'], ['fáng'], ['jiān']], '幫你盛': [['bāng'], ['nǐ'], ['chéng']], '肚子': [['dù'], ['zi']], '超長的': [['chāo'], ['cháng'], ['de']], '好長': [['hǎo'], ['cháng']], '比較長': [['bǐ'], ['jiào'], ['cháng']], '一點長': [['yì'], ['diǎn'], ['cháng']], '重寫': [['chóng'], ['xiě']], '得主': [['dé'], ['zhǔ']], '中獎': [['zhòng'], ['jiǎng']], '中過獎': [['zhòng'], ['guò'], ['jiǎng']], '長紅': [['cháng'], ['hóng']], '話長': [['huà'], ['cháng']], '有血': [['yǒu'], ['xiě']], '教我的': [['jiāo'], ['wǒ'], ['de']], '奶奶教的': [['nǎi'], ['nǎi'], ['jiāo'], ['de']], '學校不教': [['xué'], ['xiào'], ['bù'], ['jiāo']], '倒垃圾': [['dào'], ['lè'], ['sè']], '擅長': [['shàn'], ['cháng']], '薄禮': [['bó'], ['lǐ']], '照應': [['zhào'], ['yìng']], '花蓮': [['huā'], ['lián']], '微調': [['wéi'], ['tiáo']], '無表情地': [['wú'], ['biǎo'], ['qíng'], ['de']], '樹倒了': [['shù'], ['dǎo'], ['le']], '也倒了': [['yě'], ['dǎo'], ['le']], '吹倒': [['chuī'], ['dǎo']], '功不可沒': [['gōng'], ['bù'], ['kě'], ['mò']], '空著': [['kòng'], ['zhe']], '掃把': [['sào'], ['bǎ']], '切過來': [['qiē'], ['guò'], ['lái']], '得意': [['dé'], ['yì']], '得體': [['dé'], ['tǐ']], '內行': [['nèi'], ['háng']], '寧可': [['nìng'], ['kě']], '說了事實': [['shuō'], ['le'], ['shì'], ['shí']], '出了事': [['chū'], ['le'], ['shì']], '看押金': [['kàn'], ['yā'], ['jīn']], '漂不漂亮': [['piào'], ['bú'], ['piào'], ['liàng']], '打的是': [['dǎ'], ['de'], ['shì']], '長遠': [['cháng'], ['yuǎn']], '空房間': [['kōng'], ['fáng'], ['jiān']], '重做': [['chóng'], ['zuò']], '沒收全部': [['mò'], ['shōu'], ['quán'], ['bù']], '恐嚇': [['kǒng'], ['hè']], '西門町': [['xī'], ['mén'], ['dīng']], '興建': [['xīng'], ['jiàn']], '反彈': [['fǎn'], ['tán']], '呼應': [['hū'], ['yìng']], '眼鏡行': [['yǎn'], ['jìng'], ['háng']], '累積': [['lěi'], ['jī']], '問卷': [['wèn'], ['juàn']], '倒楣': [['dǎo'], ['méi']], '顛倒': [['diān'], ['dǎo']], '勉強': [['miǎn'], ['qiǎng']], '乾脆': [['gān'], ['cuì']], '擦乾': [['cā'], ['gān']], '著手': [['zhuó'], ['shǒu']], '請假': [['qǐng'], ['jià']], '一撇一捺': [['yì'], ['piě'], ['yí'], ['nà']], '鋪陳': [['pū'], ['chén']], '難不倒': [['nán'], ['bù'], ['dǎo']], '快倒了': [['kuài'], ['dǎo'], ['le']], '處境': [['chǔ'], ['jìng']], '掙扎': [['zhēng'], ['zhá']], '一興奮': [['yì'], ['xīng'], ['fèn']], '興奮': [['xīng'], ['fèn']], '應付': [['yìng'], ['fù']], '反應': [['fǎn'], ['yìng']], '代為': [['dài'], ['wéi']], '不漏地': [['bú'], ['lòu'], ['de']], '一張相': [['yì'], ['zhāng'], ['xiàng']], '大汗': [['dà'], ['hàn']], '很長': [['hěn'], ['cháng']], '長期': [['cháng'], ['qí']], '應徵': [['yìng'], ['zhēng']], '現炸': [['xiàn'], ['zhá']], '怎麼調': [['zěn'], ['me'], ['tiáo']], '調整': [['tiáo'], ['zhěng']], '調低': [['tiáo'], ['dī']], '我得先': [['wǒ'], ['děi'], ['xiān']], '不不不': [['bù'], ['bù'], ['bù']], '囉': [['luo']], '星期五': [['xīng'], ['qí'], ['wǔ']], '星期': [['xīng'], ['qí']], '下星期五': [['xià'], ['xīng'], ['qí'], ['wǔ']],
  '一家': [['yì'], ['jiā']], '一杯': [['yì'], ['bēi']], '一條': [['yì'], ['tiáo']], '一碗': [['yì'], ['wǎn']], '一位': [['yí'], ['wèi']], '一個月': [['yí'], ['ge'], ['yuè']], '一個': [['yí'], ['ge']],
  '一度': [['yí'], ['dù']], '一起': [['yì'], ['qǐ']], '一點': [['yì'], ['diǎn']], '一次': [['yí'], ['cì']], '一樣': [['yí'], ['yàng']], '一層': [['yì'], ['céng']], '一句': [['yí'], ['jù']], '第一句': [['dì'], ['yī'], ['jù']], '擦一擦': [['cā'], ['yì'], ['cā']],
  '一下': [['yí'], ['xià']], '等一下': [['děng'], ['yí'], ['xià']], '兩個': [['liǎng'], ['ge']], '不是': [['bú'], ['shì']], '不錯': [['bú'], ['cuò']], '不要': [['bú'], ['yào']], '要不要': [['yào'], ['bú'], ['yào']], '不賣': [['bú'], ['mài']], '不對': [['bú'], ['duì']], '不用': [['bú'], ['yòng']], '不認識': [['bú'], ['rèn'], ['shì']], '認不認識': [['rèn'], ['bú'], ['rèn'], ['shì']], '認識': [['rèn'], ['shì']], '不過': [['bú'], ['guò']], '是不是': [['shì'], ['bú'], ['shì']], '對不對': [['duì'], ['bú'], ['duì']], '不確定': [['bú'], ['què'], ['dìng']], '包水不包電': [['bāo'], ['shuǐ'], ['bù'], ['bāo'], ['diàn']],
  '沒關係': [['méi'], ['guān'], ['xi']], '塞車': [['sāi'], ['chē']], '喔': [['o']], '啦': [['la']], '耶': [['ye']], '還給': [['huán'], ['gěi']], '還回去': [['huán'], ['huí'], ['qù']], '還沒': [['hái'], ['méi']], '拿到的': [['ná'], ['dào'], ['de']],
  '謝謝': [['xiè'], ['xie']], '爺爺': [['yé'], ['ye']], '何爺爺': [['hé'], ['yé'], ['ye']], '先生': [['xiān'], ['shēng']], '老先生': [['lǎo'], ['xiān'], ['shēng']], '杯子': [['bēi'], ['zi']], '空杯子': [['kōng'], ['bēi'], ['zi']], '空的': [['kōng'], ['de']], '房子': [['fáng'], ['zi']], '桌子': [['zhuō'], ['zi']], '孩子': [['hái'], ['zi']], '樣子': [['yàng'], ['zi']], '位子': [['wèi'], ['zi']], '老樣子': [['lǎo'], ['yàng'], ['zi']],
  '東西': [['dōng'], ['xi']], '晚上': [['wǎn'], ['shàng']], '時候': [['shí'], ['hòu']], '明白了': [['míng'], ['bái'], ['le']], '關心': [['guān'], ['xīn']], '好像': [['hǎo'], ['xiàng']], '不好意思': [['bù'], ['hǎo'], ['yì'], ['si']], '為什麼': [['wèi'], ['shén'], ['me']], '說話': [['shuō'], ['huà']], '樓下的': [['lóu'], ['xià'], ['de']], '剛搬來': [['gāng'], ['bān'], ['lái']],
  '另外算': [['lìng'], ['wài'], ['suàn']], '行李': [['xíng'], ['lǐ']], '那怎麼行': [['nà'], ['zěn'], ['me'], ['xíng']], '重點': [['zhòng'], ['diǎn']], '這不是重點': [['zhè'], ['bú'], ['shì'], ['zhòng'], ['diǎn']], '帶著': [['dài'], ['zhe']], '聽得': [['tīng'], ['de']], '學得': [['xué'], ['de']], '每個': [['měi'], ['ge']], '這個': [['zhè'], ['ge']], '那個': [['nà'], ['ge']], '看看': [['kàn'], ['kan']], '問問': [['wèn'], ['wen']], '清楚': [['qīng'], ['chu']], '麻煩': [['má'], ['fan']], '哎': [['āi']], '你背我': [['nǐ'], ['bēi'], ['wǒ']], '咧': [['lie']], '欸': [['èi']], '欸欸': [['èi'], ['èi']], '哇': [['wā']], '留著': [['liú'], ['zhe']], '睡著': [['shuì'], ['zháo']], '說個': [['shuō'], ['ge']], '以為': [['yǐ'], ['wéi']], '一直': [['yì'], ['zhí']], '下個月': [['xià'], ['ge'], ['yuè']], '查查看': [['chá'], ['chá'], ['kàn']], '教我': [['jiāo'], ['wǒ']], '要教我': [['yào'], ['jiāo'], ['wǒ']], '爸爸': [['bà'], ['ba']], '談談': [['tán'], ['tan']], '的確': [['dí'], ['què']], '垃圾': [['lè'], ['sè']], '專用垃圾袋': [['zhuān'], ['yòng'], ['lè'], ['sè'], ['dài']], '說得': [['shuō'], ['de']], '差得遠': [['chà'], ['de'], ['yuǎn']], '寫得': [['xiě'], ['de']], '做得': [['zuò'], ['de']], '覺得': [['jué'], ['de']], '記得': [['jì'], ['de']], '忙不過來': [['máng'], ['bú'], ['guò'], ['lái']], '為難': [['wéi'], ['nán']], '為了': [['wèi'], ['le']], '漲': [['zhǎng']], '拿著': [['ná'], ['zhe']], '寫著': [['xiě'], ['zhe']], '便當': [['biàn'], ['dāng']], '排骨': [['pái'], ['gǔ']], '方便': [['fāng'], ['biàn']], '聊聊': [['liáo'], ['liao']], '聽聽': [['tīng'], ['ting']], '看看': [['kàn'], ['kan']], '呢': [['ne']], '嗎': [['ma']], '吧': [['ba']], '啊': [['a']], '呃': [['è']], '咦': [['yí']], '喂': [['wéi']], '處理': [['chǔ'], ['lǐ']], '重要': [['zhòng'], ['yào']], '銀行': [['yín'], ['háng']], '朋友': [['péng'], ['you']], '老闆答應': [['lǎo'], ['bǎn'], ['dā'], ['yìng']], '答應': [['dā'], ['yìng']], '答應了': [['dā'], ['yìng'], ['le']], '嗯': [['ēn']]})
def tone(x):
    for i, cs in enumerate(('āēīōūǖ', 'áéíóúǘ', 'ǎěǐǒǔǚ', 'àèìòùǜ')):
        if any(c in x for c in cs): return i + 1
    return 0
# Chữ nhiều âm mà từ điển đọc sai: (cụm có chữ cần sửa trong < >, âm đúng)
DOC_LAI = [
    ('工地<倒>了', 'dǎo'), ('<切>蛋糕', 'qiē'), ('<切>了二十', 'qiē'), ('<切>蔥', 'qiē'), ('你<切>的', 'qiē'),
    ('在<教>阿雪', 'jiāo'), ('<教>個人', 'jiāo'), ('去<教>書', 'jiāo'), ('在<教>書', 'jiāo'), ('也<教>新', 'jiāo'),
    ('<教>新來', 'jiāo'), ('<教>給我', 'jiāo'), ('你<數>，你', 'shǔ'), ('一球<數>', 'shǔ'), ('負責<數>', 'shǔ'),
    ('要<數>人', 'shǔ'), ('人在<數>', 'shǔ'), ('開始<數>', 'shǔ'), ('早一點<數>', 'shǔ'), ('您在<數>', 'shǔ'),
    ('每天<數>', 'shǔ'), ('<數>不數', 'shǔ'), ('不<數>，', 'shǔ'), ('你<數>了', 'shǔ'), ('我<數>過', 'shǔ'),
    ('會<數>吧', 'shǔ'), ('一起<數>', 'shǔ'), ('從頭<數>', 'shǔ'), ('你<數>過', 'shǔ'), ('我在<數>', 'shǔ'),
    ('天我<數>', 'shǔ'), ('我<得>看數', 'děi'), ('她<得>先聽', 'děi'), ('你<得>自己', 'děi'), ('那我<得>趕', 'děi'),
    ('就<得>想好', 'děi'), ('我<得>跟你說', 'děi'), ('也<得>先洗', 'děi'), ('您<得>先跟', 'děi'), ('<種>橘子', 'zhòng'),
    ('<種>香蕉', 'zhòng'), ('您<種>的', 'zhòng'), ('<種>完', 'zhòng'), ('怎麼<種>', 'zhòng'), ('我<背>阿嬤', 'bēi'),
    ('握<著>手', 'zhe'), ('看<著>手', 'zhe'), ('我<調>的', 'tiáo'), ('已經<調>了', 'tiáo'), ('燈<轉>過', 'zhuàn'),
    ('每<轉>一圈', 'zhuàn'), ('<轉>的時候', 'zhuàn'), ('一直<轉>', 'zhuàn'), ('不<轉>了', 'zhuàn'), ('<都>送您', 'dōu'),
    ('<長>椅', 'cháng'), ('要<長>，', 'cháng'), ('要<長>。', 'cháng'), ('夠<長>', 'cháng'),
]
def py(z):
    p = lazy_pinyin(z, style=Style.TONE, errors=lambda x: list(x)); assert len(p) == len(z), z
    for i, c in enumerate(z[:-1]):   # biến điệu của 一 và 不 theo âm sau
        t, han = tone(p[i + 1]), '\u4e00' <= z[i + 1] <= '\u9fff'
        if c == '不' and han and z[i + 1] != '不' and z[i - 1:i] != '不': p[i] = 'bú' if t == 4 else 'bù'
        if c == '一' and han and (i == 0 or z[i - 1] not in '第十' and z[i - 2:i] != '星期') and z[i + 1] not in '二三四五六七八九月號': p[i] = 'yí' if t == 4 or z[i + 1] == '個' else 'yì'
        if c == '一' and i and (z[i - 1] in '第十' or z[i - 2:i] == '星期'): p[i] = 'yī'
    for i, c in enumerate(z):   # chữ nhiều âm, đọc theo cách Đài Loan
        a, b = z[i - 1] if i else '', z[i + 1:i + 2]
        if c == '著' and b == '想' and z[i - 1] == '遠': p[i] = 'zhuó'
        elif c == '著' and a != '睡' and b != '手' and z[i - 2:i] != '睡不': p[i] = 'zhe'
        if c == '得' and a: p[i] = 'dé' if a in '值不沒' or b in ('意', '體', '主') and a in '很別位' or b == '到' and a not in '聽做掛看拿聞喝查找' else 'děi' if a + b in ('就找', '，請', '我想', '，先', '我先', '午去', '就跟', '你答', '是快', '總重', '我重', '還騎') else 'de'
        if c == '個' and z[i - 1:i + 2] != '我個人': p[i] = 'ge'
        if c == '量' and a in ('', '，') and b in ('，', '。'): p[i] = 'liáng'
        if c == '一' and a == '百' and b == '十': p[i] = 'yī'
        if c == '教' and a not in ('指', '受', '請') and (b and b in '你我大教過' or a == '難'): p[i] = 'jiāo'
        if c == '覺' and (a in ('睡', '午') or z[i - 2:i] == '睡一'): p[i] = 'jiào'
        if c == '著' and z[i - 2:i] == '睡得': p[i] = 'zháo'
        if c == '姊': p[i] = 'jiě' if a != '姊' else 'jie'
        if c == '盛' and b in ('了', '。', '飯'): p[i] = 'chéng'
        if c == '數' and b in ('盤', '票'): p[i] = 'shǔ'
        if c == '背' and (b in ('你', '它', '了', '過') and a in ('來', '們', '您', '我') or b in ('著', '十', '重', '東') or z[i:i + 3] == '背得動' or a in ('我', '要') and b in ('…', '。')): p[i] = 'bēi'
        if c == '行' and a in ('一', '兩') and b != '人': p[i] = 'háng'
        if c == '會' and b == '計' and z[i + 2:i + 3] != '較': p[i] = 'kuài'
        if c == '倒' and z[i - 3:i] != '星期我' and (z[i:i + 3] in ('倒了！', '倒了，') and a in ('', '，') or a in ('等', '司', '我', '會', '天') and b in ('了', '，', '嗎', '的', '。') or z[i - 2:i] == '等你'): p[i] = 'dǎo'
        if c == '卷' and a == '一': p[i] = 'juǎn'
        if c == '切' and b == '成': p[i] = 'qiē'
        if c == '處' and b == '罰': p[i] = 'chǔ'
        if c == '重' and b == '來': p[i] = 'chóng'
        if c == '數' and (b == '了' and z[i + 2:i + 3] == '數' or z[i - 2:i] == '數了'): p[i] = 'shǔ'
        if c == '得' and (z[i - 1:i + 3] in ('是得公開', '我得回家', '就得先回')): p[i] = 'děi'
        if c == '得' and z[i - 1:i + 3] in ('我得了第',): p[i] = 'dé'
        if c == '通' and z[i - 1:i] in ('一', '幾', '三'): p[i] = 'tōng'
        if c == '為' and b == '止': p[i] = 'wéi'
        if c == '得' and z[i - 1:i] == '撐': p[i] = 'de'
        if c == '盡' and b in ('頭', '量'): p[i] = 'jìn'
        if c == '差' and z[i - 1:i] in ('誤', '時'): p[i] = 'chā'
        if c == '教' and b in tuple('它一了機他她奶你我們的過大') and z[i - 1:i] != '請': p[i] = 'jiāo'
        if c == '當' and (b in ('作', '成') or z[i + 1:i + 3] == '這是' or z[i - 1:i] in ('去', '來') and b in ('片', '木')): p[i] = 'dàng'
        if c == '為' and z[i - 1:i + 2] == '不為例': p[i] = 'wéi'
        if c == '量' and (b == '身' or z[i + 1:i + 3] == '一下' or z[i - 1:i] in ('尺', '以') and b in ('過', '。', '妳')): p[i] = 'liáng'
        if c == '中' and z[i - 1:i] in ('猜', '說') and b in ('了', '', '。'): p[i] = 'zhòng'
        if c == '待' and b == '在': p[i] = 'dāi'
        if c == '地' and i > 1 and (a == z[i - 2] or a in '漏聲情靜樣興' or a == '字' and b == '翻') and b not in ('方', '址', '圖', '瓜'): p[i] = 'de'
        if c == '切' and (b == '菜' or z[i + 1:i + 3] == '了十'): p[i] = 'qiē'
        if c == '背' and a == '們' and b == '的': p[i] = 'bēi'
        if c == '數' and a == '我' and b == '不': p[i] = 'shǔ'
        if c == '重' and b == '扣': p[i] = 'chóng'
        if c == '剝': p[i] = 'bō'
        if c == '切' and b in ('半', '蘿'): p[i] = 'qiē'
        if c == '數' and (b == '數' and a != '數' or a == '越' or a == '一' and b == '到' or a == '來' and b in ('。', '吧') or a == '會' and b == '球'): p[i] = 'shǔ'
        if c == '背' and z[i - 1:i + 3] == '要背。背': p[i] = 'bèi'
        if c == '當' and b in ('歌', '真'): p[i] = 'dàng'
        if c == '重' and b == '縫': p[i] = 'chóng'
        if c == '空' and z[i - 1:i + 2] == '先空下': p[i] = 'kòng'
        if c == '量' and (z[i + 1:i + 3] in ('得到', '不到') or a == '去'): p[i] = 'liáng'
        if c == '得' and z[i - 1:i] in ('打', '接', '量') and b == '到': p[i] = 'de'
        if c == '量' and a in ('己', '拜', '子') and b in ('水', '一', '的'): p[i] = 'liáng'
        if c == '得' and (z[i - 1:i] in ('坐', '摸', '活') and b == '到' or z[i - 1:i + 2] == '得得獎'): p[i] = 'de'
        if c == '得' and b == '獎': p[i] = 'dé'
        if c == '間' and b == '隔': p[i] = 'jiàn'
        if c == '得' and z[i - 1:i + 3] == '弄得到處': p[i] = 'de'
        if c == '檔' and b == '案': p[i] = 'dǎng'
        if c == '的': p[i] = p[i].replace('dī', 'de')
        if c == '得' and z[i - 2:i] == '捨不': p[i] = 'de'
        if c == '量' and (z[i - 1:i + 3] == '才量一次' or b == '體'): p[i] = 'liáng'
        if c == '教' and b == '得': p[i] = 'jiāo'
        if c == '當' and b == '帽': p[i] = 'dàng'
        if c == '長' and (b in ('袖', '度') or z[i - 1:i + 2] in ('像長了', '太長了')): p[i] = 'cháng'
        if c == '還' and (b == '盒' or z[i - 1:i + 2] == '要還，'): p[i] = 'huán'
        if c == '得' and z[i - 1:i + 2] == '那得買': p[i] = 'děi'
        if c == '期': p[i] = 'qí'
        if c == '乾' and b != '坤': p[i] = 'gān'
        if c == '倒' and b == '是': p[i] = 'dào'
        if c == '楚': p[i] = 'chu'
        if c == '中' and z[i + 1:i + 3] == '「獎': p[i] = 'zhòng'
        if c == '著' and z[i - 2:i] == '睡不': p[i] = 'zháo'
        if c == '還' and (b == '了' or b in ('。', '…') or z[i - 2:i + 2] == '方便還喔' or z[i - 1:i + 2] == '不還？' or b == '給' or z[i - 1:i + 3] == '就還你們' or a == '退' or b and b in '錢押鑰價' or z[i - 2:i + 1] in ('洗好再還', '好再還') or a == '不' and b != '是' or a + b in ('就你', '錢我', '會您', '個你', '會我', '部我', '部你', '他我', '沒你') or z[i - 1:i + 3] == '碗還得這'): p[i] = 'huán'
        if c == '量' and b in ('血', '過') and a != '力' or c == '量' and a == '先' and b == '血': p[i] = 'liáng'
        if c == '種' and b == '在': p[i] = 'zhòng'
        if c == '得' and (z[i - 1:i + 2] in ('買得到', '想得到', '用得到') and z[i - 2:i - 1] != '我'): p[i] = 'de'
        if c == '得' and z[i - 1:i + 3] in ('就得放棄', '我得說實'): p[i] = 'děi'
        if c == '當' and (z[i - 1:i + 2] in ('，當老', '就當您')): p[i] = 'dàng'
        if c == '調' and b == '成': p[i] = 'tiáo'
        if c == '還' and b == '看': p[i] = 'hái'
        if c == '長' and b == '頭' and z[i + 2:i + 3] == '髮': p[i] = 'cháng'
        if c == '空' and b == '著' and z[i + 2:i + 3] == '手': p[i] = 'kōng'
        if c == '著' and a == '空': p[i] = 'zhe'
        if c == '轉' and (z[i + 1:i + 5] in ('了一千', '到天亮') or z[i - 2:i] == '棉被' or z[i - 2:i] == '外面' or z[i + 1:i + 3] == '三圈'): p[i] = 'zhuàn'
        if c == '教' and a != '請' and (b in ('畫', '您', '球') or b == '到' and z[i + 2:i + 3] == '八'): p[i] = 'jiāo'
        if c == '數' and (a != '數' and b == '到' and a != '人' or b in ('球', '完', '火') or a == '著' or b == '得'): p[i] = 'shǔ'
        if c == '得' and z[i - 1:i + 2] == '就得坐': p[i] = 'děi'
        if c == '種' and (b in ('蔥', '下') or z[i + 1:i + 3] in ('一點', '一半') or z[i - 1:i + 2] == '以種嗎'): p[i] = 'zhòng'
        if c == '轉' and z[i + 1:i + 4] == '到天亮': p[i] = 'zhuàn'
        if c == '調' and b in ('高', '回', '低'): p[i] = 'tiáo'
        if c == '背' and (b in ('一', '我') or z[i + 1:i + 3] == '在自'): p[i] = 'bēi'
        if c == '倒' and (a == '暈' or z[i - 2:i] == '大車'): p[i] = 'dǎo'
    for x, y in DOC_LAI:   # đọc lại theo cả cụm: chữ nằm giữa hai dấu < >
        k = x.index('<')
        for m in re.finditer(re.escape(x.replace('<', '').replace('>', '')), z): p[m.start() + k] = y
    s = ' '.join(x.strip() for x in p if x.strip())
    s = re.sub(r'\s+([，。？！、；：」』])', r'\1', s); s = re.sub(r'([「『])\s*', r'\1', s); s = re.sub(r'… …', '……', s)
    for a, b in {'，': ', ', '。': '. ', '？': '? ', '！': '! ', '……': '… ', '…': '…', '、': ', ', '「': '“', '」': '”', '『': '‘', '』': '’', '：': ': ', '；': '; '}.items(): s = s.replace(a, b)
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.sub(r'\s+([,.?!…”’])', r'\1', s)
    for a in ('ā bǎo', 'ā hǎi', 'ā dé', 'yǔ xiáng', 'xiǎo jié', 'tái nán', 'tái běi', 'tái wān', 'míng ān', 'xiǎo lián', 'xiǎo qíng', 'yuè hé', 'yuè nán', 'nán mén', 'kǒng miào', 'ā méi', 'ā kǎi', 'xiǎo yè', 'xī mén dīng', 'gāo xióng', 'xiǎo wén', 'huā lián', 'xiǎo měi', 'tái zhōng', 'xiǎo wǔ', 'ā lán', 'ā qiáng', 'ā fú', 'xiǎo chūn', 'ā yù', 'ā shān', 'xiǎo xuě', 'ā lóng', 'ā yuè', 'xiǎo mǐn', 'jiǔ fèn', 'měi měi', 'xuě qiú', 'xiǎo qí', 'ā shuǐ', 'hú zhì míng', 'xiǎo táng', 'ā zé', 'xiǎo hóng', 'xiǎo níng', 'bó yǔ', 'yǔ chén', 'shěn qīng', 'xiǎo mǎn', 'ā dí', 'xiǎo bā', 'ā gǔ', 'ā fèng', 'qiū yuè', 'ā lì', 'ā chéng', 'xiǎo yuè', 'duǒ duo', 'duǒ duǒ', 'xiǎo yàn', 'èr hǎi'): s = re.sub(r'(?<![a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])' + a, a.title(), s)
    s = s.replace('xìng hé', 'xìng Hé').replace('hé xiǎo lián', 'Hé Xiǎo Lián').replace('hé Xiǎo', 'Hé Xiǎo').replace('xìng chén', 'xìng Chén').replace('iǎo chén', 'iǎo Chén').replace('chén jīng', 'Chén jīng').replace('chén xiān', 'Chén xiān').replace('lín ā', 'Lín ā').replace(' ～', '').replace('O K', 'OK').replace('— —', '—').replace('hé xiān shēng', 'Hé xiān shēng').replace('xìng ruǎn', 'xìng Ruǎn').replace('wáng lǎo', 'Wáng lǎo').replace('zhōu lǎo bǎn', 'Zhōu lǎo bǎn').replace('hé yé ye', 'Hé yé ye').replace('luó xiān', 'Luó xiān').replace('xìng luó', 'xìng Luó').replace('wú nǎi', 'Wú nǎi')
    s = re.sub(r'(?<![a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])(fāng xiān shēng|dù xiān shēng|gù xiān shēng|táng xiān shēng|gé bó bo|jiǎn tài tai|jīn lǎo bǎn|qiū jiě|xìng fāng|xìng dù|lǎo táng)', lambda m: ('xìng ' + m[1][5:].title() if m[1].startswith('xìng') else 'lǎo Táng' if m[1] == 'lǎo táng' else m[1][0].upper() + m[1][1:]), s)
    return re.sub(r'(^|[.?!] ?[”’]?\s?|: “|^“)([a-zāáǎàēéěèōóǒòêü])', lambda m: m[1] + m[2].upper(), s)
def L(z, v): return [z, py(z), v]
def O(t, z, v, go=None, r=None, why=None, rel=None, mood=None, set=None, need=None, by=None):
    if rel is None: rel = 1 if t == 'ok' else -1 if go else 0
    d = dict(t=t, l=L(z, v), rel=rel)
    if go: d['go'] = go
    if r: d['r'] = L(*r)
    for k, x in (('why', why), ('mood', mood), ('set', set), ('need', need), ('by', by)):
        if x: d[k] = x
    return d
def N(bg, who, mood, z, v, g=None, o=None, nar=None, nat=None, alt=None, end=None, pl=None, pre=None):
    d = dict(bg=bg, who=who, mood=mood, l=L(z, v))
    if g: d['g'] = g
    if o: d['o'] = o
    if nar: d['nar'] = nar
    if nat:   # gắn vào câu đáp mà nó diễn đạt lại (mặc định: câu hợp đầu tiên; nat[2] = số thứ tự khác)
        i = nat[2] if len(nat) > 2 else next(i for i, x in enumerate(o) if x['t'] == 'ok' and 'need' not in x)
        o[i]['nat'] = L(nat[0], nat[1])
    if alt: d['alt'] = dict(need=alt[0], l=L(alt[1], alt[2]))
    if end: d['end'] = end
    if pl: d['pl'] = pl
    if pre: d['pre'] = [dict(who=w, l=L(z, v)) for w, z, v in pre]
    return d

# Lấy chương k ở cấp lv: cùng hình dạng với STORY[k], chỉ thay chữ. Câu đáp giữ thứ tự, nút kế, cờ như bản gốc.
AT_LV = '''window.storyAt = (k, lv) => {
  const c = window.STORY[k], nodes = {};
  Object.keys(c.nodes).forEach((i) => {
    const x = c.nodes[i], v = x.lv && x.lv[lv];
    if (!v) { nodes[i] = x; return; }
    const y = nodes[i] = Object.assign({}, x, { l: v.l || x.l });
    if (v.pre) y.pre = x.pre.map((m, j) => ({ who: m.who, l: v.pre[j] }));
    if (x.alt && v.alt) y.alt = { need: x.alt.need, l: v.alt };
    if (x.o) y.o = x.o.map((o, j) => { const q = v.o[j]; if (!q) return o; const z = Object.assign({}, o, q); if (lv !== 'A2') delete z.nat; return z; });
  });
  return Object.assign({}, c, { nodes });
};
/* Người chơi không chọn cấp. Mỗi lượt máy lấy một trong ba bộ câu (dễ, vừa, khó) hợp với sức người chơi, ưu tiên bộ chưa gặp; hết chương thì ước tính cấp.
   sv: phần lưu lâu dài của người chơi (thêm sv.seen, sv.est); run: ván đang chơi (thêm run.lv, run.by). Khung chat tự lưu hai thứ này. */
window.TALK = (() => {
  const LV = ['A2', 'B1', 'B2'], memo = {}, at = (k, lv) => memo[k + lv] || (memo[k + lv] = window.storyAt(k, lv).nodes);
  // t: sức người chơi trên thang 0 (A2), 1 (B1), 2 (B2); t = d nghĩa là hiểu chắc một nửa số câu bộ d, t = d + 1 là khoảng chín phần mười
  const est = (sv) => sv.est || (sv.est = { t: 1.3, n: 0 }), name = (t) => (t < .5 ? 'A1' : t < 1.45 ? 'A2' : t < 2.4 ? 'B1' : t < 3.4 ? 'B2' : 'C1');
  const up = (k) => window.STORY[k].up || 0;   // chương band A dễ hơn ba bộ thường một bậc (-1), band C khó hơn một bậc (1)
  return {
    node(sv, run, id) {   // nút của lượt này; gọi lại cùng ván thì vẫn ra đúng bộ câu cũ
      const x = window.STORY[run.k].nodes[id]; run.lv = run.lv || {}; sv.seen = sv.seen || {};
      if (!(id in run.lv)) {
        const s = sv.seen[id] = sv.seen[id] || [0, 0, 0], t = est(sv).t + .25 * Math.min(3, sv.est.s || 0), cost = (i) => s[i] * 2.2 + Math.abs(i + up(run.k) + .5 - t), tie = x.tie && sv.tie && sv.tie[x.tie];
        const i = !x.lv ? 1 : tie !== undefined ? tie : [1, 0, 2].reduce((a, b) => (cost(b) < cost(a) ? b : a));
        run.lv[id] = i; s[i]++; (sv.tie = sv.tie || {})[id] = i;
      }
      return at(run.k, LV[run.lv[id]])[id];
    },
    mark(sv, run, id, ok, opts) {   // chỉ gọi cho câu đáp đầu tiên của mỗi lượt; opts: các câu đáp đang hiện
      const e = est(sv), g = run.lv[id], d = g + up(run.k), top = Math.max(3.2 + Math.max(0, up(run.k)), e.t), c = opts.filter((o) => o.t === 'ok').length / opts.length, p = c + (1 - c) / (1 + Math.exp(2.2 * (d - e.t)));
      e.t = Math.max(-.8, Math.min(top, e.t + (e.n < 25 ? .7 : .4) * ((ok ? 1 : 0) - p))); e.n++; e.s = ok ? (e.s || 0) + 1 : 0;   // s: số lượt đúng liền nhau, càng dài càng thử câu khó hơn
     
      const b = (run.by = run.by || [[0, 0], [0, 0], [0, 0]])[g]; b[1]++; if (ok) b[0]++;
    },
    level(sv) { return sv.est && sv.est.n >= 6 ? name(sv.est.t) : ''; },   // rỗng: chưa đủ câu để ước tính
  };
})();
'''

AGAIN = '''/* Ôn câu sai ngay trong truyện (dữ liệu: tools/world/review.py). Chọn sai một cặp dễ nhầm thì vài chương sau một người quen nhắn tin, bắt chọn lại cặp ấy
   trong tình huống khác. Tin chỉ chen vào lúc truyện đổi nơi hoặc nhảy giờ, nhiều nhất hai tin một chương. sv.rv: phần lưu lâu dài; run.rv: ván đang chơi. */
window.AGAIN = (() => {
  const D = window.AGAIN_DATA, by = {}, cut = {}, MAX = 2; D.forEach((x) => x.on.forEach((z) => { by[z] = x; }));
  const mem = (sv) => sv.rv || (sv.rv = { c: 0, m: {}, ok: {} });   // c: số chương đã mở; m[id]: d = gặp lại từ chương thứ mấy, n = số lần đúng liền, q = số tin đã gửi; ok: đã nhớ
  const game = (sv, run) => run.rv || (mem(sv).c++, run.rv = { v: [], at: {}, got: [], miss: [] });
  const cast = (k) => new Set(Object.values(window.STORY[k].nodes).flatMap((n) => [n.who, ...(n.pre || []).map((p) => p.who)]));
  function breaks(k) {   // các nút mở cảnh mới, trừ hai nút đầu
    if (cut[k]) return cut[k];
    let day = 0, min = 0, pl = ''; const N = window.STORY[k].nodes, out = cut[k] = {};
    Object.keys(N).forEach((i, j) => {
      const n = N[i], p = n.pl || n.bg, far = n.at && (n.at[0] !== day || n.at[1] - min >= 15);
      if (n.at) [day, min] = n.at;
      if (j > 1 && !n.end && (far || p !== pl)) out[i] = 1;
      pl = p;
    });
    return out;
  }
  return {
    miss(sv, run, zh) {   // gọi mỗi khi người chơi chọn một câu không hợp; zh: câu đã chọn
      const x = by[zh]; if (!x) return;
      const m = mem(sv); game(sv, run); const o = m.m[x.id]; delete m.ok[x.id];
      m.m[x.id] = { d: m.c + 1, n: 0, q: o ? o.q : 0 };
    },
    next(sv, run, id) {   // gọi trước khi hiện nút id; trả về tin cần hỏi hoặc null. Gọi lại cùng nút mà chưa trả lời thì vẫn ra đúng tin cũ
      const g = game(sv, run), m = mem(sv), item = (a) => { const x = D.find((y) => y.id === a[0]); return x && Object.assign({ id: x.id, name: x.name, note: x.note }, x.q[a[1]]); };
      if (id in g.at) return g.at[id][2] ? null : item(g.at[id]);
      const seen = g.v.length; if (!g.v.includes(id)) g.v.push(id); else return null;
      const sent = Object.keys(g.at); if (!breaks(run.k)[id] || sent.length >= MAX || (sent.length && seen - g.v.indexOf(sent[sent.length - 1]) < 2)) return null;
      const role = window.WORLD.roles.find((r) => r.chs.includes(run.k)), here = cast(run.k), met = new Set();
      role.chs.forEach((k) => { if (k !== run.k && (sv.last || {})[k]) cast(k).forEach((w) => met.add(w)); });
      const used = sent.map((i) => g.at[i][0]), due = Object.keys(m.m).filter((i) => m.m[i].d <= m.c && !used.includes(i)).sort((a, b) => m.m[a].d - m.m[b].d);
      for (const i of due) {
        const x = D.find((y) => y.id === i); if (!x) continue;
        const l = x.q.map((q, j) => j).filter((j) => met.has(x.q[j].who) && !here.has(x.q[j].who)); if (!l.length) continue;
        const j = l[m.m[i].q % l.length]; g.at[id] = [i, j, 0]; return item(g.at[id]);
      }
      return null;
    },
    done(sv, run, id, ok) {   // câu đáp đầu tiên cho tin ở nút id: đúng thì ba chương sau hỏi lần nữa, đúng hai lần liền thì thôi; sai thì chương kế gặp lại
      const g = run.rv, a = g && g.at[id]; if (!a || a[2]) return; a[2] = 1;
      const m = mem(sv), e = m.m[a[0]]; if (!e) return; e.q++;
      if (!ok) { e.n = 0; e.d = m.c + 1; g.miss.push(a[0]); return; }
      g.got.push(a[0]); if (++e.n >= 2) { delete m.m[a[0]]; m.ok[a[0]] = 1; } else e.d = m.c + 3;
    },
    summary(sv, run) {   // cho màn cuối chương: got = nhớ lại đúng, miss = còn nhầm, wait = số cặp còn chờ gặp lại
      const g = run.rv || { got: [], miss: [] }, nm = (l) => l.map((i) => D.find((x) => x.id === i)).filter(Boolean).map((x) => x.name);
      return { got: nm(g.got), miss: nm(g.miss), wait: Object.keys(mem(sv).m).length };
    },
  };
})();
'''
CH = {}
CH['an'] = dict(start='s1', nodes=dict(
 s1=N('hem', 'lin', 'calm', '哎唷，都八點了，還下這麼大的雨！你找誰啊？', 'Ối dào, tám giờ rồi mà còn mưa to thế này! Cháu tìm ai đấy?', 'Cho cô biết bạn là ai và tới đây làm gì.', [
   O('ok', '阿姨您好，我是明安，今天要搬進來。', 'Cháu chào cô, cháu là Minh An, hôm nay cháu dọn vào.', 's2', rel=2),
   O('off', '我是明安。房間在哪裡？', 'Tôi là Minh An. Phòng ở đâu?', r=('哎唷，先別急啦。你有什麼事啊？', 'Ối dào, từ từ đã nào. Cháu có việc gì thế?'), why='Đúng ngữ pháp nhưng cộc. Gặp người lớn lần đầu nên chào 您好 và nói lý do mình tới trước khi hỏi.', rel=-1, mood='worry'),
   O('bad', '我要買你的房子。', 'Tôi muốn mua nhà của cô.', r=('買？哎唷，阿姨的房子不賣啦！', 'Mua á? Ối dào, nhà cô không bán đâu!'), why='買 là mua. Thuê nhà là 租房子, dọn vào ở là 搬進來.', rel=-1, mood='worry')],
   nar='Tám giờ tối, trời mưa. Bạn là Minh An, vừa xuống máy bay, kéo vali tới phố Nguyệt Hà. Một cô mở cửa nhà trọ.', nat=('阿姨好，我是明安，今天搬進來。', '阿姨好 gọn hơn 阿姨您好 mà vẫn lễ phép.')),
 s2=N('hem', 'lin', 'happy', '哎唷，是明安啊！阿姨等你很久了。你吃飽了嗎？', 'Ối dào, Minh An đấy à! Cô chờ cháu lâu lắm rồi. Cháu ăn cơm chưa?', 'Đáp lại lời hỏi thăm của cô.', [
   O('ok', '還沒，我剛下飛機。', 'Dạ chưa, cháu vừa xuống máy bay.', 's4', r=('還沒吃？那怎麼行！巷口的咖啡館有熱湯，等一下快去吃，聽到沒？', 'Chưa ăn á? Thế sao được! Quán cà phê đầu hẻm có canh nóng, lát nữa đi ăn ngay, nghe chưa?'), rel=1, set='doi'),
   O('ok', '吃飽了，謝謝阿姨關心。', 'Cháu ăn rồi, cảm ơn cô quan tâm.', 's4', r=('那就好，那就好。想喝熱的，巷口有一家咖啡館，老闆人很好啦。', 'Thế thì tốt, thế thì tốt. Muốn uống gì nóng thì đầu hẻm có quán cà phê, ông chủ tốt lắm.'), rel=1),
   O('off', '你為什麼問我吃飯？', 'Sao cô lại hỏi cháu chuyện ăn cơm?', r=('沒有啦，阿姨只是關心你嘛。', 'Có gì đâu, cô chỉ quan tâm cháu thôi mà.'), why='你吃飽了嗎 là lời hỏi thăm thân mật của người Đài Loan, không phải tra hỏi. Chỉ cần đáp 吃飽了 hoặc 還沒.', rel=-1, mood='worry')],
   nat=('還沒耶，剛下飛機。', 'Thêm 耶 ở cuối câu nghe mềm và gần gũi hơn.')),
 s4=N('hem', 'lin', 'calm', '來來來，阿姨跟你說。房租一個月八千五，水費包在裡面，電費另外算。', 'Nào nào, cô bảo này. Tiền nhà một tháng 8.500, đã gồm tiền nước, tiền điện tính riêng.', 'Bạn chưa rõ tiền điện. Hỏi lại cho chắc.', [
   O('ok', '請問電費怎麼算？', 'Cho cháu hỏi tiền điện tính thế nào ạ?', 's5', rel=1),
   O('off', '電費是什麼？', 'Tiền điện là gì?', r=('哎唷，就是你開燈、吹冷氣要付的錢啊。', 'Ối dào, là tiền cháu trả khi bật đèn, bật điều hòa đó.'), why='Câu này hỏi "tiền điện là cái gì". Muốn hỏi cách tính thì dùng 怎麼算.', mood='worry'),
   O('bad', '所以電費也包在裡面，對嗎？', 'Vậy tiền điện cũng gồm trong đó rồi, đúng không ạ?', r=('沒有沒有，包水不包電啦。', 'Không không, gồm nước chứ không gồm điện đâu.'), why='另外算 nghĩa là tính riêng. Cô nói tiền nước gồm trong tiền nhà (包在裡面), còn tiền điện thì không.', mood='worry')],
   nat=('那電費怎麼算？', 'Đang nói chuyện liền mạch thì mở đầu bằng 那 (vậy thì) là tự nhiên nhất.')),
 s5=N('hem', 'lin', 'calm', '看電表，一度五塊。還有啊，晚上十一點以後要小聲一點，樓下的爺爺很早睡喔。', 'Xem đồng hồ điện, một số năm đồng. Còn nữa này, sau 11 giờ đêm phải nhỏ tiếng, ông cụ tầng dưới ngủ sớm đấy.', 'Cho cô biết bạn đã hiểu.', [
   O('ok', '好，十一點以後我會安靜一點。', 'Dạ, sau 11 giờ cháu sẽ giữ yên lặng.', 's6', rel=1),
   O('off', '我十一點睡覺。', 'Cháu ngủ lúc 11 giờ.', r=('哎唷，你幾點睡都可以，小聲就好啦。', 'Ối dào, cháu ngủ mấy giờ cũng được, nhỏ tiếng là được.'), why='Cô không hỏi giờ ngủ của bạn. Cô nhờ bạn giữ yên lặng, nên đáp là mình sẽ làm theo.'),
   O('bad', '爺爺為什麼不晚一點睡？', 'Sao ông không ngủ muộn hơn?', r=('明安啊，不可以這樣說話喔。', 'Minh An à, không được nói thế nhé.'), why='Câu này nghe như đòi người lớn tuổi phải đổi vì mình, khá vô lễ.', rel=-2, mood='worry')],
   nat=('好，我會小聲一點。', 'Lặp lại đúng chữ cô vừa dùng (小聲一點) là cách xác nhận gọn nhất.')),
 s6=N('phong', None, None, '星期五晚上，我在月河咖啡館等你。', 'Tối thứ Sáu, tôi chờ ở quán cà phê Nguyệt Hà.', 'Hôm nay đúng là thứ Sáu. Bạn làm gì?', [
   O('ok', '去問阿姨：「這本筆記本是誰的？」', 'Đi hỏi cô Lâm: "Cuốn sổ này của ai ạ?"', 's7'),
   O('ok', '帶著筆記本，先去咖啡館看看。', 'Mang cuốn sổ, sang quán cà phê xem trước đã.', 's8'),
   O('off', '把筆記本丟掉。', 'Vứt cuốn sổ đi.', r=('……好像有人還在等。', '…Hình như vẫn còn người đang chờ.'), why='把 + đồ vật + 丟掉 là câu đúng. Nhưng bạn cầm sổ lên rồi lại đặt xuống: có người đang chờ ai đó trong dòng chữ này.')],
   nar='Cô Lâm đưa bạn lên phòng 302 rồi xuống nhà. Trên bàn có một cuốn sổ cũ bìa nâu. Trang cuối viết:'),
 s7=N('phong', 'lin', 'worry', '啊，那個喔！那是以前的房客留下來的啦。她姓何，五年前就搬走了。', 'À, cái đó hả! Của người thuê trước để lại đấy. Cô ấy họ Hà, dọn đi từ năm năm trước rồi.', 'Hỏi thêm hoặc ngỏ ý giúp.', [
   O('ok', '她有沒有說要去哪裡？', 'Cô ấy có nói là đi đâu không ạ?', 's8', r=('她說想去南部，後來就沒有消息了，唉。你去問問咖啡館的周老闆啦。', 'Cô ấy nói muốn xuống miền Nam, sau đó thì bặt tin luôn, haizz. Cháu đi hỏi ông chủ Chu ở quán cà phê xem.'), rel=1, set='ho'),
   O('ok', '我想把筆記本還給她，可以嗎？', 'Cháu muốn trả cuốn sổ cho cô ấy, được không ạ?', 's8', r=('哎唷，你真熱心！去問問咖啡館的周老闆啦，他認識很多人。', 'Ối dào, cháu tốt bụng quá! Đi hỏi ông chủ Chu ở quán cà phê ấy, ông ấy quen nhiều người.'), rel=2, set='ho', mood='happy'),
   O('off', '她姓什麼？', 'Cô ấy họ gì ạ?', r=('哎唷，阿姨剛剛說了，她姓何啊。', 'Ối dào, cô vừa nói rồi mà, cô ấy họ Hà.'), why='Cô đã nói 她姓何. Nếu nghe không kịp, hãy nói 不好意思，可以再說一次嗎？')],
   nar='Cô Lâm nhìn cuốn sổ, giọng nhỏ lại.', nat=('那她有說要去哪裡嗎？', 'Người Đài Loan hay dùng 有 + động từ để hỏi chuyện đã xảy ra, thay cho 有沒有.')),
 s8=N('quan', 'qing', 'calm', '歡迎光臨～！哇，你全身都濕了耶！要不要先擦一擦？', 'Chào mừng quý khách! Oa, bạn ướt hết cả rồi kìa! Lau khô trước đã nhé?', 'Nhận lời giúp.', [
   O('ok', '好，謝謝。可以借我一條毛巾嗎？', 'Vâng, cảm ơn. Cho mình mượn một cái khăn được không?', 's9', rel=2),
   O('off', '不要，我要咖啡。', 'Không, tôi muốn cà phê.', 's9', r=('喔……好喔，那我知道了。', 'Ồ… vâng ạ, vậy mình biết rồi.'), why='Từ chối bằng 不要 nghe gắt. Khi người ta có ý tốt, nên nói 不用了，謝謝.', rel=-2, mood='worry'),
   O('bad', '好，我想洗澡。', 'Được, tôi muốn tắm.', r=('蛤？洗澡？我們這裡是咖啡館耶！', 'Hả? Tắm á? Ở đây là quán cà phê mà!'), why='擦 là lau, 洗澡 là tắm. Tiểu Tình chỉ hỏi bạn có muốn lau khô người không.', mood='worry')],
   nar='Bạn ôm cuốn sổ chạy qua cơn mưa tới quán cà phê đầu hẻm. Một bạn nhân viên tròn mắt nhìn bạn.', nat=('可以跟你借一條毛巾嗎？', 'Mượn đồ của ai: 跟 + người + 借 + đồ. Nghe tự nhiên hơn 借我.')),
 s9=N('quan', 'qing', 'happy', '今天超冷的，我超推薦熱薑茶！你想喝什麼？', 'Hôm nay lạnh kinh khủng, bạn thử trà gừng nóng nhé, ngon lắm! Bạn muốn uống gì?', 'Gọi đồ uống.', [
   O('ok', '那我要一杯熱薑茶，謝謝。', 'Vậy cho mình một cốc trà gừng nóng, cảm ơn.', 's10', rel=1),
   O('ok', '薑茶可以做無糖的嗎？', 'Trà gừng làm không đường được không?', 's10', r=('可以啊！那我幫你做無糖的喔！', 'Được chứ! Vậy mình làm không đường cho bạn nhé!'), rel=1),
   O('bad', '給我一個熱。', 'Cho tôi một cái nóng.', r=('蛤？一個熱……什麼？', 'Hả? Một cái nóng… gì cơ?'), why='熱 là tính từ, phải có tên món đi sau. Đồ uống đếm bằng 杯: 一杯熱薑茶.', mood='worry')],
   nat=('一杯熱薑茶，內用，謝謝。', 'Gọi món ở quán có thể bỏ 我要, và báo luôn 內用 (uống tại quán) hay 外帶 (mang đi).'),
   alt=('doi', '欸欸，林阿姨打電話來，說你還沒吃飯，我留了一碗熱湯給你喔！你想喝什麼？', 'Này này, cô Lâm vừa gọi, bảo bạn chưa ăn, mình để phần bạn một bát canh nóng rồi đó! Bạn muốn uống gì?')),
 s10=N('quan', 'zhou', 'worry', '……這本筆記本，你從哪裡拿到的？', '…Cuốn sổ này, cháu lấy ở đâu?', 'Giải thích vì sao bạn có cuốn sổ.', [
   O('ok', '在我房間的桌子上。我今天剛搬來。', 'Ở trên bàn trong phòng cháu. Hôm nay cháu mới dọn tới.', 's11', rel=2),
   O('off', '這是我的筆記本。', 'Đây là sổ của cháu.', r=('是嗎？上面寫的不是你的名字。', 'Vậy sao? Tên ghi trên đó không phải tên cháu.'), why='Ông hỏi 從哪裡 (từ đâu). Nói dối ở đây làm ông mất lòng tin.', rel=-2),
   O('bad', '我從越南來的。', 'Cháu từ Việt Nam tới.', r=('我沒問你。我問的是筆記本。', 'Chú không hỏi cháu. Chú hỏi cuốn sổ.'), why='從哪裡來 hỏi người, còn 從哪裡拿到 hỏi đồ vật lấy ở đâu.')],
   nar='Ông chủ mang trà ra, thấy cuốn sổ trên bàn thì khựng lại.', nat=('在我房間桌上，我今天剛搬來。', 'Nói nhanh thường gọn 桌子上 thành 桌上.')),
 s11=N('quan', 'zhou', 'calm', '小蓮的字。每個星期五，有一位老先生坐在窗邊，等她。', 'Chữ của Tiểu Liên. Mỗi thứ Sáu, có một ông cụ ngồi bên cửa sổ, chờ cô ấy.', 'Hỏi tiếp để hiểu câu chuyện.', [
   O('ok', '她是不是姓何？房東說她五年前搬走了。', 'Có phải cô ấy họ Hà không ạ? Chủ nhà nói cô ấy dọn đi năm năm trước.', 's12', r=('對。你怎麼知道？……那位老先生，也姓何。', 'Đúng. Sao cháu biết?… Ông cụ ấy cũng họ Hà.'), rel=3, need='ho', set='manh', by='Nhờ bạn đã hỏi cô Lâm'),
   O('ok', '那位老先生今天也來了嗎？', 'Hôm nay ông cụ ấy có tới không ạ?', 's12', rel=1),
   O('off', '老先生很老嗎？', 'Ông cụ có già lắm không ạ?', r=('……他在等人。這才是重點。', '…Ông ấy đang chờ người. Đó mới là điều quan trọng.'), why='老先生 đã có nghĩa là ông cụ. Câu hỏi này lạc khỏi chuyện chính: ai chờ ai, chờ vì sao.', rel=-1, mood='worry')],
   nat=('那他今天有來嗎？', '有 + động từ (有來嗎) là cách hỏi rất Đài Loan.')),
 s12=N('quan', 'he', 'calm', '年輕人啊……你剛剛說的，是小蓮嗎？', 'Cháu ơi… cháu vừa nói, là Tiểu Liên phải không?', 'Quyết định của bạn.', [
   O('ok', '爺爺，這本筆記本可能是小蓮留給您的。', 'Ông ơi, cuốn sổ này có lẽ là Tiểu Liên để lại cho ông.', 'eA', rel=3),
   O('ok', '不好意思，我還不確定，我想先問清楚。', 'Xin lỗi ông, cháu chưa chắc, cháu muốn hỏi cho rõ trước đã.', 'eB', rel=1),
   O('off', '你認錯人了。', 'Ông nhận nhầm người rồi.', r=('是嗎……可是啊，爺爺聽得很清楚。', 'Vậy à… nhưng mà, ông nghe rõ lắm.'), why='認錯人 là nhận nhầm người. Ông không nhầm bạn với ai, ông nghe thấy một cái tên. Với người lớn tuổi nên dùng 您.', rel=-1)],
   nar='Bên cửa sổ, một ông cụ đội mũ ngẩng lên. Trên bàn ông có hai chiếc tách, một tách trống.', nat=('爺爺，這本好像是小蓮要給您的。', '好像 (hình như) nhẹ hơn 可能 khi bạn chưa chắc.')),
 eA=N('quan', 'he', 'happy', '五年了啊……謝謝你，孩子。下星期五，你願意再來陪爺爺坐一坐嗎？', 'Năm năm rồi đấy… Cảm ơn cháu. Thứ Sáu tuần sau, cháu lại tới ngồi với ông một lát nhé?', end=['Cuốn sổ về với ông Hà', 'Ông lật tới trang cuối rồi im lặng rất lâu. Tiểu Liên cũng từng ngồi đây chờ ông, vào một tối thứ Sáu khác.']),
 eB=N('quan', 'he', 'calm', '不急，不急，慢慢來。爺爺每個星期五，都在這裡。', 'Không vội, không vội, cứ từ từ. Thứ Sáu nào ông cũng ở đây.', end=['Bạn giữ cuốn sổ thêm một tuần', 'Về phòng, bạn mở sổ ra lần nữa. Kẹp giữa hai trang là một vé tàu đi Đài Nam, chưa bấm lỗ.'])))

CH['hai'] = dict(start='w1', nodes=dict(
 w1=N('quan', 'zhou', 'worry', '現在六點零五分。你遲到了。', 'Bây giờ là sáu giờ năm phút. Cháu đến muộn.', 'Xin lỗi ông chủ.', [
   O('ok', '不好意思，路上塞車。我下次會早一點出門。', 'Xin lỗi chú, đường kẹt xe. Lần sau cháu sẽ ra khỏi nhà sớm hơn.', 'w2', rel=2),
   O('off', '才五分鐘而已。', 'Có năm phút thôi mà.', r=('五分鐘，也是遲到。', 'Năm phút cũng là muộn.'), why='才……而已 (chỉ… thôi) làm lỗi nghe nhỏ đi, giống như bạn không thấy mình sai.', rel=-2),
   O('bad', '沒關係。', 'Không sao đâu.', r=('……「沒關係」是我說的，不是你說的。', '…"Không sao" là để chú nói, không phải cháu.'), why='沒關係 là lời của người tha lỗi. Người có lỗi nói 不好意思 hoặc 對不起.', rel=-1)],
   nar='Sáu giờ tối, trời bắt đầu mưa. Bạn là A Hải (阿海), hôm nay đi làm buổi đầu ở quán cà phê Nguyệt Hà. Ông chủ khoanh tay nhìn bạn.', nat=('不好意思，路上塞車，我下次早點出門。', 'Lỗi nhỏ thì người Đài Loan dùng 不好意思 nhiều hơn 對不起.')),
 w2=N('quan', 'zhou', 'calm', '好。客人進來，第一句說什麼？', 'Được. Khách bước vào, câu đầu tiên nói gì?', 'Trả lời ông chủ.', [
   O('ok', '歡迎光臨！', 'Chào mừng quý khách!', 'w3', rel=1),
   O('off', '你好，你是誰？', 'Xin chào, bạn là ai?', r=('你是店員，不是警察。', 'Cháu là nhân viên quán, không phải cảnh sát.'), why='你是誰 nghe như tra hỏi. Nhân viên chào khách bằng 歡迎光臨.', mood='worry'),
   O('bad', '謝謝，慢走！', 'Cảm ơn, quý khách đi thong thả!', r=('客人剛進來，你就要他走？', 'Khách vừa vào, cháu đã đuổi?'), why='慢走 là lời tiễn khách khi họ ra về.', mood='worry')],
   nat=('歡迎光臨，內用還是外帶？', 'Ở quán thật, câu chào thường nối luôn với câu hỏi uống tại quán hay mang đi.')),
 w3=N('quan', 'qing', 'happy', '嗨嗨，我是小晴！杯子在上面那一層，牛奶在冰箱裡喔。先幫我拿兩個杯子，好嗎？', 'Chào bạn, mình là Tiểu Tình! Tách ở ngăn trên, sữa trong tủ lạnh nhé. Lấy giúp mình hai cái tách trước được không?', 'Nhận việc. Nghe chưa kịp thì hỏi lại.', [
   O('ok', '好，在上面那一層，對嗎？', 'Được, ở ngăn trên đúng không?', 'w4', r=('對對對！哇，你學得超快的！', 'Đúng đúng đúng! Oa, bạn học siêu nhanh luôn!'), rel=1),
   O('ok', '不好意思，可以再說一次嗎？', 'Xin lỗi, nói lại một lần được không?', 'w4', r=('沒問題！兩個杯子，在上面喔！', 'Không thành vấn đề! Hai cái tách, ở phía trên nhé!'), rel=1),
   O('off', '好，我去拿牛奶。', 'Được, để mình đi lấy sữa.', r=('啊，不是牛奶啦，是杯子喔！', 'A, không phải sữa đâu, là tách nhé!'), why='Cô ấy nhắc tới sữa, nhưng việc nhờ nằm sau chữ 幫我: 幫我拿兩個杯子.', mood='worry')],
   nat=('好喔，上面那層對不對？', '好喔 thân thiện hơn 好, hay dùng với đồng nghiệp ngang tuổi.')),
 w4=N('quan', 'he', 'calm', '六點半，剛剛好……年輕人啊，老樣子，麻煩你了。', 'Sáu rưỡi, vừa đúng giờ… Cháu à, như mọi khi nhé, phiền cháu.', 'Ông là khách quen, còn bạn là người mới. Xử lý thế nào?', [
   O('ok', '不好意思，我是新來的。請問您平常喝什麼？', 'Xin lỗi ông, cháu mới vào làm. Bình thường ông uống gì ạ?', 'w5', rel=2),
   O('ok', '好的，請稍等。', 'Vâng, ông chờ một chút ạ.', 'w5b', rel=1),
   O('bad', '我們沒有賣「老樣子」。', 'Quán cháu không bán món "như mọi khi".', r=('呵呵……老樣子啊，就是「跟平常一樣」的意思。', 'Hà hà… "lão dạng tử" ấy à, nghĩa là "giống mọi khi".'), why='老樣子 không phải tên món. Khách quen nói vậy để gọi đúng món vẫn uống.', mood='happy')],
   nar='Cửa mở. Một ông cụ đội mũ bước vào, ngồi xuống chiếc bàn cạnh cửa sổ.', nat=('不好意思，我新來的，您平常都喝什麼？', '平常都 + động từ để hỏi thói quen.')),
 w5=N('quan', 'he', 'happy', '一杯熱美式……再給爺爺一個空杯子，好嗎？', 'Một cốc Americano nóng… và cho ông thêm một cái tách không, được chứ?', 'Xác nhận món.', [
   O('ok', '好，一杯熱美式、一個空杯子，馬上來。', 'Vâng, một Americano nóng, một tách không, có ngay ạ.', 'w6', rel=1),
   O('ok', '好的。請問空杯子是給誰的？', 'Vâng ạ. Cho cháu hỏi tách không dành cho ai ạ?', 'w6', r=('給我在等的人啊……等了五年了。', 'Cho người ông đang chờ… Chờ năm năm rồi.'), rel=1, set='cho', mood='calm'),
   O('bad', '好，兩杯熱美式。', 'Vâng, hai cốc Americano nóng.', r=('不是兩杯喔，孩子。是一杯，還有一個空的杯子。', 'Không phải hai cốc đâu cháu. Một cốc thôi, và một cái tách không.'), why='空杯子 là tách không có gì bên trong. 一杯 đếm lượng nước uống, 一個杯子 đếm cái tách.')],
   nat=('好，一杯熱美，馬上來。', '熱美 là cách gọi tắt của 熱美式, nghe hằng ngày ở quán cà phê Đài Loan.')),
 w5b=N('quan', 'qing', 'calm', '我跟你說喔，何爺爺的老樣子就是一杯熱美式，再放一個空杯子！', 'Mình kể bạn nghe nhé, "như mọi khi" của ông Hà là một cốc Americano nóng, đặt thêm một cái tách không!', 'Bạn hỏi nhỏ Tiểu Tình. Đáp lại cô ấy.', [
   O('ok', '空杯子是給誰的？', 'Tách không để cho ai vậy?', 'w6', r=('給他在等的人喔。他每個星期五都來，等了五年了耶……', 'Cho người ông ấy đang chờ đó. Thứ Sáu nào ông cũng tới, chờ năm năm rồi đấy…'), rel=1, set='cho'),
   O('ok', '好，我馬上送過去。', 'Được, mình mang ra ngay.', 'w6', rel=1),
   O('bad', '熱美式是冰的嗎？', 'Americano nóng là đồ lạnh à?', r=('哈哈，「熱」美式當然是熱的啊！', 'Ha ha, Americano "nóng" thì đương nhiên là nóng rồi!'), why='熱 đứng trước tên món là bản nóng, 冰 là bản lạnh: 冰美式.', mood='happy')],
   nat=('好，我拿過去。', 'Với đồng nghiệp, 拿過去 tự nhiên hơn 送過去.', 1)),
 w6=N('quan', 'an', 'worry', '那個……不好意思，請問我可以進來躲雨嗎？', 'Ờm… xin lỗi, cho mình hỏi mình vào trú mưa được không ạ?', 'Đón vị khách ướt sũng.', [
   O('ok', '當然可以！你先坐，我去拿毛巾。', 'Tất nhiên rồi! Bạn ngồi đi, mình đi lấy khăn.', 'w7', rel=2),
   O('off', '可以，但是你要先點東西。', 'Được, nhưng bạn phải gọi món trước.', 'w7', r=('啊，好的……那我點一杯熱薑茶，謝謝。', 'A, vâng… vậy cho mình một trà gừng nóng, cảm ơn bạn.'), why='Không sai, nhưng lạnh lùng với người đang ướt mưa. Mềm hơn: 可以啊，想喝點什麼嗎？', rel=-1),
   O('bad', '你不可以下雨。', 'Bạn không được mưa.', r=('那個……下雨的不是我，是天空……', 'Ờm… trời mưa chứ không phải mình mưa…'), why='下雨 là trời mưa, người không làm chủ ngữ được. Trú mưa là 躲雨.')],
   nar='Tám giờ rưỡi, mưa to hơn. Một bạn áo vàng chạy vào, ôm trong ngực một cuốn sổ cũ.', nat=('可以啊，你先坐，我拿毛巾給你。', '可以啊 nghe nhẹ và niềm nở.')),
 w7=N('quan', 'an', 'calm', '謝謝你，我叫明安。那個……我在房間裡找到這本筆記本，請問你認識「小蓮」嗎？', 'Cảm ơn bạn, mình tên Minh An. Ờm… mình tìm thấy cuốn sổ này trong phòng, cho hỏi bạn có quen "Tiểu Liên" không?', 'Giúp Minh An.', [
   O('ok', '不認識，可是那位爺爺每個星期五都在等一個人。', 'Không quen, nhưng ông cụ kia thứ Sáu nào cũng chờ một người.', 'w8', r=('真的嗎？那個……說不定就是她！', 'Thật à? Ờm… biết đâu chính là cô ấy!'), rel=3, need='cho', set='manh', mood='happy', by='Nhờ bạn đã hỏi về chiếc tách không'),
   O('ok', '我不認識，不過老闆可能知道，我幫你問。', 'Mình không quen, nhưng ông chủ có thể biết, để mình hỏi giúp.', 'w8', rel=1),
   O('off', '你好，我很好。', 'Chào bạn, mình khỏe.', r=('啊，不好意思，我是想問你認不認識小蓮……', 'A, xin lỗi, ý mình là hỏi bạn có quen Tiểu Liên không…'), why='Câu hỏi 你認識……嗎 thì đáp 認識 hoặc 不認識.', mood='worry')],
   nat=('我不認識耶，我幫你問一下老闆。', '一下 làm lời đề nghị nhẹ nhàng hơn.')),
 w8=N('quan', 'zhou', 'worry', '小聲。何爺爺等了五年，我怕他太激動。', 'Nhỏ tiếng. Ông Hà chờ năm năm rồi, chú sợ ông xúc động quá.', 'Đáp lời ông chủ.', [
   O('ok', '我明白了。那我們應該怎麼跟他說？', 'Cháu hiểu rồi. Vậy mình nên nói với ông thế nào ạ?', 'w9', rel=2),
   O('off', '為什麼不告訴他？', 'Sao lại không nói cho ông ấy biết?', r=('不是不說。是要好好說。', 'Không phải không nói. Mà là phải nói cho khéo.'), why='Ông chủ không bảo giấu. 我怕…… (tôi lo rằng…) là lo cho ông cụ. Nên tỏ ý đã hiểu rồi hỏi cách làm.', rel=-1),
   O('bad', '好，我現在大聲告訴他！', 'Vâng, cháu nói to cho ông ấy biết ngay!', r=('小聲！', 'Nhỏ tiếng!'), why='小聲 là nhỏ tiếng, 大聲 là to tiếng.', rel=-1)],
   nat=('了解，那我們要怎麼跟他說？', '了解 là câu đáp quen thuộc ở nơi làm việc tại Đài Loan.')),
 w9=N('quan', 'zhou', 'calm', '快九點了。你今天，不錯。這次，你決定。', 'Gần chín giờ rồi. Hôm nay cháu khá lắm. Lần này, cháu quyết định.', 'Quyết định của bạn.', [
   O('ok', '我陪明安一起過去，慢慢跟爺爺說。', 'Cháu đi cùng Minh An ra đó, từ từ nói với ông.', 'eC', rel=2),
   O('ok', '先讓爺爺喝完咖啡，我們下星期五再說。', 'Để ông uống xong cà phê đã, thứ Sáu tuần sau mình hãy nói.', 'eD', rel=1),
   O('bad', '我決定下班了。', 'Cháu quyết định tan làm.', r=('十點才下班。還有一個小時。', 'Mười giờ mới hết ca. Còn một tiếng nữa.'), why='下班 là tan làm. Ông đang hỏi nên nói với ông Hà thế nào.', rel=-1, mood='worry')],
   nat=('我陪明安過去跟爺爺說好了。', '好了 ở cuối câu: "thế này đi", dùng khi chốt một đề nghị.')),
 eC=N('quan', 'he', 'happy', '這是小蓮的字啊……來，孩子，坐下來。這個杯子，給你們用。', 'Đây là chữ của Tiểu Liên mà… Lại đây các cháu, ngồi xuống. Tách này, để các cháu dùng.', end=['Chiếc tách không còn trống', 'Lần đầu sau năm năm, có người ngồi vào chiếc ghế đối diện ông Hà. Ông chủ tắt bớt đèn ngoài cửa, không ai giục ai về.']),
 eD=N('quan', 'he', 'calm', '年輕人啊，下星期五見。那個位子……幫爺爺留著。', 'Cháu à, thứ Sáu tuần sau gặp lại. Chỗ ấy… giữ cho ông nhé.', end=['Chỗ ngồi bên cửa sổ', 'Ông Hà đội mũ, đi vào màn mưa. Dưới đáy chiếc tách trống có một mẩu giấy gấp nhỏ: một địa chỉ ở Đài Nam.'])))

VOC = {'an': [('搬', 'chuyển, dọn (nhà)'), ('房租', 'tiền thuê nhà'), ('另外', 'riêng, ngoài ra'), ('安靜', 'yên lặng'), ('毛巾', 'khăn'), ('推薦', 'gợi ý, giới thiệu')],
       'hai': [('遲到', 'đến muộn'), ('塞車', 'kẹt xe'), ('冰箱', 'tủ lạnh'), ('平常', 'bình thường, mọi khi'), ('馬上', 'ngay lập tức'), ('決定', 'quyết định')]}
if __name__ == '__main__':
    import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    ns = dict(L=L, O=O, N=N, CH=CH, VOC=VOC, HERE=os.path.dirname(os.path.abspath(__file__)))
    for f in ('story2.py', 'story3.py', 'story4.py', 'story5.py', 'story6.py', 'story7.py', 'story8.py', 'story9.py', 'story10.py'): exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f), encoding='utf-8').read(), ns)
    BY = {i: x for c in CH.values() for i, x in c['nodes'].items()}
    def V(i, lv, l=None, o=(), alt=None, pre=None):   # câu của nút i ở cấp lv; xem level4.py
        x, d = BY[i], {}; assert lv not in x.get('lv', {}) and len(o) == len(x.get('o', [])), (i, lv, len(o))
        if l: d['l'] = L(*l)
        if alt: assert 'alt' in x, i; d['alt'] = L(*alt)
        if 'pre' in x: assert pre and len(pre) == len(x['pre']), i; d['pre'] = [L(*q) for q in pre]
        d['o'] = [None if q is None else dict(l=L(q[0], q[1]), r=L(q[2], q[3]), **(dict(why=q[4]) if len(q) > 4 else {})) for q in o]
        for q, b in zip(o, x.get('o', [])): assert q is None or len(q) < 5 or 'why' in b, (i, lv, q)
        assert not ('alt' in x and not alt), (i, lv, 'thiếu alt'); x.setdefault('lv', {})[lv] = d
    for f in ('level4.py', 'level_an.py', 'level_hai.py', 'level_bao.py', 'level_giao.py', 'level_thue.py', 'level6.py'): exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), f), encoding='utf-8').read(), dict(V=V))
    for i, lv, l, o, a in ns['LV7']: V(i, lv, l, o, alt=a)   # story7.py viết cả ba bộ câu một chỗ
    RV, hero = [], {'an': 'an', 'hai': 'hai', 'bao': 'bao', 'giao': 'de', 'song': 'an'}
    def R(i, name, refs, note, *q):   # cặp dễ nhầm; xem review.py
        on, roles = set(), set()
        for f in refs.split():
            n, k, lv = re.fullmatch(r'(\w+)\.(\d)(A2|B1|B2)', f).groups(); x = BY[n]; o = x['o'][int(k)]; v = x.get('lv', {}).get(lv)
            assert o['t'] != 'ok', f; on.add((v['o'][int(k)] or o)['l'][0] if v else o['l'][0]); roles.add(next(r['id'] for r in ns['WORLD']['roles'] if any(n in CH[c]['nodes'] for c in r['chs'])))
        for r in roles:   # vai có câu sai phải gặp được ít nhất một người nhắn
            assert any(m[0] in {y['who'] for c in next(z for z in ns['WORLD']['roles'] if z['id'] == r)['chs'] for y in CH[c]['nodes'].values()} - {hero.get(r)} for m in q), (i, r)
        assert i not in [x['id'] for x in RV] and all(len(m) == 11 and m[0] in ns['WORLD']['people'] for m in q), i
        RV.append(dict(id=i, name=name, note=note, on=sorted(on), q=[dict(who=m[0], l=L(m[1], m[2]), o=[dict(t='ok', l=L(m[3], m[4]), r=L(m[7], m[8])), dict(t='bad', l=L(m[5], m[6]), r=L(m[9], m[10]))]) for m in q]))
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'review.py'), encoding='utf-8').read(), dict(R=R))
    for k, c in CH.items():
        n = [set(x.get('lv', {})) for x in c['nodes'].values()]
        assert all(q == n[0] for q in n), (k, 'có nút thiếu cấp'); c['lvs'] = sorted(n[0] | {'B1'}) if n[0] else []
    ids = [i for c in CH.values() for i in c['nodes']]; assert len(ids) == len(set(ids)), 'tên nút trùng'
    R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
    tb = json.load(open(os.path.join(R, 'data', 'tbcl.json'), encoding='utf-8'))
    rows = next(v for v in tb.values() if isinstance(v, list) and v and isinstance(v[0], list))
    LV = {}
    for r in rows:
        for w in re.split(r'[/／]', re.sub(r'[（(].*?[)）]', '', r[1])): LV.setdefault(w.strip(), ['', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'C2+'][int(r[3])])
    MISS = []
    for k, c in CH.items():
        n = c['nodes']
        for i, x in n.items():
            for o in x.get('o', []):
                assert 'go' not in o or o['go'] in n, (i, o)
                assert 'go' in o or ('why' in o and 'r' in o), (i, o)
                assert o['t'] == 'ok' or 'why' in o
            assert x['who'] is None or x['who'] in ns['WORLD']['people'], i
            assert 'end' in x or any('go' in o and 'need' not in o for o in x['o'])
        c['voc'] = [[w, py(w).lower(), v, LV.get(w, '')] for w, v in VOC[k]]
        if k in ns['GRAM']:   # chương viết từ story8.py: từ và ví dụ ngữ pháp phải có thật trong lời thoại
            txt = json.dumps(n, ensure_ascii=False); miss = [w for w, _ in VOC[k] if w not in txt] + [g[2] for g in ns['GRAM'][k] if g[2] not in txt]; MISS += [(k, miss)] if miss else []
            c['gram'] = [[g[0], g[1], L(g[2], g[3])] for g in ns['GRAM'][k]]
            if ns['UP'][k]: c['up'] = ns['UP'][k]
    assert not MISS, ('từ hoặc ví dụ không có trong lời thoại', MISS)
    open(os.path.join(R, 'games', 'world', 'story.js'), 'w', encoding='utf-8').write('/* Sinh bởi tools/world/story.py, đừng sửa tay. */\nwindow.STORY = ' + json.dumps(CH, ensure_ascii=False, indent=1) + ';\n' + AT_LV + 'window.WORLD = ' + json.dumps(ns['WORLD'], ensure_ascii=False, indent=1) + ';\n' + 'window.AGAIN_DATA = ' + json.dumps(RV, ensure_ascii=False, indent=1) + ';\n' + AGAIN)
    for c in CH.values():
        for i, x in c['nodes'].items():
            for l in [x['l']] + [y['l'] for y in x.get('pre', [])] + ([x['alt']['l']] if 'alt' in x else []) + [q for o in x.get('o', []) for q in ([o['l']] + ([o['nat']] if 'nat' in o else []) + ([o['r']] if 'r' in o else []))]: print(l[0], '|', l[1])
            for lv, v in x.get('lv', {}).items():
                for l in [v.get('l'), v.get('alt')] + v.get('pre', []) + [q for o in v['o'] if o for q in (o['l'], o['r'])]:
                    if l: print(l[0], '|', l[1])
    for x in RV:
        for m in x['q']:
            for l in [m['l']] + [z for o in m['o'] for z in (o['l'], o['r'])]: print(l[0], '|', l[1])
