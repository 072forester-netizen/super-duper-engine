"""Sinh games/data/bujian.json cho trò 部件 Ghép bộ thủ.
Mỗi dòng: chữ | pinyin | bộ phận A+B | kiểu (lr trái-phải, tb trên-dưới, out bao ngoài; bộ phận 1 là phần bao) | s | nghĩa
s = vị trí bộ phận gợi âm (0 hoặc 1) với chữ hình thanh; '-' = hội ý hoặc không rõ âm.
Claude soạn, tách theo cách phổ biến trong sách dạy chữ phồn thể; không phải bảng chính thức.
Chạy: python3 -I tools/build_bujian.py  (cần pypinyin để ghi âm đọc của bộ phận), rồi chạy tools/build_parts_words.py để ghi lại từ vựng làm đề (trường w)."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mien_nam import doi  # noqa: E402  (nghĩa hiện ra theo giọng miền Nam)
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
吧|ba|口+巴|lr|1|nha, đi (trợ từ)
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
晚|wǎn|日+免|lr|1|tối, trễ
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
被|bèi|衤+皮|lr|1|bị; mền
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
盤|pán|般+皿|tb|0|dĩa, mâm
照|zhào|昭+灬|tb|0|chiếu; chụp (ảnh)
爸|bà|父+巴|tb|1|ba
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
樣|yàng|木+羕|lr|1|dáng, kiểu
便|biàn|亻+更|lr|-|tiện; rẻ (便宜)
計|jì|言+十|lr|-|tính, kế
程|chéng|禾+呈|lr|1|trình, quá trình
視|shì|礻+見|lr|-|xem (電視)
叫|jiào|口+丩|lr|1|gọi, kêu
低|dī|亻+氐|lr|1|thấp
鞋|xié|革+圭|lr|-|giày
站|zhàn|立+占|lr|1|đứng; trạm
張|zhāng|弓+長|lr|1|tấm, trương (lượng từ)
孩|hái|子+亥|lr|1|trẻ con
杯|bēi|木+不|lr|1|ly
碗|wǎn|石+宛|lr|1|chén
枝|zhī|木+支|lr|1|cành; cây (lượng từ bút)
豬|zhū|豕+者|lr|1|heo
嘴|zuǐ|口+觜|lr|1|miệng
紹|shào|糹+召|lr|1|giới thiệu (介紹)
輛|liàng|車+兩|lr|1|chiếc (lượng từ xe)
漂|piào|氵+票|lr|1|đẹp (漂亮)
舒|shū|舍+予|lr|1|thoải mái (舒服)
跟|gēn|足+艮|lr|1|với; đi theo
穿|chuān|穴+牙|tb|-|mặc, xỏ
矮|ǎi|矢+委|lr|-|thấp (người)
歡|huān|雚+欠|lr|0|vui (喜歡)
灣|wān|氵+彎|lr|1|vịnh (台灣)
接|jiē|扌+妾|lr|1|nối; đón
網|wǎng|糹+罔|lr|1|lưới, mạng
背|bèi|北+月|tb|0|lưng; học thuộc
習|xí|羽+白|tb|-|học, tập
香|xiāng|禾+日|tb|-|thơm
準|zhǔn|淮+十|tb|0|chuẩn
講|jiǎng|言+冓|lr|1|nói, giảng
緊|jǐn|臤+糸|tb|-|căng, gấp
輕|qīng|車+巠|lr|1|nhẹ
怪|guài|忄+圣|lr|-|lạ
總|zǒng|糹+悤|lr|1|tổng, luôn
袋|dài|代+衣|tb|0|túi
護|hù|言+蒦|lr|1|bảo vệ
髮|fà|髟+犮|tb|1|tóc
苦|kǔ|艹+古|tb|1|đắng, khổ
臉|liǎn|月+僉|lr|1|mặt
識|shí|言+戠|lr|1|biết (認識)
屋|wū|尸+至|tb|-|nhà, phòng
願|yuàn|原+頁|lr|0|mong muốn
梯|tī|木+弟|lr|1|thang
壞|huài|土+褱|lr|1|hỏng, xấu
籃|lán|竹+監|tb|1|giỏ, rổ
煩|fán|火+頁|lr|-|phiền
游|yóu|氵+斿|lr|1|bơi
棒|bàng|木+奉|lr|1|gậy; giỏi
但|dàn|亻+旦|lr|1|nhưng
聊|liáo|耳+卯|lr|-|tán gẫu
呀|ya|口+牙|lr|1|à, ha (trợ từ)
搬|bān|扌+般|lr|1|dọn, khiêng
笨|bèn|竹+本|tb|1|ngốc
淋|lín|氵+林|lr|1|dầm (mưa)
窗|chuāng|穴+囪|tb|1|cửa sổ
糕|gāo|米+羔|lr|1|bánh
址|zhǐ|土+止|lr|1|địa chỉ
付|fù|亻+寸|lr|-|trả (tiền)
掛|guà|扌+卦|lr|1|treo
汁|zhī|氵+十|lr|-|nước ép
碼|mǎ|石+馬|lr|1|mã số
腿|tuǐ|月+退|lr|1|chân, đùi
瓶|píng|并+瓦|lr|0|chai, lọ
治|zhì|氵+台|lr|-|trị
糖|táng|米+唐|lr|1|đường (ngọt), kẹo
池|chí|氵+也|lr|-|ao, hồ
較|jiào|車+交|lr|1|so sánh (比較)
績|jī|糹+責|lr|1|thành tích (成績)
份|fèn|亻+分|lr|1|phần
淨|jìng|氵+爭|lr|1|sạch
迎|yíng|辶+卬|out|1|đón, nghênh
庭|tíng|广+廷|out|1|sân; gia đình
啦|la|口+拉|lr|1|trợ từ (rồi mà)
努|nǔ|奴+力|tb|0|cố gắng (努力)
送|sòng|辶+关|out|-|tặng, tiễn
轉|zhuǎn|車+專|lr|1|chuyển
注|zhù|氵+主|lr|1|chú ý; rót
錶|biǎo|釒+表|lr|1|đồng hồ đeo tay
聰|cōng|耳+悤|lr|1|thông minh (聰明)
掉|diào|扌+卓|lr|-|rơi, mất
堡|bǎo|保+土|tb|0|thành lũy (漢堡)
餃|jiǎo|飠+交|lr|1|sủi cảo
渴|kě|氵+曷|lr|1|khát
藍|lán|艹+監|tb|1|xanh lam
饅|mán|飠+曼|lr|1|bánh bao (饅頭)
帽|mào|巾+冒|lr|1|nón
啤|pí|口+卑|lr|1|bia (啤酒)
裙|qún|衤+君|lr|1|váy
酸|suān|酉+夋|lr|1|chua
脫|tuō|月+兌|lr|-|cởi
喂|wèi|口+畏|lr|1|alô
蕉|jiāo|艹+焦|tb|1|chuối (香蕉)
澡|zǎo|氵+喿|lr|1|tắm (洗澡)
炸|zhá|火+乍|lr|1|chiên, rán
剛|gāng|岡+刂|lr|0|vừa mới
票|piào|覀+示|tb|-|vé
特|tè|牛+寺|lr|-|đặc biệt
超|chāo|走+召|out|1|siêu, vượt
決|jué|氵+夬|lr|1|quyết
化|huà|亻+匕|lr|-|hóa
假|jià|亻+叚|lr|1|giả; nghỉ (放假)
物|wù|牛+勿|lr|1|vật
詞|cí|言+司|lr|1|từ
親|qīn|亲+見|lr|0|thân, cha mẹ
證|zhèng|言+登|lr|-|chứng
觀|guān|雚+見|lr|0|xem, quan
傳|chuán|亻+專|lr|-|truyền
排|pái|扌+非|lr|-|xếp
沙|shā|氵+少|lr|1|cát
速|sù|辶+束|out|1|nhanh, tốc độ
溫|wēn|氵+昷|lr|1|ấm
管|guǎn|竹+官|tb|1|quản; ống
架|jià|加+木|tb|0|giá, kệ
論|lùn|言+侖|lr|1|bàn luận
完|wán|宀+元|tb|1|xong
統|tǒng|糹+充|lr|1|thống
訂|dìng|言+丁|lr|1|đặt (trước)
居|jū|尸+古|tb|1|ở
例|lì|亻+列|lr|1|ví dụ
紀|jì|糹+己|lr|1|kỷ (紀念)
鬆|sōng|髟+松|tb|1|lỏng, thoải mái
適|shì|辶+啇|out|-|thích hợp
停|tíng|亻+亭|lr|1|dừng
裝|zhuāng|壯+衣|tb|0|lắp; quần áo
保|bǎo|亻+呆|lr|-|bảo vệ
改|gǎi|己+攵|lr|-|sửa
談|tán|言+炎|lr|1|nói chuyện
婆|pó|波+女|tb|0|bà
查|chá|木+旦|tb|-|tra
底|dǐ|广+氐|out|1|đáy
肥|féi|月+巴|lr|-|mập, béo
趕|gǎn|走+旱|out|1|đuổi kịp
涼|liáng|氵+京|lr|1|mát
汗|hàn|氵+干|lr|1|mồ hôi
浴|yù|氵+谷|lr|1|tắm
洋|yáng|氵+羊|lr|1|đại dương
料|liào|米+斗|lr|-|liệu, nguyên liệu
顧|gù|雇+頁|lr|0|chăm sóc
姑|gū|女+古|lr|1|cô
極|jí|木+亟|lr|1|cực
減|jiǎn|氵+咸|lr|1|giảm
深|shēn|氵+罙|lr|-|sâu
熟|shú|孰+灬|tb|0|chín; quen
許|xǔ|言+午|lr|-|cho phép; có lẽ
切|qiē|七+刀|lr|-|cắt
效|xiào|交+攵|lr|0|hiệu quả
遍|biàn|辶+扁|out|1|lượt, khắp
折|zhé|扌+斤|lr|-|gãy; giảm giá
封|fēng|圭+寸|lr|-|phong (thư)
逛|guàng|辶+狂|out|1|đi dạo
環|huán|王+睘|lr|1|vòng; môi trường
醬|jiàng|將+酉|tb|0|tương
訊|xùn|言+卂|lr|1|tin tức
季|jì|禾+子|tb|-|mùa
泡|pào|氵+包|lr|1|ngâm; bọt
爬|pá|爪+巴|lr|1|leo, bò
簽|qiān|竹+僉|tb|1|ký
巧|qiǎo|工+丂|lr|-|khéo; tình cờ
精|jīng|米+青|lr|1|tinh
蔥|cōng|艹+悤|tb|1|hành lá
究|jiū|穴+九|tb|1|cứu (研究)
響|xiǎng|鄉+音|tb|0|vang
遊|yóu|辶+斿|out|1|chơi, du
標|biāo|木+票|lr|-|tiêu chuẩn
案|àn|安+木|tb|0|án, hồ sơ
律|lǜ|彳+聿|lr|-|luật
燒|shāo|火+堯|lr|1|đốt, nướng
櫃|guì|木+匱|lr|1|tủ
咳|ké|口+亥|lr|1|ho
娘|niáng|女+良|lr|1|mẹ; cô gái
孫|sūn|子+系|lr|-|cháu
討|tǎo|言+寸|lr|-|thảo luận; đòi
偷|tōu|亻+俞|lr|1|trộm
須|xū|彡+頁|lr|-|phải (必須)
廁|cè|广+則|out|1|nhà vệ sinh
廚|chú|广+尌|out|1|bếp
搭|dā|扌+荅|lr|1|đi (xe), bắc
概|gài|木+既|lr|-|khái
腐|fǔ|府+肉|tb|0|hủ (豆腐)
漿|jiāng|將+水|tb|0|nước (豆漿)
茄|qié|艹+加|tb|1|cà
皂|zào|白+七|tb|-|xà bông (肥皂)
梨|lí|利+木|tb|0|lê
捷|jié|扌+疌|lr|1|nhanh (捷運)
橘|jú|木+矞|lr|-|quýt
顆|kē|果+頁|lr|0|viên (lượng từ)
垃|lā|土+立|lr|1|rác (垃圾)
圾|jī|土+及|lr|1|rác (垃圾)
鄰|lín|粦+阝|lr|0|hàng xóm
芒|máng|艹+亡|tb|1|xoài (芒果)
摩|mó|麻+手|tb|0|ma sát (摩托車)
托|tuō|扌+乇|lr|1|nâng, nhờ
沐|mù|氵+木|lr|1|gội (沐浴)
弄|nòng|王+廾|tb|-|làm, nghịch
陪|péi|阝+咅|lr|1|đi cùng
葡|pú|艹+匍|tb|1|nho (葡萄)
萄|táo|艹+匋|tb|1|nho (葡萄)
颱|tái|風+台|lr|1|bão (颱風)
險|xiǎn|阝+僉|lr|-|nguy hiểm
泉|quán|白+水|tb|-|suối
李|lǐ|木+子|tb|-|mận; họ Lý
膏|gāo|高+月|tb|0|cao, kem
鑰|yào|釒+龠|lr|1|chìa khóa (鑰匙)
髒|zāng|骨+葬|lr|1|dơ
括|kuò|扌+舌|lr|-|bao gồm
倍|bèi|亻+咅|lr|1|lần, gấp
層|céng|尸+曾|tb|1|tầng
陸|lù|阝+坴|lr|1|lục địa
擔|dān|扌+詹|lr|1|gánh (擔心)
授|shòu|扌+受|lr|1|trao (教授)
惜|xí|忄+昔|lr|1|tiếc (可惜)
困|kùn|囗+木|out|-|khốn, buồn ngủ
貌|mào|豸+皃|lr|1|diện mạo
拼|pīn|扌+并|lr|1|ghép
淺|qiǎn|氵+戔|lr|1|nông, nhạt
蚊|wén|虫+文|lr|1|muỗi
汙|wū|氵+于|lr|1|dơ
染|rǎn|氿+木|tb|-|nhuộm, nhiễm
擇|zé|扌+睪|lr|1|chọn (選擇)
陰|yīn|阝+侌|lr|1|âm u
誌|zhì|言+志|lr|1|tạp chí
枕|zhěn|木+冘|lr|-|gối
抓|zhuā|扌+爪|lr|1|bắt, nắm
理|lǐ|王+里|lr|1|lý, để ý
演|yǎn|氵+寅|lr|-|diễn
性|xìng|忄+生|lr|1|tính
格|gé|木+各|lr|1|cách
洲|zhōu|氵+州|lr|1|châu (lục)
碰|pèng|石+並|lr|1|va, gặp
任|rèn|亻+壬|lr|1|nhiệm
掃|sǎo|扌+帚|lr|-|quét
攤|tān|扌+難|lr|1|sạp hàng
價|jià|亻+賈|lr|1|giá
線|xiàn|糹+泉|lr|-|sợi, tuyến
騙|piàn|馬+扁|lr|1|lừa
待|dài|彳+寺|lr|-|đợi; đối xử
型|xíng|刑+土|tb|0|kiểu, loại
粉|fěn|米+分|lr|1|bột
據|jù|扌+豦|lr|1|căn cứ
靜|jìng|青+爭|lr|1|yên tĩnh
購|gòu|貝+冓|lr|1|mua
規|guī|夫+見|lr|-|quy (規定)
則|zé|貝+刂|lr|-|quy tắc
技|jì|扌+支|lr|1|kỹ thuật
術|shù|行+朮|out|1|thuật
續|xù|糹+賣|lr|-|tiếp tục
靠|kào|告+非|tb|0|dựa
迷|mí|辶+米|out|1|mê
暖|nuǎn|日+爰|lr|-|ấm
牌|pái|片+卑|lr|1|bảng, nhãn hiệu
確|què|石+隺|lr|1|chắc chắn
調|diào|言+周|lr|1|điều
退|tuì|辶+艮|out|-|lùi
預|yù|予+頁|lr|0|dự
政|zhèng|正+攵|lr|0|chính
持|chí|扌+寺|lr|1|giữ
堂|táng|尚+土|tb|0|phòng lớn
創|chuàng|倉+刂|lr|0|sáng tạo
造|zào|辶+告|out|1|tạo
舅|jiù|臼+男|tb|1|cậu
按|àn|扌+安|lr|1|ấn, theo
博|bó|十+尃|lr|1|bác (博物館)
誤|wù|言+吳|lr|1|lỗi, nhầm
招|zhāo|扌+召|lr|1|vẫy; chiêu
呼|hū|口+乎|lr|1|gọi, thở
導|dǎo|道+寸|tb|0|dẫn
童|tóng|立+里|tb|-|trẻ em
翻|fān|番+羽|lr|0|lật; dịch
訪|fǎng|言+方|lr|1|thăm
婦|fù|女+帚|lr|-|phụ nữ
複|fù|衤+复|lr|1|phức, lặp lại
蓋|gài|艹+盍|tb|1|nắp; che
琴|qín|珏+今|tb|1|đàn
際|jì|阝+祭|lr|1|tế (國際)
椒|jiāo|木+叔|lr|1|tiêu, ớt
忽|hū|勿+心|tb|1|bỗng
滑|huá|氵+骨|lr|1|trơn
激|jī|氵+敫|lr|1|kích
錄|lù|釒+彔|lr|1|ghi
剪|jiǎn|前+刀|tb|0|cắt
獎|jiǎng|將+犬|tb|0|thưởng
郊|jiāo|交+阝|lr|0|ngoại ô
恐|kǒng|巩+心|tb|0|sợ
懶|lǎn|忄+賴|lr|1|lười
浪|làng|氵+良|lr|1|sóng
密|mì|宓+山|tb|0|mật
仔|zǐ|亻+子|lr|1|kỹ (仔細)
設|shè|言+殳|lr|-|thiết
剩|shèng|乘+刂|lr|0|thừa
使|shǐ|亻+吏|lr|-|khiến, dùng
膠|jiāo|月+翏|lr|-|keo
疼|téng|疒+冬|out|1|đau
醒|xǐng|酉+星|lr|1|tỉnh
挑|tiāo|扌+兆|lr|1|chọn
投|tóu|扌+殳|lr|-|ném
章|zhāng|立+早|tb|-|chương
引|yǐn|弓+丨|lr|-|dẫn
嚇|xià|口+赫|lr|-|dọa
宵|xiāo|宀+肖|tb|1|đêm (宵夜)
壓|yā|厭+土|tb|0|ép
煙|yān|火+垔|lr|1|khói
移|yí|禾+多|lr|-|dời
勇|yǒng|甬+力|tb|0|dũng
遇|yù|辶+禺|out|1|gặp
戰|zhàn|單+戈|lr|0|chiến
陣|zhèn|阝+車|lr|-|trận
值|zhí|亻+直|lr|1|giá trị
煮|zhǔ|者+灬|tb|0|nấu
賺|zhuàn|貝+兼|lr|-|kiếm (tiền)
源|yuán|氵+原|lr|1|nguồn
祖|zǔ|礻+且|lr|1|tổ
醉|zuì|酉+卒|lr|1|say
扮|bàn|扌+分|lr|1|hóa trang
採|cǎi|扌+采|lr|1|hái
稱|chēng|禾+爯|lr|1|gọi
衝|chōng|行+重|out|1|xông
圍|wéi|囗+韋|out|1|vây
灘|tān|氵+難|lr|1|bãi (sông, biển)
集|jí|隹+木|tb|-|tụ
漸|jiàn|氵+斬|lr|1|dần dần
扣|kòu|扌+口|lr|1|trừ; cài
膩|nì|月+貳|lr|-|ngán
嫂|sǎo|女+叟|lr|1|chị dâu
販|fàn|貝+反|lr|1|bán
吐|tǔ|口+土|lr|1|nôn; nhổ
娃|wá|女+圭|lr|1|búp bê
握|wò|扌+屋|lr|1|nắm
帳|zhàng|巾+長|lr|1|sổ sách; màn
組|zǔ|糹+且|lr|1|tổ, nhóm
植|zhí|木+直|lr|1|trồng
擺|bǎi|扌+罷|lr|1|bày
歉|qiàn|兼+欠|lr|0|hối lỗi
怨|yuàn|夗+心|tb|0|oán
鞭|biān|革+便|lr|1|roi
炮|pào|火+包|lr|1|pháo
玻|bō|王+皮|lr|1|thủy tinh
璃|lí|王+离|lr|1|ly (玻璃)
擦|cā|扌+察|lr|1|lau
猜|cāi|犭+青|lr|1|đoán
潮|cháo|氵+朝|lr|1|thủy triều; ẩm
庫|kù|广+車|out|-|kho
襯|chèn|衤+親|lr|1|lót (襯衫)
衫|shān|衤+彡|lr|1|áo
醜|chǒu|酉+鬼|lr|-|xấu
抽|chōu|扌+由|lr|1|rút; hút
吹|chuī|口+欠|lr|-|thổi
醋|cù|酉+昔|lr|1|giấm
粗|cū|米+且|lr|-|thô
淡|dàn|氵+炎|lr|1|nhạt
震|zhèn|雨+辰|tb|1|rung
扇|shàn|戶+羽|out|-|quạt
棟|dòng|木+東|lr|1|tòa (nhà)
洞|dòng|氵+同|lr|1|hang, lỗ
獨|dú|犭+蜀|lr|-|độc, một mình
堆|duī|土+隹|lr|1|đống
頓|dùn|屯+頁|lr|0|bữa, trận
躲|duǒ|身+朵|lr|1|trốn
譯|yì|言+睪|lr|1|dịch
鋼|gāng|釒+岡|lr|1|thép
廠|chǎng|广+敞|out|1|xưởng
的|de|白+勺|lr|1|của (trợ từ)
多|duō|夕+夕|tb|-|nhiều
號|hào|号+虎|lr|0|số, hiệu
係|xì|亻+系|lr|1|quan hệ (關係)
名|míng|夕+口|tb|-|tên
裡|lǐ|衤+里|lr|1|trong
妳|nǐ|女+尔|lr|1|bạn (nữ)
熱|rè|埶+灬|tb|-|nóng
現|xiàn|王+見|lr|1|hiện
喜|xǐ|壴+口|tb|-|vui, thích
要|yào|覀+女|tb|-|muốn, cần
醫|yī|殹+酉|tb|0|y, chữa bệnh
見|jiàn|目+儿|tb|-|thấy
做|zuò|亻+故|lr|-|làm
鼻|bí|自+畀|tb|1|mũi
廳|tīng|广+聽|out|1|sảnh, phòng lớn
常|cháng|尚+巾|tb|0|thường
蛋|dàn|疋+虫|tb|-|trứng
朵|duǒ|几+木|tb|-|đóa, bông
冒|mào|冃+目|tb|-|bốc lên; cảm (感冒)
夠|gòu|多+句|lr|1|đủ
考|kǎo|耂+丂|tb|1|thi
空|kōng|穴+工|tb|1|trống; bầu trời
氣|qì|气+米|out|0|khí, hơi
禮|lǐ|礻+豊|lr|1|lễ
麵|miàn|麥+面|lr|1|mì
球|qiú|王+求|lr|1|trái bóng
然|rán|肰+灬|tb|0|như vậy
體|tǐ|骨+豊|lr|-|thân thể
雙|shuāng|雔+又|tb|-|đôi
所|suǒ|戶+斤|lr|-|nơi; cái mà
它|tā|宀+匕|tb|-|nó (vật)
甜|tián|舌+甘|lr|-|ngọt
玩|wán|王+元|lr|1|chơi
萬|wàn|艹+禺|tb|-|vạn, mười ngàn
像|xiàng|亻+象|lr|1|giống
些|xiē|此+二|tb|0|một vài
週|zhōu|辶+周|out|1|tuần
幫|bāng|封+帛|tb|0|giúp
當|dāng|尚+田|tb|0|làm; khi
郵|yóu|垂+阝|lr|-|bưu điện
冬|dōng|夂+冫|tb|-|mùa đông
活|huó|氵+舌|lr|-|sống
劃|huà|畫+刂|lr|0|vạch, kế hoạch
驗|yàn|馬+僉|lr|1|kiểm nghiệm
哭|kū|吅+犬|tb|-|khóc
闆|bǎn|門+品|out|-|ông chủ (老闆)
奇|qí|大+可|tb|1|lạ
賣|mài|士+買|tb|1|bán
楚|chǔ|林+疋|tb|1|rõ (清楚)
全|quán|入+王|tb|-|toàn bộ
如|rú|女+口|lr|-|như
聲|shēng|殸+耳|tb|-|tiếng
音|yīn|立+日|tb|-|âm thanh
界|jiè|田+介|tb|1|giới
隻|zhī|隹+又|tb|-|con (lượng từ)
阿|ā|阝+可|lr|1|a (阿姨)
姨|yí|女+夷|lr|1|dì
淇|qí|氵+其|lr|1|kỳ (冰淇淋)
伯|bó|亻+白|lr|1|bác
匙|chí|是+匕|lr|0|cái muỗng
臭|chòu|自+犬|tb|-|hôi
罐|guàn|缶+雚|lr|1|lon, hũ
踏|tà|足+沓|lr|1|đạp, giẫm
街|jiē|行+圭|out|1|phố
叔|shū|尗+又|lr|0|chú
宿|sù|宀+佰|tb|-|ở trọ
鹹|xián|鹵+咸|lr|1|mặn
卡|kǎ|上+卜|tb|-|thẻ
野|yě|里+予|lr|1|hoang dã; ngoài đồng
操|cāo|扌+喿|lr|1|thể dục; thao tác
礎|chǔ|石+楚|lr|1|nền (基礎)
撞|zhuàng|扌+童|lr|1|đâm, va
湖|hú|氵+胡|lr|1|hồ
糊|hú|米+胡|lr|1|hồ dán; mơ hồ
蝴|hú|虫+胡|lr|1|bướm (蝴蝶)
著|zhe|艹+者|tb|1|đang (trợ từ)
賭|dǔ|貝+者|lr|1|cờ bạc
緒|xù|糹+者|lr|1|đầu mối (情緒)
鍵|jiàn|釒+建|lr|1|phím, then
霜|shuāng|雨+相|tb|1|sương giá
慰|wèi|尉+心|tb|0|an ủi
伴|bàn|亻+半|lr|1|bạn đồng hành
侶|lǚ|亻+呂|lr|1|bạn đời (伴侶)
綁|bǎng|糸+邦|lr|1|buộc, trói lại
傍|bàng|亻+旁|lr|1|gần, sát (傍晚 chiều tối)
爆|bào|火+暴|lr|1|nổ tung
悲|bēi|非+心|tb|-|buồn đau
閉|bì|門+才|out|-|đóng lại
補|bǔ|衤+甫|lr|1|bù đắp, vá lại
捕|bǔ|扌+甫|lr|1|bắt giữ
妨|fáng|女+方|lr|1|cản trở
踩|cǎi|足+采|lr|1|giẫm lên
殘|cán|歹+戔|lr|-|tàn, còn sót lại
插|chā|扌+臿|lr|-|cắm vào
抄|chāo|扌+少|lr|-|chép lại
鈔|chāo|金+少|lr|-|tiền giấy
誠|chéng|言+成|lr|1|thành thật
翅|chì|支+羽|lr|-|cánh (chim, côn trùng)
膀|bǎng|月+旁|lr|1|vai, cánh tay (肩膀)
寵|chǒng|宀+龍|tb|1|cưng chiều
催|cuī|亻+崔|lr|1|thúc giục
脆|cuì|月+危|lr|-|giòn tan
誕|dàn|言+延|lr|-|ra đời (誕生)
擋|dǎng|扌+當|lr|1|chặn, che chắn
盜|dào|次+皿|tb|-|trộm cắp
滴|dī|氵+啇|lr|1|giọt, nhỏ giọt
抵|dǐ|扌+氐|lr|1|chống lại; tới nơi
跌|diē|足+失|lr|-|té, ngã
盯|dīng|目+丁|lr|1|nhìn chằm chằm
凍|dòng|冫+東|lr|1|đông lạnh
抖|dǒu|扌+斗|lr|1|run rẩy
揮|huī|扌+軍|lr|-|vung, vẫy tay
紛|fēn|糸+分|lr|1|rối rít, lộn xộn
憤|fèn|忄+賁|lr|-|phẫn nộ
蜂|fēng|虫+夆|lr|1|con ong
扶|fú|扌+夫|lr|1|đỡ, dìu
腹|fù|月+复|lr|1|cái bụng
肝|gān|月+干|lr|1|lá gan
攻|gōng|工+攵|lr|0|tấn công
股|gǔ|月+殳|lr|-|cổ phần; bắp đùi
估|gū|亻+古|lr|1|ước lượng
跪|guì|足+危|lr|-|quỳ gối
滾|gǔn|氵+袞|lr|1|lăn; sôi sùng sục
棍|gùn|木+昆|lr|1|cây gậy
悔|huǐ|忄+每|lr|-|hối hận
緩|huǎn|糸+爰|lr|-|chậm rãi
混|hùn|氵+昆|lr|1|trộn lẫn
獲|huò|犭+蒦|lr|1|thu được
肩|jiān|戶+月|tb|-|bờ vai
撿|jiǎn|扌+僉|lr|-|lượm lên
駕|jià|加+馬|tb|0|lái (xe)
箭|jiàn|竹+前|tb|1|mũi tên
撫|fǔ|扌+無|lr|-|vỗ về
仇|chóu|亻+九|lr|-|thù hận
酬|chóu|酉+州|lr|1|thù lao
躁|zào|足+喿|lr|1|nóng nảy
崩|bēng|山+朋|tb|1|sụp đổ
爐|lú|火+盧|lr|1|cái lò
擬|nǐ|扌+疑|lr|-|soạn thảo, mô phỏng
柄|bǐng|木+丙|lr|1|cán, chuôi
剝|bō|彔+刂|lr|-|bóc, lột
搏|bó|扌+尃|lr|-|vật lộn
削|xuē|肖+刂|lr|-|gọt, cắt giảm
償|cháng|亻+賞|lr|1|bồi thường
勁|jìn|巠+力|lr|-|sức mạnh
欄|lán|木+闌|lr|1|lan can; cột mục
稿|gǎo|禾+高|lr|1|bản thảo
促|cù|亻+足|lr|-|thúc đẩy
側|cè|亻+則|lr|-|bên cạnh
塵|chén|鹿+土|tb|-|bụi bặm
秤|chèng|禾+平|lr|-|cái cân
塘|táng|土+唐|lr|1|cái ao
愁|chóu|秋+心|tb|-|buồn rầu
籌|chóu|竹+壽|tb|-|trù tính
捶|chuí|扌+垂|lr|1|đấm, đập
慈|cí|茲+心|tb|0|nhân từ
摧|cuī|扌+崔|lr|1|phá hủy
燥|zào|火+喿|lr|1|khô ráo
缸|gāng|缶+工|lr|1|cái chum
耕|gēng|耒+井|lr|-|cày ruộng
鳴|míng|口+鳥|lr|-|kêu, hót
鉤|gōu|金+句|lr|-|cái móc
僱|gù|亻+雇|lr|1|thuê mướn
灌|guàn|氵+雚|lr|1|tưới nước
棺|guān|木+官|lr|1|quan tài
輝|huī|光+軍|lr|-|rực rỡ
闊|kuò|門+活|out|1|rộng rãi
蓄|xù|艹+畜|tb|1|tích trữ
晰|xī|日+析|lr|1|rõ ràng
悼|dào|忄+卓|lr|-|thương tiếc người đã mất
跋|bá|足+犮|lr|1|trèo đèo lội suối
扒|bā|扌+八|lr|1|bới, cào
竿|gān|竹+干|tb|1|cây sào
彬|bīn|林+彡|lr|-|nho nhã
倚|yǐ|亻+奇|lr|-|dựa vào
哺|bǔ|口+甫|lr|1|cho bú, nuôi nấng
稠|chóu|禾+周|lr|-|đặc sệt
綢|chóu|糸+周|lr|-|tơ lụa (綢緞)
翠|cuì|羽+卒|tb|-|xanh biếc
稻|dào|禾+舀|lr|-|cây lúa
杜|dù|木+土|lr|-|ngăn chặn (杜絕)
芬|fēn|艹+分|tb|1|thơm ngát
俯|fǔ|亻+府|lr|1|cúi xuống
桂|guì|木+圭|lr|-|cây quế
虹|hóng|虫+工|lr|-|cầu vồng
浩|hào|氵+告|lr|-|mênh mông
狐|hú|犭+瓜|lr|-|con cáo
錦|jǐn|金+帛|lr|-|gấm vóc
暮|mù|莫+日|tb|0|chiều tà
棚|péng|木+朋|lr|1|cái lều, mái che
袍|páo|衤+包|lr|1|áo choàng
溶|róng|氵+容|lr|1|hòa tan
紗|shā|糸+少|lr|-|vải sợi mỏng
梧|wú|木+吾|lr|1|cây ngô đồng
艇|tǐng|舟+廷|lr|1|thuyền nhỏ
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
 '雨': ('vũ', 'mưa'), '竹': ('trúc', 'tre'), '貝': ('bối', 'vỏ sò, tiền'), '罒': ('võng', 'lưới'), '皿': ('mãnh', 'chén dĩa'),
 '父': ('phụ', 'cha'), '小': ('tiểu', 'nhỏ'), '大': ('đại', 'lớn'), '八': ('bát', 'tám, chia ra'), '門': ('môn', 'cửa'),
 '囗': ('vi', 'vây quanh'), '辶': ('sước', 'đi, chạy'), '廴': ('dẫn', 'bước dài'), '广': ('nghiễm', 'mái hiên, nhà'),
 '戶': ('hộ', 'cửa một cánh'), '疒': ('nạch', 'bệnh'), '走': ('tẩu', 'đi, chạy'), '勹': ('bao', 'bao bọc'), '匚': ('phương', 'cái hộp'),
 '子': ('tử', 'con'), '耳': ('nhĩ', 'tai'), '水': ('thủy', 'nước'), '工': ('công', 'thợ, công việc'), '自': ('tự', 'mũi; tự mình'),
 '十': ('thập', 'mười'), '生': ('sinh', 'sinh ra'), '方': ('phương', 'vuông, hướng'), '車': ('xa', 'xe'), '音': ('âm', 'âm thanh'),
 '至': ('chí', 'đến'), '立': ('lập', 'đứng'), '牛': ('ngưu', 'trâu bò'), '舌': ('thiệt', 'lưỡi'), '羊': ('dương', 'dê'),
 '卜': ('bốc', 'bói'), '豆': ('đậu', 'hạt đậu'), '戈': ('qua', 'cây giáo'), '去': ('khứ', 'đi'), '厶': ('khư', 'riêng tư'),
 '豕': ('thỉ', 'con heo'), '品': ('phẩm', 'đồ vật'), '彐': ('kệ', 'đầu con nhím'), '电': ('điện', 'tia chớp'), '取': ('thủ', 'lấy'),
 '斗': ('đẩu', 'cái đấu đo'), '而': ('nhi', 'râu'), '吉': ('cát', 'tốt lành'), '开': ('khai', 'mở'), '聿': ('duật', 'cây bút'),
 # v4.6.1: nghĩa cho mọi bộ phận chỉ nghĩa (thẻ giải thích luôn có Hán Việt · nghĩa)
 '且': ('thả', 'vả lại, hãy'),
 '也': ('dã', 'cũng'),
 '者': ('giả', 'người, kẻ'),
 '圭': ('khuê', 'thẻ ngọc'),
 '乍': ('sạ', 'chợt, bỗng'),
 '昔': ('tích', 'ngày xưa'),
 '兌': ('đoài', 'đổi'),
 '合': ('hợp', 'hợp lại'),
 '寺': ('tự', 'chùa'),
 '尔': ('nhĩ', 'ngươi, bạn'),
 '加': ('gia', 'thêm'),
 '台': ('đài', 'đài, bệ'),
 '果': ('quả', 'trái cây'),
 '賣': ('mại', 'bán'),
 '勺': ('thược', 'cái muôi'),
 '亥': ('hợi', 'chi Hợi'),
 '咅': ('phẫu', 'nhổ ra'),
 '占': ('chiêm', 'xem bói, chiếm'),
 '兆': ('triệu', 'điềm báo; triệu'),
 '睘': ('hoàn', 'nhìn quanh'),
 '監': ('giám', 'trông coi'),
 '爭': ('tranh', 'tranh giành'),
 '卑': ('ti', 'thấp'),
 '覀': ('á', 'che đậy'),
 '元': ('nguyên', 'đầu, gốc'),
 '七': ('thất', 'số bảy'),
 '僉': ('thiêm', 'đều, cùng'),
 '帚': ('trửu', 'cái chổi'),
 '多': ('đa', 'nhiều'),
 '可': ('khả', 'có thể'),
 '每': ('mỗi', 'mỗi'),
 '巷': ('hạng', 'hẻm, ngõ'),
 '射': ('xạ', 'bắn'),
 '斥': ('xích', 'quở trách, đuổi'),
 '襄': ('tương', 'giúp đỡ'),
 '免': ('miễn', 'miễn, tránh'),
 '我': ('ngã', 'tôi'),
 '主': ('chủ', 'chủ'),
 '句': ('cú', 'câu'),
 '半': ('bán', 'một nửa'),
 '卻': ('khước', 'lùi lại; nhưng'),
 '另': ('lánh', 'khác, riêng'),
 '少': ('thiểu', 'ít'),
 '兄': ('huynh', 'anh'),
 '完': ('hoàn', 'xong, trọn'),
 '各': ('các', 'mỗi, các'),
 '甲': ('giáp', 'áo giáp, vỏ cứng'),
 '孝': ('hiếu', 'hiếu thảo'),
 '婁': ('lâu', 'nhiều lần'),
 '咸': ('hàm', 'đều, hết thảy'),
 '今': ('kim', 'bây giờ'),
 '夭': ('yêu', 'non trẻ'),
 '啚': ('bỉ', 'vùng ven'),
 '巳': ('tị', 'chi Tỵ'),
 '更': ('canh', 'thay đổi; càng'),
 '舍': ('xá', 'nhà, quán'),
 '委': ('ủy', 'giao phó'),
 '淮': ('hoài', 'sông Hoài'),
 '冓': ('cấu', 'khung gỗ đan cài'),
 '臤': ('khiên', 'vững chắc'),
 '圣': ('khốt', 'cố sức'),
 '奉': ('phụng', 'dâng'),
 '卯': ('mão', 'chi Mão'),
 '囪': ('song', 'ống khói'),
 '責': ('trách', 'trách nhiệm'),
 '卬': ('ngang', 'ngẩng lên'),
 '关': ('quan', 'đóng, cửa ải'),
 '卓': ('trác', 'cao vượt'),
 '夋': ('thoan', 'đi thong thả'),
 '夬': ('quyết', 'quyết đoán'),
 '登': ('đăng', 'đi lên'),
 '專': ('chuyên', 'chuyên một việc'),
 '啇': ('đích', 'gốc rễ'),
 '呆': ('ngai', 'ngốc'),
 '旦': ('đán', 'sáng sớm'),
 '巴': ('ba', 'mong mỏi; bám'),
 '京': ('kinh', 'kinh đô'),
 '罙': ('thâm', 'sâu'),
 '午': ('ngọ', 'buổi trưa'),
 '丂': ('khảo', 'hơi thở bị nghẽn'),
 '票': ('phiếu', 'vé'),
 '系': ('hệ', 'nối, hệ thống'),
 '俞': ('du', 'dạ, đồng ý'),
 '既': ('ký', 'đã'),
 '矞': ('duật', 'mây lành'),
 '并': ('tịnh', 'gộp lại'),
 '氿': ('quỹ', 'suối nhỏ'),
 '睪': ('dịch', 'dò xét'),
 '冘': ('dâm', 'đi xa'),
 '寅': ('dần', 'chi Dần'),
 '並': ('tịnh', 'cùng, đều'),
 '泉': ('tuyền', 'suối'),
 '夫': ('phu', 'chồng, đàn ông'),
 '爰': ('viên', 'bèn, thế là'),
 '隺': ('hạc', 'bay cao'),
 '周': ('chu', 'vòng quanh, khắp'),
 '倉': ('thương', 'kho'),
 '男': ('nam', 'con trai'),
 '尃': ('phu', 'trải rộng'),
 '盍': ('hạp', 'đậy lại'),
 '珏': ('giác', 'hai viên ngọc'),
 '叔': ('thúc', 'chú'),
 '勿': ('vật', 'chớ'),
 '吏': ('lại', 'quan lại'),
 '翏': ('lục', 'bay cao'),
 '冬': ('đông', 'mùa đông'),
 '早': ('tảo', 'sớm'),
 '赫': ('hách', 'đỏ rực, lẫy lừng'),
 '兼': ('kiêm', 'gồm cả'),
 '分': ('phân', 'chia'),
 '斬': ('trảm', 'chém'),
 '貳': ('nhị', 'hai'),
 '親': ('thân', 'người thân'),
 '蜀': ('thục', 'nước Thục'),
 '虎': ('hổ', 'con hổ'),
 '埶': ('nghệ', 'trồng cây'),
 '壴': ('trú', 'cái trống'),
 '故': ('cố', 'cũ; cố ý'),
 '冃': ('mạo', 'cái nón, mũ'),
 '耂': ('lão', 'già'),
 '豊': ('lễ', 'đồ tế lễ'),
 '雔': ('trù', 'đôi chim'),
 '禺': ('ngu', 'loài khỉ'),
 '此': ('thử', 'này'),
 '封': ('phong', 'niêm phong'),
 '帛': ('bạch', 'lụa'),
 '垂': ('thùy', 'rủ xuống'),
 '吅': ('huyên', 'ồn ào'),
 '林': ('lâm', 'rừng'),
 '殸': ('khánh', 'cái khánh đá'),
 '佰': ('bách', 'trăm'),
 '上': ('thượng', 'trên'),
 '童': ('đồng', 'trẻ em'),
 '相': ('tương', 'cùng nhau; tướng mạo'),
}
# Bộ phận gợi âm và bộ phận khác chưa có nghĩa (v5.8.0, người dùng 2026-12-20: mọi bộ phận ghi đủ nghĩa và pinyin)
BS2 = {
 '井': ('tỉnh', 'cái giếng'), '光': ('quang', 'ánh sáng'), '危': ('nguy', 'nguy hiểm'), '呂': ('lữ', 'họ Lữ; âm luật'), '壽': ('thọ', 'sống lâu'),
 '夆': ('phong', 'gặp, chạm nhau'), '失': ('thất', 'mất, đánh mất'), '容': ('dung', 'chứa đựng; dáng vẻ'), '尉': ('úy', 'chức quan úy'),
 '崔': ('thôi', 'núi cao (họ Thôi)'), '平': ('bình', 'bằng phẳng'), '延': ('diên', 'kéo dài'), '旁': ('bàng', 'bên cạnh'), '昆': ('côn', 'anh; đông đúc'),
 '暴': ('bạo', 'hung bạo; phơi nắng'), '朋': ('bằng', 'bạn bè'), '析': ('tích', 'chẻ ra, phân tích'), '活': ('hoạt', 'sống, linh hoạt'), '無': ('vô', 'không có'),
 '甫': ('phủ', 'mới, vừa'), '畜': ('súc', 'gia súc'), '當': ('đương', 'đảm đương; nên'), '疑': ('nghi', 'nghi ngờ'), '盧': ('lư', 'cái lò (họ Lư)'),
 '秋': ('thu', 'mùa thu'), '臿': ('tráp', 'cái chày giã'), '舀': ('yểu', 'múc (nước)'), '茲': ('tư', 'này; cỏ mọc nhiều'), '莫': ('mạc', 'chớ, đừng; chiều tối'),
 '袞': ('cổn', 'áo lễ của vua'), '賁': ('bí', 'trang sức rực rỡ'), '賞': ('thưởng', 'ban thưởng'), '邦': ('bang', 'nước, quốc gia'), '闌': ('lan', 'chắn ngang; muộn'),
 '丁': ('đinh', 'cái đinh; người (nhân đinh)'), '丌': ('cơ', 'cái kệ, giá đỡ'), '不': ('bất', 'không (phủ định)'), '丙': ('bính', 'can Bính (thứ ba)'),
 '丩': ('củ', 'dây quấn vào nhau'), '乃': ('nãi', 'bèn, là'), '乇': ('thác', 'mầm cỏ nhú lên'), '乎': ('hồ', 'trợ từ hỏi, cảm thán'),
 '乘': ('thừa', 'cưỡi, đi (xe)'), '九': ('cửu', 'số chín'), '乞': ('khất', 'xin, ăn xin'), '予': ('dư', 'cho, trao'),
 '于': ('vu', 'ở, tại'), '云': ('vân', 'nói; mây'), '五': ('ngũ', 'số năm'), '亟': ('cức', 'gấp, vội'),
 '亡': ('vong', 'mất, chết'), '交': ('giao', 'qua lại, giao nhau'), '亭': ('đình', 'cái đình, chòi'), '亲': ('thân', 'thân thiết (dạng giản)'),
 '介': ('giới', 'ở giữa, giới thiệu'), '付': ('phó', 'trả (tiền), giao cho'), '代': ('đại', 'thay thế; đời'), '令': ('lệnh', 'mệnh lệnh'),
 '余': ('dư', 'tôi (cổ); thừa'), '你': ('nễ', 'bạn, anh, chị (ngôi 2)'), '侌': ('âm', 'mây che tối'), '侖': ('luân', 'thứ tự, mạch lạc'),
 '便': ('tiện', 'tiện lợi; rẻ'), '保': ('bảo', 'bảo vệ, giữ gìn'), '充': ('sung', 'đầy, bổ sung'), '先': ('tiên', 'trước, đầu tiên'),
 '兩': ('lưỡng', 'hai, đôi'), '其': ('kỳ', 'cái đó, của nó'), '冒': ('mạo', 'bốc lên; liều'), '刃': ('nhận', 'lưỡi dao'),
 '刑': ('hình', 'hình phạt'), '列': ('liệt', 'hàng, xếp hàng'), '利': ('lợi', 'lợi ích; sắc bén'), '到': ('đáo', 'đến, tới'),
 '則': ('tắc', 'quy tắc; thì'), '前': ('tiền', 'phía trước'), '包': ('bao', 'gói, bọc; túi'), '匋': ('đào', 'đồ gốm'),
 '匍': ('bồ', 'bò sát đất'), '化': ('hóa', 'biến đổi'), '北': ('bắc', 'phía bắc'), '匱': ('quỹ', 'cái hòm; thiếu'),
 '卂': ('tấn', 'bay nhanh'), '千': ('thiên', 'ngàn (1.000)'), '卒': ('tốt', 'lính; kết thúc'), '卦': ('quái', 'quẻ bói'),
 '即': ('tức', 'tức là, ngay'), '原': ('nguyên', 'nguồn gốc, ban đầu'), '厭': ('yếm', 'chán, ghét'), '及': ('cập', 'kịp, đến; và'),
 '反': ('phản', 'ngược lại'), '受': ('thụ', 'nhận, chịu'), '叚': ('giả', 'mượn (vay mượn)'), '叟': ('tẩu', 'ông già'),
 '古': ('cổ', 'xưa, cũ'), '召': ('triệu', 'gọi đến'), '号': ('hiệu', 'số, dấu hiệu'), '司': ('ty', 'quản lý, coi sóc'),
 '同': ('đồng', 'cùng, giống nhau'), '君': ('quân', 'vua; ngài'), '吳': ('ngô', 'nước Ngô; họ Ngô'), '吾': ('ngô', 'ta, tôi (cổ)'),
 '呈': ('trình', 'dâng lên, trình bày'), '告': ('cáo', 'báo cho biết'), '咼': ('oa', 'miệng méo lệch'), '員': ('viên', 'nhân viên, thành viên'),
 '哥': ('ca', 'anh trai'), '唐': ('đường', 'nhà Đường'), '喬': ('kiều', 'cao vút'), '單': ('đơn', 'đơn, một mình; tờ đơn'),
 '喿': ('táo', 'chim kêu ríu rít'), '坐': ('tọa', 'ngồi (ngồi xuống)'), '坴': ('lục', 'gò đất'), '垔': ('nhân', 'lấp kín'),
 '堯': ('nghiêu', 'vua Nghiêu; cao'), '壬': ('nhâm', 'can Nhâm (thứ chín)'), '壯': ('tráng', 'khỏe mạnh, cường tráng'), '复': ('phục', 'đi lại, trở lại'),
 '夗': ('uyển', 'nằm co mình'), '夷': ('di', 'bằng phẳng; người phương xa'), '奇': ('kỳ', 'lạ, kỳ lạ'), '奐': ('hoán', 'rực rỡ'),
 '奚': ('hề', 'sao, gì (cổ)'), '奴': ('nô', 'đầy tớ, nô lệ'), '妾': ('thiếp', 'vợ lẽ'), '孰': ('thục', 'ai, cái nào (cổ)'),
 '安': ('an', 'yên ổn'), '宓': ('mật', 'yên lặng'), '官': ('quan', 'quan chức'), '宛': ('uyển', 'quanh co; giống như'),
 '察': ('sát', 'xem xét kỹ'), '將': ('tương', 'sắp; tướng'), '尌': ('thụ', 'dựng đứng'), '尗': ('thúc', 'hạt đậu'),
 '尚': ('thượng', 'còn; coi trọng'), '尹': ('doãn', 'cai quản'), '尼': ('ni', 'ni cô; gần'), '屋': ('ốc', 'nhà, phòng'),
 '屯': ('đồn', 'tích trữ; đồn trại'), '岡': ('cương', 'sườn núi'), '州': ('châu', 'châu, bang'), '巠': ('kinh', 'mạch nước ngầm'),
 '巨': ('cự', 'to lớn'), '巩': ('củng', 'ôm giữ, bền chặt'), '巽': ('tốn', 'quẻ Tốn; khiêm nhường'), '幾': ('kỷ', 'mấy, bao nhiêu'),
 '府': ('phủ', 'phủ, chính phủ'), '庫': ('khố', 'nhà kho'), '廷': ('đình', 'triều đình'), '建': ('kiến', 'xây dựng'),
 '式': ('thức', 'kiểu, cách thức'), '弗': ('phất', 'không (cổ)'), '弟': ('đệ', 'em trai'), '彎': ('loan', 'cong, khúc quanh'),
 '彔': ('lục', 'khắc gỗ'), '彥': ('ngạn', 'người tài giỏi'), '忍': ('nhẫn', 'nhịn, chịu đựng'), '志': ('chí', 'ý chí'),
 '快': ('khoái', 'nhanh; vui'), '悤': ('thông', 'vội vàng'), '戉': ('việt', 'cái rìu lớn'), '成': ('thành', 'trở thành, xong'),
 '戔': ('tiên', 'nhỏ bé, ít ỏi'), '或': ('hoặc', 'hoặc, có lẽ'), '戠': ('chí', 'ghi dấu'), '扁': ('biển', 'dẹt, mỏng'),
 '才': ('tài', 'tài năng; mới'), '拉': ('lạp', 'kéo (lôi kéo)'), '敞': ('sưởng', 'rộng rãi, mở rộng'), '敫': ('kiểu', 'ánh sáng chiếu'),
 '斿': ('du', 'lá cờ bay'), '旨': ('chỉ', 'ý chỉ; ngon'), '旱': ('hạn', 'hạn hán'), '昌': ('xương', 'thịnh vượng'),
 '昏': ('hôn', 'chiều tối; mê man'), '易': ('dịch / dị', 'đổi; dễ'), '昜': ('dương', 'mặt trời mọc'), '星': ('tinh', 'ngôi sao'),
 '昭': ('chiêu', 'sáng tỏ'), '是': ('thị', 'là; đúng'), '昷': ('ôn', 'ấm (ấm áp)'), '景': ('cảnh', 'phong cảnh'),
 '曷': ('hạt', 'sao, gì (cổ)'), '曼': ('mạn', 'kéo dài, mềm mại'), '曾': ('tằng', 'đã từng'), '朝': ('triều / triêu', 'triều đại; buổi sáng'),
 '未': ('vị', 'chưa (chưa có)'), '本': ('bản', 'gốc, vốn'), '朮': ('truật', 'cây truật (vị thuốc)'), '朵': ('đóa', 'bông (hoa)'),
 '束': ('thúc', 'bó, buộc'), '東': ('đông', 'phía đông'), '松': ('tùng', 'cây thông'), '枼': ('diệp', 'lá cây'),
 '柬': ('giản', 'chọn lựa; thiệp'), '楚': ('sở', 'rõ ràng; nước Sở'), '樂': ('lạc / nhạc', 'vui; âm nhạc'), '次': ('thứ', 'lần, thứ tự'),
 '正': ('chính', 'ngay thẳng, đúng'), '步': ('bộ', 'bước chân'), '殹': ('ế', 'tiếng va đập'), '氐': ('đê', 'gốc rễ; thấp'),
 '永': ('vĩnh', 'mãi mãi'), '求': ('cầu', 'xin, tìm'), '沓': ('đạp', 'dồn dập'), '波': ('ba', 'sóng nước'),
 '炎': ('viêm', 'nóng, cháy bùng'), '焦': ('tiêu', 'cháy sém; lo lắng'), '爫': ('trảo', 'móng vuốt, bàn tay'), '爯': ('xứng', 'nhấc lên'),
 '犮': ('bạt', 'chó chạy'), '狂': ('cuồng', 'điên, dữ dội'), '甬': ('dũng', 'đường hẹp có tường'), '由': ('do', 'từ, do'),
 '申': ('thân', 'trình bày; giờ Thân'), '畀': ('tý', 'cho, trao'), '畏': ('úy', 'sợ (kính sợ)'), '畐': ('phúc', 'đầy (đầy đủ)'),
 '番': ('phiên', 'lần, lượt'), '畫': ('họa', 'vẽ; bức tranh'), '疌': ('tiệp', 'nhanh nhẹn'), '百': ('bách', 'trăm (100)'),
 '皃': ('mạo', 'dáng vẻ'), '直': ('trực', 'thẳng (ngay thẳng)'), '祭': ('tế', 'cúng tế'), '离': ('ly', 'lìa xa'),
 '竟': ('cánh', 'cuối cùng; kết thúc'), '粦': ('lân', 'lửa ma trơi'), '罔': ('võng', 'lưới; không có'), '罷': ('bãi', 'thôi, bãi bỏ'),
 '羔': ('cao', 'dê con'), '羕': ('dạng', 'nước chảy dài'), '義': ('nghĩa', 'nghĩa, lẽ phải'), '考': ('khảo', 'thi, khảo sát'),
 '耶': ('da', 'trợ từ hỏi; Giê-su'), '聽': ('thính', 'nghe (bằng tai)'), '肖': ('tiếu', 'giống như'), '肰': ('nhiên', 'thịt chó (cổ)'),
 '胡': ('hồ', 'râu; bừa bãi'), '能': ('năng', 'có thể, năng lực'), '舄': ('tích', 'chiếc giày'), '般': ('ban', 'loại, kiểu'),
 '良': ('lương', 'tốt, lành'), '苗': ('miêu', 'mầm cây non'), '荅': ('đáp', 'hạt đậu nhỏ'), '董': ('đổng', 'giám đốc; họ Đổng'),
 '葬': ('táng', 'chôn cất'), '蒦': ('hoạch', 'đo lường'), '表': ('biểu', 'bề ngoài; biểu thị'), '袁': ('viên', 'áo dài; họ Viên'),
 '褱': ('hoài', 'ôm ấp trong lòng'), '觜': ('chủy', 'mỏ chim'), '詹': ('chiêm', 'nói nhiều'), '象': ('tượng', 'con voi; hình tượng'),
 '豦': ('cự', 'thú dữ'), '貫': ('quán', 'xâu tiền; xuyên qua'), '買': ('mãi', 'mua (hàng)'), '賈': ('cổ', 'buôn bán'),
 '賴': ('lại', 'dựa vào; chối'), '路': ('lộ', 'đường đi'), '軍': ('quân', 'quân đội'), '退': ('thoái', 'lùi lại'),
 '道': ('đạo', 'đường; nói'), '那': ('na', 'kia, đó'), '鄉': ('hương', 'làng quê'), '采': ('thái', 'hái lượm'),
 '重': ('trọng', 'nặng; coi trọng'), '間': ('gian', 'khoảng giữa'), '阿': ('a', 'tiếng gọi thân mật'), '雇': ('cố', 'thuê mướn'),
 '雚': ('quán', 'con cò'), '難': ('nan', 'khó (khó khăn)'), '頻': ('tần', 'nhiều lần'),
}
for _k, _v in BS2.items():
    BS.setdefault(_k, _v)
# Nghĩa bộ thủ / bộ phận chỉ một từ đơn: làm rõ (v5.8.0)
PART_RO = {
 '上': 'trên, phía trên', '主': 'chủ, người chủ', '也': 'cũng (cũng vậy)', '亻': 'người (con người)', '人': 'người (con người)', '佰': 'trăm (100)',
 '倉': 'kho (kho thóc)', '兄': 'anh (anh trai)', '兌': 'đổi (trao đổi)', '刀': 'dao (con dao)', '刂': 'dao (con dao)', '分': 'chia (chia ra)',
 '力': 'sức (sức lực)', '加': 'thêm (cộng vào)', '勿': 'chớ (đừng)', '十': 'mười (số 10)', '卑': 'thấp (thấp hèn)', '卜': 'bói (xem bói)',
 '去': 'đi (rời khỏi)', '叔': 'chú (em của ba)', '取': 'lấy (nhận lấy)', '口': 'miệng (cái miệng)', '呆': 'ngốc (đờ đẫn)', '土': 'đất (bùn đất)',
 '多': 'nhiều (số lượng)', '大': 'lớn (to)', '奉': 'dâng (kính dâng)', '子': 'con (con cái)', '寺': 'chùa (ngôi chùa)', '射': 'bắn (bắn cung)',
 '小': 'nhỏ (bé)', '少': 'ít (số lượng)', '帛': 'lụa (tơ lụa)', '开': 'mở (dạng giản)', '我': 'tôi (ngôi thứ nhất)', '手': 'tay (bàn tay)',
 '扌': 'tay (bàn tay)', '斬': 'chém (chặt đứt)', '既': 'đã (đã rồi)', '早': 'sớm (buổi sớm)', '曰': 'nói (rằng)', '林': 'rừng (rừng cây)',
 '此': 'này (cái này)', '每': 'mỗi (mỗi một)', '水': 'nước (dòng nước)', '氵': 'nước (dòng nước)', '泉': 'suối (suối nước)', '火': 'lửa (ngọn lửa)',
 '灬': 'lửa (ngọn lửa)', '父': 'cha (ba)', '田': 'ruộng (đồng ruộng)', '疒': 'bệnh (đau ốm)', '目': 'mắt (con mắt)', '石': 'đá (hòn đá)',
 '票': 'vé (tấm vé)', '禾': 'lúa (cây lúa)', '立': 'đứng (đứng thẳng)', '竹': 'tre (cây tre, trúc)', '罒': 'lưới (tấm lưới)', '罙': 'sâu (sâu thẳm)',
 '羊': 'dê (con dê, cừu)', '耂': 'già (người già)', '而': 'râu (râu cằm); mà', '耳': 'tai (lỗ tai)', '至': 'đến (tới nơi)', '舌': 'lưỡi (cái lưỡi)',
 '艹': 'cỏ (cây cỏ)', '貳': 'hai (số 2)', '賣': 'bán (bán hàng)', '足': 'chân (bàn chân)', '車': 'xe (xe cộ)', '門': 'cửa (cánh cửa)',
 '雨': 'mưa (nước mưa)', '飠': 'ăn (thức ăn)', '馬': 'ngựa (con ngựa)', '魚': 'cá (con cá)', '鳥': 'chim (con chim)', '黑': 'đen (màu đen)',
 '一': 'một (số 1)', '丶': 'điểm (dấu chấm)', '二': 'hai (số 2)', '亠': 'nắp (đầu, mái che)', '入': 'vào (đi vào)', '八': 'tám (số 8)',
 '冖': 'trùm (khăn phủ)', '几': 'ghế (ghế dựa, bàn nhỏ)', '寸': 'tấc (đơn vị đo; bàn tay)', '尢': 'yếu (què, yếu ớt)', '尸': 'thây (xác; thân người)',
 '山': 'núi (ngọn núi)', '川': 'sông (dòng sông)', '工': 'thợ (công việc)', '巾': 'khăn (tấm khăn)', '干': 'khiên (lá chắn)', '幺': 'nhỏ (sợi nhỏ)',
 '弋': 'bắn (bắn bằng dây)', '支': 'cành (nhánh; chống đỡ)', '无': 'không (không có)', '止': 'dừng (ngừng lại)', '毋': 'chớ (đừng)', '毛': 'lông (lông tóc)',
 '氏': 'họ (dòng họ)', '气': 'hơi (hơi nước, khí)', '片': 'tấm (mảnh, miếng)', '玉': 'ngọc (đá quý)', '王': 'ngọc (đá quý); vua', '瓜': 'dưa (quả dưa)',
 '瓦': 'ngói (đồ gốm)', '甘': 'ngọt (ngon ngọt)', '用': 'dùng (sử dụng)', '白': 'trắng (màu trắng)', '皮': 'da (lớp da)', '穴': 'hang (hang lỗ)',
 '米': 'gạo (hạt gạo)', '网': 'lưới (tấm lưới)', '老': 'già (người già)', '舟': 'thuyền (con thuyền)', '色': 'màu (màu sắc)', '艸': 'cỏ (cây cỏ)',
 '血': 'máu (huyết)', '行': 'đi (đi lại); hàng', '見': 'thấy (nhìn thấy)', '角': 'sừng (góc)', '赤': 'đỏ (màu đỏ)', '辛': 'cay (vất vả)',
 '辰': 'thìn (giờ Thìn; thời gian)', '長': 'dài (lâu; lớn)', '青': 'xanh (màu xanh)', '面': 'mặt (khuôn mặt)', '風': 'gió (cơn gió)', '飛': 'bay (bay lượn)',
 '食': 'ăn (thức ăn)', '首': 'đầu (cái đầu)', '香': 'thơm (mùi thơm)', '骨': 'xương (bộ xương)', '高': 'cao (chiều cao)', '黃': 'vàng (màu vàng)',
 '鼓': 'trống (cái trống)', '鼠': 'chuột (con chuột)', '鼻': 'mũi (cái mũi)', '齒': 'răng (hàm răng)', '龍': 'rồng (con rồng)', '句': 'câu (câu văn)',
}


def ro1(zh, vi):
    """Nghĩa chỉ một từ đơn → nghĩa rõ hơn trong PART_RO (theo hình đầu tiên của bộ)."""
    one = vi and not any(c in vi for c in ',;()…/') and len(vi.split()) == 1
    return PART_RO.get(zh[:1], vi) if one else vi


BS = {k: (hv, ro1(k, vi)) for k, (hv, vi) in BS.items()}
# nghĩa chữ: bảng tools/vi_ro.txt dùng chung với các bộ từ vựng của web (chữ|nghĩa cũ=nghĩa mới)
VI_RO = {}
for _ln in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'vi_ro.txt'), encoding='utf-8'):
    _ln = _ln.rstrip('\n')
    if _ln and not _ln.startswith('#'):
        _k, _r = _ln.split('|', 1)
        _o, _n = _r.split('=', 1)
        for _f in _k.split('／'):
            VI_RO.setdefault((_f.strip().rstrip('0123456789'), _o), _n)
# Bộ phận ghép được tiếp (theo hình chữ hiện nay): chơi "nhiều tầng" thì ghép từng tầng, từ trong ra ngoài.
SUB = {
 '射': '身+寸|lr', '賣': '士+買|tb', '買': '罒+貝|tb', '相': '木+目|lr', '間': '門+日|out', '昌': '日+日|tb', '員': '口+貝|tb',
 '哥': '可+可|tb', '昏': '氏+日|tb', '忍': '刃+心|tb', '吾': '五+口|tb', '童': '立+里|tb', '竟': '音+儿|tb', '音': '立+日|tb',
 '昭': '日+召|lr', '召': '刀+口|tb', '次': '冫+欠|lr', '化': '亻+匕|lr', '快': '忄+夬|lr', '你': '亻+尔|lr', '完': '宀+元|tb',
 '奇': '大+可|tb', '包': '勹+巳|out', '董': '艹+重|tb', '頻': '步+頁|lr', '早': '日+十|tb', '采': '爫+木|tb', '寺': '土+寸|tb',
 '路': '足+各|lr', '軍': '冖+車|tb', '取': '耳+又|lr', '占': '卜+口|tb', '付': '亻+寸|lr', '台': '厶+口|tb', '義': '羊+我|tb',
 '旨': '匕+日|tb', '吉': '士+口|tb', '戔': '戈+戈|tb', '句': '勹+口|out', '苗': '艹+田|tb', '景': '日+京|tb', '各': '夂+口|tb',
 '古': '十+口|tb', '亲': '立+木|tb', '般': '舟+殳|lr', '耶': '耳+阝|lr', '庫': '广+車|out', '星': '日+生|tb', '明': '日+月|lr',
 '林': '木+木|lr', '安': '宀+女|tb', '加': '力+口|lr', '志': '士+心|tb', '利': '禾+刂|lr', '泉': '白+水|tb',
 '炎': '火+火|tb', '屋': '尸+至|tb', '君': '尹+口|tb', '罷': '罒+能|tb', '察': '宀+祭|tb', '親': '亲+見|lr', '便': '亻+更|lr',
 '委': '禾+女|tb', '列': '歹+刂|lr', '敞': '尚+攵|lr', '分': '八+刀|tb', '男': '田+力|tb', '思': '田+心|tb', '字': '宀+子|tb',
 '朋': '月+月|lr', '好': '女+子|lr', '知': '矢+口|lr', '問': '門+口|out', '聞': '門+耳|out', '開': '門+开|out', '果': '日+木|tb',
 '架': '加+木|tb', '梨': '利+木|tb', '案': '安+木|tb', '暑': '日+者|tb', '晴': '日+青|lr', '請': '言+青|lr', '情': '忄+青|lr',
 '時': '日+寺|lr', '等': '竹+寺|tb', '答': '竹+合|tb', '給': '糹+合|lr', '盒': '合+皿|tb', '拿': '合+手|tb', '只': '口+八|tb',
 '息': '自+心|tb', '想': '相+心|tb', '箱': '竹+相|tb', '簡': '竹+間|tb', '閒': '門+月|out', '圓': '囗+員|out', '歌': '哥+欠|lr',
 '婚': '女+昏|lr', '認': '言+忍|lr', '語': '言+吾|lr', '鐘': '釒+童|lr', '境': '土+竟|lr', '鏡': '釒+竟|lr', '意': '音+心|tb',
 '暗': '日+音|lr', '章': '立+早|tb', '照': '昭+灬|tb', '招': '扌+召|lr', '紹': '糹+召|lr', '超': '走+召|out', '資': '次+貝|tb',
 '花': '艹+化|tb', '貨': '化+貝|tb', '筷': '竹+快|tb', '您': '你+心|tb', '院': '阝+完|lr', '椅': '木+奇|lr', '騎': '馬+奇|lr',
 '寄': '宀+奇|tb', '跑': '足+包|lr', '飽': '飠+包|lr', '抱': '扌+包|lr', '泡': '氵+包|lr', '炮': '火+包|lr', '懂': '忄+董|lr',
 '蘋': '艹+頻|tb', '草': '艹+早|tb', '菜': '艹+采|tb', '採': '扌+采|lr', '持': '扌+寺|lr', '待': '彳+寺|lr', '特': '牛+寺|lr',
 '露': '雨+路|tb', '運': '辶+軍|out', '趣': '走+取|out', '最': '曰+取|tb', '店': '广+占|out', '點': '黑+占|lr', '站': '立+占|lr',
 '附': '阝+付|lr', '府': '广+付|out', '始': '女+台|lr', '颱': '風+台|lr', '治': '氵+台|lr', '議': '言+義|lr', '指': '扌+旨|lr',
 '結': '糹+吉|lr', '錢': '釒+戔|lr', '淺': '氵+戔|lr', '狗': '犭+句|lr', '貓': '豸+苗|lr', '影': '景+彡|lr', '格': '木+各|lr',
 '客': '宀+各|tb', '故': '古+攵|lr', '姑': '女+古|lr', '居': '尸+古|tb', '苦': '艹+古|tb', '新': '亲+斤|lr', '盤': '般+皿|tb',
 '搬': '扌+般|lr', '爺': '父+耶|tb', '褲': '衤+庫|lr', '醒': '酉+星|lr', '源': '氵+原|lr', '願': '原+頁|lr', '線': '糹+泉|lr',
 '談': '言+炎|lr', '淡': '氵+炎|lr', '握': '扌+屋|lr', '裙': '衤+君|lr', '擺': '扌+罷|lr', '擦': '扌+察|lr', '襯': '衤+親|lr',
 '鞭': '革+便|lr', '矮': '矢+委|lr', '例': '亻+列|lr', '廠': '广+敞|out', '份': '亻+分|lr', '粉': '米+分|lr', '扮': '扌+分|lr',
 '舅': '臼+男|tb', '茄': '艹+加|tb', '咖': '口+加|lr', '誌': '言+志|lr', '剪': '前+刀|tb',
 '可': '丁+口|out', '元': '二+儿|tb', '里': '田+土|tb', '者': '耂+日|tb', '舌': '千+口|tb', '交': '亠+父|tb',
 '多': '夕+夕|tb', '見': '目+儿|tb', '肰': '月+犬|lr', '雔': '隹+隹|lr', '封': '圭+寸|lr', '圭': '土+土|tb', '帛': '白+巾|tb', '品': '口+吅|tb', '吅': '口+口|lr', '佰': '亻+百|lr', '沓': '水+曰|tb', '尌': '壴+寸|lr', '喿': '品+木|tb', '觜': '此+角|tb', '此': '止+匕|lr', '楚': '林+疋|tb', '胡': '古+月|lr', '宛': '宀+夗|tb', '建': '廴+聿|out', '咅': '立+口|tb', '登': '癶+豆|tb', '畀': '田+丌|tb',
}
# Bộ thủ Khang Hy (số → chữ hiển thị (dạng biến thể), âm Hán Việt, nghĩa)
# Biến thể của bộ thủ (người dùng 2026-12-19: "cập nhật các biến thể của tất cả các bộ thủ, ý nghĩa của nó", chỉ hiện ở bản máy tính).
# số bộ: [(dạng, tên gọi, vị trí trong chữ, nghĩa / cách nhận ra, 'chữ ví dụ')]. Chỉ ghi dạng dùng trong chữ phồn thể Đài Loan.
VAR = {
    5: [('乚', 'ất móc', 'bên phải hoặc dưới', 'nét cong có móc, như 乙', '乳 亂')],
    9: [('亻', 'nhân đứng', 'bên trái', 'người, việc con người làm', '你 他 住 做')],
    12: [('丷', 'bát ngửa', 'trên đầu', 'tám; tách ra hai bên', '半 曾 兌=đổi (兌換)')],
    18: [('刂', 'đao đứng', 'bên phải', 'dao, cắt, chia', '到 別 利 刻'),
         ('⺈', 'đao nằm', 'trên đầu', 'dao (dạng nằm trên đầu chữ)', '色 免 象')],
    25: [('⺊', 'bốc đầu', 'trên đầu', 'bói, đoán', '占=chiếm; xem bói 卓=cao, nổi bật')],
    26: [('㔾', 'tiết cong', 'bên phải hoặc dưới', 'người quỳ; đốt tre', '危 犯 卷')],
    42: [('⺌', 'tiểu đầu', 'trên đầu', 'nhỏ; ánh sáng toả ra', '光 當 常')],
    47: [('巛', 'xuyên gốc', 'trên đầu hoặc giữa', 'dòng nước chảy (dạng gốc của 川)', '災=tai họa 巡=đi tuần')],
    58: [('彑', 'kệ', 'trên đầu', 'đầu con nhím, đầu heo', '彙=gom lại (詞彙: từ vựng)')],
    61: [('忄', 'tâm đứng', 'bên trái', 'lòng, cảm xúc, tâm trạng', '快 忙 情 慢'),
         ('⺗', 'tâm dưới', 'dưới đáy', 'lòng (dạng nằm dưới)', '恭 慕=ngưỡng mộ')],
    64: [('扌', 'thủ đứng (tài gảy)', 'bên trái', 'tay, động tác của tay', '打 找 推 接'),
         ('龵', 'thủ trên', 'trên đầu hoặc trái', 'tay (dạng nằm trên)', '看 拜')],
    66: [('攵', 'phộc văn', 'bên phải', 'đánh, làm, khiến cho', '教 放 收 數')],
    71: [('旡', 'ký', 'bên phải', 'nghẹn; không (dạng của 无)', '既')],
    78: [('歺', 'ngạt trên', 'trên trái', 'xấu, chết (dạng trên)', '餐')],
    80: [('母', 'mẫu', 'trong chữ', 'mẹ; dạng thường gặp của 毋', '每 毒')],
    85: [('氵', 'ba chấm thủy', 'bên trái', 'nước, chất lỏng, sông biển', '洗 海 河 沒'),
         ('氺', 'thủy dưới', 'dưới đáy', 'nước (dạng nằm dưới)', '泰=yên ổn; Thái (泰國)')],
    86: [('灬', 'bốn chấm hỏa', 'dưới đáy', 'lửa, nóng, nấu', '熱 點 照 然')],
    87: [('爫', 'trảo đầu', 'trên đầu', 'móng vuốt, bàn tay chụp xuống', '愛 爭 采=hái; dáng vẻ')],
    93: [('牜', 'ngưu đứng', 'bên trái', 'trâu bò; vật nuôi', '物 特'),
         ('⺧', 'ngưu trên', 'trên đầu', 'trâu bò (dạng trên)', '告')],
    94: [('犭', 'khuyển đứng', 'bên trái', 'chó, thú vật', '狗 猜 獨 猴')],
    96: [('王', 'ngọc (dạng vương)', 'bên trái', 'ngọc, đá quý (không phải vua)', '玩 現 理 球')],
    103: [('⺪', 'sơ', 'bên trái hoặc trên', 'chân (dạng của 疋)', '疏=thưa, sơ sài 蛋')],
    113: [('礻', 'kỳ đứng', 'bên trái', 'thần, cúng bái, điềm lành', '禮 祝 福 神')],
    118: [('⺮', 'trúc đầu', 'trên đầu', 'tre, đồ làm bằng tre', '筆 等 答 第')],
    120: [('糹', 'mịch đứng', 'bên trái', 'sợi tơ, dây, dệt', '紅 給 經 練')],
    122: [('罒', 'võng đầu', 'trên đầu', 'lưới; bắt, tội', '買 罪 置 罵')],
    123: [('⺶', 'dương đầu', 'trên đầu', 'dê; điều tốt đẹp', '美 義=nghĩa, lẽ phải 差')],
    125: [('耂', 'lão đầu', 'trên đầu', 'già, người lớn tuổi', '考 者 孝=hiếu thảo')],
    129: [('⺻', 'duật đầu', 'trên đầu', 'cây bút, viết', '書 畫')],
    130: [('月', 'nhục đứng (dạng nguyệt)', 'bên trái hoặc dưới', 'thịt, bộ phận cơ thể; trông như 月 mặt trăng', '腳 臉 胖 能')],
    140: [('艹', 'thảo đầu', 'trên đầu', 'cỏ, cây, rau', '花 茶 菜 草')],
    145: [('衤', 'y đứng', 'bên trái', 'áo, quần, vải', '褲 襪 被 裙')],
    146: [('覀', 'á đầu', 'trên đầu', 'che phủ (dạng giống 西)', '要 票')],
    149: [('訁', 'ngôn đứng', 'bên trái', 'lời nói, ngôn ngữ', '說 話 請 讀')],
    157: [('⻊', 'túc đứng', 'bên trái', 'chân, đi lại', '跑 跳 路 踢')],
    162: [('辶', 'sước', 'bên trái, đỡ cả chữ', 'đi, chạy, đường đi', '這 進 還 送')],
    163: [('阝', 'ấp (bên phải)', 'bên phải', 'vùng đất, thành ấp, nơi chốn', '都 部 那 郵')],
    167: [('釒', 'kim đứng', 'bên trái', 'kim loại, tiền', '錢 鐘 銀 錯')],
    168: [('镸', 'trường đứng', 'bên trái', 'dài (dạng của 長)', '肆=phóng túng; tiệm (茶肆)')],
    170: [('阝', 'phụ (bên trái)', 'bên trái', 'đồi đất, bậc thềm, chỗ cao', '院 陽 除 隊')],
    173: [('⻗', 'vũ đầu', 'trên đầu', 'mưa, hiện tượng thời tiết', '雪 電 零 需')],
    184: [('飠', 'thực đứng', 'bên trái', 'ăn uống', '飯 飲 餓 館')],
}

RAD = {
 1: ('一', 'nhất', 'một'), 2: ('丨', 'cổn', 'nét sổ'), 3: ('丶', 'chủ', 'điểm'), 4: ('丿', 'phiệt', 'nét phẩy'), 5: ('乙', 'ất', 'can Ất'), 6: ('亅', 'quyết', 'nét móc'),
 7: ('二', 'nhị', 'hai'), 8: ('亠', 'đầu', 'nắp'), 9: ('人 (亻)', 'nhân', 'người'), 10: ('儿', 'nhân', 'người đi'), 11: ('入', 'nhập', 'vào'), 12: ('八', 'bát', 'tám'),
 13: ('冂', 'quynh', 'vùng xa'), 14: ('冖', 'mịch', 'trùm'), 15: ('冫', 'băng', 'băng, lạnh'), 16: ('几', 'kỷ', 'ghế'), 17: ('凵', 'khảm', 'há miệng'), 18: ('刀 (刂)', 'đao', 'dao'),
 19: ('力', 'lực', 'sức'), 20: ('勹', 'bao', 'bao bọc'), 21: ('匕', 'chủy', 'cái muỗng'), 22: ('匚', 'phương', 'cái hộp'), 23: ('匸', 'hệ', 'che giấu'), 24: ('十', 'thập', 'mười'),
 25: ('卜', 'bốc', 'bói'), 26: ('卩', 'tiết', 'đốt tre'), 27: ('厂', 'hán', 'sườn núi'), 28: ('厶', 'khư', 'riêng tư'), 29: ('又', 'hựu', 'tay; lại'), 30: ('口', 'khẩu', 'miệng'),
 31: ('囗', 'vi', 'vây quanh'), 32: ('土', 'thổ', 'đất'), 33: ('士', 'sĩ', 'kẻ sĩ'), 35: ('夊', 'tuy', 'đi chậm'), 36: ('夕', 'tịch', 'buổi chiều'), 37: ('大', 'đại', 'lớn'),
 38: ('女', 'nữ', 'phụ nữ'), 39: ('子', 'tử', 'con'), 40: ('宀', 'miên', 'mái nhà'), 41: ('寸', 'thốn', 'tấc'), 42: ('小', 'tiểu', 'nhỏ'), 43: ('尢', 'uông', 'yếu'),
 44: ('尸', 'thi', 'thây'), 46: ('山', 'sơn', 'núi'), 47: ('川', 'xuyên', 'sông'), 48: ('工', 'công', 'thợ'), 49: ('己', 'kỷ', 'bản thân'), 50: ('巾', 'cân', 'khăn'),
 51: ('干', 'can', 'khiên'), 52: ('幺', 'yêu', 'nhỏ'), 53: ('广', 'nghiễm', 'mái hiên'), 54: ('廴', 'dẫn', 'bước dài'), 55: ('廾', 'củng', 'chắp tay'), 56: ('弋', 'dặc', 'bắn'),
 57: ('弓', 'cung', 'cây cung'), 58: ('彐', 'kệ', 'đầu nhím'), 59: ('彡', 'sam', 'lông, nét vẽ'), 60: ('彳', 'xích', 'bước đi'), 61: ('心 (忄)', 'tâm', 'lòng, tình cảm'),
 62: ('戈', 'qua', 'cây giáo'), 63: ('戶', 'hộ', 'cửa một cánh'), 64: ('手 (扌)', 'thủ', 'tay'), 65: ('支', 'chi', 'cành'), 66: ('攴 (攵)', 'phộc', 'đánh, làm'),
 67: ('文', 'văn', 'văn vẻ'), 68: ('斗', 'đẩu', 'cái đấu'), 69: ('斤', 'cân', 'cái rìu'), 70: ('方', 'phương', 'vuông, hướng'), 71: ('无', 'vô', 'không'), 72: ('日', 'nhật', 'mặt trời, ngày'),
 73: ('曰', 'viết', 'nói'), 74: ('月', 'nguyệt', 'mặt trăng'), 75: ('木', 'mộc', 'cây gỗ'), 76: ('欠', 'khiếm', 'há miệng'), 77: ('止', 'chỉ', 'dừng'), 78: ('歹', 'ngạt', 'xấu, chết'),
 79: ('殳', 'thù', 'binh khí'), 80: ('毋', 'vô', 'chớ'), 81: ('比', 'tỷ', 'so sánh'), 82: ('毛', 'mao', 'lông'), 83: ('氏', 'thị', 'họ'), 84: ('气', 'khí', 'hơi'),
 85: ('水 (氵)', 'thủy', 'nước'), 86: ('火 (灬)', 'hỏa', 'lửa'), 87: ('爪', 'trảo', 'móng vuốt'), 88: ('父', 'phụ', 'cha'), 90: ('爿', 'tường', 'mảnh gỗ'), 91: ('片', 'phiến', 'tấm'),
 93: ('牛', 'ngưu', 'trâu bò'), 94: ('犬 (犭)', 'khuyển', 'chó, thú'), 95: ('玄', 'huyền', 'đen huyền'), 96: ('玉 (王)', 'ngọc', 'ngọc'), 97: ('瓜', 'qua', 'dưa'), 98: ('瓦', 'ngõa', 'ngói'),
 99: ('甘', 'cam', 'ngọt'), 100: ('生', 'sinh', 'sinh ra'), 101: ('用', 'dụng', 'dùng'), 102: ('田', 'điền', 'ruộng'), 104: ('疒', 'nạch', 'bệnh'), 105: ('癶', 'bát', 'gạt ra'),
 106: ('白', 'bạch', 'trắng'), 107: ('皮', 'bì', 'da'), 108: ('皿', 'mãnh', 'chén dĩa'), 109: ('目', 'mục', 'mắt'), 110: ('矛', 'mâu', 'cây mâu'), 111: ('矢', 'thỉ', 'mũi tên'),
 112: ('石', 'thạch', 'đá'), 113: ('示 (礻)', 'kỳ', 'thần, cúng bái'), 115: ('禾', 'hòa', 'lúa'), 116: ('穴', 'huyệt', 'hang'), 117: ('立', 'lập', 'đứng'), 118: ('竹', 'trúc', 'tre'),
 119: ('米', 'mễ', 'gạo'), 120: ('糸 (糹)', 'mịch', 'sợi tơ'), 122: ('网 (罒)', 'võng', 'lưới'), 123: ('羊', 'dương', 'dê'), 124: ('羽', 'vũ', 'lông vũ'), 125: ('老', 'lão', 'già'),
 126: ('而', 'nhi', 'mà'), 128: ('耳', 'nhĩ', 'tai'), 129: ('聿', 'duật', 'cây bút'), 130: ('肉 (月)', 'nhục', 'thịt, cơ thể'), 131: ('臣', 'thần', 'bề tôi'), 132: ('自', 'tự', 'mũi; tự mình'),
 133: ('至', 'chí', 'đến'), 134: ('臼', 'cữu', 'cái cối'), 135: ('舌', 'thiệt', 'lưỡi'), 137: ('舟', 'chu', 'thuyền'), 138: ('艮', 'cấn', 'quẻ Cấn'), 139: ('色', 'sắc', 'màu'),
 140: ('艸 (艹)', 'thảo', 'cỏ'), 141: ('虍', 'hô', 'vằn hổ'), 142: ('虫', 'trùng', 'sâu bọ'), 143: ('血', 'huyết', 'máu'), 144: ('行', 'hành', 'đi'), 145: ('衣 (衤)', 'y', 'áo quần'),
 146: ('襾', 'á', 'che đậy'), 147: ('見', 'kiến', 'thấy'), 148: ('角', 'giác', 'sừng'), 149: ('言', 'ngôn', 'lời nói'), 150: ('谷', 'cốc', 'thung lũng'), 151: ('豆', 'đậu', 'hạt đậu'),
 152: ('豕', 'thỉ', 'con heo'), 153: ('豸', 'trãi', 'thú có vuốt'), 154: ('貝', 'bối', 'vỏ sò, tiền'), 155: ('赤', 'xích', 'đỏ'), 156: ('走', 'tẩu', 'đi, chạy'), 157: ('足', 'túc', 'chân'),
 158: ('身', 'thân', 'thân mình'), 159: ('車', 'xa', 'xe'), 160: ('辛', 'tân', 'cay'), 161: ('辰', 'thần', 'thìn'), 162: ('辵 (辶)', 'sước', 'đi, chạy'), 163: ('邑 (阝 phải)', 'ấp', 'thành ấp'),
 164: ('酉', 'dậu', 'bình rượu'), 165: ('釆', 'biện', 'phân biệt'), 166: ('里', 'lý', 'dặm, làng'), 167: ('金 (釒)', 'kim', 'kim loại'), 168: ('長', 'trường', 'dài'), 169: ('門', 'môn', 'cửa'),
 170: ('阜 (阝 trái)', 'phụ', 'gò đất'), 172: ('隹', 'chuy', 'chim đuôi ngắn'), 173: ('雨', 'vũ', 'mưa'), 174: ('青', 'thanh', 'xanh'), 175: ('非', 'phi', 'không phải'), 176: ('面', 'diện', 'mặt'),
 177: ('革', 'cách', 'da thuộc'), 178: ('韋', 'vi', 'da thuộc'), 180: ('音', 'âm', 'âm thanh'), 181: ('頁', 'hiệt', 'cái đầu'), 182: ('風', 'phong', 'gió'), 183: ('飛', 'phi', 'bay'), 184: ('食 (飠)', 'thực', 'ăn'), 185: ('首', 'thủ', 'đầu'),
 186: ('香', 'hương', 'thơm'), 187: ('馬', 'mã', 'ngựa'), 188: ('骨', 'cốt', 'xương'), 189: ('高', 'cao', 'cao'), 190: ('髟', 'tiêu', 'tóc dài'), 195: ('魚', 'ngư', 'cá'),
 196: ('鳥', 'điểu', 'chim'), 199: ('麥', 'mạch', 'lúa mì'), 201: ('黃', 'hoàng', 'vàng'), 203: ('黑', 'hắc', 'đen'), 207: ('鼓', 'cổ', 'trống'), 208: ('鼠', 'thử', 'chuột'),
 209: ('鼻', 'tị', 'mũi'), 210: ('齊', 'tề', 'ngang bằng'), 211: ('齒', 'xỉ', 'răng'), 212: ('龍', 'long', 'rồng'),
 34: ('夂', 'truy', 'đến sau'), 45: ('屮', 'triệt', 'mầm cây'), 89: ('爻', 'hào', 'hào quẻ'), 92: ('牙', 'nha', 'răng nanh'), 103: ('疋', 'sơ', 'chân; tấm vải'), 114: ('禸', 'nhựu', 'vết chân thú'), 121: ('缶', 'phẫu', 'đồ sành'), 127: ('耒', 'lỗi', 'cái cày'), 136: ('舛', 'suyễn', 'trái ngược'), 171: ('隶', 'đãi', 'kịp, đuổi theo'), 179: ('韭', 'cửu', 'rau hẹ'), 191: ('鬥', 'đấu', 'đánh nhau'), 192: ('鬯', 'sưởng', 'rượu nếp'), 193: ('鬲', 'cách', 'cái đỉnh'), 194: ('鬼', 'quỷ', 'ma quỷ'), 197: ('鹵', 'lỗ', 'đất mặn, muối'), 198: ('鹿', 'lộc', 'con hươu'), 200: ('麻', 'ma', 'cây gai'), 202: ('黍', 'thử', 'lúa nếp'), 204: ('黹', 'chỉ', 'may vá'), 205: ('黽', 'mãnh', 'con ếch'), 206: ('鼎', 'đỉnh', 'cái vạc'), 213: ('龜', 'quy', 'con rùa'), 214: ('龠', 'dược', 'ống sáo'),
}
# Bộ phận dễ nhầm, dùng làm nhiễu ở mức Khó
LIKE = [
 '氵冫', '亻彳', '木禾', '日目曰', '土士', '扌才手', '忄心', '糹糸', '月肉', '艹竹', '宀穴', '辶廴', '疒广', '囗口', '刂力刀',
 '衤礻', '門開', '大太犬', '人入八', '己已巳', '未末', '貝見頁', '田由甲申', '青靑', '令今', '白自', '采釆', '戶尸',
]

# Âm đọc của bộ gợi âm đúng với chữ này (khi bộ phận có nhiều cách đọc)
SPY = {'藥': 'yào', '夠': 'gōu'}
# Ghi chú riêng cho chữ có bộ phận viết biến dạng hoặc dễ hiểu sai
NOTE = {
 '看': 'Phần trên là chữ 手 (tay) viết biến dạng: đưa tay lên che trên mắt để nhìn.',
 '拿': 'Phần dưới là 手 (tay): cầm lấy bằng tay.',
}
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

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out, bad = [], []
for ln in CH.strip().splitlines():
    hz, py, parts, lay, s, vi = ln.split('|')
    a, b = parts.split('+')
    s = -1 if s == '-' else int(s)
    vi = VI_RO.get((hz, vi), vi)
    rec = {'hz': hz, 'py': py, 'vi': vi, 'parts': [a, b], 'lay': lay}
    sm = match(py, SPY.get(hz) or pinyin([a, b][s])[0][0]) if s >= 0 else -1
    if sm >= 1:  # theo chữ hiện đại: chỉ gọi là gợi âm khi âm đọc hôm nay còn giống/gần
        rec['s'] = s
        rec['sm'] = sm
        if hz in SPY:
            rec['spy'] = SPY[hz]
    if hz in HY:
        rec['y'] = 1
    if hz in NOTE:
        rec['n'] = NOTE[hz]
    out.append(rec)
seen = set()
for r in out:
    assert r['hz'] not in seen, r['hz']; seen.add(r['hz'])
parts = sorted({p for r in out for p in r['parts']})
pp = {p: pinyin(p)[0][0] for p in set(parts) | set(SUB) | {x for v in SUB.values() for x in v.split('|')[0].split('+')}}
subp = {x for v in SUB.values() for x in v.split('|')[0].split('+')}
bs = {p: {'hv': BS[p][0], 'vi': BS[p][1]} for p in sorted(set(parts) | subp) if p in BS}
like = [list(x) for x in LIKE]
data = {
    'note': 'Ghép bộ thủ: chữ thường gặp TOCFL tách thành 2 bộ phận (Claude soạn). lay: lr trái-phải, tb trên-dưới, out bao ngoài (bộ phận 1 là phần bao). s = bộ phận gợi âm (chữ hình thanh); sm = mức gợi âm theo âm đọc hôm nay (2 giống, 1 gần; khác xa thì không ghi s); spy = âm của bộ gợi âm nếu khác py; y = hội ý; n = ghi chú; r = số bộ thủ Khang Hy (tra từ điển, theo Unihan kRSUnicode); st = số nét; lv = cấp TBCL thấp nhất của từ có chữ này. bs = nghĩa bộ thủ; py = âm đọc bộ phận; like = nhóm dễ nhầm.',
    'chars': out, 'bs': bs, 'py': pp, 'like': like,
}
with open(os.path.join(root, 'games/data/bujian.json'), 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
# Bộ thủ tra từ điển (Khang Hy) và số nét: từ Unihan (Unicode, giấy phép Unicode). Tải Unihan.zip, giải nén, truyền thư mục qua UNIHAN.
UNI = os.environ.get('UNIHAN', '/tmp/unihan')
rsu, stc = {}, {}
for ln in open(os.path.join(UNI, 'Unihan_IRGSources.txt'), encoding='utf-8'):
    if ln.startswith('#') or not ln.strip():
        continue
    cp, f, v = ln.rstrip('\n').split('\t')
    if f == 'kRSUnicode':
        rsu[chr(int(cp[2:], 16))] = int(re.match(r'(\d+)', v).group(1))
    elif f == 'kTotalStrokes':
        stc[chr(int(cp[2:], 16))] = int(v.split()[0])
tb = json.load(open(os.path.join(root, 'data/tbcl.json'), encoding='utf-8'))
tb_all = tb['words']
tb['words'] = [w for w in tb['words'] if w[3] <= 4]  # tbcl.json có cả cấp 5–7 từ v5.4.0; từ ví dụ giữ cấp 1–4
clv = {}
for seq, w, wpy, lv, star in tb_all:   # cấp chữ: 1–7 (C1–C2+ từ v5.14.0)
    for ch in re.sub(r'[^\u3400-\u9fff]', '', w.split('／')[0]):
        clv[ch] = min(clv.get(ch, 9), lv)
for r in out:
    r['r'] = rsu[r['hz']]; r['st'] = stc[r['hz']]; r['lv'] = clv.get(r['hz'], 5)
for r in out:
    if r['r'] not in RAD:
        raise SystemExit('thiếu bộ thủ số %d (%s)' % (r['r'], r['hz']))
# Đủ 214 bộ thủ cho chế độ Học bộ thủ: số nét, số chữ TOCFL thuộc bộ (n), chữ ví dụ (ex: cấp thấp và hay gặp trước)
cnt = {}
for seq, w, wpy, lv, star in tb['words']:
    for ch in set(re.sub(r'[^\u4e00-\u9fff]', '', w.split('／')[0])):
        cnt[ch] = cnt.get(ch, 0) + 1
CHV = {r['hz']: r for r in out}
MV = json.load(open(os.path.join(root, 'data/tbcl_vi.json'), encoding='utf-8'))['meanings']
def short(m):
    ps = [x.strip() for x in m.split(';')]
    m = ps[0] if len(ps[0].split()) > 1 or len(ps) == 1 else ps[0] + ', ' + ps[1]  # nghĩa đầu chỉ một từ đơn: lấy thêm nghĩa thứ hai
    return m if len(m) <= 28 else m[:27].rsplit(' ', 1)[0] + '…'
wvi, wlv = {}, {}
# chữ ví dụ mà danh sách nghĩa TOCFL chưa có từ chứa nó
EXV = {'厲': ('厲害', 'giỏi, ghê gớm'), '既': ('既然', 'đã… thì'), '甚': ('甚至', 'thậm chí'), '麻': ('麻煩', 'phiền phức')}
for seq, w, wpy, lv, star in tb['words']:
    w0 = re.sub(r'[0-9]', '', w.split('／')[0])
    if str(seq) in MV and w0 not in wvi:
        wvi[w0] = short(MV[str(seq)]); wlv[w0] = lv
byrad = {}
for ch, lv in clv.items():
    if ch in rsu:
        byrad.setdefault(rsu[ch], []).append(ch)
def exOf(c):
    e = {'hz': c, 'py': CHV[c]['py'] if c in CHV else pinyin(c)[0][0], 'lv': min(clv.get(c, 4), 4)}
    if c in CHV:
        e['vi'] = CHV[c]['vi']
    elif c in wvi:
        e['vi'] = wvi[c]
    else:  # chữ không đứng một mình: lấy nghĩa từ ngắn nhất, cấp thấp nhất có chữ này
        w = min((x for x in wvi if c in x), key=lambda x: (wlv[x], len(x), x), default=None)
        if w:
            e['w'] = w; e['vi'] = wvi[w]
        elif c in EXV:
            e['w'], e['vi'] = EXV[c]
    return e

def exVar(tok):  # 'chữ' hoặc 'chữ=nghĩa' khi chữ chưa có nghĩa trong dữ liệu
    c, _, m = tok.partition('=')
    e = exOf(c)
    if m:
        e.pop('w', None); e['vi'] = m
    return e


rads = {}
for n, (zh, hv, vi) in RAD.items():
    chs = sorted(byrad.get(n, []), key=lambda c: (clv[c], -cnt.get(c, 0), c))
    ex = [exOf(c) for c in chs[:6]]
    rads[str(n)] = {'zh': zh, 'py': pinyin(zh[0])[0][0], 'hv': hv, 'vi': ro1(zh, vi), 'st': stc.get(zh[0], 0), 'n': len(chs), 'ex': ex}
    if n in VAR:
        rads[str(n)]['var'] = [{'f': f, 'ten': ten, 'vt': vt, 'y': y, 'ex': [exVar(t) for t in re.split(r'\s+(?=[\u4e00-\u9fff])', exs)]} for f, ten, vt, y, exs in VAR[n]]
assert not set(VAR) - set(RAD), set(VAR) - set(RAD)
data['rad'] = rads
with open(os.path.join(root, 'games/data/bujian.json'), 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
# kiểm tra: mọi bộ phận phải là chữ thường gặp hiển thị được (khối CJK chính hoặc bộ thủ phụ), không trùng
def ok_glyph(ch):
    return '\u4e00' <= ch <= '\u9fff' or '\u2e80' <= ch <= '\u2fdf'
CHS = {r['hz']: r for r in out}
for r in out:
    for x in r['parts']:
        assert ok_glyph(x), (r['hz'], x)
for k, v in SUB.items():
    a, b = v.split('|')[0].split('+')
    assert ok_glyph(a) and ok_glyph(b), k
    if k in CHS:
        assert CHS[k]['parts'] == [a, b], ('SUB khác dòng chữ', k, CHS[k]['parts'], a, b)
sub = {k: v.split('|')[0].split('+') + [v.split('|')[1]] for k, v in SUB.items()}
def leaves(x, d=0):
    if x in sub and d < 4:
        return leaves(sub[x][0], d + 1) + leaves(sub[x][1], d + 1)
    return 1
for r in out:
    n = leaves(r['parts'][0]) + leaves(r['parts'][1])
    r['cx'] = 1 if n == 2 else 2 if n == 3 else 3
data['sub'] = sub
with open(os.path.join(root, 'games/data/bujian.json'), 'w', encoding='utf-8') as f:
    json.dump(doi(data), f, ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print('cấu tạo', dict(Counter(r['cx'] for r in out)))
print('cấp', dict(Counter(r['lv'] for r in out)))
print('mức gợi âm', dict(Counter(r['sm'] for r in out if 'sm' in r)), 'hội ý', sum('y' in r for r in out), 'ghi chú', sum('n' in r for r in out))
print(len(out), 'chữ;', sum('s' in r for r in out), 'hình thanh;', len(bs), 'bộ có nghĩa; thiếu nghĩa:', ''.join(p for p in parts if p not in BS)[:200])
