"""Sinh games/data/bujian.json cho trò 部件 Ghép bộ thủ.
Mỗi dòng: chữ | pinyin | bộ phận A+B | kiểu (lr trái-phải, tb trên-dưới, out bao ngoài; bộ phận 1 là phần bao) | s | nghĩa
s = vị trí bộ phận gợi âm (0 hoặc 1) với chữ hình thanh; '-' = hội ý hoặc không rõ âm.
Claude soạn, tách theo cách phổ biến trong sách dạy chữ phồn thể; không phải bảng chính thức.
Chạy: python3 -I tools/build_bujian.py  (cần pypinyin để ghi âm đọc của bộ phận)."""
import json, os
from pypinyin import pinyin

CH = """
好|hǎo|女+子|lr|-|tốt
明|míng|日+月|lr|-|sáng
林|lín|木+木|lr|-|rừng
休|xiū|亻+木|lr|-|nghỉ
你|nǐ|亻+尔|lr|1|bạn, anh, chị
他|tā|亻+也|lr|-|anh ấy
們|men|亻+門|lr|1|(số nhiều: các, những)
住|zhù|亻+主|lr|1|ở, sống
作|zuò|亻+乍|lr|1|làm
件|jiàn|亻+牛|lr|-|cái, kiện (lượng từ)
信|xìn|亻+言|lr|-|thư; tin
借|jiè|亻+昔|lr|1|mượn
位|wèi|亻+立|lr|-|vị (lượng từ người)
健|jiàn|亻+建|lr|1|khỏe
倒|dào|亻+到|lr|1|đổ, rót
吃|chī|口+乞|lr|1|ăn
喝|hē|口+曷|lr|1|uống
唱|chàng|口+昌|lr|1|hát
吧|ba|口+巴|lr|1|nhé, đi (trợ từ)
嗎|ma|口+馬|lr|1|không? (trợ từ hỏi)
吵|chǎo|口+少|lr|1|ồn ào
呢|ne|口+尼|lr|1|thì sao? (trợ từ)
哪|nǎ|口+那|lr|1|nào, đâu
啊|a|口+阿|lr|1|à, a (trợ từ)
咖|kā|口+加|lr|1|cà (cà phê)
啡|fēi|口+非|lr|1|phê (cà phê)
味|wèi|口+未|lr|1|vị, mùi vị
吸|xī|口+及|lr|1|hút, hít
媽|mā|女+馬|lr|1|mẹ
姐|jiě|女+且|lr|1|chị gái
妹|mèi|女+未|lr|1|em gái
她|tā|女+也|lr|-|cô ấy
姓|xìng|女+生|lr|1|họ (tên họ)
婚|hūn|女+昏|lr|1|cưới, hôn nhân
始|shǐ|女+台|lr|1|bắt đầu
奶|nǎi|女+乃|lr|1|sữa; bà nội
海|hǎi|氵+每|lr|1|biển
河|hé|氵+可|lr|1|sông
洗|xǐ|氵+先|lr|1|rửa, giặt
酒|jiǔ|氵+酉|lr|1|rượu
湯|tāng|氵+昜|lr|1|canh, súp
汽|qì|氵+气|lr|1|hơi (xe hơi)
清|qīng|氵+青|lr|1|trong, sạch
港|gǎng|氵+巷|lr|1|cảng
油|yóu|氵+由|lr|1|dầu
泳|yǒng|氵+永|lr|1|bơi
法|fǎ|氵+去|lr|-|phép, cách
冷|lěng|冫+令|lr|1|lạnh
冰|bīng|冫+水|lr|-|băng, đá
次|cì|冫+欠|lr|-|lần
打|dǎ|扌+丁|lr|1|đánh, gọi (điện)
找|zhǎo|扌+戈|lr|-|tìm
把|bǎ|扌+巴|lr|1|(giới từ 把), cầm
拍|pāi|扌+白|lr|1|vỗ, chụp (ảnh)
提|tí|扌+是|lr|1|xách, nhắc đến
換|huàn|扌+奐|lr|1|đổi
推|tuī|扌+隹|lr|1|đẩy
指|zhǐ|扌+旨|lr|1|ngón tay, chỉ
拉|lā|扌+立|lr|1|kéo
抱|bào|扌+包|lr|1|ôm
說|shuō|言+兌|lr|1|nói
話|huà|言+舌|lr|-|lời nói
請|qǐng|言+青|lr|1|mời, xin
課|kè|言+果|lr|1|bài học, tiết học
語|yǔ|言+吾|lr|1|ngôn ngữ
認|rèn|言+忍|lr|1|nhận biết
讀|dú|言+賣|lr|-|đọc
謝|xiè|言+射|lr|1|cảm ơn
試|shì|言+式|lr|1|thử
記|jì|言+己|lr|1|nhớ, ghi
訴|sù|言+斥|lr|1|kể, tố
該|gāi|言+亥|lr|1|nên
誰|shéi|言+隹|lr|-|ai
讓|ràng|言+襄|lr|1|để, cho, nhường
議|yì|言+義|lr|1|bàn, nghị
晚|wǎn|日+免|lr|1|tối, muộn
時|shí|日+寺|lr|1|giờ, lúc
晴|qíng|日+青|lr|1|trời nắng
昨|zuó|日+乍|lr|1|hôm qua
暗|àn|日+音|lr|1|tối, mờ
飯|fàn|飠+反|lr|1|cơm
館|guǎn|飠+官|lr|1|quán, nhà (thư viện, khách sạn)
餓|è|飠+我|lr|1|đói
飲|yǐn|飠+欠|lr|-|uống (đồ uống)
餅|bǐng|飠+并|lr|1|bánh
飽|bǎo|飠+包|lr|1|no
給|gěi|糹+合|lr|1|cho, đưa
紅|hóng|糹+工|lr|1|đỏ
練|liàn|糹+柬|lr|1|luyện tập
紙|zhǐ|糹+氏|lr|1|giấy
級|jí|糹+及|lr|1|cấp, lớp
經|jīng|糹+巠|lr|1|trải qua, kinh
綠|lǜ|糹+彔|lr|1|xanh lá
結|jié|糹+吉|lr|1|kết, buộc
約|yuē|糹+勺|lr|1|hẹn
細|xì|糹+田|lr|-|nhỏ, mảnh
錢|qián|釒+戔|lr|1|tiền
銀|yín|釒+艮|lr|1|bạc
鐘|zhōng|釒+童|lr|1|chuông, đồng hồ
鏡|jìng|釒+竟|lr|1|gương, kính
錯|cuò|釒+昔|lr|1|sai
很|hěn|彳+艮|lr|1|rất
往|wǎng|彳+主|lr|-|về phía, đi đến
狗|gǒu|犭+句|lr|1|chó
貓|māo|豸+苗|lr|1|mèo
快|kuài|忄+夬|lr|1|nhanh, vui
慢|màn|忄+曼|lr|1|chậm
忙|máng|忄+亡|lr|1|bận
情|qíng|忄+青|lr|1|tình cảm
怕|pà|忄+白|lr|1|sợ
懂|dǒng|忄+董|lr|1|hiểu
慣|guàn|忄+貫|lr|1|quen
睡|shuì|目+垂|lr|1|ngủ
眼|yǎn|目+艮|lr|1|mắt
睛|jīng|目+青|lr|1|tròng mắt (眼睛)
朋|péng|月+月|lr|-|bạn bè
胖|pàng|月+半|lr|1|mập
腳|jiǎo|月+卻|lr|1|chân, bàn chân
肚|dù|月+土|lr|1|bụng
期|qī|其+月|lr|0|kỳ, thời kỳ
功|gōng|工+力|lr|0|công, thành tích
動|dòng|重+力|lr|0|động, chuyển động
加|jiā|力+口|lr|-|thêm, cộng
助|zhù|且+力|lr|0|giúp
到|dào|至+刂|lr|1|đến
別|bié|另+刂|lr|-|khác, đừng
利|lì|禾+刂|lr|-|lợi ích
刻|kè|亥+刂|lr|0|khắc; 15 phút
副|fù|畐+刂|lr|0|phó, phụ
和|hé|禾+口|lr|0|và, với
秋|qiū|禾+火|lr|-|mùa thu
種|zhǒng|禾+重|lr|1|loại; trồng
租|zū|禾+且|lr|1|thuê
科|kē|禾+斗|lr|-|khoa, môn
秒|miǎo|禾+少|lr|1|giây
地|dì|土+也|lr|1|đất, nơi
城|chéng|土+成|lr|1|thành phố
場|chǎng|土+昜|lr|1|bãi, sân, nơi
塊|kuài|土+鬼|lr|1|miếng, đồng (tiền)
境|jìng|土+竟|lr|1|cảnh, vùng
社|shè|礻+土|lr|-|xã hội, hội
福|fú|礻+畐|lr|1|phúc
祝|zhù|礻+兄|lr|-|chúc
神|shén|礻+申|lr|1|thần
都|dōu|者+阝|lr|0|đều
部|bù|咅+阝|lr|0|bộ, phần
院|yuàn|阝+完|lr|1|viện (bệnh viện, học viện)
陽|yáng|阝+昜|lr|1|mặt trời
附|fù|阝+付|lr|1|gần, phụ
除|chú|阝+余|lr|1|trừ
樹|shù|木+尌|lr|1|cây
校|xiào|木+交|lr|1|trường học
椅|yǐ|木+奇|lr|1|ghế
樓|lóu|木+婁|lr|1|lầu, tầng
機|jī|木+幾|lr|1|máy
橋|qiáo|木+喬|lr|1|cầu
材|cái|木+才|lr|1|vật liệu
根|gēn|木+艮|lr|1|rễ, gốc
板|bǎn|木+反|lr|1|tấm, bảng
相|xiāng|木+目|lr|-|nhau, cùng
燈|dēng|火+登|lr|1|đèn
炒|chǎo|火+少|lr|1|xào
烤|kǎo|火+考|lr|1|nướng
點|diǎn|黑+占|lr|1|điểm, giờ
跑|pǎo|足+包|lr|1|chạy
路|lù|足+各|lr|1|đường
跳|tiào|足+兆|lr|1|nhảy
距|jù|足+巨|lr|1|cự ly, cách
踢|tī|足+易|lr|1|đá (bóng)
騎|qí|馬+奇|lr|1|cưỡi, đạp (xe)
鮮|xiān|魚+羊|lr|-|tươi
鴨|yā|甲+鳥|lr|0|vịt
雞|jī|奚+隹|lr|0|gà
外|wài|夕+卜|lr|-|ngoài
被|bèi|衤+皮|lr|1|bị; chăn
褲|kù|衤+庫|lr|1|quần
短|duǎn|矢+豆|lr|1|ngắn
知|zhī|矢+口|lr|-|biết
破|pò|石+皮|lr|1|vỡ, rách
研|yán|石+开|lr|-|nghiên cứu
放|fàng|方+攵|lr|0|đặt, thả
故|gù|古+攵|lr|0|cũ; cố ý
教|jiào|孝+攵|lr|-|dạy
數|shù|婁+攵|lr|0|số; đếm
救|jiù|求+攵|lr|0|cứu
新|xīn|亲+斤|lr|0|mới
歌|gē|哥+欠|lr|0|bài hát
頭|tóu|豆+頁|lr|0|đầu
題|tí|是+頁|lr|0|đề, câu hỏi
顏|yán|彥+頁|lr|0|màu, sắc mặt
順|shùn|川+頁|lr|0|thuận
影|yǐng|景+彡|lr|0|bóng, phim
形|xíng|开+彡|lr|-|hình
想|xiǎng|相+心|tb|0|nghĩ, muốn
思|sī|田+心|tb|-|suy nghĩ
忘|wàng|亡+心|tb|0|quên
您|nín|你+心|tb|0|ngài (lịch sự)
意|yì|音+心|tb|-|ý
感|gǎn|咸+心|tb|0|cảm
念|niàn|今+心|tb|0|nhớ, đọc
息|xī|自+心|tb|-|hơi thở, nghỉ
怎|zěn|乍+心|tb|0|sao, thế nào
志|zhì|士+心|tb|0|chí
字|zì|宀+子|tb|1|chữ
安|ān|宀+女|tb|-|yên ổn
家|jiā|宀+豕|tb|-|nhà
室|shì|宀+至|tb|1|phòng
客|kè|宀+各|tb|1|khách
寫|xiě|宀+舄|tb|1|viết
容|róng|宀+谷|tb|-|chứa; dễ (容易)
宜|yí|宀+且|tb|-|nên; rẻ (便宜)
寄|jì|宀+奇|tb|1|gửi
花|huā|艹+化|tb|1|hoa; tiêu (tiền)
草|cǎo|艹+早|tb|1|cỏ
菜|cài|艹+采|tb|1|rau, món ăn
茶|chá|艹+余|tb|-|trà
藥|yào|艹+樂|tb|1|thuốc
葉|yè|艹+枼|tb|1|lá
蘋|píng|艹+頻|tb|1|táo (蘋果)
男|nán|田+力|tb|-|nam
累|lèi|田+糸|tb|-|mệt
早|zǎo|日+十|tb|-|sớm, buổi sáng
星|xīng|日+生|tb|1|sao
景|jǐng|日+京|tb|1|cảnh
暑|shǔ|日+者|tb|1|nóng (nghỉ hè)
最|zuì|曰+取|tb|-|nhất
雪|xuě|雨+彐|tb|-|tuyết
電|diàn|雨+电|tb|-|điện
雲|yún|雨+云|tb|1|mây
需|xū|雨+而|tb|-|cần
零|líng|雨+令|tb|1|số không
雷|léi|雨+田|tb|-|sấm
露|lù|雨+路|tb|1|sương; lộ ra
筆|bǐ|竹+聿|tb|-|bút
等|děng|竹+寺|tb|-|đợi
答|dá|竹+合|tb|1|trả lời
笑|xiào|竹+夭|tb|-|cười
節|jié|竹+即|tb|1|tiết, lễ
筷|kuài|竹+快|tb|1|đũa
箱|xiāng|竹+相|tb|1|thùng, hộp
簡|jiǎn|竹+間|tb|1|đơn giản
員|yuán|口+貝|tb|-|nhân viên
買|mǎi|罒+貝|tb|-|mua
資|zī|次+貝|tb|0|vốn, tư liệu
貨|huò|化+貝|tb|0|hàng hóa
費|fèi|弗+貝|tb|0|phí
盒|hé|合+皿|tb|0|hộp
盤|pán|般+皿|tb|0|đĩa, mâm
照|zhào|昭+灬|tb|0|chiếu; chụp (ảnh)
爸|bà|父+巴|tb|1|bố
爺|yé|父+耶|tb|1|ông nội
拿|ná|合+手|tb|-|cầm, lấy
看|kàn|手+目|tb|-|nhìn, xem
尖|jiān|小+大|tb|-|nhọn
分|fēn|八+刀|tb|-|chia; phút
公|gōng|八+厶|tb|-|công, chung
間|jiān|門+日|out|-|giữa, gian
問|wèn|門+口|out|0|hỏi
聞|wén|門+耳|out|0|ngửi, nghe
開|kāi|門+开|out|-|mở
閱|yuè|門+兌|out|1|đọc, duyệt
閒|xián|門+月|out|-|rảnh
國|guó|囗+或|out|1|nước, quốc gia
回|huí|囗+口|out|-|về, trở lại
園|yuán|囗+袁|out|1|vườn
團|tuán|囗+專|out|1|đoàn, nhóm
圓|yuán|囗+員|out|1|tròn
圖|tú|囗+啚|out|-|hình, bản đồ
因|yīn|囗+大|out|-|vì, nguyên nhân
這|zhè|辶+言|out|-|này, đây
遠|yuǎn|辶+袁|out|1|xa
近|jìn|辶+斤|out|1|gần
道|dào|辶+首|out|-|đường; nói
進|jìn|辶+隹|out|-|vào, tiến
過|guò|辶+咼|out|1|qua
還|hái|辶+睘|out|1|còn; trả
連|lián|辶+車|out|-|liền, nối
通|tōng|辶+甬|out|1|thông, qua được
運|yùn|辶+軍|out|1|vận chuyển; vận may
選|xuǎn|辶+巽|out|1|chọn
建|jiàn|廴+聿|out|-|xây dựng
店|diàn|广+占|out|1|cửa hàng
床|chuáng|广+木|out|-|giường
座|zuò|广+坐|out|1|chỗ ngồi
府|fǔ|广+付|out|1|phủ, chính phủ
房|fáng|戶+方|out|1|phòng, nhà
病|bìng|疒+丙|out|1|bệnh
痛|tòng|疒+甬|out|1|đau
瘦|shòu|疒+叟|out|1|gầy
起|qǐ|走+己|out|1|dậy, lên
趣|qù|走+取|out|1|thú vị
越|yuè|走+戉|out|1|càng, vượt
句|jù|勹+口|out|-|câu
包|bāo|勹+巳|out|-|bao, túi
區|qū|匚+品|out|-|khu
"""

