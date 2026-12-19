"""Sinh canh/data/world.json cho web 景 Một ngày ở Đài Bắc · game nhập vai 3D (v4.7.0).
Chỉ chứa chữ: nơi chốn, đồ vật (chữ Hán, pinyin Đài Loan, nghĩa, câu theo cảnh), người để nói chuyện,
ca làm của nghề 店員 và mạch truyện. Hình 3D của từng đồ vật dựng trong canh/models.js theo id.
Pinyin viết biến điệu 一/不 như các trò khác. Cấp từ lấy từ data/tbcl.json (0 = ngoài danh sách).
Mỗi câu có 'who' = vai người nói: 我 (bạn), 店員, 客人, 服務生, 店長, 阿伯, 室友, 路人.
Chạy: python3 -I tools/build_canh.py"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TB = {w[1]: w[3] for w in json.load(open(os.path.join(ROOT, 'data/tbcl.json'), encoding='utf-8'))['words'] if w[3] <= 4}

def L(who, zh, py, vi):
    return {'who': who, 'zh': zh, 'py': py, 'vi': vi}

def O(oid, hz, py, vi, *lines):
    return {'id': oid, 'hz': hz, 'py': py, 'vi': vi, 'lines': list(lines)}

WHO = {'我': 'Bạn', '店員': 'Nhân viên', '客人': 'Khách', '服務生': 'Phục vụ', '店長': 'Cửa hàng trưởng',
       '阿伯': 'Ông cụ', '室友': 'Bạn cùng phòng', '路人': 'Người qua đường'}

# ---------- nơi chốn trên bản đồ (toạ độ ô lưới, x sang phải, z xuống dưới) ----------
PLACES = [
    {'id': 'apt', 'zh': '公寓', 'py': 'gōngyù', 'vi': 'chung cư, nhà trọ của bạn', 'door': [4.5, 9.8], 'room': 'apt'},
    {'id': 'store', 'zh': '便利商店', 'py': 'biànlì shāngdiàn', 'vi': 'cửa hàng tiện lợi', 'door': [2.2, 4.5], 'room': 'store', 'job': '店員'},
    {'id': 'rest', 'zh': '餐廳', 'py': 'cāntīng', 'vi': 'nhà hàng, quán ăn', 'door': [9.7, 4.5], 'room': 'rest'},
    {'id': 'park', 'zh': '公園', 'py': 'gōngyuán', 'vi': 'công viên', 'door': [10.4, 10.4]},
    {'id': 'mrt', 'zh': '捷運站', 'py': 'jiéyùnzhàn', 'vi': 'ga tàu điện (MRT)', 'door': [9, 7.8], 'lock': 'B1',
     'lockLine': L('路人', '捷運站還在整修，下個月才開。', 'Jiéyùnzhàn hái zài zhěngxiū, xià ge yuè cái kāi.', 'Ga tàu điện còn đang sửa, tháng sau mới mở.')},
]

# ---------- đồ vật ngoài phố ----------
CITY = [
    O('honglvdeng', '紅綠燈', 'hónglǜdēng', 'đèn giao thông',
      L('我', '紅燈的時候不能過馬路。', 'Hóngdēng de shíhou bù néng guò mǎlù.', 'Lúc đèn đỏ thì không được qua đường.'),
      L('路人', '過了紅綠燈就是捷運站。', 'Guò le hónglǜdēng jiù shì jiéyùnzhàn.', 'Qua đèn giao thông là tới ga tàu điện.')),
    O('banmaxian', '斑馬線', 'bānmǎxiàn', 'vạch qua đường',
      L('我', '過馬路要走斑馬線。', 'Guò mǎlù yào zǒu bānmǎxiàn.', 'Qua đường phải đi trên vạch kẻ.'),
      L('路人', '這條斑馬線很長，要走快一點。', 'Zhè tiáo bānmǎxiàn hěn cháng, yào zǒu kuài yìdiǎn.', 'Vạch qua đường này dài lắm, phải đi nhanh một chút.')),
    O('jiche', '機車', 'jīchē', 'xe máy',
      L('路人', '台北的機車真的很多。', 'Táiběi de jīchē zhēnde hěn duō.', 'Xe máy ở Đài Bắc nhiều thật.'),
      L('我', '機車不可以停在這裡。', 'Jīchē bù kěyǐ tíng zài zhèlǐ.', 'Xe máy không được đỗ ở đây.')),
    O('gongchezhan', '公車站', 'gōngchēzhàn', 'trạm xe buýt',
      L('我', '請問這個公車站有到台北車站的車嗎？', 'Qǐngwèn zhège gōngchēzhàn yǒu dào Táiběi Chēzhàn de chē ma?', 'Cho hỏi trạm xe buýt này có xe tới Ga Đài Bắc không?'),
      L('路人', '公車快來了，再等兩分鐘。', 'Gōngchē kuài lái le, zài děng liǎng fēnzhōng.', 'Xe buýt sắp tới rồi, đợi thêm hai phút.')),
    O('ludeng', '路燈', 'lùdēng', 'đèn đường',
      L('我', '天黑了，路燈都亮了。', 'Tiān hēi le, lùdēng dōu liàng le.', 'Trời tối rồi, đèn đường sáng hết cả.'),
      L('阿伯', '晚上這裡有路燈，很安全。', 'Wǎnshàng zhèlǐ yǒu lùdēng, hěn ānquán.', 'Buổi tối ở đây có đèn đường, an toàn lắm.')),
    O('changyi', '長椅', 'chángyǐ', 'ghế dài',
      L('我', '我走累了，在長椅上坐一下。', 'Wǒ zǒu lèi le, zài chángyǐ shàng zuò yíxià.', 'Tôi đi mệt rồi, ngồi ghế dài một lát.'),
      L('阿伯', '來，這張長椅給你坐。', 'Lái, zhè zhāng chángyǐ gěi nǐ zuò.', 'Lại đây, ghế dài này cho cháu ngồi.')),
    O('penshuichi', '噴水池', 'pēnshuǐchí', 'đài phun nước',
      L('我', '公園中間有一個噴水池。', 'Gōngyuán zhōngjiān yǒu yí ge pēnshuǐchí.', 'Giữa công viên có một đài phun nước.'),
      L('阿伯', '小孩子很喜歡在噴水池旁邊玩。', 'Xiǎo háizi hěn xǐhuān zài pēnshuǐchí pángbiān wán.', 'Trẻ con rất thích chơi cạnh đài phun nước.')),
    O('shu', '樹', 'shù', 'cây',
      L('我', '夏天可以在樹下休息。', 'Xiàtiān kěyǐ zài shù xià xiūxí.', 'Mùa hè có thể nghỉ dưới gốc cây.'),
      L('阿伯', '這棵樹比我還老！', 'Zhè kē shù bǐ wǒ hái lǎo!', 'Cái cây này còn già hơn cả ông!')),
    O('jiaotache', '腳踏車', 'jiǎotàchē', 'xe đạp',
      L('我', '我想租一台腳踏車去河邊。', 'Wǒ xiǎng zū yì tái jiǎotàchē qù hébiān.', 'Tôi muốn thuê một chiếc xe đạp ra bờ sông.'),
      L('路人', '騎腳踏車要注意機車。', 'Qí jiǎotàchē yào zhùyì jīchē.', 'Đi xe đạp phải để ý xe máy.')),
    O('lesetong_c', '垃圾桶', 'lèsètǒng', 'thùng rác',
      L('我', '台北路上的垃圾桶不多。', 'Táiběi lùshàng de lèsètǒng bù duō.', 'Trên đường ở Đài Bắc không có nhiều thùng rác.'),
      L('路人', '垃圾可以丟在公園的垃圾桶。', 'Lèsè kěyǐ diū zài gōngyuán de lèsètǒng.', 'Rác có thể bỏ vào thùng rác của công viên.')),
]

# ---------- bên trong các nơi ----------
STORE = [
    O('bingxiang', '冰箱', 'bīngxiāng', 'tủ lạnh, tủ mát',
      L('店員', '飲料都在冰箱裡，您自己拿。', 'Yǐnliào dōu zài bīngxiāng lǐ, nín zìjǐ ná.', 'Đồ uống đều ở trong tủ mát, anh/chị tự lấy nhé.'),
      L('客人', '冰箱裡的綠茶是冰的嗎？', 'Bīngxiāng lǐ de lǜchá shì bīng de ma?', 'Trà xanh trong tủ mát có lạnh không?')),
    O('zazhi', '雜誌', 'zázhì', 'tạp chí',
      L('客人', '這本雜誌是這個月的嗎？', 'Zhè běn zázhì shì zhège yuè de ma?', 'Cuốn tạp chí này là số tháng này à?'),
      L('店員', '雜誌不能拆開看喔。', 'Zázhì bù néng chāikāi kàn o.', 'Tạp chí không được bóc ra xem đâu nhé.')),
    O('biandang', '便當', 'biàndāng', 'cơm hộp',
      L('店員', '便當要加熱嗎？', 'Biàndāng yào jiārè ma?', 'Cơm hộp có cần hâm nóng không?'),
      L('客人', '請給我一個雞腿便當。', 'Qǐng gěi wǒ yí ge jītuǐ biàndāng.', 'Cho tôi một hộp cơm đùi gà.')),
    O('kafeiji', '咖啡機', 'kāfēijī', 'máy pha cà phê',
      L('客人', '我要一杯大杯熱拿鐵。', 'Wǒ yào yì bēi dà bēi rè nátiě.', 'Cho tôi một ly latte nóng cỡ lớn.'),
      L('店員', '咖啡機在洗，要等五分鐘。', 'Kāfēijī zài xǐ, yào děng wǔ fēnzhōng.', 'Máy pha cà phê đang được rửa, phải đợi năm phút.')),
    O('weibolu', '微波爐', 'wéibōlú', 'lò vi sóng',
      L('店員', '便當幫您微波一分鐘。', 'Biàndāng bāng nín wéibō yì fēnzhōng.', 'Tôi hâm cơm hộp cho anh/chị một phút nhé.'),
      L('客人', '可以借用微波爐嗎？', 'Kěyǐ jièyòng wéibōlú ma?', 'Tôi dùng nhờ lò vi sóng được không?')),
    O('shouyinji', '收銀機', 'shōuyínjī', 'máy tính tiền',
      L('店員', '一共一百二十五元。', 'Yígòng yìbǎi èrshíwǔ yuán.', 'Tổng cộng một trăm hai mươi lăm đồng.'),
      L('店員', '這台收銀機壞了，請到旁邊結帳。', 'Zhè tái shōuyínjī huài le, qǐng dào pángbiān jiézhàng.', 'Máy tính tiền này hỏng rồi, mời qua bên cạnh thanh toán.')),
    O('fapiao', '發票', 'fāpiào', 'hóa đơn',
      L('店員', '發票要存載具嗎？', 'Fāpiào yào cún zàijù ma?', 'Hóa đơn có lưu vào mã hóa đơn điện tử (載具) không?'),
      L('客人', '發票不用了，謝謝。', 'Fāpiào búyòng le, xièxie.', 'Hóa đơn thì thôi, cảm ơn.')),
    O('chayedan', '茶葉蛋', 'cháyèdàn', 'trứng luộc trà',
      L('客人', '茶葉蛋一顆多少錢？', 'Cháyèdàn yì kē duōshǎo qián?', 'Trứng trà bao nhiêu tiền một quả?'),
      L('店員', '茶葉蛋一顆十三元。', 'Cháyèdàn yì kē shísān yuán.', 'Trứng trà mười ba đồng một quả.')),
    O('kuangquanshui', '礦泉水', 'kuàngquánshuǐ', 'nước khoáng',
      L('客人', '有沒有冰的礦泉水？', 'Yǒu méiyǒu bīng de kuàngquánshuǐ?', 'Có nước khoáng lạnh không?'),
      L('客人', '我只買一瓶礦泉水。', 'Wǒ zhǐ mǎi yì píng kuàngquánshuǐ.', 'Tôi chỉ mua một chai nước khoáng.')),
    O('daizi', '袋子', 'dàizi', 'túi',
      L('店員', '需要袋子嗎？', 'Xūyào dàizi ma?', 'Có cần túi không?'),
      L('客人', '不用袋子，我自己有。', 'Búyòng dàizi, wǒ zìjǐ yǒu.', 'Không cần túi, tôi có túi rồi.')),
    O('tikuanji', '提款機', 'tíkuǎnjī', 'máy rút tiền (ATM)',
      L('客人', '請問這裡有提款機嗎？', 'Qǐngwèn zhèlǐ yǒu tíkuǎnjī ma?', 'Cho hỏi ở đây có máy rút tiền không?'),
      L('客人', '我先去提款機領錢。', 'Wǒ xiān qù tíkuǎnjī lǐng qián.', 'Tôi ra máy ATM rút tiền trước đã.')),
    O('yusan', '雨傘', 'yǔsǎn', 'ô, dù',
      L('客人', '外面下雨了，我想買一把雨傘。', 'Wàimiàn xià yǔ le, wǒ xiǎng mǎi yì bǎ yǔsǎn.', 'Ngoài trời mưa rồi, tôi muốn mua một cái ô.'),
      L('店員', '雨傘一把一百九十九元。', 'Yǔsǎn yì bǎ yìbǎi jiǔshíjiǔ yuán.', 'Ô một trăm chín mươi chín đồng một cái.')),
    O('lesetong', '垃圾桶', 'lèsètǒng', 'thùng rác',
      L('客人', '請問垃圾桶在哪裡？', 'Qǐngwèn lèsètǒng zài nǎlǐ?', 'Cho hỏi thùng rác ở đâu?'),
      L('店員', '垃圾桶要分類，瓶子丟這邊。', 'Lèsètǒng yào fēnlèi, píngzi diū zhèbiān.', 'Thùng rác có phân loại, chai thì bỏ bên này.')),
]

REST = [
    O('caidan', '菜單', 'càidān', 'thực đơn',
      L('客人', '可以給我看一下菜單嗎？', 'Kěyǐ gěi wǒ kàn yíxià càidān ma?', 'Cho tôi xem thực đơn một chút được không?'),
      L('服務生', '這是我們的菜單，有中文和英文。', 'Zhè shì wǒmen de càidān, yǒu Zhōngwén hàn Yīngwén.', 'Đây là thực đơn của chúng tôi, có tiếng Trung và tiếng Anh.')),
    O('niuroumian', '牛肉麵', 'niúròumiàn', 'mì bò',
      L('客人', '我要一碗牛肉麵，不要太辣。', 'Wǒ yào yì wǎn niúròumiàn, búyào tài là.', 'Cho tôi một bát mì bò, đừng cay quá.'),
      L('服務生', '我們的牛肉麵是招牌菜。', 'Wǒmen de niúròumiàn shì zhāopáicài.', 'Mì bò là món đặc trưng của quán.')),
    O('kuaizi', '筷子', 'kuàizi', 'đũa',
      L('客人', '不好意思，可以再給我一雙筷子嗎？', 'Bù hǎoyìsi, kěyǐ zài gěi wǒ yì shuāng kuàizi ma?', 'Xin lỗi, cho tôi thêm một đôi đũa được không?'),
      L('服務生', '筷子和湯匙在桌上。', 'Kuàizi hàn tāngchí zài zhuō shàng.', 'Đũa và thìa ở trên bàn.')),
    O('wan', '碗', 'wǎn', 'bát, tô',
      L('客人', '這碗湯好燙！', 'Zhè wǎn tāng hǎo tàng!', 'Bát canh này nóng quá!'),
      L('服務生', '小心，碗很燙。', 'Xiǎoxīn, wǎn hěn tàng.', 'Cẩn thận, bát nóng lắm.')),
    O('shui', '水', 'shuǐ', 'nước',
      L('客人', '可以給我一杯水嗎？', 'Kěyǐ gěi wǒ yì bēi shuǐ ma?', 'Cho tôi một cốc nước được không?'),
      L('服務生', '水是免費的，請自己倒。', 'Shuǐ shì miǎnfèi de, qǐng zìjǐ dào.', 'Nước miễn phí, mời tự rót.')),
    O('zhuozi', '桌子', 'zhuōzi', 'cái bàn',
      L('客人', '我們有四個人，有大一點的桌子嗎？', 'Wǒmen yǒu sì ge rén, yǒu dà yìdiǎn de zhuōzi ma?', 'Chúng tôi có bốn người, có bàn lớn hơn chút không?'),
      L('服務生', '這張桌子已經有人訂了。', 'Zhè zhāng zhuōzi yǐjīng yǒu rén dìng le.', 'Bàn này đã có người đặt rồi.')),
    O('yizi', '椅子', 'yǐzi', 'cái ghế',
      L('服務生', '請坐，我幫您拿椅子。', 'Qǐng zuò, wǒ bāng nín ná yǐzi.', 'Mời ngồi, để tôi lấy ghế cho anh/chị.'),
      L('客人', '這把椅子有點搖。', 'Zhè bǎ yǐzi yǒudiǎn yáo.', 'Cái ghế này hơi lung lay.')),
    O('chahu', '茶壺', 'cháhú', 'ấm trà',
      L('服務生', '茶壺裡是熱的烏龍茶。', 'Cháhú lǐ shì rè de wūlóngchá.', 'Trong ấm là trà ô long nóng.'),
      L('客人', '茶壺沒有茶了，可以再加一點嗎？', 'Cháhú méiyǒu chá le, kěyǐ zài jiā yìdiǎn ma?', 'Ấm hết trà rồi, châm thêm chút được không?')),
    O('weishengzhi', '衛生紙', 'wèishēngzhǐ', 'giấy ăn, giấy vệ sinh',
      L('客人', '桌上沒有衛生紙了。', 'Zhuō shàng méiyǒu wèishēngzhǐ le.', 'Trên bàn hết giấy ăn rồi.'),
      L('服務生', '衛生紙在櫃台旁邊。', 'Wèishēngzhǐ zài guìtái pángbiān.', 'Giấy ăn ở cạnh quầy.')),
    O('zhangdan', '帳單', 'zhàngdān', 'hóa đơn tính tiền',
      L('客人', '麻煩你，我要買單。', 'Máfan nǐ, wǒ yào mǎidān.', 'Phiền anh/chị, tôi muốn thanh toán.'),
      L('服務生', '這是您的帳單，在櫃台付錢。', 'Zhè shì nín de zhàngdān, zài guìtái fù qián.', 'Đây là hóa đơn của anh/chị, trả tiền ở quầy.')),
]

APT = [
    O('chuang', '床', 'chuáng', 'giường',
      L('我', '好累，我要上床睡覺了。', 'Hǎo lèi, wǒ yào shàng chuáng shuìjiào le.', 'Mệt quá, tôi lên giường đi ngủ đây.'),
      L('室友', '你的床好亂喔！', 'Nǐ de chuáng hǎo luàn o!', 'Giường cậu bừa quá!')),
    O('zhentou', '枕頭', 'zhěntou', 'gối',
      L('我', '這個枕頭太高了，我睡不好。', 'Zhège zhěntou tài gāo le, wǒ shuì bù hǎo.', 'Cái gối này cao quá, tôi ngủ không ngon.'),
      L('室友', '我多一個枕頭，借你。', 'Wǒ duō yí ge zhěntou, jiè nǐ.', 'Tớ thừa một cái gối, cho cậu mượn.')),
    O('shuzhuo', '書桌', 'shūzhuō', 'bàn học',
      L('我', '我每天晚上在書桌前念書。', 'Wǒ měitiān wǎnshàng zài shūzhuō qián niàn shū.', 'Tối nào tôi cũng học bài ở bàn học.'),
      L('室友', '你的書桌上都是考試的書。', 'Nǐ de shūzhuō shàng dōu shì kǎoshì de shū.', 'Trên bàn học của cậu toàn sách ôn thi.')),
    O('diannao', '電腦', 'diànnǎo', 'máy tính',
      L('我', '我用電腦練習聽力。', 'Wǒ yòng diànnǎo liànxí tīnglì.', 'Tôi dùng máy tính luyện nghe.'),
      L('室友', '你的電腦可以借我查一下資料嗎？', 'Nǐ de diànnǎo kěyǐ jiè wǒ chá yíxià zīliào ma?', 'Cho tớ mượn máy tính tra tài liệu một chút được không?')),
    O('yigui', '衣櫃', 'yīguì', 'tủ quần áo',
      L('我', '冬天的衣服都在衣櫃裡。', 'Dōngtiān de yīfú dōu zài yīguì lǐ.', 'Quần áo mùa đông đều ở trong tủ.'),
      L('室友', '衣櫃太小，放不下了。', 'Yīguì tài xiǎo, fàng bú xià le.', 'Tủ quần áo nhỏ quá, không để vừa nữa.')),
    O('chuanghu', '窗戶', 'chuānghù', 'cửa sổ',
      L('我', '打開窗戶，讓空氣流通一下。', 'Dǎkāi chuānghù, ràng kōngqì liútōng yíxià.', 'Mở cửa sổ cho thoáng khí một chút.'),
      L('室友', '外面在下雨，窗戶要關好。', 'Wàimiàn zài xià yǔ, chuānghù yào guān hǎo.', 'Ngoài trời đang mưa, phải đóng kỹ cửa sổ.')),
    O('naozhong', '鬧鐘', 'nàozhōng', 'đồng hồ báo thức',
      L('我', '明天要上班，鬧鐘設七點。', 'Míngtiān yào shàngbān, nàozhōng shè qī diǎn.', 'Mai phải đi làm, đặt báo thức bảy giờ.'),
      L('室友', '你的鬧鐘響了好久！', 'Nǐ de nàozhōng xiǎng le hǎo jiǔ!', 'Đồng hồ báo thức của cậu kêu lâu lắm rồi!')),
    O('taideng', '檯燈', 'táidēng', 'đèn bàn',
      L('我', '房間太暗了，開一下檯燈。', 'Fángjiān tài àn le, kāi yíxià táidēng.', 'Phòng tối quá, bật đèn bàn lên chút.'),
      L('室友', '睡覺前記得關檯燈。', 'Shuìjiào qián jìde guān táidēng.', 'Trước khi ngủ nhớ tắt đèn bàn.')),
    O('lengqi', '冷氣', 'lěngqì', 'máy lạnh, điều hòa',
      L('我', '今天好熱，開冷氣吧。', 'Jīntiān hǎo rè, kāi lěngqì ba.', 'Hôm nay nóng quá, bật điều hòa đi.'),
      L('室友', '冷氣開太冷會感冒。', 'Lěngqì kāi tài lěng huì gǎnmào.', 'Bật điều hòa lạnh quá sẽ bị cảm.')),
    O('shu_b', '書', 'shū', 'sách',
      L('我', '這本書是我的TOCFL練習本。', 'Zhè běn shū shì wǒ de TOCFL liànxí běn.', 'Cuốn sách này là sách luyện TOCFL của tôi.'),
      L('室友', '這本書你看完了嗎？', 'Zhè běn shū nǐ kàn wán le ma?', 'Cuốn sách này cậu đọc xong chưa?')),
]

ROOMS = {
    'store': {'zh': '便利商店', 'objs': STORE, 'npc': 'boss'},
    'rest': {'zh': '餐廳', 'objs': REST, 'npc': 'waiter'},
    'apt': {'zh': '我的房間', 'objs': APT, 'npc': 'roomie'},
}

# ---------- người để nói chuyện (hội thoại chọn câu trả lời) ----------
def T(npc, *opts):
    return {'npc': npc, 'opts': list(opts)}
def A(zh, py, vi, ok, why):
    return {'zh': zh, 'py': py, 'vi': vi, 'ok': ok, 'why': why}
def N(zh, py, vi):
    return {'zh': zh, 'py': py, 'vi': vi}

NPCS = {
    'boss': {'zh': '店長', 'py': 'diànzhǎng', 'vi': 'cửa hàng trưởng', 'where': 'store', 'shirt': '#3a6f9e', 'turns': [
        T(N('你好！你是來應徵的嗎？', 'Nǐ hǎo! Nǐ shì lái yìngzhēng de ma?', 'Chào cháu! Cháu tới xin việc à?'),
          A('對，我看到門口的徵人廣告。', 'Duì, wǒ kàndào ménkǒu de zhēngrén guǎnggào.', 'Vâng, cháu thấy tờ tuyển người ở cửa.', True, '對 = đúng vậy; 徵人廣告 = quảng cáo tuyển người.'),
          A('我要一杯咖啡。', 'Wǒ yào yì bēi kāfēi.', 'Cho tôi một ly cà phê.', False, 'Đây là câu của khách mua hàng, không phải người xin việc.'),
          A('不客氣。', 'Bú kèqì.', 'Không có gì.', False, '不客氣 dùng để đáp lại lời cảm ơn.')),
        T(N('你會說中文嗎？以前做過這種工作嗎？', 'Nǐ huì shuō Zhōngwén ma? Yǐqián zuò guò zhè zhǒng gōngzuò ma?', 'Cháu biết nói tiếng Trung không? Trước đây làm việc này chưa?'),
          A('我會說一點，以前沒做過，可是我學得很快。', 'Wǒ huì shuō yìdiǎn, yǐqián méi zuò guò, kěshì wǒ xué de hěn kuài.', 'Cháu nói được một chút, trước chưa làm, nhưng cháu học nhanh lắm.', True, 'Trả lời đủ hai câu hỏi; V得很快 = làm V nhanh.'),
          A('我是越南人。', 'Wǒ shì Yuènán rén.', 'Cháu là người Việt Nam.', False, 'Đúng nhưng chưa trả lời câu hỏi.'),
          A('我做過了，我不會說。', 'Wǒ zuò guò le, wǒ bú huì shuō.', 'Cháu làm rồi, cháu không biết nói.', False, 'Câu này lủng củng và nói ngược ý mình.')),
        T(N('好，你明天可以來上班嗎？', 'Hǎo, nǐ míngtiān kěyǐ lái shàngbān ma?', 'Được, mai cháu tới làm được không?'),
          A('可以！我幾點要到？', 'Kěyǐ! Wǒ jǐ diǎn yào dào?', 'Được ạ! Mấy giờ cháu phải có mặt?', True, 'Nhận lời rồi hỏi giờ: 幾點 = mấy giờ.'),
          A('明天是星期幾？', 'Míngtiān shì xīngqí jǐ?', 'Mai là thứ mấy?', False, 'Chưa trả lời có tới được không.'),
          A('我明天不可以，謝謝。', 'Wǒ míngtiān bù kěyǐ, xièxie.', 'Mai cháu không được, cảm ơn.', False, 'Như vậy là từ chối việc.'))]},
    'waiter': {'zh': '服務生', 'py': 'fúwùshēng', 'vi': 'phục vụ', 'where': 'rest', 'shirt': '#2b2d42', 'turns': [
        T(N('歡迎光臨，請問幾位？', 'Huānyíng guānglín, qǐngwèn jǐ wèi?', 'Xin chào, cho hỏi mấy người ạ?'),
          A('一位，謝謝。', 'Yí wèi, xièxie.', 'Một người, cảm ơn.', True, '位 là lượng từ lịch sự cho người.'),
          A('我很好。', 'Wǒ hěn hǎo.', 'Tôi khỏe.', False, 'Người ta hỏi số người, không hỏi sức khỏe.'),
          A('一個碗。', 'Yí ge wǎn.', 'Một cái bát.', False, 'Hỏi 幾位 là hỏi số người.')),
        T(N('這是菜單，想吃什麼？', 'Zhè shì càidān, xiǎng chī shénme?', 'Đây là thực đơn, muốn ăn gì ạ?'),
          A('我要一碗牛肉麵，小辣。', 'Wǒ yào yì wǎn niúròumiàn, xiǎo là.', 'Cho tôi một bát mì bò, cay ít.', True, '小辣 = cay ít; 碗 là lượng từ cho món nước.'),
          A('我是牛肉麵。', 'Wǒ shì niúròumiàn.', 'Tôi là mì bò.', False, 'Gọi món dùng 我要, không dùng 是.'),
          A('菜單很好吃。', 'Càidān hěn hǎochī.', 'Thực đơn ngon lắm.', False, 'Thực đơn thì không ăn được.')),
        T(N('好的，還需要別的嗎？', 'Hǎo de, hái xūyào bié de ma?', 'Vâng, còn cần gì khác không ạ?'),
          A('不用了，再給我一杯水就好。', 'Búyòng le, zài gěi wǒ yì bēi shuǐ jiù hǎo.', 'Không cần nữa, cho thêm một cốc nước là được.', True, '就好 = là được rồi.'),
          A('對不起，我不吃。', 'Duìbùqǐ, wǒ bù chī.', 'Xin lỗi, tôi không ăn.', False, 'Vừa gọi món xong lại nói không ăn.'),
          A('需要，不需要。', 'Xūyào, bù xūyào.', 'Cần, không cần.', False, 'Câu này không rõ ý.'))]},
    'roomie': {'zh': '室友', 'py': 'shìyǒu', 'vi': 'bạn cùng phòng', 'where': 'apt', 'shirt': '#8e5ea2', 'turns': [
        T(N('早！今天有什麼計畫？', 'Zǎo! Jīntiān yǒu shénme jìhuà?', 'Chào buổi sáng! Hôm nay có kế hoạch gì?'),
          A('我想先去便利商店買早餐。', 'Wǒ xiǎng xiān qù biànlì shāngdiàn mǎi zǎocān.', 'Tớ định ra cửa hàng tiện lợi mua bữa sáng trước.', True, '先 + V = làm V trước.'),
          A('我昨天很忙。', 'Wǒ zuótiān hěn máng.', 'Hôm qua tớ bận lắm.', False, 'Hỏi kế hoạch hôm nay, không hỏi hôm qua.'),
          A('計畫在桌子上。', 'Jìhuà zài zhuōzi shàng.', 'Kế hoạch ở trên bàn.', False, 'Hiểu nhầm 計畫 thành đồ vật.')),
        T(N('要不要我帶你認識一下附近？', 'Yào bú yào wǒ dài nǐ rènshì yíxià fùjìn?', 'Có muốn tớ dẫn cậu đi làm quen quanh đây không?'),
          A('好啊，謝謝你！', 'Hǎo a, xièxie nǐ!', 'Được chứ, cảm ơn cậu!', True, 'Nhận lời một cách tự nhiên.'),
          A('我不認識你。', 'Wǒ bú rènshì nǐ.', 'Tớ không quen cậu.', False, 'Nói vậy với bạn cùng phòng thì kỳ.'),
          A('附近有很多。', 'Fùjìn yǒu hěn duō.', 'Gần đây có nhiều.', False, 'Chưa trả lời có muốn hay không.'))]},
    'grandpa': {'zh': '阿伯', 'py': 'ābó', 'vi': 'ông cụ trong công viên', 'where': 'park', 'pos': [10.9, 11.3], 'shirt': '#6a994e', 'turns': [
        T(N('少年仔，你是外國人喔？', 'Shàoniánzǎi, nǐ shì wàiguó rén o?', 'Cậu trai trẻ, cháu là người nước ngoài à?'),
          A('對，我是從越南來的。', 'Duì, wǒ shì cóng Yuènán lái de.', 'Vâng, cháu từ Việt Nam tới.', True, '是從…來的 = đến từ… (nhấn mạnh nơi xuất phát).'),
          A('我很年輕。', 'Wǒ hěn niánqīng.', 'Cháu còn trẻ.', False, 'Ông hỏi quốc tịch, không hỏi tuổi.'),
          A('外國很遠。', 'Wàiguó hěn yuǎn.', 'Nước ngoài xa lắm.', False, 'Câu không trả lời câu hỏi.')),
        T(N('來台灣多久了？習慣嗎？', 'Lái Táiwān duōjiǔ le? Xíguàn ma?', 'Tới Đài Loan bao lâu rồi? Quen chưa?'),
          A('來了三天，還在慢慢習慣。', 'Lái le sān tiān, hái zài mànmàn xíguàn.', 'Mới tới ba ngày, cháu vẫn đang quen dần.', True, 'V了 + thời gian = đã làm V được bao lâu.'),
          A('我習慣三天。', 'Wǒ xíguàn sān tiān.', 'Cháu quen ba ngày.', False, 'Thời lượng đặt sai chỗ.'),
          A('台灣很多久。', 'Táiwān hěn duōjiǔ.', 'Đài Loan rất bao lâu.', False, 'Câu sai ngữ pháp.')),
        T(N('要多說中文，才會進步喔！', 'Yào duō shuō Zhōngwén, cái huì jìnbù o!', 'Phải nói tiếng Trung nhiều thì mới tiến bộ đó!'),
          A('我知道，所以我每天都來跟大家聊天。', 'Wǒ zhīdào, suǒyǐ wǒ měitiān dōu lái gēn dàjiā liáotiān.', 'Cháu biết, nên ngày nào cháu cũng ra nói chuyện với mọi người.', True, '所以 = cho nên; 跟…聊天 = trò chuyện với…'),
          A('我不要進步。', 'Wǒ búyào jìnbù.', 'Cháu không muốn tiến bộ.', False, 'Ngược ý.'),
          A('中文說多。', 'Zhōngwén shuō duō.', 'Tiếng Trung nói nhiều.', False, 'Trật tự từ chưa đúng: 多說中文.'))]},
}

# ---------- nghề 店員: món khách gọi và giá ----------
# lv = cấp ca nhỏ nhất dùng câu này; tap = đồ vật phải chạm; price = giá (元); heat = phải hỏi hâm nóng
ORDERS = [
    {'lv': 1, 'tap': 'kuangquanshui', 'price': 20, 'zh': '我要一瓶礦泉水。', 'py': 'Wǒ yào yì píng kuàngquánshuǐ.', 'vi': 'Cho tôi một chai nước khoáng.'},
    {'lv': 1, 'tap': 'biandang', 'price': 89, 'heat': True, 'zh': '請給我一個便當。', 'py': 'Qǐng gěi wǒ yí ge biàndāng.', 'vi': 'Cho tôi một hộp cơm.'},
    {'lv': 1, 'tap': 'kafeiji', 'price': 65, 'zh': '我要一杯大杯拿鐵。', 'py': 'Wǒ yào yì bēi dà bēi nátiě.', 'vi': 'Cho tôi một ly latte cỡ lớn.'},
    {'lv': 1, 'tap': 'chayedan', 'price': 13, 'zh': '我要一顆茶葉蛋。', 'py': 'Wǒ yào yì kē cháyèdàn.', 'vi': 'Cho tôi một quả trứng trà.'},
    {'lv': 1, 'tap': 'yusan', 'price': 199, 'zh': '我要買一把雨傘。', 'py': 'Wǒ yào mǎi yì bǎ yǔsǎn.', 'vi': 'Tôi muốn mua một cái ô.'},
    {'lv': 1, 'tap': 'zazhi', 'price': 120, 'zh': '我要買這本雜誌。', 'py': 'Wǒ yào mǎi zhè běn zázhì.', 'vi': 'Tôi muốn mua cuốn tạp chí này.'},
    {'lv': 2, 'tap': 'bingxiang', 'price': 25, 'zh': '有沒有冰的綠茶？', 'py': 'Yǒu méiyǒu bīng de lǜchá?', 'vi': 'Có trà xanh lạnh không?'},
    {'lv': 2, 'tap': 'kafeiji', 'price': 55, 'zh': '我想喝熱咖啡，中杯就好。', 'py': 'Wǒ xiǎng hē rè kāfēi, zhōng bēi jiù hǎo.', 'vi': 'Tôi muốn uống cà phê nóng, cỡ vừa là được.'},
    {'lv': 2, 'tap': 'yusan', 'price': 199, 'zh': '外面下雨了，你們有賣雨傘嗎？', 'py': 'Wàimiàn xià yǔ le, nǐmen yǒu mài yǔsǎn ma?', 'vi': 'Ngoài trời mưa rồi, ở đây có bán ô không?'},
    {'lv': 2, 'tap': 'biandang', 'price': 79, 'heat': True, 'zh': '我要這個排骨便當。', 'py': 'Wǒ yào zhège páigǔ biàndāng.', 'vi': 'Tôi lấy hộp cơm sườn này.'},
    {'lv': 3, 'tap': 'biandang', 'price': 85, 'heat': True, 'zh': '我肚子好餓，有沒有可以當午餐的？', 'py': 'Wǒ dùzi hǎo è, yǒu méiyǒu kěyǐ dāng wǔcān de?', 'vi': 'Tôi đói quá, có gì ăn trưa được không?'},
    {'lv': 3, 'tap': 'chayedan', 'price': 26, 'zh': '我想吃兩顆熱熱的蛋。', 'py': 'Wǒ xiǎng chī liǎng kē rèrè de dàn.', 'vi': 'Tôi muốn ăn hai quả trứng nóng hổi.'},
    {'lv': 3, 'tap': 'bingxiang', 'price': 30, 'zh': '好渴喔，我要一瓶冰冰的飲料。', 'py': 'Hǎo kě o, wǒ yào yì píng bīngbīng de yǐnliào.', 'vi': 'Khát quá, cho tôi một chai đồ uống thật lạnh.'},
    {'lv': 3, 'tap': 'kuangquanshui', 'price': 20, 'zh': '我要一瓶水，不要有味道的。', 'py': 'Wǒ yào yì píng shuǐ, búyào yǒu wèidào de.', 'vi': 'Cho tôi một chai nước, loại không có vị.'},
]

# câu đúng luôn đứng đầu danh sách; khi chơi sẽ xáo thứ tự
GREET = [N('歡迎光臨！', 'Huānyíng guānglín!', 'Xin chào quý khách!'), N('謝謝光臨！', 'Xièxie guānglín!', 'Cảm ơn quý khách đã ghé!'), N('不客氣！', 'Bú kèqì!', 'Không có gì!')]
BYE = [N('謝謝光臨，歡迎再來！', 'Xièxie guānglín, huānyíng zài lái!', 'Cảm ơn quý khách, mời lần sau ghé lại!'), N('歡迎光臨！', 'Huānyíng guānglín!', 'Xin chào quý khách!'), N('對不起！', 'Duìbùqǐ!', 'Xin lỗi!')]
HEAT = [N('便當要加熱嗎？', 'Biàndāng yào jiārè ma?', 'Cơm hộp có cần hâm nóng không?'), N('便當要洗嗎？', 'Biàndāng yào xǐ ma?', 'Cơm hộp có cần rửa không?'), N('便當好吃嗎？', 'Biàndāng hǎochī ma?', 'Cơm hộp có ngon không?')]
BAG = [N('需要袋子嗎？', 'Xūyào dàizi ma?', 'Có cần túi không?'), N('袋子在哪裡？', 'Dàizi zài nǎlǐ?', 'Túi ở đâu?'), N('你是袋子嗎？', 'Nǐ shì dàizi ma?', 'Anh là cái túi à?')]
BAG_ANS = [{'a': N('要，謝謝。', 'Yào, xièxie.', 'Có, cảm ơn.'), 'bag': True}, {'a': N('不用了，我自己有。', 'Búyòng le, wǒ zìjǐ yǒu.', 'Không cần, tôi có rồi.'), 'bag': False}]
RECEIPT = [N('發票要存載具嗎？', 'Fāpiào yào cún zàijù ma?', 'Hóa đơn có lưu vào mã điện tử không?'), N('發票要加熱嗎？', 'Fāpiào yào jiārè ma?', 'Hóa đơn có cần hâm nóng không?'), N('發票很貴嗎？', 'Fāpiào hěn guì ma?', 'Hóa đơn có đắt không?')]

SHIFT = {
    'job': '店員', 'place': 'store',
    'levels': [
        {'lv': 1, 'n': 4, 'exp': 0, 'pay': 160, 'vi': 'Ca sáng: khách gọi thẳng tên món'},
        {'lv': 2, 'n': 5, 'exp': 60, 'pay': 220, 'vi': 'Ca trưa: tự hỏi hâm cơm, hỏi túi, chào khách về'},
        {'lv': 3, 'n': 6, 'exp': 150, 'pay': 300, 'vi': 'Ca tối: khách nói vòng vo, thối tiền, hỏi hóa đơn'},
    ],
    'orders': ORDERS, 'greet': GREET, 'bye': BYE, 'heat': HEAT, 'bag': BAG, 'bagAns': BAG_ANS, 'receipt': RECEIPT,
}

# ---------- mạch truyện: mỗi ngày vài việc gợi ý; ev = sự kiện hoàn thành ----------
STORY = {
    'intro': [
        'Bạn là du học sinh vừa tới Đài Bắc, thuê một phòng nhỏ ở khu 大安區.',
        'Mục tiêu: sống được bằng tiếng Trung, đi làm thêm, và cuối cùng thi đậu TOCFL Band B.',
    ],
    'days': [
        {'day': 1, 'vi': 'Ngày đầu ở Đài Bắc', 'quests': [
            {'ev': 'talk:roomie', 'vi': 'Chào 室友 (bạn cùng phòng) trong phòng'},
            {'ev': 'tap:store/kuangquanshui', 'vi': 'Vào 便利商店, tìm 礦泉水'},
            {'ev': 'talk:waiter', 'vi': 'Ăn tối ở 餐廳: gọi món với 服務生'},
            {'ev': 'sleep', 'vi': 'Về phòng, chạm 床 để ngủ'}]},
        {'day': 2, 'vi': 'Đi xin việc', 'quests': [
            {'ev': 'talk:boss', 'vi': 'Gặp 店長 ở 便利商店 để xin việc'},
            {'ev': 'shift:1', 'vi': 'Làm ca đầu tiên làm 店員'},
            {'ev': 'sleep', 'vi': 'Về phòng ngủ'}]},
        {'day': 3, 'vi': 'Làm quen khu phố', 'quests': [
            {'ev': 'talk:grandpa', 'vi': 'Ra 公園 nói chuyện với 阿伯'},
            {'ev': 'tap:mrt', 'vi': 'Ghé 捷運站 xem đã mở chưa'},
            {'ev': 'shift:any', 'vi': 'Làm thêm một ca nữa'},
            {'ev': 'sleep', 'vi': 'Về phòng ngủ'}]},
    ],
    'end': 'Bạn đã quen khu phố! Ga tàu điện và các nghề mới sẽ mở ở bản sau. Giờ bạn có thể tự do đi lại và làm ca để lên cấp 店員.',
}

def main():
    allobjs = CITY + STORE + REST + APT
    for o in allobjs:
        o['lv'] = TB.get(o['hz'], 0)
        for l in o['lines']:
            assert l['who'] in WHO, l
    ids = [o['id'] for o in allobjs]
    assert len(ids) == len(set(ids)), 'trùng id'
    for r in ORDERS:
        assert r['tap'] in ids, r
    out = {'note': 'Sinh bởi tools/build_canh.py. Câu do Claude soạn; hình 3D tự dựng trong canh/models.js.',
           'who': WHO, 'places': PLACES, 'city': CITY, 'rooms': ROOMS, 'npcs': NPCS, 'shift': SHIFT, 'story': STORY}
    os.makedirs(os.path.join(ROOT, 'canh/data'), exist_ok=True)
    path = os.path.join(ROOT, 'canh/data/world.json')
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    print(path, os.path.getsize(path), 'bytes,', len(allobjs), 'đồ vật,', len(NPCS), 'người')

if __name__ == '__main__':
    main()