# Bộ thủ chỉ nghĩa: âm Hán Việt và nghĩa ngắn
BS = {
 '亻': ('nhân', 'người'), '口': ('khẩu', 'miệng'), '女': ('nữ', 'phụ nữ'), '氵': ('thủy', 'nước'), '冫': ('băng', 'băng, lạnh'),
 '扌': ('thủ', 'tay'), '手': ('thủ', 'tay'), '言': ('ngôn', 'lời nói'), '日': ('nhật', 'mặt trời, ngày'), '曰': ('viết', 'nói'),
 '月': ('nguyệt / nhục', 'mặt trăng; thịt, cơ thể'), '飠': ('thực', 'ăn'), '糹': ('mịch', 'sợi tơ'), '糸': ('mịch', 'sợi tơ'),
 '釒': ('kim', 'kim loại'), '彳': ('xích', 'bước đi'), '犭': ('khuyển', 'thú vật'), '豸': ('trãi', 'thú có vuốt'),
 '忄': ('tâm', 'lòng, tình cảm'), '心': ('tâm', 'lòng, tình cảm'), '目': ('mục', 'mắt'), '力': ('lực', 'sức'), '刂': ('đao', 'dao'),
 '刀': ('đao', 'dao'), '禾': ('hòa', 'lúa'), '土': ('thổ', 'đất'), '礻': ('kỳ', 'thần, cúng bái'), '阝': ('ấp / phụ', 'thành ấp; gò đất'),
 '木': ('mộc', 'cây gỗ'), '火': ('hỏa', 'lửa'), '灬': ('hỏa', 'lửa'), '黑': ('hắc', 'đen'), '足': ('túc', 'chân'), '馬': ('mã', 'ngựa'),
 '魚': ('ngư', 'cá'), '鳥': ('điểu', 'chim'), '隹': ('chuy', 'chim đuôi ngắn'), '夕': ('tịch', 'buổi chiều'), '衤': ('y', 'áo quần'),
 '矢': ('thỉ', 'mũi tên'), '石': ('thạch', 'đá'), '攵': ('phộc', 'đánh, làm'), '斤': ('cân', 'cái rìu'), '欠': ('khiếm', 'há miệng'),
 '頁': ('hiệt', 'cái đầu'), '彡': ('sam', 'lông, nét vẽ'), '宀': ('miên', 'mái nhà'), '艹': ('thảo', 'cỏ'), '田': ('điền', 'ruộng'),
 '雨': ('vũ', 'mưa'), '竹': ('trúc', 'tre'), '貝': ('bối', 'vỏ sò, tiền'), '罒': ('võng', 'lưới'), '皿': ('mãnh', 'bát đĩa'),
 '父': ('phụ', 'cha'), '小': ('tiểu', 'nhỏ'), '大': ('đại', 'lớn'), '八': ('bát', 'tám, chia ra'), '門': ('môn', 'cửa'),
 '囗': ('vi', 'vây quanh'), '辶': ('sước', 'đi, chạy'), '廴': ('dẫn', 'bước dài'), '广': ('nghiễm', 'mái hiên, nhà'),
 '戶': ('hộ', 'cửa một cánh'), '疒': ('nạch', 'bệnh'), '走': ('tẩu', 'đi, chạy'), '勹': ('bao', 'bao bọc'), '匚': ('phương', 'cái hộp'),
 '子': ('tử', 'con'), '耳': ('nhĩ', 'tai'), '水': ('thủy', 'nước'), '工': ('công', 'thợ, công việc'), '自': ('tự', 'mũi; tự mình'),
 '十': ('thập', 'mười'), '生': ('sinh', 'sinh ra'), '方': ('phương', 'vuông, hướng'), '車': ('xa', 'xe'), '音': ('âm', 'âm thanh'),
 '至': ('chí', 'đến'), '立': ('lập', 'đứng'), '牛': ('ngưu', 'trâu bò'), '舌': ('thiệt', 'lưỡi'), '羊': ('dương', 'dê'),
 '卜': ('bốc', 'bói'), '豆': ('đậu', 'hạt đậu'), '戈': ('qua', 'cây giáo'), '去': ('khứ', 'đi'), '厶': ('khư', 'riêng tư'),
 '豕': ('thỉ', 'con heo'), '品': ('phẩm', 'đồ vật'), '彐': ('kệ', 'đầu con nhím'), '电': ('điện', 'tia chớp'), '取': ('thủ', 'lấy'),
 '斗': ('đẩu', 'cái đấu đo'), '而': ('nhi', 'râu'), '吉': ('cát', 'tốt lành'), '开': ('khai', 'mở'), '聿': ('duật', 'cây bút'),
}
# Bộ phận dễ nhầm, dùng làm nhiễu ở mức Khó
LIKE = [
 '氵冫', '亻彳', '木禾', '日目曰', '土士', '扌才手', '忄心', '糹糸', '月肉', '艹竹', '宀穴', '辶廴', '疒广', '囗口', '刂力刀',
 '衤礻', '門開', '大太犬', '人入八', '己已巳', '未末', '貝見頁', '田由甲申', '青靑', '令今', '白自', '采釆', '戶尸',
]

# Âm đọc của bộ gợi âm đúng với chữ này (khi bộ phận có nhiều cách đọc)
SPY = {'藥': 'yào'}
# Ghi chú riêng cho chữ có bộ phận viết biến dạng hoặc dễ hiểu sai
NOTE = {
 '讀': 'Bên phải là một bộ cổ đọc yù, viết giống chữ 賣 (mài) nhưng không phải chữ 賣; xưa nó gợi âm cho 讀.',
 '研': 'Bên phải là bộ 幵 (jiān), viết gần giống 开; xưa nó gợi âm cho 研.',
 '形': 'Bên trái là bộ 幵 (jiān), viết gần giống 开; xưa nó gợi âm cho 形.',
 '往': 'Bên phải không phải chữ 主 mà là dạng biến đổi của một bộ gợi âm cổ, gần với 王 (wáng).',
 '看': 'Phần trên là chữ 手 (tay) viết biến dạng: đưa tay lên che trên mắt để nhìn.',
 '拿': 'Phần dưới là 手 (tay): cầm lấy bằng tay.',
}
# Bộ gợi âm viết dạng cổ/biến dạng, trông giống chữ khác: (vị trí, âm thật của bộ). Không hỏi trong chế độ Âm hay nghĩa.
OLDF = {'讀': (1, 'yù'), '研': (1, 'jiān'), '形': (0, 'jiān'), '往': (1, 'wáng')}
# Chữ hội ý: nghĩa ghép từ nghĩa hai bộ phận
HY = set('好明林休信位件冰安男看拿尖相知外床因間閒息分公')

import re, unicodedata
def bare(p):
    p = unicodedata.normalize('NFD', p)
    return re.sub(r'[^a-z]', '', re.sub(r'[\u0300-\u036f]', '', p).replace('ü', 'v').lower())
INI = ('zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w')
def split(x):
    for i in INI:
        if x.startswith(i):
            return i, x[len(i):]
    return '', x
def match(a, b):
    """2 = cùng âm tiết (khác thanh cũng được), 1 = cùng vần hoặc cùng phụ âm đầu, 0 = khác xa."""
    a, b = bare(a), bare(b)
    if a == b:
        return 2
    ia, fa = split(a); ib, fb = split(b)
    return 1 if fa == fb or (ia and ia == ib) else 0

out, bad = [], []
for ln in CH.strip().splitlines():
    hz, py, parts, lay, s, vi = ln.split('|')
    a, b = parts.split('+')
    s = -1 if s == '-' else int(s)
    rec = {'hz': hz, 'py': py, 'vi': vi, 'parts': [a, b], 'lay': lay}
    if hz in OLDF:
        rec.update(s=OLDF[hz][0], spy=OLDF[hz][1], sm=0, od=1)
    elif s >= 0:
        rec['s'] = s
        if hz in SPY:
            rec['spy'] = SPY[hz]
        rec['sm'] = match(py, SPY.get(hz) or pinyin([a, b][s])[0][0])
    elif hz in HY:
        rec['y'] = 1
    if hz in NOTE:
        rec['n'] = NOTE[hz]
    out.append(rec)
seen = set()
for r in out:
    assert r['hz'] not in seen, r['hz']; seen.add(r['hz'])
parts = sorted({p for r in out for p in r['parts']})
pp = {p: pinyin(p)[0][0] for p in parts}
bs = {p: {'hv': BS[p][0], 'vi': BS[p][1]} for p in parts if p in BS}
like = [list(x) for x in LIKE]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = {
    'note': 'Ghép bộ thủ: chữ thường gặp TOCFL tách thành 2 bộ phận (Claude soạn). lay: lr trái-phải, tb trên-dưới, out bao ngoài (bộ phận 1 là phần bao). s = bộ phận gợi âm (chữ hình thanh); sm = mức gợi âm ngày nay (2 giống, 1 gần, 0 xa); spy = âm của bộ gợi âm nếu khác py; od = bộ gợi âm dạng cổ; y = hội ý; n = ghi chú. bs = nghĩa bộ thủ; py = âm đọc bộ phận; like = nhóm dễ nhầm.',
    'chars': out, 'bs': bs, 'py': pp, 'like': like,
}
with open(os.path.join(root, 'games/data/bujian.json'), 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print('mức gợi âm', dict(Counter(r['sm'] for r in out if 'sm' in r)), 'hội ý', sum('y' in r for r in out), 'ghi chú', sum('n' in r for r in out))
print(len(out), 'chữ;', sum('s' in r for r in out), 'hình thanh;', len(bs), 'bộ có nghĩa; thiếu nghĩa:', ''.join(p for p in parts if p not in BS)[:200])
