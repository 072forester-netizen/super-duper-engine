"""Nội dung trò 填 Điền từ theo dạng đề đọc TOCFL (web trò chơi 2.10.0, Claude soạn 2026-12-22).

Dạng đề đối chiếu với đề mẫu chính thức Band B (tocfl.edu.tw, rd_mock4_BandB_explanation.pdf): 17 câu đầu là
đoạn văn ngắn, mỗi đoạn 5–6 chỗ trống, mỗi chỗ 4 lựa chọn cùng loại từ. Câu ở đây tự viết, không chép đề.

GRAM  thêm câu ngữ pháp cho các mẫu đã có: cấp | mã | câu | đáp án | nhiễu | nghĩa (giải thích lấy ở fill_use.txt)
WORD  câu từ vựng theo ngữ cảnh:           cấp | câu | đáp án | nhiễu | nghĩa | manh mối
PASS  đoạn văn: '# cấp | mã | loại bài', rồi đoạn văn có ＿, nghĩa cả đoạn, và mỗi chỗ trống một dòng 'đáp án | nhiễu | manh mối'
GLOSS nghĩa các lựa chọn không có (hoặc nghĩa chưa đúng ngữ cảnh) trong data/tbcl_vi.json: từ | pinyin | nghĩa
KHÔNG đổi mã đoạn văn và câu đã phát hành: lịch gặp lại của người chơi dựa vào chúng.
"""

GRAM = """
A1|g46|昨天太累了，我＿寫功課。|沒|不 很 嗎|Hôm qua mệt quá, tôi không làm bài tập.
A1|g27|你明天有課＿？|嗎|的 過 得|Mai bạn có tiết học không?
A1|g30|爸爸在家，媽媽＿？|呢|嗎 吧 的|Ba ở nhà, còn mẹ thì sao?
A1|g37|時間不早了，我們走＿！|吧|嗎 呢 過|Trễ rồi, mình đi thôi!
A1|g04|我有＿個妹妹。|兩|二 雙 第|Tôi có hai em gái.
A1|g33|我和弟弟＿喜歡打籃球。|都|再 的 呢|Tôi và em trai đều thích chơi bóng rổ.
A1|g33|姐姐是老師，哥哥＿是老師。|也|再 呢 的|Chị tôi là giáo viên, anh tôi cũng là giáo viên.
A1|g38|這個菜太辣＿！|了|的 過 呢|Món này cay quá!
A1|g32|妹妹＿圖書館看書。|在|是 有 對|Em gái đọc sách ở thư viện.
A1|g31|我家附近＿一個公園。|有|在 會 去|Gần nhà tôi có một công viên.
A1|g43|我＿朋友買了一杯茶。|給|在 對 從|Tôi mua cho bạn một ly trà.
A1|g44|週末我常常＿朋友一起打球。|跟|給 對 從|Cuối tuần tôi hay chơi bóng cùng bạn.
A1|g36|他＿說三種語言。|會|有 是 在|Anh ấy biết nói ba thứ tiếng.
A2|g25|我沒吃＿臭豆腐。|過|著 得 的|Tôi chưa từng ăn đậu hũ thối.
A2|g09|她唱歌唱＿真好聽。|得|的 地 過|Cô ấy hát hay thật.
A2|g07|弟弟＿我高五公分。|比|跟 對 離|Em trai cao hơn tôi năm phân.
A2|g11|我沒聽清楚，請你＿說一次。|再|又 才 也|Tôi nghe chưa rõ, bạn nói lại một lần nữa nha.
A2|g11|他＿忘了帶鑰匙，這是這個月第三次了。|又|再 才 還是|Anh ấy lại quên mang chìa khóa, đây là lần thứ ba trong tháng.
A2|g55|這裡＿機場遠不遠？|離|從 往 對|Chỗ này cách sân bay có xa không?
A2|g54|＿星期一到星期五我都要上課。|從|離 對 往|Từ thứ hai đến thứ sáu tôi đều phải đi học.
A2|g60|開車的時候不＿看手機。|應該|已經 好像 從來|Khi lái xe không nên xem điện thoại.
A2|g48|我＿吃飽了，謝謝。|已經|從來 還沒 正在|Tôi ăn no rồi, cảm ơn.
A2|g62|他沒接電話，＿還在睡覺。|好像|一樣 最 一點|Anh ấy không nghe máy, hình như còn đang ngủ.
A2|g57|我小的＿住在鄉下。|時候|時間 以前 小時|Hồi nhỏ tôi sống ở quê.
A2|g68|在我們班上，他跑得＿快。|最|比 跟 得|Trong lớp tôi, cậu ấy chạy nhanh nhất.
B1|g06|別忘了＿垃圾拿出去。|把|被 對 從|Đừng quên mang rác ra ngoài.
B1|g20|我的蛋糕＿弟弟吃掉了。|被|把 對 從|Bánh của tôi bị em trai ăn mất rồi.
B1|g10|他很聰明，看一次＿會了。|就|才 再 又|Anh ấy thông minh, xem một lần là biết.
B1|g10|我等了一個小時，公車＿來。|才|就 再 又|Tôi đợi cả tiếng xe buýt mới tới.
B1|g17|雨越下＿大。|越|更 最 很|Mưa càng lúc càng to.
B1|g24|牆上掛＿一張地圖。|著|得 完 到|Trên tường treo một tấm bản đồ.
B1|g70|聽到這個消息，大家都高興得跳了＿。|起來|下去 過去 回去|Nghe tin này, mọi người mừng đến nhảy cẫng lên.
B1|g75|再這樣吃＿，你會變胖的。|下去|起來 出來 過去|Cứ ăn tiếp thế này bạn sẽ mập lên đó.
B1|g76|你看得＿這是誰的字嗎？|出來|下去 過去 回去|Bạn nhận ra đây là chữ của ai không?
B1|g84|他又高＿帥。|又|也 再 很|Anh ấy vừa cao vừa đẹp trai.
B1|g89|麵包＿出爐，還是熱的。|剛|剛才 曾經 從來|Bánh mì vừa ra lò, còn nóng.
B1|g92|雨下得太大，我們＿待在家裡。|只好|除了 雖然 隨著|Mưa to quá, chúng tôi đành ở nhà.
B2|g94|＿年紀增加，他越來越注重健康。|隨著|關於 至於 對於|Càng có tuổi, anh ấy càng chú trọng sức khỏe.
B2|g95|＿還沒下雨，我們快回家吧。|趁|隨著 關於 由|Nhân lúc trời chưa mưa, mình mau về nhà thôi.
B2|g101|＿這次旅行的費用，請看附件。|關於|隨著 趁 令|Về chi phí chuyến đi lần này, xin xem tệp đính kèm.
B2|g102|他的表現＿人失望。|令|被 把 由|Thể hiện của anh ấy khiến người ta thất vọng.
B2|g103|我們決定去台南，＿住哪裡，到時候再說。|至於|由於 隨著 趁|Chúng tôi quyết định đi Đài Nam, còn ở đâu thì tới lúc đó hẵng hay.
B2|g104|今晚的晚餐＿我來準備。|由|被 把 令|Bữa tối nay do tôi chuẩn bị.
B2|g110|大家都說這家店好吃，我去吃了一次，＿不錯。|果然|竟然 居然 偏偏|Ai cũng bảo quán này ngon, tôi đi ăn một lần, quả nhiên không tệ.
B2|g99|為了趕上進度，大家不得＿加班。|不|沒 也 就|Để kịp tiến độ, mọi người buộc phải tăng ca.
B2|g117|與過去＿，現在的交通方便多了。|相比|一樣 一起 比較|So với trước đây, giao thông bây giờ tiện hơn nhiều.
B2|g114|他＿說的話，我一句也不相信。|所|被 把 由|Những lời anh ta nói, tôi không tin một câu nào.
"""

WORD = """
A1|今天很熱，我想喝冰＿。|水|飯 書 車|Hôm nay nóng, tôi muốn uống nước lạnh.|喝 đi với đồ uống.
A1|我們學校有很多外國＿。|學生|生日 天氣 時間|Trường tôi có nhiều học sinh nước ngoài.|外國 + người. Trường học thì có 學生.
A1|我覺得很＿，想睡覺。|累|高 新 貴|Tôi thấy mệt, muốn ngủ.|想睡覺 cho biết người nói đang mệt.
A1|這個包包要五百＿。|塊|本 杯 歲|Cái túi này giá năm trăm đồng.|Nói giá tiền: số + 塊.
A1|我媽媽今年四十五＿。|歲|塊 年 號|Mẹ tôi năm nay bốn mươi lăm tuổi.|今年 + số + 歲 là nói tuổi.
A1|外面在下雨，你要帶＿。|雨傘|椅子 桌子 電視|Ngoài trời đang mưa, bạn nhớ mang dù.|下雨 thì cần 雨傘.
A1|我不＿他叫什麼名字。|知道|喜歡 覺得 歡迎|Tôi không biết anh ấy tên gì.|Sau chỗ trống là một câu hỏi (叫什麼名字) nên dùng 知道.
A1|太貴了！可以＿一點嗎？|便宜|漂亮 高興 好吃|Mắc quá! Bớt một chút được không?|Chê 貴 thì xin 便宜 một chút.
A1|對不起，我＿了十分鐘，公車太慢。|遲到|起床 認識 喜歡|Xin lỗi, tôi đến trễ mười phút, xe buýt chậm quá.|Xin lỗi vì 公車太慢, vậy là đến trễ.
A1|弟弟生病了，今天要去看＿。|醫生|老師 朋友 電影|Em trai bị bệnh, hôm nay phải đi khám bác sĩ.|生病 thì 看醫生.
A1|這個字怎麼＿？我不會說。|念|吃 坐 買|Chữ này đọc thế nào? Tôi không biết nói.|字 và 不會說 cho biết là hỏi cách đọc.
A1|我坐＿去台北，很快。|火車|商店 房間 電話|Tôi đi xe lửa đến Đài Bắc, rất nhanh.|坐 + phương tiện + 去 + nơi chốn.
A1|請＿，老師馬上來。|等一下|再見 沒關係 不客氣|Xin đợi một chút, thầy cô tới ngay.|馬上來 nghĩa là sắp tới, nên mời người ta đợi.
A1|他是我哥哥，我是他＿。|弟弟|爸爸 先生 媽媽|Anh ấy là anh trai tôi, tôi là em trai anh ấy.|哥哥 đi cặp với 弟弟.
A1|我家有五個＿：爸爸、媽媽、哥哥、妹妹和我。|人|家 店 房間|Nhà tôi có năm người: ba, mẹ, anh, em gái và tôi.|Phần sau dấu hai chấm kể tên từng người.
A1|這是我的＿，你可以打電話給我。|手機號碼|生日 名字 照片|Đây là số di động của tôi, bạn có thể gọi cho tôi.|打電話 thì cần số điện thoại.
A1|他每天走＿去學校，不坐車。|路|書 門 飯|Ngày nào anh ấy cũng đi bộ đến trường, không đi xe.|走路: đi bộ. Vế sau nói 不坐車.
A1|今天是星期五，＿是星期六。|明天|昨天 去年 早上|Hôm nay thứ sáu, ngày mai thứ bảy.|Sau 今天 là 明天.
A1|弟弟很＿，喜歡跑步和打球，不喜歡坐在家裡。|好動|難過 便宜 好喝|Em trai rất hiếu động, thích chạy và chơi bóng, không thích ngồi nhà.|跑步, 打球 cho biết tính hiếu động.
A1|這杯咖啡太＿了，等一下再喝。|熱|多少 遠 早|Ly cà phê này nóng quá, lát nữa hãy uống.|Phải chờ mới uống được vì còn nóng.
A1|你好，請問洗手間在＿？|哪裡|什麼 誰 怎麼|Xin chào, cho hỏi nhà vệ sinh ở đâu?|在 + 哪裡: ở đâu.
A1|我的狗很＿，大家都喜歡牠。|可愛|貴 遠 忙|Con chó của tôi rất đáng yêu, ai cũng thích.|大家都喜歡 vì nó đáng yêu.
A1|現在是晚上十一點，我要去＿了。|睡覺|上課 起床 吃早飯|Giờ là mười một giờ đêm, tôi đi ngủ đây.|晚上十一點 là giờ đi ngủ.
A1|這家商店＿很多東西，有水果，也有衣服。|賣|喝 教 坐|Cửa hàng này bán nhiều thứ, có trái cây, có cả quần áo.|Cửa hàng thì bán đồ.
A1|老師，我可以＿一個問題嗎？|問|吃 找 開|Thưa thầy, em hỏi một câu được không ạ?|問問題: đặt câu hỏi.
A2|這家餐廳週末人很多，最好先＿。|訂位|打折 請假 搬家|Nhà hàng này cuối tuần đông, tốt nhất là đặt chỗ trước.|Quán đông (人很多) thì phải giữ chỗ trước.
A2|我把錢包忘在公車上了，真＿！|倒楣|舒服 方便 熱鬧|Tôi bỏ quên ví trên xe buýt rồi, xui thật!|Mất ví là chuyện xui.
A2|你感冒了，要多＿，別熬夜。|休息|打工 上網 加班|Bạn bị cảm rồi, phải nghỉ ngơi nhiều, đừng thức khuya.|感冒 và 別熬夜 đều khuyên nghỉ ngơi.
A2|從這裡一直走，到了紅綠燈往右＿。|轉|停 站 搬|Từ đây đi thẳng, đến đèn giao thông thì quẹo phải.|往右 + 轉: quẹo phải.
A2|這件衣服太小了，我想＿大一點的。|換|教 洗 忘|Cái áo này nhỏ quá, tôi muốn đổi cái to hơn.|Cái cũ nhỏ, muốn lấy cái to hơn là đổi.
A2|學校附近＿很方便，有捷運也有公車。|交通|天氣 身體 成績|Giao thông gần trường rất tiện, có tàu điện, có cả xe buýt.|捷運, 公車 đều là giao thông.
A2|他說話太快，我聽不＿。|懂|飽 開 動|Anh ấy nói nhanh quá, tôi nghe không hiểu.|聽 + 不懂: nghe mà không hiểu.
A2|我＿了三年的中文，現在可以跟台灣人聊天。|學|住 玩 帶|Tôi học tiếng Trung ba năm, giờ nói chuyện được với người Đài Loan.|Động từ đi với 中文 là 學.
A2|這個週末你有＿嗎？我想請你吃飯。|空|病 雨 錯|Cuối tuần này bạn rảnh không? Tôi muốn mời bạn đi ăn.|有空: có thời gian rảnh.
A2|他個性很好，大家都＿跟他做朋友。|願意|害怕 擔心 忘記|Tính anh ấy tốt, ai cũng sẵn lòng kết bạn.|個性很好 nên mọi người muốn làm bạn.
A2|房間太亂了，快點＿一下。|整理|參觀 練習 介紹|Phòng bừa quá, dọn nhanh đi.|亂 (bừa bộn) thì cần 整理.
A2|這裡不可以＿照，請把手機收起來。|拍|打 開 畫|Ở đây không được chụp ảnh, xin cất điện thoại đi.|拍照 là cụm cố định.
A2|我＿搭飛機，所以都坐火車回家。|害怕|習慣 希望 打算|Tôi sợ đi máy bay nên toàn đi tàu về nhà.|所以都坐火車: lý do phải là không muốn bay.
A2|這個湯有點＿，是不是放太多鹽了？|鹹|甜 酸 辣|Canh này hơi mặn, có phải cho nhiều muối quá không?|鹽 (muối) làm món ăn mặn.
A2|電影七點開始，我們六點半在門口＿吧。|見面|參加 畢業 出生|Phim bảy giờ bắt đầu, sáu rưỡi mình gặp nhau ở cửa nha.|Hẹn giờ và nơi chốn là để 見面.
A2|爸爸的生日快到了，我想送他一個＿。|禮物|機會 問題 辦法|Sắp đến sinh nhật ba, tôi muốn tặng ba một món quà.|生日 và 送 đi với 禮物.
A2|公司八點上班，他每天都很＿，從來沒遲到過。|準時|隨便 特別 簡單|Công ty tám giờ vào làm, ngày nào anh ấy cũng đúng giờ, chưa từng đến trễ.|沒遲到過 nghĩa là luôn đúng giờ.
A2|我的手機沒＿了，可以借我充電器嗎？|電|錢 網路 聲音|Điện thoại tôi hết pin, cho tôi mượn sạc được không?|充電器 (cục sạc) cho biết máy hết pin.
A2|天氣變冷了，出門要多＿一件外套。|穿|戴 洗 蓋|Trời trở lạnh, ra ngoài nhớ mặc thêm áo khoác.|Áo quần dùng 穿; nón, kính dùng 戴.
A2|這次考試比上次＿，大家都考得很好。|簡單|認真 難過 複雜|Bài thi lần này dễ hơn lần trước, ai cũng làm tốt.|都考得很好 cho biết đề dễ.
A2|服務生，我們吃完了，請幫我們＿。|結帳|點菜 排隊 訂位|Anh ơi, chúng tôi ăn xong rồi, tính tiền giúp.|吃完了 thì tính tiền.
A2|圖書館裡請＿，不要大聲說話。|安靜|熱鬧 乾淨 方便|Trong thư viện xin giữ yên lặng, đừng nói to.|不要大聲說話 = 安靜.
A2|我＿下個月去日本旅行，機票已經買好了。|打算|忘記 放棄 討厭|Tôi định tháng sau đi Nhật, vé máy bay mua rồi.|機票已經買好: đã có kế hoạch.
A2|這家店的東西又好又便宜，＿每天都有很多人排隊。|難怪|可惜 雖然 千萬|Đồ quán này vừa ngon vừa rẻ, thảo nào ngày nào cũng đông người xếp hàng.|Vế đầu là lý do, vế sau là điều giờ mới hiểu ra.
A2|這家咖啡店的＿很好，我常常來這裡看書。|環境|身體 成績 禮貌|Không gian quán cà phê này rất tốt, tôi hay đến đây đọc sách.|Nói về nơi chốn: 環境.
A2|小孩子還小，不能＿他一個人在家。|讓|被 把 跟|Bé còn nhỏ, không thể để bé ở nhà một mình.|讓 + người + động từ: để cho ai làm gì.
A2|你的中文說得真＿，學了多久？|流利|方便 新鮮 安全|Bạn nói tiếng Trung trôi chảy thật, học bao lâu rồi?|說得流利: nói trôi chảy.
A2|這些水果很＿，是今天早上才送來的。|新鮮|流利 年輕 熱心|Trái cây này rất tươi, sáng nay mới giao tới.|今天早上才送來 nên còn tươi.
A2|我的錢不＿，可以借我一百塊嗎？|夠|少 久 近|Tôi không đủ tiền, cho tôi mượn một trăm được không?|Phải mượn thêm vì không đủ.
A2|下課以後，我們一起去＿籃球吧。|打|踢 跑 騎|Tan học mình cùng đi chơi bóng rổ nha.|打籃球, nhưng 踢足球.
A2|姐姐明年要＿婚了，我們都很高興。|結|開 做 買|Sang năm chị tôi kết hôn, cả nhà đều vui.|結婚: kết hôn.
A2|請問，這個字是什麼＿？|意思|興趣 習慣 辦法|Cho hỏi chữ này nghĩa là gì?|什麼意思: nghĩa là gì.
A2|我對台灣歷史很有＿，常常去博物館。|興趣|意思 經驗 機會|Tôi rất hứng thú với lịch sử Đài Loan, hay đi bảo tàng.|對…有興趣: hứng thú với…
A2|他＿了一個小時的公車，才到學校。|坐|開 騎 走|Anh ấy ngồi xe buýt một tiếng mới tới trường.|坐公車. 騎 dùng cho xe đạp, xe máy.
A2|電影票賣＿了，我們只好看下一場。|完|好 懂 見|Vé phim bán hết rồi, mình đành xem suất sau.|賣完: bán hết.
A2|外面太＿了，我聽不到你說話。|吵|亮 乾淨 冷|Ngoài kia ồn quá, tôi không nghe thấy bạn nói.|聽不到 vì ồn.
A2|這條褲子有點長，可以幫我改＿一點嗎？|短|高 慢 輕|Quần này hơi dài, sửa ngắn lại một chút giúp tôi được không?|Dài thì sửa cho ngắn.
A2|他今天心情不好，你去＿他聊聊天吧。|跟|被 比 把|Hôm nay anh ấy không vui, bạn qua nói chuyện với anh ấy đi.|跟 + người + 聊天.
A2|搭飛機要帶＿，別忘了。|護照|菜單 地圖 鑰匙|Đi máy bay phải mang hộ chiếu, đừng quên.|Giấy tờ bắt buộc khi bay là 護照.
A2|我＿好了作業，現在可以出去玩了。|寫|聽 洗 穿|Tôi làm xong bài tập rồi, giờ đi chơi được.|寫作業: làm bài tập.
B1|各位旅客請注意，開往高雄的列車＿五分鐘。|誤點|準時 超速 塞車|Hành khách chú ý, chuyến tàu đi Cao Hùng trễ năm phút.|Tàu, máy bay trễ giờ dùng 誤點.
B1|這件事很重要，你要＿考慮一下再決定。|仔細|順便 偶爾 剛好|Việc này quan trọng, bạn phải cân nhắc kỹ rồi hãy quyết.|仔細考慮: cân nhắc kỹ.
B1|去郵局的時候，＿幫我寄這封信，好嗎？|順便|故意 仔細 難得|Khi đi bưu điện, tiện thể gửi giúp tôi lá thư này nha?|Đã đi sẵn rồi, làm thêm một việc là 順便.
B1|他不是＿弄壞的，你別生氣了。|故意|順便 親自 互相|Cậu ấy không cố ý làm hỏng đâu, bạn đừng giận nữa.|不是故意的: không cố ý.
B1|這兩個牌子的品質＿，但是價錢差很多。|差不多|不得了 來不及 不一定|Chất lượng hai hãng này ngang nhau nhưng giá chênh nhiều.|但是…差很多 nên vế trước phải là gần giống nhau.
B1|天氣＿變冷了，出門記得多穿一點。|突然|互相 親自 至少|Trời đột nhiên trở lạnh, ra ngoài nhớ mặc thêm.|Thời tiết đổi bất ngờ dùng 突然.
B1|老闆＿我加班，我沒辦法跟你們去吃飯了。|要求|拒絕 答應 懷疑|Sếp yêu cầu tôi tăng ca, tôi không đi ăn với các bạn được.|Kết quả là không đi được, vậy sếp bắt ở lại.
B1|他的＿很豐富，做這個工作最合適。|經驗|習慣 方法 環境|Anh ấy nhiều kinh nghiệm, hợp với việc này nhất.|經驗豐富 là cụm cố định.
B1|你的＿真好，三年前的事還記得。|記憶力|想像力 注意力 影響力|Trí nhớ của bạn tốt thật, chuyện ba năm trước còn nhớ.|還記得 nói về trí nhớ.
B1|這張桌子的＿太大，房間放不下。|尺寸|顏色 價格 重量|Kích thước cái bàn này lớn quá, phòng không đặt vừa.|放不下 là do to, tức là kích thước.
B1|這個月房租和水電費＿一萬二。|一共|一直 一定 一樣|Tháng này tiền nhà và điện nước tổng cộng mười hai ngàn.|Cộng nhiều khoản lại dùng 一共.
B1|因為颱風的＿，今天的飛機都取消了。|影響|經驗 印象 機會|Do ảnh hưởng của bão, hôm nay các chuyến bay đều hủy.|因為…的影響: do ảnh hưởng của…
B1|第一次見面，他就給我留下很深的＿。|印象|影響 現象 想像|Ngay lần đầu gặp, anh ấy đã để lại ấn tượng sâu sắc.|留下印象: để lại ấn tượng.
B1|我們應該養成隨手關燈的好＿。|習慣|經驗 條件 規定|Chúng ta nên tập thói quen tiện tay tắt đèn.|養成 + 習慣.
B1|網路上的消息不一定是真的，不要隨便＿。|相信|拒絕 反對 同情|Tin trên mạng chưa chắc đã thật, đừng tin bừa.|不一定是真的 nên đừng vội tin.
B1|爬山的時候要小心，＿不要一個人走太遠。|千萬|到底 幾乎 恐怕|Leo núi phải cẩn thận, tuyệt đối đừng một mình đi quá xa.|千萬不要: tuyệt đối đừng.
B1|他昨天答應要來，＿到現在還沒出現。|結果|因此 另外 總之|Hôm qua anh ấy hứa sẽ đến, rốt cuộc tới giờ vẫn chưa thấy đâu.|Việc xảy ra khác điều đã hứa: 結果.
B1|你＿想吃什麼？我們已經討論半個小時了。|到底|果然 幾乎 終於|Rốt cuộc bạn muốn ăn gì? Mình bàn nửa tiếng rồi.|Hỏi dồn, sốt ruột dùng 到底.
B1|今天路上塞車，我＿趕不上火車。|差點|難怪 千萬 順便|Hôm nay kẹt xe, suýt nữa tôi không kịp tàu.|差點 + việc xấu: suýt xảy ra nhưng chưa.
B1|考試的時候太＿，會的題目也寫錯了。|緊張|熱情 安全 豐富|Lúc thi căng thẳng quá, câu biết làm cũng viết sai.|Câu biết làm mà vẫn sai là vì hồi hộp.
B1|這家店可以用手機＿，不用帶現金。|付款|存錢 換錢 賺錢|Tiệm này trả tiền bằng điện thoại được, không cần mang tiền mặt.|不用帶現金 nói về cách trả tiền.
B1|他說明天會來參加，＿他改變主意。|除非|既然 不但 否則|Anh ấy nói mai sẽ tham gia, trừ khi đổi ý.|Nêu điều kiện ngoại lệ dùng 除非.
B1|垃圾要先＿再丟，塑膠瓶和紙不能放在一起。|分類|收集 浪費 減少|Rác phải phân loại rồi mới vứt, chai nhựa và giấy không để chung.|不能放在一起 = phải chia loại.
B1|為了＿環境，我買東西都自己帶袋子。|保護|保證 保留 保險|Để bảo vệ môi trường, tôi mua đồ đều tự mang túi.|保護環境. Bốn từ đều có 保, nhìn chữ thứ hai.
B1|這個工作需要＿，急也沒有用。|耐心|信心 好奇 熱心|Việc này cần kiên nhẫn, vội cũng vô ích.|急也沒有用 gợi ý sự kiên nhẫn.
B1|你別難過，失敗了可以＿再來。|重新|重要 從前 順便|Bạn đừng buồn, thất bại rồi có thể làm lại từ đầu.|重新再來: làm lại từ đầu.
B1|電腦突然壞了，我的報告還沒＿，全都不見了。|儲存|打開 修理 下載|Máy tính đột nhiên hỏng, báo cáo chưa lưu nên mất hết.|全都不見了 vì chưa lưu.
B1|只剩下兩張票了，要買的話＿快一點。|得|會 能 敢|Chỉ còn hai vé, muốn mua thì phải nhanh lên.|得 (děi) = phải.
B1|新來的同事很＿，常常主動幫大家的忙。|熱心|小心 傷心 擔心|Đồng nghiệp mới rất nhiệt tình, hay chủ động giúp mọi người.|主動幫忙 là nhiệt tình giúp đỡ.
B1|他們兩個人的＿完全不同，一個愛說話，一個很安靜。|個性|身材 年紀 成績|Tính cách hai người hoàn toàn khác nhau, một người thích nói, một người trầm.|愛說話, 安靜 đều là tính cách.
B1|我們公司＿會說越南語的人，你要不要來試試？|需要|禁止 避免 減少|Công ty tôi cần người biết tiếng Việt, bạn có muốn thử không?|Mời người ta thử việc vì đang cần.
B1|房東說下個月房租要＿一千塊。|漲|長 提 搬|Chủ nhà nói tháng sau tiền nhà tăng một ngàn.|Giá cả tăng dùng 漲.
B1|機票太貴了，我們＿坐高鐵吧。|還是|或者 可是 只有|Vé máy bay mắc quá, hay là mình đi tàu cao tốc đi.|還是…吧: gợi ý phương án tốt hơn.
B1|這部電影很感人，我看到最後＿哭了。|忍不住|來不及 捨不得 差不多|Phim này cảm động, xem đến cuối tôi không kìm được mà khóc.|感人 nên không nhịn được nước mắt.
B1|他在台灣住了十年，已經＿這裡的生活了。|適應|合適 反應 舒適|Anh ấy sống ở Đài Loan mười năm, đã quen với cuộc sống ở đây.|適應 + 生活, 環境. 合適, 舒適 là tính từ, không mang tân ngữ.
B1|請把姓名和電話＿在這張表上。|填|貼 畫 印|Xin điền họ tên và số điện thoại vào tờ này.|填表: điền vào tờ khai.
B1|颱風天＿出門，在家比較安全。|避免|需要 適合 願意|Ngày bão tránh ra ngoài, ở nhà an toàn hơn.|在家比較安全 nên tránh ra ngoài.
B1|他＿自己做錯了，向大家道歉。|承認|否認 拒絕 保證|Anh ấy thừa nhận mình làm sai, xin lỗi mọi người.|Đã 道歉 tức là nhận lỗi.
B1|店員的＿很差，我以後不會再去了。|態度|程度 速度 溫度|Thái độ nhân viên tệ, sau này tôi không đến nữa.|態度很差: thái độ tệ. 速度 thì nói 快, 慢.
B1|這個問題我也不清楚，你最好＿問老師。|直接|互相 剛剛 終於|Chuyện này tôi cũng không rõ, tốt nhất bạn hỏi thẳng thầy cô.|Hỏi thẳng người biết: 直接問.
B1|這條路太窄了，大車沒辦法＿。|通過|通常 通知 溝通|Đường này hẹp quá, xe to không qua được.|沒辦法通過: không đi lọt qua được.
B1|她很有語言＿，三個月就會說日文了。|天分|天氣 天空 天然|Cô ấy có năng khiếu ngôn ngữ, ba tháng đã nói được tiếng Nhật.|有天分: có năng khiếu.
B1|謝謝大家的幫忙，活動才能＿結束。|順利|故意 難怪 差點|Cảm ơn mọi người giúp đỡ, hoạt động mới kết thúc suôn sẻ.|順利 + động từ: suôn sẻ.
B1|吃太多甜的東西對身體沒有＿。|好處|好奇 好事 好心|Ăn quá nhiều đồ ngọt không có lợi cho sức khỏe.|對…有好處: có lợi cho…
B1|我想退掉這件衣服，這是我的＿。|收據|證書 名片 日記|Tôi muốn trả lại cái áo này, đây là hóa đơn của tôi.|Trả hàng thì cần 收據.
B1|他的手機一直＿，可能在開會。|沒人接|沒人說 沒人買 沒人坐|Điện thoại anh ấy mãi không ai nghe, chắc đang họp.|接電話: nghe điện thoại.
B1|雖然比賽輸了，但是我們已經＿了。|盡力|努力 吃力 省力|Tuy thua trận, nhưng chúng tôi đã cố hết sức.|已經盡力了: đã làm hết sức mình.
B1|爸爸退休以後，＿都在種花。|整天|有天 改天 前天|Từ khi nghỉ hưu, ba trồng hoa cả ngày.|都 cho biết suốt cả ngày.
B1|你最近看起來很累，工作＿很大嗎？|壓力|能力 努力 權力|Dạo này trông bạn mệt, công việc áp lực lắm à?|壓力很大: áp lực lớn.
B1|這兩件事沒有＿，你不要放在一起說。|關係|關心 關門 有關|Hai việc này không liên quan, bạn đừng nói gộp.|沒有關係: không có liên quan.
B1|我＿記得把鑰匙放在桌上，怎麼不見了？|明明|漸漸 往往 常常|Tôi nhớ rõ ràng để chìa khóa trên bàn, sao lại biến mất?|明明 + sự thật, vế sau trái ngược.
B1|剛來台灣的時候，我＿很多事都不懂。|對|把 被 向|Lúc mới đến Đài Loan, nhiều chuyện tôi không hiểu.|對…不懂: không hiểu về…
B1|這家公司的薪水不錯，＿離我家太遠了。|可惜|難得 幸好 怪不得|Lương công ty này khá, tiếc là xa nhà tôi quá.|Khen rồi nêu điều đáng tiếc.
B1|＿你提醒我，不然我就忘了開會。|幸虧|可惜 即使 除非|May mà bạn nhắc, không thì tôi quên họp rồi.|幸虧…，不然…: may mà…, không thì…
B1|他一＿下來就開始抱怨天氣太熱。|坐|想 記 吃|Anh ấy vừa ngồi xuống đã bắt đầu than trời nóng.|坐下來: ngồi xuống.
B1|這道菜的做法很簡單，連我＿會。|都|才 就 還|Cách làm món này dễ, đến tôi còn biết.|連…都…: đến cả… cũng…
B1|晚上別喝咖啡，＿會睡不著。|不然|當然 雖然 既然|Buổi tối đừng uống cà phê, không thì sẽ mất ngủ.|不然: nếu không thì.
B1|你先把問題＿清楚，再去找經理。|弄|讓 使 被|Bạn làm rõ vấn đề trước rồi hãy tìm quản lý.|弄清楚: làm cho rõ.
B2|隨著科技進步，手機的價格＿下降。|逐漸|偏偏 反覆 親自|Cùng với tiến bộ công nghệ, giá điện thoại dần dần giảm.|隨著… chỉ thay đổi từng chút: 逐漸.
B2|這次活動得到許多企業的＿，才能順利舉行。|支持|維持 堅持 保持|Hoạt động lần này được nhiều doanh nghiệp ủng hộ nên mới diễn ra suôn sẻ.|得到…的支持: được ủng hộ.
B2|這項新政策引起了民眾的＿討論。|熱烈|熱門 熱心 熱鬧|Chính sách mới gây ra thảo luận sôi nổi trong dân chúng.|熱烈討論: thảo luận sôi nổi.
B2|醫生提醒，長期睡眠不足會對健康＿嚴重的影響。|造成|製造 達成 完成|Bác sĩ nhắc: thiếu ngủ lâu ngày gây ảnh hưởng nghiêm trọng tới sức khỏe.|造成 + kết quả xấu (影響, 傷害).
B2|政府計畫明年＿新的交通規定。|實施|實現 實驗 實習|Chính phủ dự định năm sau áp dụng quy định giao thông mới.|實施 + 規定, 政策. 實現 + 夢想.
B2|他努力了十年，終於＿了當醫生的夢想。|實現|實施 表現 發現|Anh ấy nỗ lực mười năm, cuối cùng thực hiện được ước mơ làm bác sĩ.|實現夢想: thực hiện ước mơ.
B2|消費者可以在七天內＿退貨申請。|提出|提高 提醒 提前|Người tiêu dùng có thể nộp yêu cầu trả hàng trong bảy ngày.|提出申請: nộp đơn, đưa yêu cầu.
B2|兩家公司經過討論，終於＿了共識。|達成|到達 造成 變成|Sau khi bàn bạc, hai công ty cuối cùng đạt được đồng thuận.|達成共識 là cụm cố định.
B2|為了＿意外發生，工人都要戴安全帽。|防止|禁止 停止 廢止|Để ngăn tai nạn xảy ra, công nhân đều phải đội nón bảo hộ.|防止 + việc xấu chưa xảy ra.
B2|這座橋的設計很有特色，＿了不少遊客前來拍照。|吸引|吸收 引起 吸取|Cây cầu thiết kế độc đáo, thu hút nhiều du khách tới chụp ảnh.|吸引 + người + 前來.
B2|研究＿，每天走路三十分鐘對心臟很好。|顯示|表演 展示 顯然|Nghiên cứu cho thấy đi bộ ba mươi phút mỗi ngày tốt cho tim.|研究顯示: nghiên cứu cho thấy.
B2|員工對新制度有不少意見，公司正在＿解決。|設法|難免 彷彿 未必|Nhân viên có nhiều ý kiến về chế độ mới, công ty đang tìm cách giải quyết.|設法 + động từ: tìm cách làm gì.
B2|這次地震＿有三百多棟房屋受損。|估計|計算 預防 評論|Trận động đất này ước tính có hơn ba trăm căn nhà hư hại.|三百多 là con số ước chừng.
B2|外食族＿蔬菜吃得不夠。|普遍|偶然 暫時 親自|Người hay ăn ngoài phần lớn ăn không đủ rau.|Nói tình trạng chung của cả nhóm: 普遍.
B2|他說的話前後＿，讓人很難相信。|矛盾|一致 平衡 配合|Lời anh ta nói trước sau mâu thuẫn, khó mà tin được.|很難相信 vì trước sau không khớp.
B2|他願意＿這次失敗的責任。|承擔|繼承 接待 擁有|Anh ấy sẵn sàng gánh trách nhiệm về thất bại lần này.|承擔責任: gánh trách nhiệm.
B2|合約上有任何問題，請在＿之前提出來。|簽名|簽證 命名 發明|Hợp đồng có vấn đề gì, xin nêu ra trước khi ký tên.|合約 thì phải 簽名.
B2|近年來外送服務＿發展，改變了大家的飲食習慣。|迅速|匆忙 急忙 趕緊|Những năm gần đây dịch vụ giao đồ ăn phát triển nhanh, làm đổi thói quen ăn uống.|迅速發展. 匆忙, 急忙, 趕緊 chỉ nói về người đang vội.
B2|警方＿民眾，不要隨便點開陌生的簡訊。|呼籲|稱讚 抱怨 邀請|Cảnh sát kêu gọi người dân đừng tùy tiện mở tin nhắn lạ.|Cơ quan nhắc dân chúng làm gì: 呼籲.
B2|這家老店＿傳統的做法，味道五十年都沒變。|保留|保險 保證 保養|Tiệm lâu đời này giữ cách làm truyền thống, năm mươi năm vị không đổi.|都沒變 vì vẫn giữ cách cũ.
B2|經濟不景氣，許多工廠＿關門。|紛紛|彷彿 親自 未免|Kinh tế khó khăn, nhiều nhà máy lần lượt đóng cửa.|許多 + 紛紛: nhiều nơi nối nhau làm.
B2|新手開車上路，＿會緊張。|難免|未免 避免 以免|Người mới lái xe ra đường khó tránh khỏi căng thẳng.|難免會: khó tránh, chuyện bình thường.
B2|這份報告的內容很完整，＿缺少最新的數字。|只是|甚至 因此 否則|Báo cáo này nội dung đầy đủ, chỉ là thiếu số liệu mới nhất.|Khen rồi nêu một điểm nhỏ chưa đạt: 只是.
B2|你最好先了解當地的文化，以免＿不必要的誤會。|產生|生產 出產 製作|Bạn nên tìm hiểu văn hóa địa phương trước, kẻo nảy sinh hiểu lầm không đáng có.|產生誤會. 生產, 出產 dùng cho hàng hóa.
B2|他在會議中＿了自己的看法，大家都很佩服。|表達|到達 表演 傳送|Trong cuộc họp anh ấy bày tỏ quan điểm, ai cũng nể.|表達看法: bày tỏ quan điểm.
B2|這款冷氣比舊機型＿三成的電。|節省|缺乏 保存 減輕|Mẫu máy lạnh này tiết kiệm ba mươi phần trăm điện so với mẫu cũ.|節省 + 電, 時間, 金錢.
B2|偏遠地區醫療資源＿，看病很不方便。|缺乏|充足 豐富 普及|Vùng xa thiếu nguồn lực y tế, khám bệnh rất bất tiện.|很不方便 là hậu quả của thiếu thốn.
B2|這項調查的＿是十八歲到三十歲的年輕人。|對象|對方 現象 印象|Đối tượng của khảo sát là người trẻ từ 18 đến 30 tuổi.|調查對象: người được khảo sát.
B2|由於天氣＿，今天所有的船班都停開。|惡劣|優秀 貧窮 嚴格|Do thời tiết xấu, hôm nay mọi chuyến tàu thủy đều ngừng.|天氣惡劣: thời tiết rất xấu.
B2|專家＿，未來十年電動車會越來越普及。|預測|預防 預約 預習|Chuyên gia dự đoán mười năm tới xe điện sẽ ngày càng phổ biến.|未來 và 會: nói trước điều sắp xảy ra.
B2|因為訂單增加，工廠打算＿五十名員工。|僱用|使用 利用 引用|Vì đơn hàng tăng, nhà máy định thuê năm mươi nhân viên.|僱用 + 員工.
B2|學生可以＿自己的興趣選擇社團。|依照|由於 關於 至於|Học sinh có thể chọn câu lạc bộ theo sở thích.|依照 = căn cứ theo.
B2|這個地區的房價一直＿不下，年輕人買不起房子。|居高|升高 提高 高漲|Giá nhà khu này cứ cao mãi không xuống, người trẻ không mua nổi.|居高不下 là cụm cố định.
B2|會議的時間改了，我已經用電子郵件＿大家了。|通知|通過 通常 溝通|Giờ họp đã đổi, tôi đã báo mọi người qua email.|通知 + người. 溝通 phải nói 跟…溝通.
B2|有些藥不能和牛奶一起吃，否則會＿藥效。|降低|下降 縮短 退步|Một số thuốc không uống cùng sữa được, nếu không sẽ giảm tác dụng.|降低 mang tân ngữ; 下降 thì không.
B2|面對壓力，每個人＿的方式都不一樣。|應付|支付 答應 供應|Đối mặt với áp lực, cách ứng phó của mỗi người mỗi khác.|應付壓力: ứng phó với áp lực.
B2|這個品牌一向＿品質，價格自然比較高。|重視|忽視 歧視 輕視|Thương hiệu này trước nay coi trọng chất lượng, giá tất nhiên cao hơn.|Giá cao vì chú trọng chất lượng.
B2|吸菸不但傷害自己，也會＿身邊的人。|影響|印象 影印 反映|Hút thuốc không chỉ hại mình mà còn ảnh hưởng người xung quanh.|影響 là động từ, mang tân ngữ được.
B2|這兩項產品功能相同，＿在於價格。|差別|特別 個別 級別|Hai sản phẩm này chức năng như nhau, khác biệt nằm ở giá.|差別在於…: khác nhau ở chỗ…
B2|經過三個月的治療，他的身體已經＿健康了。|恢復|反覆 回答 修理|Sau ba tháng điều trị, cơ thể anh ấy đã hồi phục.|恢復健康: khỏe lại.
B2|他對這份工作充滿＿，每天都第一個到公司。|熱忱|熱鬧 熱門 熱量|Anh ấy đầy nhiệt huyết với công việc, ngày nào cũng đến công ty đầu tiên.|充滿熱忱: đầy nhiệt huyết.
B2|這項規定從下個月開始＿，違者罰款。|生效|失效 效果 效率|Quy định này có hiệu lực từ tháng sau, ai vi phạm bị phạt.|開始生效: bắt đầu có hiệu lực.
B2|飯店的服務很周到，讓我們有賓至如歸的＿。|感受|感染 感冒 感謝|Khách sạn phục vụ chu đáo, khiến chúng tôi có cảm giác như ở nhà.|讓人有…的感受: cho người ta cảm giác…
B2|這次比賽的＿相當激烈，選手的實力都很強。|競爭|競選 戰爭 爭吵|Cuộc thi lần này cạnh tranh gay gắt, tuyển thủ nào cũng mạnh.|競爭激烈: cạnh tranh gay gắt.
B2|媒體應該＿報導事實，不能加入個人的想像。|客觀|主觀 樂觀 悲觀|Truyền thông phải đưa sự thật khách quan, không được thêm tưởng tượng cá nhân.|不能加入個人的想像 = khách quan.
B2|為了配合演出，請各位將手機＿靜音。|調成|組成 完成 贊成|Để buổi diễn được trọn vẹn, xin quý vị chuyển điện thoại sang chế độ im lặng.|調成靜音: chỉnh sang chế độ im lặng.
B2|垃圾處理不當，＿了附近的河水。|污染|傳染 感染 感動|Rác xử lý không đúng cách đã làm ô nhiễm nước sông gần đó.|污染 + nước, không khí; 傳染 + bệnh.
B2|這位作家的小說曾經被＿成電影。|改編|改善 改進 改正|Tiểu thuyết của nhà văn này từng được chuyển thể thành phim.|小說改編成電影: chuyển thể thành phim.
B2|雙方的意見有很大的＿，一時無法決定。|分歧|分配 分享 分析|Ý kiến hai bên khác biệt lớn, nhất thời chưa quyết được.|意見分歧: bất đồng ý kiến.
B2|這種藥有副作用，請＿醫生的指示服用。|遵照|參照 對照 護照|Thuốc này có tác dụng phụ, xin uống theo chỉ dẫn của bác sĩ.|遵照指示: làm theo chỉ dẫn.
B2|捐款人不願意＿自己的姓名。|公開|公平 公認 公共|Người quyên tiền không muốn công khai tên mình.|公開姓名: công khai tên.
B2|他從小在國外長大，＿中文說得很流利。|不過|因而 以便 以免|Anh ấy lớn lên ở nước ngoài từ nhỏ, nhưng nói tiếng Trung rất trôi chảy.|Hai vế trái ngược nhau nên dùng 不過.
B2|我們應該把時間＿在重要的事情上。|花|用完 付 買|Chúng ta nên dành thời gian cho việc quan trọng.|把時間花在…上: dành thời gian vào…
B2|這家餐廳因為食品安全問題，被＿停業一個月。|勒令|命名 下令 口令|Nhà hàng này vì vấn đề an toàn thực phẩm mà bị buộc đóng cửa một tháng.|被勒令停業: bị buộc ngừng kinh doanh.
B2|公司每年都會＿員工健康檢查。|安排|排列 排除 排隊|Công ty mỗi năm đều sắp xếp cho nhân viên khám sức khỏe.|安排 + hoạt động: sắp xếp.
B2|新產品上市以後，＿比預期的還要好。|反應|反對 反抗 反省|Sau khi sản phẩm mới ra mắt, phản hồi còn tốt hơn mong đợi.|市場反應很好: phản hồi tốt.
C1|這項技術仍在起步階段，離＿還有一段距離。|普及|涉及 顧及 波及|Công nghệ này còn ở bước đầu, còn lâu mới phổ biến.|起步階段 đối lại với 普及 (phổ biến rộng).
C1|他的演講內容＿，聽眾很快就抓到重點。|簡潔|冗長 含糊 模糊|Bài diễn thuyết của anh ấy ngắn gọn, người nghe nắm ý chính rất nhanh.|很快抓到重點 vì ngắn gọn.
C1|雙方各讓一步，糾紛總算＿了。|化解|分解 瓦解 誤解|Hai bên mỗi bên nhường một bước, tranh chấp cuối cùng được hóa giải.|化解糾紛: hóa giải tranh chấp.
C1|記者＿調查，終於揭開了事件的真相。|深入|深刻 深厚 深遠|Phóng viên điều tra sâu, cuối cùng vén màn sự thật.|深入 đứng trước động từ; 深刻 đi với 印象.
C1|教育的影響十分＿，不能只看眼前的成績。|深遠|遙遠 漫長 永久|Ảnh hưởng của giáo dục rất sâu xa, không thể chỉ nhìn thành tích trước mắt.|影響深遠 là cụm cố định.
C1|公司的營運狀況不佳，只好＿人事成本。|縮減|縮短 萎縮 濃縮|Công ty hoạt động kém, đành cắt giảm chi phí nhân sự.|縮減 + 成本, 預算; 縮短 + 時間, 距離.
C1|這則報導未經＿就刊登，引起了很大的爭議。|查證|保證 簽證 憑證|Bài báo này đăng khi chưa kiểm chứng, gây tranh cãi lớn.|報導 cần được 查證 trước khi đăng.
C1|受到全球景氣低迷的＿，出口大幅衰退。|衝擊|攻擊 目擊 反擊|Chịu tác động của suy thoái toàn cầu, xuất khẩu giảm mạnh.|受到…的衝擊: chịu cú sốc từ…
C1|他處事＿，從不輕易下結論。|謹慎|草率 衝動 倉促|Anh ấy làm việc thận trọng, không bao giờ vội kết luận.|從不輕易 = thận trọng.
C1|歷經三年的＿，這棟古蹟終於重新開放。|修復|修養 進修 修正|Sau ba năm phục dựng, di tích này cuối cùng mở cửa trở lại.|古蹟 thì 修復; 修正 dùng cho văn bản, sai sót.
C1|政府應＿民間力量，共同推動長期照護。|結合|混合 適合 符合|Chính phủ nên kết hợp sức mạnh dân gian, cùng thúc đẩy chăm sóc dài hạn.|共同 gợi ý kết hợp hai bên.
C1|網路購物糾紛＿增加，消費者應保留交易紀錄。|日益|日常 終日 往日|Tranh chấp mua hàng trên mạng ngày càng nhiều, người tiêu dùng nên lưu lại lịch sử giao dịch.|日益 + 增加: ngày một tăng.
C2|面對媒體追問，他始終＿其詞，不肯正面回答。|閃爍|動搖 飄動 閃電|Bị báo chí hỏi dồn, ông ta cứ nói quanh co, không chịu trả lời thẳng.|閃爍其詞: nói lảng, không rõ ràng.
C2|這項工程＿多年，至今仍未完工。|延宕|延伸 延攬 蔓延|Công trình này trì hoãn nhiều năm, đến nay vẫn chưa xong.|仍未完工 cho biết bị chậm trễ.
C2|他的論點缺乏證據，根本＿一擊。|不堪|不容 不禁 不惜|Luận điểm của anh ta thiếu chứng cứ, chạm nhẹ là đổ.|不堪一擊 là cụm cố định.
C2|兩國的關係因關稅問題而日趨＿。|惡化|美化 消化 淨化|Quan hệ hai nước vì thuế quan mà ngày càng xấu đi.|關係 + 惡化: quan hệ xấu đi.
C2|新任執行長上任後＿改革，成效卓著。|銳意|隨意 任意 無意|Tổng giám đốc mới nhậm chức quyết tâm cải cách, hiệu quả rõ rệt.|銳意改革: quyết tâm cải cách.
C2|這份契約的條文過於＿，容易產生法律爭議。|籠統|傳統 系統 統一|Điều khoản hợp đồng này quá chung chung, dễ gây tranh chấp pháp lý.|Dễ tranh chấp vì viết không cụ thể.
C2|他在書法上的＿，並非一朝一夕養成的。|造詣|造型 創造 建造|Trình độ thư pháp của ông không phải ngày một ngày hai mà có.|在…上的造詣: trình độ về nghệ thuật, học thuật.
C2|專家認為，此說法純屬＿，並無科學根據。|臆測|偵測 檢測 觀測|Chuyên gia cho rằng cách nói này chỉ là phỏng đoán, không có căn cứ khoa học.|並無根據 = đoán mò.
C2|災後重建工作＿，居民期盼早日返家。|刻不容緩|不了了之 徒勞無功 可有可無|Việc tái thiết sau thiên tai không thể chậm trễ, người dân mong sớm về nhà.|期盼早日返家 cho thấy việc rất gấp.
C2|他為人低調，從不＿自己的成就。|炫耀|照耀 閃耀 榮耀|Anh ấy sống kín đáo, không bao giờ khoe thành tựu.|低調 trái với 炫耀.
C2+|經過一番努力，他的作品終於＿，在眾多參賽者中獲得首獎。|脫穎而出|半途而廢 名落孫山 一蹶不振|Sau bao nỗ lực, tác phẩm của anh ấy nổi bật lên, giành giải nhất giữa rất nhiều thí sinh.|獲得首獎 nghĩa là vượt lên trên người khác.
C2+|這兩種理論看似無關，其實＿。|息息相關|毫不相干 南轅北轍 格格不入|Hai lý thuyết này trông không liên quan, thật ra gắn bó mật thiết.|看似無關，其實… cần ý ngược lại.
C2+|投資前應詳加評估，切勿＿。|人云亦云|未雨綢繆 精打細算 三思而行|Trước khi đầu tư nên đánh giá kỹ, chớ nghe theo người ta.|切勿 (chớ) + điều không nên làm.
C2+|他對古典文學＿，談起來頭頭是道。|瞭若指掌|一竅不通 一知半解 漠不關心|Ông ấy am hiểu văn học cổ điển như lòng bàn tay, nói đâu ra đó.|頭頭是道 vì hiểu rất rõ.
C2+|會議上大家＿，提出了許多寶貴的意見。|集思廣益|沉默寡言 各自為政 敷衍了事|Trong cuộc họp mọi người cùng góp ý, đưa ra nhiều ý kiến quý.|許多寶貴的意見 là kết quả của việc góp trí tuệ.
C2+|老師傅的手藝＿，令人嘆為觀止。|爐火純青|差強人意 乏善可陳 每況愈下|Tay nghề người thợ già đã tới mức điêu luyện, khiến người ta trầm trồ.|嘆為觀止 là khen hết lời. 差強人意 chỉ là tạm được.
C2+|防災要在平時就做好準備，正所謂「＿」。|未雨綢繆|亡羊補牢 臨渴掘井 守株待兔|Phòng thiên tai phải chuẩn bị từ lúc bình thường, đúng như câu "phòng bệnh hơn chữa bệnh".|平時就做好準備 = lo trước. 亡羊補牢 là sửa sau khi đã hỏng.
C2+|此事關係重大，不可＿。|等閒視之|深思熟慮 慎重其事 全力以赴|Việc này hệ trọng, không thể xem thường.|不可 + thái độ sai; ba lựa chọn kia đều là việc nên làm.
"""

PASS = """
# A1|a1-gioi-thieu|Tự giới thiệu
我叫阿明，是越南＿。我＿台灣學中文。我的學校很大，有很多外國學生。每天早上我八點＿課，中午跟同學一起＿飯。我很喜歡這裡。
Tôi tên A Minh, là người Việt Nam. Tôi học tiếng Trung ở Đài Loan. Trường tôi rất lớn, có nhiều học sinh nước ngoài. Mỗi sáng tám giờ tôi vào học, buổi trưa ăn cơm cùng bạn học. Tôi rất thích nơi này.
人|家 國 名|Tên nước + 人: người nước nào.
在|有 是 給|在 + nơi chốn + động từ: làm gì ở đâu.
上|坐 看 買|上課: vào học.
吃|喝 聽 開|吃飯: ăn cơm.

# A1|a1-di-cho|Đi chợ
今天是星期六，我和媽媽去市場＿水果。蘋果一＿十五塊，香蕉很＿，一斤二十塊。媽媽買了五個蘋果，＿七十五塊。
Hôm nay thứ bảy, tôi và mẹ đi chợ mua trái cây. Táo mười lăm đồng một trái, chuối rất rẻ, hai mươi đồng một cân. Mẹ mua năm trái táo, tổng cộng bảy mươi lăm đồng.
買|穿 寫 喝|Đi chợ để mua; câu sau có 媽媽買了.
個|本 張 杯|Đếm trái táo dùng 個.
便宜|高興 認真 年輕|Nói về giá: 一斤二十塊.
一共|一起 一樣 一定|5 × 15 = 75, là tổng số tiền.

# A1|a1-gia-dinh|Gia đình
我家有四個人：爸爸、媽媽、姐姐＿我。爸爸是醫生，在醫院＿。媽媽是老師，她教＿。姐姐今年二十＿，還是大學生。週末我們常常一起＿電影。
Nhà tôi có bốn người: ba, mẹ, chị gái và tôi. Ba là bác sĩ, làm việc ở bệnh viện. Mẹ là giáo viên, dạy tiếng Anh. Chị năm nay hai mươi tuổi, vẫn là sinh viên. Cuối tuần chúng tôi hay cùng nhau xem phim.
和|也 都 很|和 nối hai danh từ cuối của danh sách.
工作|睡覺 運動 旅行|Bác sĩ thì làm việc ở bệnh viện.
英文|醫生 電影 學校|教 + môn học.
歲|塊 點 本|今年 + số + 歲: nói tuổi.
看|聽 讀 玩|看電影: xem phim.

# A2|a2-tin-nhan|Tin nhắn
小美，對不起，我今天不能＿你去看電影了。我昨天晚上開始＿，頭很痛，醫生叫我在家＿兩天。電影票我已經買了，你可以＿妹妹一起去嗎？等我身體好了，再＿你吃飯！
Tiểu Mỹ, xin lỗi, hôm nay tôi không đi xem phim cùng bạn được. Tối qua tôi bắt đầu sốt, đầu rất đau, bác sĩ bảo tôi ở nhà nghỉ hai ngày. Vé tôi mua rồi, bạn rủ em gái đi cùng được không? Đợi tôi khỏe rồi sẽ mời bạn đi ăn!
陪|教 借 給|陪 + người + 去: đi cùng ai.
發燒|開會 上班 打工|頭很痛 và 醫生 cho biết bị bệnh.
休息|旅行 加班 練習|Bệnh thì ở nhà nghỉ.
找|離 被 比|找 + người + 一起去: rủ ai đi cùng.
請|問 教 借|請你吃飯: mời bạn ăn.

# A2|a2-nha-moi|Nhà mới
我上個月＿到新的房子。這裡＿捷運站很近，走路只要五分鐘。房間雖然不大，＿很乾淨。房東人很好，上次冷氣＿了，他馬上找人來修。我＿在這裡住兩年。
Tháng trước tôi chuyển đến nhà mới. Chỗ này gần ga tàu điện, đi bộ chỉ năm phút. Phòng tuy không lớn nhưng rất sạch. Chủ nhà tốt bụng, lần trước máy lạnh hỏng, ông tìm người đến sửa ngay. Tôi định ở đây hai năm.
搬|放 拿 帶|搬到 + nhà mới: chuyển nhà.
離|從 往 對|A 離 B 很近: A gần B.
但是|所以 因為 或者|雖然…但是.
壞|完 懂 到|找人來修 vì đã hỏng.
打算|忘記 聽說 害怕|Nói kế hoạch: định ở hai năm.

# A2|a2-thong-bao|Thông báo
各位同學：圖書館這個星期六要＿，所以不開門。星期天早上九點＿開放。想＿書的同學，請在星期五下午五點＿來。如果有問題，請＿電話給我們。謝謝！
Các bạn học sinh: thứ bảy này thư viện dọn vệ sinh nên không mở cửa. Chín giờ sáng chủ nhật bắt đầu mở lại. Bạn nào muốn mượn sách, xin đến trước năm giờ chiều thứ sáu. Nếu có thắc mắc, xin gọi điện cho chúng tôi. Cảm ơn!
打掃|出發 畢業 感冒|Lý do thư viện đóng cửa một ngày.
開始|結束 離開 參加|Mở cửa lại từ chín giờ: 開始開放.
借|教 穿 用|Đến thư viện để mượn sách.
以前|以外 旁邊 時候|Mốc giờ + 以前: trước lúc đó.
打|說 開 聽|打電話: gọi điện.

# A2|a2-cuu-phan|Nhật ký du lịch
上個週末，我跟朋友去九份玩。我們先坐火車，＿換公車，一共花了兩個小時。那天＿不好，一直下雨，可是風景還是很＿。我們在一家茶館喝茶，一邊聊天，一邊＿海。回家以前，我買了一些點心＿室友吃。
Cuối tuần trước tôi và bạn đi Cửu Phần chơi. Chúng tôi đi tàu trước, sau đó đổi xe buýt, mất hai tiếng tất cả. Hôm đó thời tiết xấu, mưa suốt, nhưng phong cảnh vẫn rất đẹp. Chúng tôi uống trà ở một quán, vừa trò chuyện vừa ngắm biển. Trước khi về, tôi mua ít bánh cho bạn cùng phòng ăn.
然後|因為 但是 或者|先…然後…: trước… rồi…
天氣|身體 房間 成績|一直下雨 nói về thời tiết.
漂亮|好吃 便宜 熱心|風景 + 漂亮.
看|聽 坐 找|看海: ngắm biển.
給|跟 對 從|買…給 + người + 吃: mua cho ai ăn.

# A2|a2-lam-them|Đi làm thêm
我在一家便利商店＿，每個星期工作三天。剛開始的時候，我的中文不好，常常聽不＿客人說的話，覺得很緊張。現在我已經＿了，也認識了很多新朋友。這個工作有一點＿，可是可以練習中文，我覺得很＿。
Tôi làm thêm ở một cửa hàng tiện lợi, mỗi tuần làm ba ngày. Lúc mới vào, tiếng Trung tôi kém, hay nghe không hiểu khách nói, thấy rất căng thẳng. Giờ tôi quen rồi, còn quen được nhiều bạn mới. Việc này hơi mệt, nhưng được luyện tiếng Trung, tôi thấy rất đáng.
打工|考試 上課 排隊|每個星期工作三天: làm thêm.
懂|飽 開 住|聽不懂: nghe không hiểu.
習慣|忘記 生氣 遲到|Lúc đầu 緊張, bây giờ đã quen.
累|餓 笨 矮|Khó khăn của công việc, đối lại với 可是.
值得|可惜 難過 隨便|Có ích (練習中文) nên thấy đáng.

# A2|a2-chi-duong|Chỉ đường
你要來我家嗎？很簡單！你坐捷運到台北車站，從三號出口＿來，然後一直往前走。看到銀行以後往左＿，我家就在郵局的＿。走路＿要十分鐘。如果你找不＿，就打電話給我。
Bạn sắp đến nhà tôi à? Dễ lắm! Bạn đi tàu điện tới ga Đài Bắc, ra cửa số ba rồi đi thẳng. Thấy ngân hàng thì quẹo trái, nhà tôi đối diện bưu điện. Đi bộ khoảng mười phút. Nếu không tìm thấy thì gọi cho tôi.
出|進 過 回|從…出口 + 出來.
轉|搬 換 拿|往左轉: quẹo trái.
對面|以前 時候 最後|Nơi chốn + 的 + vị trí.
大概|突然 從來 一樣|Ước chừng thời gian: 大概.
到|完 懂 會|找不到: tìm không thấy.

# B1|b1-bang-lai|Chuyện cá nhân
我來台灣三年了，上個月終於＿到機車駕照。第一次考試的時候，我太＿了，騎到一半就停下來，＿沒通過。朋友安慰我說：「別＿，多練習幾次就好。」後來我每天下班以後練習半個小時，第二次考試就很＿地通過了。現在我騎車上班，＿了很多時間。
Tôi đến Đài Loan ba năm rồi, tháng trước cuối cùng thi đậu bằng lái xe máy. Lần thi đầu tôi căng thẳng quá, chạy nửa chừng thì dừng, kết quả không đậu. Bạn an ủi: "Đừng nản, tập thêm vài lần là được." Sau đó ngày nào tan làm tôi cũng tập nửa tiếng, lần hai thì đậu suôn sẻ. Giờ tôi đi làm bằng xe máy, tiết kiệm được nhiều thời gian.
考|寫 讀 猜|考到駕照: thi được bằng lái.
緊張|安靜 無聊 驕傲|Đang chạy thì dừng lại vì hồi hộp.
結果|如果 雖然 除了|Nêu kết cục: 結果沒通過.
灰心|熱心 小心 關心|Lời an ủi sau khi thi rớt: đừng nản.
順利|禮貌 親切 隨便|順利通過: qua suôn sẻ.
節省|提高 浪費 打擾|節省時間: tiết kiệm thời gian.

# B1|b1-xin-nghi|Email
王經理您好：我是業務部的陳美玲。因為家裡有急事，我＿明天請一天假。明天上午的會議，我已經＿李先生替我參加，資料也都＿好了，放在他的桌上。如果有重要的事，您可以＿打手機給我。造成您的＿，非常抱歉。
Chào quản lý Vương: tôi là Trần Mỹ Linh, phòng kinh doanh. Vì nhà có việc gấp, tôi muốn xin nghỉ ngày mai. Cuộc họp sáng mai tôi đã nhờ anh Lý dự thay, tài liệu cũng chuẩn bị xong, để trên bàn anh ấy. Nếu có việc quan trọng, anh cứ gọi di động cho tôi bất cứ lúc nào. Rất xin lỗi vì gây bất tiện.
想|敢 該 肯|Xin phép lịch sự: 我想請假.
拜託|禁止 懷疑 拒絕|拜託 + người + 替我…: nhờ ai làm thay.
準備|參觀 習慣 恢復|準備好了: đã chuẩn bị xong.
隨時|同時 準時 暫時|隨時: bất cứ lúc nào.
不便|方便 順便 隨便|造成不便: gây bất tiện, câu xin lỗi thường gặp.

# B1|b1-thoi-tiet|Dự báo thời tiết
氣象局表示，今天晚上＿有一波冷空氣南下，北部的氣溫會＿到十二度左右。請大家出門時多帶一件外套，＿早晚溫差大，老人和小孩更要＿保暖。星期三以後天氣會慢慢＿，適合到戶外走走。
Cục khí tượng cho biết tối nay sẽ có một đợt không khí lạnh tràn xuống phía nam, nhiệt độ miền bắc giảm còn khoảng mười hai độ. Mọi người ra ngoài nhớ mang thêm áo khoác, đặc biệt sáng tối chênh lệch lớn, người già và trẻ nhỏ càng phải chú ý giữ ấm. Sau thứ tư thời tiết sẽ dần tốt lên, hợp để ra ngoài đi dạo.
將|剛 曾 才|將 = sẽ, hay dùng trong tin tức.
降|倒 退 躺|氣溫 + 降到: nhiệt độ giảm còn.
尤其|其實 其他 其次|Nhấn mạnh trường hợp cần chú ý hơn: 尤其.
注意|故意 滿意 同意|注意保暖: chú ý giữ ấm.
好轉|轉換 轉學 轉告|適合到戶外 vì trời tốt lên.

# B1|b1-quang-cao|Quảng cáo
新店開幕！「活力運動中心」下個月一號正式開始＿。我們有專業的老師，＿您沒有運動經驗，也不用擔心。開幕期間＿會員，可以享受八折優惠，還＿一條運動毛巾。名額＿，請趕快來電預約！
Khai trương! "Trung tâm thể thao Sức Sống" chính thức mở cửa từ ngày mùng một tháng sau. Chúng tôi có huấn luyện viên chuyên nghiệp, dù bạn chưa có kinh nghiệm tập cũng không cần lo. Đăng ký hội viên trong thời gian khai trương được giảm còn 80%, còn được tặng một khăn thể thao. Số suất có hạn, mau gọi đặt chỗ!
營業|畢業 作業 失業|Cửa hàng mở bán là 營業.
即使|既然 除非 不但|即使…也…: dù… cũng…
加入|增加 進步 收入|加入會員: đăng ký hội viên.
送|借 收 換|Khuyến mãi thì tặng kèm quà.
有限|有趣 有名 有空|名額有限: số suất có hạn.

# B1|b1-tiet-kiem-dien|Đời sống
台灣的夏天又熱又長，很多人整天開冷氣，＿電費越來越高。其實只要把溫度＿在二十六度，再加上電風扇，就會覺得很涼快。另外，出門前＿檢查電燈有沒有關，也能＿不必要的浪費。保護地球不＿做什麼大事，從生活裡的小事做起就可以了。
Mùa hè Đài Loan vừa nóng vừa dài, nhiều người bật máy lạnh cả ngày, vì vậy tiền điện ngày càng cao. Thật ra chỉ cần đặt nhiệt độ ở 26 độ, thêm quạt điện là thấy mát. Ngoài ra, trước khi ra ngoài nhớ kiểm tra đã tắt đèn chưa cũng giảm được lãng phí không cần thiết. Bảo vệ trái đất không cần làm việc gì lớn lao, bắt đầu từ việc nhỏ trong đời sống là được.
因此|不過 否則 另外|Bật máy lạnh cả ngày dẫn tới tiền điện cao: quan hệ nhân quả.
設定|決定 規定 一定|把溫度設定在…: cài nhiệt độ ở mức…
記得|覺得 捨得 顯得|記得 + động từ: nhớ làm gì.
減少|缺少 至少 多少|減少浪費: giảm lãng phí.
必|敢 曾 肯|不必 = không cần; vế sau nói việc nhỏ là được.

# B1|b1-cho-dem|Giới thiệu văn hóa
說到台灣的＿，很多人第一個想到的就是夜市。夜市裡＿什麼都有：吃的、喝的、穿的，＿還有小遊戲。雖然人很多、有點擠，＿大家邊走邊吃，非常熱鬧。第一次去的人，＿先少買一點，每一種都嘗嘗看，才不會一下子就吃＿了。
Nói đến nét đặc sắc của Đài Loan, điều đầu tiên nhiều người nghĩ tới là chợ đêm. Chợ đêm gần như cái gì cũng có: đồ ăn, đồ uống, đồ mặc, thậm chí có cả trò chơi nhỏ. Tuy đông và hơi chen chúc, nhưng mọi người vừa đi vừa ăn, rất náo nhiệt. Người đi lần đầu tốt nhất mua mỗi thứ một ít, món nào cũng nếm thử, thì mới không bị no ngay.
特色|特別 顏色 角色|Sau 的 cần danh từ: nét đặc sắc. 特別 là tính từ.
幾乎|到底 千萬 難怪|幾乎什麼都有: gần như cái gì cũng có.
甚至|否則 因此 以免|Thêm điều bất ngờ hơn: 甚至還有.
不過|所以 因為 而且|雖然…不過…: tuy… nhưng…
最好|還好 正好 剛好|Khuyên: tốt nhất là…
飽|懂 開 走|吃飽: ăn no.

# B1|b1-ngoai-ngu|Kinh nghiệm học
很多人問我，怎麼樣才能學好外語？我＿，最重要的是每天都要接觸。你不必每次都坐在書桌前，坐車的時候聽聽歌，睡覺前看一小＿影片，都算是學習。說錯了也沒關係，＿敢開口，就會越來越好。＿不要跟別人比較，因為每個人的＿都不一樣。能比昨天的自己＿一點，就值得高興。
Nhiều người hỏi tôi làm sao học giỏi ngoại ngữ. Tôi cho rằng quan trọng nhất là ngày nào cũng tiếp xúc. Không cần lần nào cũng ngồi vào bàn, lúc đi xe nghe nhạc, trước khi ngủ xem một đoạn video ngắn, đều tính là học. Nói sai cũng không sao, chỉ cần dám mở miệng là sẽ ngày càng khá. Tuyệt đối đừng so với người khác, vì tốc độ mỗi người mỗi khác. Chỉ cần tiến bộ hơn bản thân hôm qua một chút là đáng mừng.
認為|以為 成為 因為|認為 nêu ý kiến; 以為 là tưởng (sai).
段|句 隻 封|一段影片: một đoạn video.
只要|只有 不管 除了|只要…就…: chỉ cần… là…
千萬|幾乎 難怪 剛剛|千萬不要: tuyệt đối đừng.
速度|溫度 高度 厚度|Người học nhanh, người học chậm: tốc độ.
進步|散步 跑步 初步|比…進步一點: khá hơn một chút.

# B1|b1-hang-xom|Kể về một người
我家樓下住著一位老太太，今年八十歲了，＿還很健康。她每天早上五點起床，到公園運動，然後＿去菜市場買菜。有一次我生病了，她＿煮了一鍋雞湯送上來，讓我非常＿。她常說：「遠親不如近鄰，大家要＿幫忙。」能有這樣的鄰居，我覺得自己很＿。
Dưới nhà tôi có một bà cụ, năm nay tám mươi tuổi, sức khỏe vẫn tốt. Mỗi sáng năm giờ bà dậy, ra công viên tập thể dục, rồi tiện thể đi chợ mua rau. Có lần tôi bệnh, bà cất công nấu một nồi canh gà mang lên, làm tôi rất cảm động. Bà hay nói: "Bà con xa không bằng láng giềng gần, mọi người phải giúp đỡ lẫn nhau." Có hàng xóm như vậy, tôi thấy mình thật may mắn.
身體|年紀 成績 天氣|身體 + 健康.
順便|方便 隨便 故意|Đang ở ngoài, tiện làm thêm một việc.
特地|差點 難怪 至少|Làm riêng cho ai, có lòng: 特地.
感動|感冒 活動 移動|讓我感動: làm tôi cảm động.
互相|相反 相當 相信|互相幫忙: giúp đỡ lẫn nhau.
幸運|可憐 倒楣 無聊|Có hàng xóm tốt là may mắn.

# B1|b1-doi-hang|Thư khiếu nại
您好，我上星期在你們的網站＿了一雙運動鞋，昨天收到了。但是鞋子的＿不對，我買的是三十八號，你們寄來的是四十號。＿，盒子也破了。請問可以＿嗎？運費應該由誰＿？希望你們能＿回覆，謝謝。
Xin chào, tuần trước tôi đặt một đôi giày thể thao trên trang của các bạn, hôm qua đã nhận. Nhưng cỡ giày không đúng, tôi mua cỡ 38, các bạn gửi cỡ 40. Ngoài ra, hộp cũng bị rách. Cho hỏi có đổi được không? Phí vận chuyển ai trả? Mong các bạn trả lời sớm, cảm ơn.
訂|賣 租 借|Đặt mua trên mạng: 訂.
尺寸|價格 顏色 牌子|三十八號, 四十號 là cỡ giày.
另外|否則 因此 反正|Nêu thêm một vấn đề nữa: 另外.
更換|變化 改善 轉告|Hàng sai thì xin đổi.
付|花 賺 存|由誰付: ai trả.
儘快|漸漸 一向 曾經|Mong được trả lời sớm: 儘快.

# B1|b1-mat-dien-thoai|Chuyện cá nhân
昨天我坐捷運的時候，＿把手機忘在座位上了。發現的時候，車已經開走了，我＿得不知道該怎麼辦。站務員問我手機的顏色和＿，然後打電話到下一站去問。過了二十分鐘，他笑著告訴我：「＿到了！」原來是一位先生撿到，把它＿給站長的。我真的很感謝那位＿的先生。
Hôm qua đi tàu điện, tôi sơ ý bỏ quên điện thoại trên ghế. Lúc phát hiện thì tàu đã chạy, tôi cuống đến mức không biết làm sao. Nhân viên ga hỏi màu và nhãn hiệu điện thoại, rồi gọi sang ga kế tiếp. Hai mươi phút sau, anh cười bảo tôi: "Tìm được rồi!" Hóa ra một người đàn ông lượm được và giao cho trưởng ga. Tôi thật sự cảm ơn người tốt bụng ấy.
不小心|不客氣 不好吃 不一樣|不小心 + việc xấu: sơ ý, lỡ.
急|餓 飽 懶|Mất đồ nên cuống lên: 急得不知道該怎麼辦.
牌子|心情 聲音 成績|Tả chiếc máy: màu và nhãn hiệu.
找|看 聽 想|找到了: tìm được rồi.
交|花 教 抓|交給: giao cho ai.
好心|傷心 粗心 擔心|Lượm được mà trả lại là người tốt bụng.

# B1|b1-tuyen-nguoi|Tuyển dụng
本店＿服務生兩名，工作時間從下午五點到晚上十點。我們希望您個性活潑、有＿，能跟同事合作。沒有經驗＿沒關係，我們會教您。時薪兩百二十元，＿晚餐。＿的朋友，請帶履歷表到店裡來，＿打電話跟林小姐聯絡。
Cửa hàng cần tuyển hai nhân viên phục vụ, giờ làm từ năm giờ chiều đến mười giờ tối. Chúng tôi mong bạn hoạt bát, có trách nhiệm, hợp tác được với đồng nghiệp. Chưa có kinh nghiệm cũng không sao, chúng tôi sẽ dạy. Lương giờ 220 đồng, có bữa tối. Bạn nào quan tâm, xin mang sơ yếu lý lịch đến quán, hoặc gọi điện cho cô Lâm.
徵|送 賣 租|徵 + người làm: tuyển.
責任感|幽默感 壓力 距離|Phẩm chất người chủ cần ở nhân viên.
也|就 才 再|沒有…也沒關係: không có cũng không sao.
提供|提高 提醒 提到|提供晚餐: có cho bữa tối.
有興趣|沒意思 有意見 沒辦法|Mời người quan tâm liên hệ.
或|但 而 因|Hai cách liên hệ, chọn một: 或 (hoặc).

# B1|b1-quan-an|Đánh giá quán ăn
這家小吃店開在巷子裡，＿不容易找，可是每到吃飯時間都＿滿了人。老闆娘記得每位客人的＿，知道誰不吃辣、誰喜歡多加一點蔥。我最推薦的是牛肉麵，湯很＿，肉也很軟。＿，店裡只收現金，去以前記得先領錢。吃過的人都說，這裡的味道讓人＿家裡的飯菜。
Quán ăn nhỏ này nằm trong hẻm, tuy khó tìm nhưng cứ tới giờ ăn là kín người. Bà chủ nhớ khẩu vị từng khách, biết ai không ăn cay, ai thích thêm hành. Món tôi giới thiệu nhất là mì bò, nước dùng đậm, thịt lại mềm. Lưu ý là quán chỉ nhận tiền mặt, trước khi đi nhớ rút tiền. Ai ăn rồi cũng nói hương vị ở đây khiến người ta nhớ cơm nhà.
雖然|因為 如果 既然|雖然…可是….
坐|睡 寫 買|坐滿了人: ngồi kín người.
口味|口袋 口氣 門口|不吃辣, 多加蔥 đều là khẩu vị.
濃|深 厚 重|湯很濃: nước dùng đậm đà.
不過|因此 不但 甚至|Khen xong nêu một điểm cần chú ý.
想起|想像 想法 想要|讓人想起: làm người ta nhớ tới.

# B1|b1-tai-che|Phân loại rác
在台灣丟垃圾是一門＿。首先，垃圾車來的時間是＿的，錯過了就要等下一次。＿，垃圾要分成一般垃圾、廚餘和資源回收三種。在台北，丟一般垃圾還＿買專用的垃圾袋。剛開始我覺得很＿，現在卻覺得這個做法很好，因為街道變得很乾淨，大家也會＿少製造垃圾。
Ở Đài Loan, đổ rác là cả một môn học. Trước hết, giờ xe rác đến là cố định, lỡ rồi phải chờ lần sau. Tiếp theo, rác phải chia ba loại: rác thường, rác nhà bếp và rác tái chế. Ở Đài Bắc, đổ rác thường còn phải mua túi chuyên dụng. Lúc đầu tôi thấy phiền, giờ lại thấy cách này hay, vì đường phố sạch hẳn, mọi người cũng cố gắng thải ít rác.
學問|問題 學校 作業|是一門學問: là cả một môn học.
固定|一定 決定 肯定|時間固定: giờ cố định.
其次|其中 其他 其實|首先…其次…: trước hết… tiếp theo…
必須|不必 不許 不敢|Phải mua túi chuyên dụng: 必須.
麻煩|輕鬆 有趣 熱鬧|卻覺得很好 nên lúc đầu thấy phiền.
儘量|大量 重量 質量|儘量 + động từ: cố gắng hết mức.

# B1|b1-thu-gia-dinh|Thư gửi gia đình
親愛的爸爸媽媽：你們最近好嗎？我在台灣一切都很好，請不要＿。上個星期我們學校＿了一場文化節，每個國家的學生都要＿自己國家的菜。我做了春捲，＿很受歡迎，一個小時就賣光了！台灣同學一直問我怎麼做，我覺得很＿。放寒假的時候我就會回家，真＿早一點看到你們！
Ba mẹ yêu quý: dạo này ba mẹ khỏe không? Con ở Đài Loan mọi thứ đều tốt, ba mẹ đừng lo. Tuần trước trường con tổ chức lễ hội văn hóa, học sinh mỗi nước đều phải giới thiệu món ăn nước mình. Con làm chả giò, không ngờ rất được ưa thích, một tiếng là bán hết! Bạn Đài Loan cứ hỏi con cách làm, con thấy rất tự hào. Nghỉ đông con sẽ về nhà, thật mong sớm được gặp ba mẹ!
擔心|小心 開心 關心|一切都很好 nên bảo ba mẹ đừng lo.
舉辦|舉手 辦公 參觀|舉辦 + hoạt động: tổ chức.
介紹|忘記 批評 借用|Giới thiệu món ăn nước mình trong lễ hội văn hóa.
沒想到|怪不得 不得不 來不及|Kết quả bất ngờ: không ngờ.
驕傲|害羞 後悔 無聊|Được khen, được hỏi nên thấy tự hào.
希望|忘記 覺得 後悔|真希望: thật mong.

# B2|b2-cup-nuoc|Thông báo khu nhà
為了＿老舊水管，本社區將於下週二上午九時至下午五時＿供水。請各位住戶＿儲水備用，停水期間請勿使用洗衣機。恢復供水後，初期水質可能較為混濁，＿正常現象，請先打開水龍頭，＿水變清後再使用。不便之處，＿請見諒。
Để thay ống nước cũ, khu nhà sẽ tạm ngừng cấp nước từ 9 giờ sáng đến 5 giờ chiều thứ ba tuần sau. Xin các hộ trữ nước trước để dùng, trong thời gian cúp nước xin đừng dùng máy giặt. Sau khi có nước lại, ban đầu nước có thể hơi đục, đó là hiện tượng bình thường, xin mở vòi trước, đợi nước trong rồi hãy dùng. Có gì bất tiện, kính mong thông cảm.
更換|交換 兌換 輪流|Thay cái cũ bằng cái mới: 更換. 交換 là hai bên trao đổi.
暫停|停留 停車 阻止|暫停供水: tạm ngừng cấp nước.
事先|領先 原先 祖先|Chuẩn bị trước khi việc xảy ra: 事先.
屬於|對於 由於 關於|屬於正常現象: thuộc về hiện tượng bình thường.
等|趁 當 隨|等…後再…: đợi… rồi hãy…
敬|尊 禮 貴|敬請見諒: câu kết lịch sự của thông báo.

# B2|b2-lam-tu-xa|Bài báo
近年來，不少公司＿員工在家工作。支持者認為，遠距工作可以省下通勤時間，工作時間也比較有＿。不過，也有人擔心員工缺乏＿，工作效率會因此下降。此外，在家工作容易使工作與生活的＿變得模糊。專家建議，公司應該＿清楚的規則，員工也要學會安排時間，才能在兩者之間取得＿。
Những năm gần đây, nhiều công ty cho phép nhân viên làm việc tại nhà. Người ủng hộ cho rằng làm từ xa tiết kiệm thời gian đi lại, giờ giấc cũng linh hoạt hơn. Nhưng cũng có người lo nhân viên thiếu giám sát, hiệu suất vì vậy giảm. Ngoài ra, làm ở nhà dễ khiến ranh giới giữa công việc và cuộc sống mờ đi. Chuyên gia khuyên công ty nên đặt ra quy tắc rõ ràng, nhân viên cũng phải học cách sắp xếp thời gian, mới cân bằng được hai bên.
允許|禁止 拒絕 懷疑|Câu sau nói lợi ích của làm ở nhà, vậy là cho phép.
彈性|個性 理性 女性|時間有彈性: giờ giấc linh hoạt.
監督|污染 衝突 誤會|Không ai trông coi thì hiệu suất giảm.
界線|路線 視線 光線|界線模糊: ranh giới mờ đi.
制定|固定 穩定 鑑定|制定規則: đặt ra quy tắc.
平衡|平均 平安 和平|取得平衡: đạt cân bằng.

# B2|b2-ca-phe|Sức khỏe
根據一項調查，七成的受訪者每天至少喝一杯咖啡。便利商店的咖啡價格＿，又隨處可以買到，因此很＿上班族歡迎。不過，醫生＿，咖啡因雖然能讓人精神變好，＿過量卻可能影響睡眠。一般成人每天不＿超過三杯，孕婦則應該＿飲用。
Theo một khảo sát, bảy mươi phần trăm người được hỏi uống ít nhất một ly cà phê mỗi ngày. Cà phê cửa hàng tiện lợi giá hợp lý, chỗ nào cũng mua được, nên rất được dân văn phòng ưa chuộng. Nhưng bác sĩ chỉ ra rằng caffeine tuy giúp tỉnh táo, dùng quá nhiều lại có thể ảnh hưởng giấc ngủ. Người lớn bình thường mỗi ngày không nên uống quá ba ly, phụ nữ mang thai thì nên uống ít lại.
合理|合格 合作 整齊|價格合理: giá hợp lý.
受|被 使 令|受…歡迎: được ưa chuộng. Không nói 被…歡迎.
指出|支出 付出 傑出|Dẫn lời chuyên gia: 醫生指出.
攝取|爭取 錄取 採取|攝取 + chất dinh dưỡng, caffeine: nạp vào cơ thể.
宜|妨 免 堪|不宜 = không nên. 不妨 = cứ thử, ngược ý.
減量|大量 盡情 隨意|Người mang thai phải uống ít hơn.

# B2|b2-thu-cung|Vấn đề xã hội
養寵物的人越來越多，＿動物的問題卻也日漸嚴重。有些人只是一時＿，看到可愛的小狗就帶回家，後來才發現照顧牠們需要花費大量的時間和金錢，最後選擇＿。動物保護團體呼籲，養寵物之前應該＿考慮自己的經濟能力和生活方式，並且以領養＿購買。畢竟，牠們的生命和我們一樣，都值得＿。
Người nuôi thú cưng ngày càng nhiều, nhưng vấn đề động vật hoang cũng ngày một nghiêm trọng. Có người chỉ bốc đồng nhất thời, thấy chó con dễ thương là mang về, sau mới nhận ra chăm sóc tốn rất nhiều thời gian và tiền bạc, cuối cùng chọn bỏ rơi. Các tổ chức bảo vệ động vật kêu gọi trước khi nuôi nên cân nhắc thận trọng khả năng kinh tế và lối sống, đồng thời nhận nuôi thay vì mua. Suy cho cùng, sinh mạng của chúng cũng như chúng ta, đều đáng được tôn trọng.
流浪|流行 流動 流利|流浪動物: động vật hoang.
衝動|活動 推動 移動|一時衝動: bốc đồng nhất thời.
拋棄|收留 保護 珍惜|Chăm không nổi nên bỏ rơi.
慎重|嚴重 貴重 沉重|慎重考慮: cân nhắc thận trọng.
代替|代表 交替 接替|以 A 代替 B: lấy A thay cho B.
尊重|責備 懷疑 批評|Sinh mạng nào cũng đáng được tôn trọng.

# B2|b2-trung-thu|Phong tục
中秋節是台灣重要的傳統節日。除了吃月餅、賞月以外，烤肉也＿了許多家庭的習慣。有人認為，這個習慣＿一九八〇年代的醬油廣告。每到中秋節，街頭巷尾都能＿烤肉的香味。不過，烤肉的煙也會＿空氣品質，有些人因此向環保單位＿。近年來，政府鼓勵民眾到＿的場所烤肉，以減少對鄰居的干擾。
Trung thu là ngày lễ truyền thống quan trọng của Đài Loan. Ngoài ăn bánh trung thu, ngắm trăng, nướng thịt cũng đã thành thói quen của nhiều gia đình. Có người cho rằng thói quen này bắt nguồn từ quảng cáo nước tương thập niên 1980. Mỗi dịp Trung thu, đầu đường cuối hẻm đều ngửi thấy mùi thịt nướng. Nhưng khói nướng cũng ảnh hưởng chất lượng không khí, có người vì vậy khiếu nại với cơ quan môi trường. Gần đây chính phủ khuyến khích người dân nướng ở nơi quy định để bớt làm phiền hàng xóm.
成為|作為 認為 以為|Trở thành thói quen: 成為習慣.
源自|親自 各自 獨自|源自 = bắt nguồn từ.
聞到|遇到 感到 做到|Mùi thơm (香味) thì ngửi thấy.
影響|改善 提升 反省|Khói làm xấu không khí.
投訴|報名 推薦 道歉|Bị khói làm phiền nên khiếu nại.
指定|決定 肯定 否定|指定的場所: nơi được quy định.

# B2|b2-phong-van|Lời khuyên
求職面試時，第一印象往往會＿結果。除了穿著整齊、提早到達以外，事前的準備也＿。你應該先了解公司的背景，並思考自己的專長＿符合這份工作的需要。回答問題時，態度要誠懇，不要＿自己的能力，因為面試官通常會進一步＿。如果沒有被錄取，也不必太失望，可以把這次的經驗＿下次面試的參考。
Khi phỏng vấn xin việc, ấn tượng đầu tiên thường quyết định kết quả. Ngoài ăn mặc chỉnh tề, đến sớm, việc chuẩn bị trước cũng không thể thiếu. Bạn nên tìm hiểu công ty trước, và nghĩ xem sở trường của mình có hợp với công việc hay không. Khi trả lời, thái độ phải chân thành, đừng thổi phồng khả năng, vì người phỏng vấn thường sẽ hỏi sâu hơn. Nếu không được nhận cũng đừng quá thất vọng, có thể coi kinh nghiệm lần này là tham khảo cho lần sau.
決定|固定 約定 穩定|Ấn tượng đầu tiên quyết định kết quả.
不可或缺|不了了之 無能為力 可有可無|除了…以外…也: việc này cũng cần thiết.
是否|否則 難道 何必|是否 = có hay không, dùng trong văn viết.
誇大|擴大 放大 強大|誇大能力: nói quá khả năng.
追問|疑問 顧問 慰問|進一步追問: hỏi dồn thêm.
當作|工作 製作 合作|把 A 當作 B: coi A là B.

# B2|b2-cao-toc|Tin tức
連假即將來臨，高鐵公司＿，連假期間將加開一百二十班列車，車票於本週五凌晨開放＿。由於往年車票經常在幾個小時內就銷售＿，高鐵公司提醒民眾＿利用手機應用程式訂票，避免到車站大排長龍。此外，購買敬老票的旅客，搭乘時須＿證件。如需退票，＿請於發車前三十分鐘辦理。
Kỳ nghỉ dài sắp đến, công ty đường sắt cao tốc tuyên bố sẽ chạy thêm 120 chuyến trong kỳ nghỉ, vé mở đặt trước từ rạng sáng thứ sáu tuần này. Vì mọi năm vé thường bán sạch trong vài giờ, công ty nhắc người dân tận dụng ứng dụng điện thoại để đặt vé, tránh xếp hàng dài ở ga. Ngoài ra, khách mua vé người cao tuổi khi lên tàu phải xuất trình giấy tờ. Nếu cần trả vé, chậm nhất xin làm trước giờ tàu chạy ba mươi phút.
宣布|命令 宣傳 答應|Công ty đưa ra thông tin chính thức: 宣布.
預訂|預測 預防 預習|預訂車票: đặt vé trước.
一空|一致 一時 一旦|銷售一空: bán sạch.
多加|更加 增加 參加|多加利用: tận dụng nhiều. 更加 chỉ đứng trước tính từ.
出示|表示 暗示 指示|出示證件: xuất trình giấy tờ.
最遲|最近 終於 起初|Hạn chót: chậm nhất là…

# B2|b2-nguoi-gia|Bài báo
隨著社會高齡化，如何讓長輩＿數位時代，成為值得關心的議題。許多長輩＿不會使用手機預約掛號，看病時經常遇到困難。為了解決這個問題，市立圖書館今年＿了免費的手機課程，由大學生＿老師，一對一教學。課程＿後，報名人數遠遠＿預期，主辦單位決定下半年再增加四個班。
Cùng với già hóa xã hội, làm sao để người lớn tuổi thích nghi với thời đại số trở thành vấn đề đáng quan tâm. Nhiều người lớn tuổi vì không biết dùng điện thoại đặt lịch khám nên hay gặp khó khăn khi đi khám bệnh. Để giải quyết, thư viện thành phố năm nay mở khóa học điện thoại miễn phí, do sinh viên làm thầy, dạy một kèm một. Sau khi khóa học ra mắt, số người đăng ký vượt xa dự kiến, ban tổ chức quyết định nửa cuối năm mở thêm bốn lớp.
適應|反應 適當 供應|適應時代: thích nghi với thời đại.
因|雖 則 卻|Nêu lý do gặp khó khăn: 因 (= 因為).
開設|開動 建設 裝設|開設課程: mở khóa học.
擔任|擔心 負擔 責任|擔任老師: làm (vai trò) thầy cô.
推出|退出 付出 支出|推出: cho ra mắt sản phẩm, dịch vụ.
超出|低於 突出 相當|增加四個班 vì người đăng ký nhiều hơn dự kiến.

# B2|b2-ngu-trua|Sức khỏe
許多人認為睡午覺是懶惰的＿，但研究發現，適當的午休對身體＿。短暫的午睡能＿疲勞，提高下午的工作效率。不過，午睡時間不宜＿，最好＿在二十分鐘左右，否則醒來後反而會覺得更累。另外，趴在桌上睡容易＿脖子痠痛，建議準備一個小枕頭。
Nhiều người cho rằng ngủ trưa là biểu hiện của lười biếng, nhưng nghiên cứu phát hiện nghỉ trưa vừa phải có lợi cho cơ thể. Giấc ngủ trưa ngắn giúp xua tan mệt mỏi, tăng hiệu quả làm việc buổi chiều. Tuy vậy, thời gian ngủ trưa không nên quá dài, tốt nhất giữ khoảng hai mươi phút, nếu không tỉnh dậy lại thấy mệt hơn. Ngoài ra, ngủ gục trên bàn dễ dẫn đến đau mỏi cổ, nên chuẩn bị một chiếc gối nhỏ.
表現|實現 發現 出現|…的表現: biểu hiện của…
有益|有害 有限 有趣|但 đảo ý câu trước: thật ra có lợi.
消除|刪除 開除 除外|消除疲勞: xua tan mệt mỏi.
過長|過期 過敏 過程|Nói về thời gian: quá dài.
控制|抵制 複製 強制|控制在…左右: giữ ở khoảng…
導致|以致 一致 大致|導致 + kết quả xấu. 以致 nối hai vế, không đứng sau 容易.

# B2|b2-mang-xa-hoi|Bài báo
社群網站讓人與人之間的聯絡變得更加＿，卻也帶來了一些隱憂。不少青少年習慣將自己的生活與網路上的照片互相＿，因而感到自卑或焦慮。心理學家指出，網路上的內容多半經過＿，並不能反映真實的生活。家長與其＿禁止孩子上網，不如陪他們一起討論如何＿訊息的真假，並＿每天使用的時間。
Mạng xã hội làm việc liên lạc giữa người với người thuận tiện hơn, nhưng cũng đem lại vài nỗi lo. Không ít thanh thiếu niên quen so sánh đời mình với ảnh trên mạng, vì vậy thấy tự ti hoặc lo âu. Nhà tâm lý học chỉ ra nội dung trên mạng phần lớn đã được chọn lọc, không phản ánh cuộc sống thật. Thay vì cấm hoàn toàn con lên mạng, cha mẹ nên cùng con bàn cách phân biệt tin thật giả, và hạn chế thời gian dùng mỗi ngày.
便利|權利 順利 勝利|聯絡便利: liên lạc thuận tiện.
比較|比賽 比喻 比例|Đặt đời mình cạnh ảnh người khác rồi 自卑: so sánh.
挑選|競選 當選 選舉|Chỉ đăng thứ đã được chọn lọc.
完全|安全 齊全 健全|完全禁止: cấm hoàn toàn.
分辨|辯論 分享 辦理|分辨真假: phân biệt thật giả.
限制|制度 複製 製造|限制時間: hạn chế thời gian.

# B2|b2-trien-lam|Giới thiệu triển lãm
市立美術館即日起＿「看見海洋」特展，展期至三月底。本次展覽共展出六十件作品，創作者＿來自十二個國家的藝術家。他們以回收的塑膠為＿，創造出令人驚嘆的海洋生物，希望＿大眾對海洋污染的重視。週末下午另有導覽活動，＿免費，但名額有限，請＿於網站上報名。
Từ hôm nay bảo tàng mỹ thuật thành phố tổ chức triển lãm đặc biệt "Nhìn thấy đại dương", kéo dài đến cuối tháng ba. Triển lãm trưng bày sáu mươi tác phẩm, tác giả gồm nghệ sĩ từ mười hai nước. Họ lấy nhựa tái chế làm chất liệu, tạo ra những sinh vật biển đáng kinh ngạc, mong khơi dậy sự quan tâm của công chúng với ô nhiễm biển. Chiều cuối tuần còn có hướng dẫn tham quan, hoàn toàn miễn phí, nhưng số suất có hạn, xin đăng ký trước trên trang web.
舉行|流行 執行 旅行|舉行展覽: tổ chức triển lãm.
包括|包裝 包圍 概括|包括 = gồm có.
材料|資料 飲料 燃料|Vật liệu để làm ra tác phẩm: 材料.
喚起|想起 發起 掀起|喚起重視: khơi dậy sự quan tâm.
全程|過程 工程 路程|全程免費: miễn phí toàn bộ.
提前|目前 以前 空前|名額有限 nên cần đăng ký trước.

# B2|b2-nong-dan-tre|Nhân vật
大學畢業後，林家豪沒有像同學一樣到大公司上班，＿回到家鄉種茶。起初父親非常＿，認為種田既辛苦又賺不了錢。但他沒有放棄，一方面學習有機種植的＿，一方面利用網路＿自己的茶葉。三年後，他的茶不但在國內得獎，還＿到日本。如今，父親成了他最＿的支持者。
Tốt nghiệp đại học, Lâm Gia Hào không vào công ty lớn như bạn bè mà về quê trồng trà. Lúc đầu cha anh rất phản đối, cho rằng làm nông vừa cực vừa không kiếm được tiền. Nhưng anh không bỏ cuộc, một mặt học kỹ thuật trồng hữu cơ, một mặt dùng mạng để quảng bá trà của mình. Ba năm sau, trà của anh không chỉ đoạt giải trong nước mà còn xuất khẩu sang Nhật. Giờ đây cha trở thành người ủng hộ anh kiên định nhất.
而是|還是 就是 可是|沒有…而是…: không… mà là…
反對|贊成 鼓勵 感動|Cha cho rằng vừa cực vừa không có tiền.
技術|藝術 美術 手術|種植的技術: kỹ thuật trồng.
推廣|推測 推論 廣場|推廣 + sản phẩm: quảng bá.
出口|出生 進口 出版|Bán ra nước ngoài: xuất khẩu. 進口 là nhập khẩu.
堅定|固定 指定 否定|堅定的支持者: người ủng hộ kiên định.

# B2|b2-hop-dong|Hướng dẫn thuê nhà
租屋前，務必仔細閱讀合約的＿。首先要確認租金是否＿水電費，押金一般以兩個月為＿。其次，入住時最好拍照存證，以免退租時產生＿。如果屋內設備損壞，非人為因素的部分通常由房東＿修理。最後，合約雙方都應該各＿一份，遇到問題時才有依據。
Trước khi thuê nhà, nhất định phải đọc kỹ nội dung hợp đồng. Trước hết xác nhận tiền thuê đã gồm điện nước chưa, tiền cọc thường tối đa hai tháng. Tiếp theo, lúc dọn vào nên chụp ảnh làm bằng chứng, kẻo khi trả nhà nảy sinh tranh chấp. Nếu thiết bị trong nhà hỏng, phần không do người dùng gây ra thường do chủ nhà chịu trách nhiệm sửa. Cuối cùng, hai bên đều nên giữ mỗi người một bản, gặp chuyện mới có căn cứ.
內容|笑容 形容 面容|合約的內容: nội dung hợp đồng.
包含|隱含 含糊 包裝|包含水電費: đã gồm điện nước.
上限|無限 權限 界線|Mức cao nhất: 以…為上限.
糾紛|紛紛 規矩 缺點|產生糾紛: nảy sinh tranh chấp.
負責|責備 負面 指責|由…負責: do ai chịu trách nhiệm.
保管|保護 保險 保養|各保管一份: mỗi bên giữ một bản.

# B2|b2-thien-tai|Hướng dẫn an toàn
台灣位於地震帶，平時就應該做好防災準備。地震發生時，切勿＿往外跑，應先蹲下並保護頭部，＿搖晃停止。如果正在使用瓦斯，要在確認安全後＿關閉。搖晃停止後，再打開大門，確保出口＿。離開建築物時，請走樓梯，＿搭乘電梯。此外，家中應備有急救包，並＿檢查食物和水的保存期限。
Đài Loan nằm trên vành đai động đất, bình thường đã nên chuẩn bị phòng thiên tai. Khi động đất, chớ hoảng loạn chạy ra ngoài, trước hết nên ngồi xuống và bảo vệ đầu, cho đến khi hết rung lắc. Nếu đang dùng ga, xác nhận an toàn rồi khóa ngay. Hết rung thì mở cửa chính, bảo đảm lối ra thông thoáng. Khi rời tòa nhà, xin đi cầu thang bộ, đừng dùng thang máy. Ngoài ra trong nhà nên có túi sơ cứu, và định kỳ kiểm tra hạn dùng của thức ăn và nước.
驚慌|驚喜 鎮定 冷靜|切勿 + điều không nên: đừng hoảng loạn.
直到|遇到 感到 受到|直到…停止: cho đến khi dừng.
立即|即將 立場 當初|立即關閉: khóa ngay lập tức.
暢通|普通 溝通 精通|出口暢通: lối ra thông thoáng.
勿|必 可 應|走樓梯, vậy đừng đi thang máy: 勿.
定期|日期 假期 長期|定期檢查: kiểm tra định kỳ.

# C1|c1-ai|Bình luận
人工智慧的快速發展，正在＿我們的工作方式。一方面，重複性高的工作逐漸被機器＿；另一方面，新的職業也＿而生。面對這樣的趨勢，與其＿自己會失業，不如主動學習新的技能。教育體系也應該＿調整課程，培養學生獨立思考與解決問題的能力，才能在＿激烈的環境中站穩腳步。
Trí tuệ nhân tạo phát triển nhanh đang thay đổi cách chúng ta làm việc. Một mặt, những việc lặp đi lặp lại dần bị máy móc thay thế; mặt khác, nghề mới cũng theo thời thế mà ra đời. Trước xu hướng này, thay vì lo mình thất nghiệp, chi bằng chủ động học kỹ năng mới. Hệ thống giáo dục cũng nên kịp thời điều chỉnh chương trình, bồi dưỡng năng lực tư duy độc lập và giải quyết vấn đề, thì học sinh mới đứng vững trong môi trường cạnh tranh gay gắt.
改變|改正 更正 悔改|改變方式. 改正, 更正 chỉ dùng khi sửa lỗi sai.
取代|交代 時代 朝代|被…取代: bị thay thế.
應運|命運 幸運 搬運|應運而生: ra đời theo thời thế.
擔憂|盼望 慶幸 炫耀|與其 (điều không nên) 不如 (điều nên).
適時|一時 小時 頓時|適時調整: điều chỉnh đúng lúc.
競爭|爭吵 爭氣 抗議|競爭激烈: cạnh tranh gay gắt.

# C1|c1-nha-cu|Văn hóa đô thị
近年來，各地掀起老屋改造的＿。許多＿多年的舊建築，經過設計師的巧手，搖身一變成為咖啡館或書店，既保留了歷史的＿，又為社區注入新的＿。然而，也有學者提醒，老屋再利用不應＿於表面的裝飾，更重要的是保存當地居民的共同＿。
Những năm gần đây, khắp nơi dấy lên phong trào cải tạo nhà cũ. Nhiều tòa nhà cũ bỏ không nhiều năm, qua bàn tay khéo léo của nhà thiết kế, biến thành quán cà phê hoặc tiệm sách, vừa giữ được dấu vết lịch sử, vừa thổi sức sống mới vào khu phố. Tuy nhiên, có học giả nhắc rằng tái sử dụng nhà cũ không nên bó hẹp ở trang trí bề mặt, quan trọng hơn là gìn giữ ký ức chung của cư dân.
風潮|風景 風險 風度|掀起風潮: dấy lên phong trào.
閒置|布置 設置 位置|閒置多年: bỏ không nhiều năm.
痕跡|奇蹟 筆跡 蹤影|歷史的痕跡: dấu vết lịch sử.
活力|壓力 暴力 視力|注入活力: thổi sức sống vào.
侷限|無限 期限 權限|侷限於: bó hẹp ở.
記憶|記號 筆記 記者|共同記憶: ký ức chung.

# C1|c1-doc-sach|Bình luận
在資訊＿的時代，我們每天接收大量的訊息，卻很少有時間深入思考。習慣了短影音的節奏之後，許多人＿專心讀完一本書。其實，閱讀不只是獲取知識的＿，更能培養同理心與批判能力。專家建議，每天＿出三十分鐘，把手機放在另一個房間，從自己感興趣的主題＿手，就能＿養成閱讀的習慣。
Trong thời đại bùng nổ thông tin, mỗi ngày chúng ta nhận lượng tin khổng lồ mà ít có thời gian suy nghĩ sâu. Sau khi quen nhịp video ngắn, nhiều người khó mà tập trung đọc hết một cuốn sách. Thật ra đọc sách không chỉ là con đường thu nhận tri thức, mà còn bồi dưỡng sự đồng cảm và năng lực phê phán. Chuyên gia khuyên mỗi ngày dành ra ba mươi phút, để điện thoại ở phòng khác, bắt đầu từ chủ đề mình thích, thì sẽ từng bước hình thành thói quen đọc.
爆炸|轟動 沸騰 破裂|資訊爆炸: bùng nổ thông tin.
難以|足以 得以 加以|難以 + động từ: khó mà…
途徑|前途 旅途 路途|獲取知識的途徑: con đường thu nhận tri thức.
抽|退 冒 挖|抽出時間: dành ra thời gian.
著|插 揮 伸|從…著手: bắt đầu từ…
逐步|進步 退步 地步|逐步養成: hình thành từng bước.

# C2|c2-tieng-me-de|Học thuật
語言是文化的＿，一旦消失，蘊藏其中的智慧也將＿無存。根據學者的觀察，年輕一代使用母語的比例＿下滑，其中原因＿複雜，既有都市化的影響，也與教育政策＿相關。所幸，近年來各界逐漸意識到問題的＿性，紛紛投入母語的保存工作，成果令人＿。
Ngôn ngữ là vật chuyên chở văn hóa, một khi mất đi, trí tuệ ẩn chứa trong đó cũng không còn gì. Theo quan sát của học giả, tỉ lệ người trẻ dùng tiếng mẹ đẻ giảm dần qua từng năm, nguyên nhân chằng chịt phức tạp, vừa do đô thị hóa, vừa liên quan mật thiết tới chính sách giáo dục. May thay, gần đây các giới dần ý thức được tính cấp bách của vấn đề, lần lượt tham gia gìn giữ tiếng mẹ đẻ, thành quả khiến người ta mừng.
載體|客體 液體 物體|文化的載體: vật chuyên chở văn hóa.
蕩然|偶然 當然 突然|蕩然無存: mất sạch, không còn gì.
逐年|成年 童年 週年|逐年下滑: giảm dần từng năm.
錯綜|綜合 錯誤 錯過|錯綜複雜: chằng chịt phức tạp.
密切|親切 迫切 關切|密切相關: liên quan mật thiết.
迫切|親切 密切 確切|問題的迫切性: tính cấp bách của vấn đề.
欣慰|欣賞 惋惜 慰勞|所幸 (may thay) dẫn tới kết quả đáng mừng.

# C2|c2-doanh-nghiep|Xã luận
企業若要永續經營，誠信乃是不可＿的原則。部分業者為了短期利益，不惜＿消費者的權益，一旦東窗事發，多年累積的商譽便＿一旦。反觀重視社會責任的公司，即使面臨景氣＿，仍能獲得顧客的信賴。由此可見，＿利益與道德並不衝突，兩者反而能＿相成。
Doanh nghiệp muốn phát triển bền vững thì chữ tín là nguyên tắc không thể lay chuyển. Một số nhà kinh doanh vì chạy theo lợi ích ngắn hạn, không ngại phớt lờ quyền lợi người tiêu dùng, một khi sự việc bại lộ, danh tiếng tích lũy nhiều năm liền tan trong chốc lát. Ngược lại, công ty coi trọng trách nhiệm xã hội dù gặp lúc kinh tế trì trệ vẫn được khách hàng tin cậy. Từ đó thấy được, theo đuổi lợi ích và đạo đức không mâu thuẫn, hai thứ còn bổ trợ cho nhau.
動搖|搖擺 震動 飄移|不可動搖: không thể lay chuyển.
罔顧|照顧 兼顧 回顧|罔顧權益: phớt lờ quyền lợi.
毀於|善於 勇於 終於|毀於一旦: tan trong chốc lát.
低迷|沉迷 昏迷 入迷|景氣低迷: kinh tế trì trệ.
追求|要求 請求 徵求|追求利益: theo đuổi lợi ích.
相輔|相對 相互 相反|相輔相成: bổ trợ cho nhau.

# C2+|c3-thu-tin|Thư thương mại
敬啟者：承蒙貴公司長期以來的支持與＿，本公司＿表謝忱。茲＿原物料價格持續攀升，本公司自明年一月一日起，＿調整部分產品售價，價目表＿如附件。如有任何疑問，請不吝＿教，本公司將竭誠為您服務。
Kính gửi quý công ty: được quý công ty ủng hộ và quý mến lâu nay, chúng tôi xin trân trọng cảm ơn. Nay vì giá nguyên vật liệu tiếp tục leo thang, từ ngày 1 tháng 1 năm sau chúng tôi dự định điều chỉnh giá một số sản phẩm, bảng giá xem chi tiết ở phụ lục. Nếu có thắc mắc, xin đừng ngại chỉ giáo, chúng tôi sẽ tận tình phục vụ.
愛護|看護 掩護 辯護|支持與愛護: lời cảm ơn trang trọng.
謹|僅 盡 近|謹表謝忱: trân trọng bày tỏ lòng cảm ơn. 僅 đọc gần giống nhưng nghĩa là "chỉ".
因|故 雖 即|茲因: nay vì, mở đầu lý do trong công văn.
擬|擅 誤 拒|擬 + động từ: dự định.
詳|祥 略 計|詳如附件: chi tiết xem phụ lục.
賜|贈 授 予|不吝賜教: xin đừng ngại chỉ giáo.

# C2+|c3-hoc-tap|Nghị luận
古人云：「學＿逆水行舟，不進則退。」求學之道，貴＿持之以恆。有些人初學時滿腔熱忱，稍遇挫折便＿而廢，殊為可惜。反之，資質平庸＿，若能日積月累，亦可有所成就。＿，決定成敗的關鍵，往往不在天分，而在＿。
Người xưa nói: "Học như thuyền ngược dòng, không tiến ắt lùi." Đạo của việc học quý ở bền bỉ. Có người lúc mới học đầy nhiệt huyết, vừa gặp chút trắc trở đã bỏ dở giữa chừng, thật đáng tiếc. Trái lại, người tư chất bình thường nếu tích lũy từng ngày cũng có thể nên thành tựu. Xét từ đó, mấu chốt quyết định thành bại thường không ở thiên phú mà ở nghị lực.
如|於 乃 則|So sánh việc học với con thuyền: 如 = giống như.
在|則 之 其|貴在…: quý ở chỗ…
半途|前途 沿途 長途|半途而廢: bỏ dở giữa chừng.
者|之 其 也|…者: người…
由此觀之|不得而知 何足掛齒 姑且不論|Rút ra kết luận từ các ý trên.
毅力|壓力 暴力 視力|持之以恆 ở đầu bài cho thấy điều quý là nghị lực.
"""

# Sửa hoặc bổ sung nghĩa cho các lựa chọn
GLOSS = """
負面|fùmiàn|tiêu cực
失效|shīxiào|mất hiệu lực
心情|xīnqíng|tâm trạng
不禁|bùjīn|không kìm được mà
兼顧|jiāngù|lo được cả hai bên
千萬|qiānwàn|nhất định, tuyệt đối
吃力|chīlì|vất vả, tốn sức
合格|hégé|đạt tiêu chuẩn
吸取|xīqǔ|rút ra (bài học), hấp thụ
慰勞|wèiláo|thưởng công, an ủi
採取|cǎiqǔ|áp dụng (biện pháp)
接替|jiētì|thay thế, tiếp quản
攝取|shèqǔ|nạp vào cơ thể
更換|gēnghuàn|thay cái mới
沸騰|fèiténg|sôi; sục sôi
消化|xiāohuà|tiêu hóa
約定|yuēdìng|hẹn ước, thỏa thuận
路途|lùtú|đường đi
進修|jìnxiū|học nâng cao
不必|búbì|không cần
敢|gǎn|dám
車|chē|xe (cộ)
椅子|yǐzi|cái ghế
桌子|zhuōzi|cái bàn
好吃|hǎochī|ngon (ăn)
醫生|yīshēng|bác sĩ
等一下|děng yíxià|đợi một chút
弟弟|dìdi|em trai
爸爸|bàba|ba
媽媽|māma|mẹ, má
手機號碼|shǒujī hàomǎ|số di động
照片|zhàopiàn|tấm ảnh
好喝|hǎohē|ngon (uống)
吃早飯|chī zǎofàn|ăn sáng
聲音|shēngyīn|âm thanh, tiếng
點菜|diǎncài|gọi món
雖然|suīrán|tuy, mặc dù
超速|chāosù|chạy quá tốc độ
偶爾|ǒu'ěr|thỉnh thoảng
不一定|bù yídìng|không nhất định
記憶力|jìyìlì|trí nhớ
注意力|zhùyìlì|sự chú ý
影響力|yǐngxiǎnglì|sức ảnh hưởng
一共|yígòng|tổng cộng
另外|lìngwài|ngoài ra
總之|zǒngzhī|tóm lại
差點|chādiǎn|suýt nữa
付款|fùkuǎn|trả tiền
存錢|cúnqián|gửi tiền, để dành
換錢|huànqián|đổi tiền
得|děi / de|phải (děi); trợ từ bổ ngữ (de)
需要|xūyào|cần
或者|huòzhě|hoặc
剛剛|gānggāng|vừa mới
好事|hǎoshì|việc tốt
沒人接|méi rén jiē|không ai nghe máy
沒人說|méi rén shuō|không ai nói
沒人買|méi rén mǎi|không ai mua
沒人坐|méi rén zuò|không ai ngồi
省力|shěnglì|đỡ tốn sức
有天|yǒutiān|có một hôm
漸漸|jiànjiàn|dần dần
常常|chángcháng|thường xuyên
製造|zhìzào|chế tạo, sản xuất
提出|tíchū|đưa ra, nêu ra
嚴格|yángé|nghiêm khắc
居高|jūgāo|ở mức cao (居高不下)
高漲|gāozhàng|dâng cao, tăng vọt
級別|jíbié|cấp bậc
回答|huídá|trả lời
調成|tiáochéng|chỉnh thành
組成|zǔchéng|tạo thành, gồm có
污染|wūrǎn|ô nhiễm
用完|yòngwán|dùng hết
口令|kǒulìng|khẩu lệnh
憑證|píngzhèng|chứng từ
飄動|piāodòng|bay phất phới
美化|měihuà|làm đẹp
銳意|ruìyì|quyết tâm cao
偵測|zhēncè|dò tìm, phát hiện
刻不容緩|kè bù róng huǎn|không thể chậm trễ
不了了之|bù liǎo liǎo zhī|bỏ lửng cho qua
可有可無|kě yǒu kě wú|có cũng được, không cũng được
名落孫山|míng luò sūn shān|thi trượt
毫不相干|háo bù xiānggān|không hề liên quan
精打細算|jīng dǎ xì suàn|tính toán chi li
三思而行|sān sī ér xíng|nghĩ kỹ rồi mới làm
漠不關心|mò bù guānxīn|thờ ơ
集思廣益|jí sī guǎng yì|cùng góp trí tuệ
各自為政|gè zì wéi zhèng|mỗi người làm một kiểu
敷衍了事|fūyǎn liǎo shì|làm qua loa cho xong
爐火純青|lú huǒ chún qīng|tay nghề điêu luyện
差強人意|chā qiáng rén yì|tạm được
乏善可陳|fá shàn kě chén|không có gì đáng khen
亡羊補牢|wáng yáng bǔ láo|mất bò mới lo làm chuồng
臨渴掘井|lín kě jué jǐng|nước đến chân mới nhảy
守株待兔|shǒu zhū dài tù|ôm cây đợi thỏ, chờ may mắn
等閒視之|děngxián shì zhī|xem thường, coi như chuyện nhỏ
慎重其事|shènzhòng qí shì|làm việc cẩn trọng
英文|Yīngwén|tiếng Anh
但是|dànshì|nhưng
以外|yǐwài|ngoài ra, bên ngoài
旁邊|pángbiān|bên cạnh
剛|gāng|vừa mới
曾|céng|đã từng
增加|zēngjiā|tăng thêm
缺少|quēshǎo|thiếu
必|bì|cần phải (不必 = không cần)
而且|érqiě|hơn nữa
高度|gāodù|độ cao
厚度|hòudù|độ dày
牌子|páizi|nhãn hiệu
曾經|céngjīng|đã từng
不小心|bù xiǎoxīn|sơ ý, lỡ
不好吃|bù hǎochī|không ngon
不一樣|bù yíyàng|không giống nhau
徵|zhēng|tuyển (người)
責任感|zérèngǎn|tinh thần trách nhiệm
幽默感|yōumògǎn|khiếu hài hước
距離|jùlí|khoảng cách
有興趣|yǒu xìngqù|có hứng thú, quan tâm
沒意思|méi yìsi|chán, không thú vị
有意見|yǒu yìjiàn|có ý kiến, không bằng lòng
沒辦法|méi bànfǎ|không có cách nào
或|huò|hoặc
但|dàn|nhưng
因|yīn|vì
想起|xiǎngqǐ|nhớ tới
想要|xiǎngyào|muốn
必須|bìxū|bắt buộc phải
不許|bùxǔ|không được phép
不敢|bùgǎn|không dám
質量|zhìliàng|khối lượng (vật lý)
兌換|duìhuàn|quy đổi (tiền, điểm)
停車|tíngchē|đậu xe
隨|suí|theo
敬|jìng|kính (敬請 = kính mong)
禮|lǐ|lễ, phép
指出|zhǐchū|chỉ ra
宜|yí|nên (不宜 = không nên)
妨|fáng|cản trở (不妨 = cứ thử)
堪|kān|chịu được (不堪 = không chịu nổi)
減量|jiǎnliàng|giảm lượng
聞到|wéndào|ngửi thấy
一空|yìkōng|sạch trơn, hết nhẵn
多加|duōjiā|làm nhiều hơn (+ động từ)
最遲|zuìchí|chậm nhất
雖|suī|tuy
退出|tuìchū|rút lui
低於|dīyú|thấp hơn
有益|yǒuyì|có lợi
過長|guòcháng|quá dài
比較|bǐjiào|so sánh
限制|xiànzhì|hạn chế
掀起|xiānqǐ|dấy lên
全程|quánchéng|toàn bộ quá trình
而是|érshì|mà là
就是|jiùshì|chính là
上限|shàngxiàn|mức tối đa
暢通|chàngtōng|thông suốt
應|yīng|nên
長期|chángqí|dài hạn
更正|gēngzhèng|đính chính
朝代|cháodài|triều đại
應運|yìngyùn|thuận theo thời thế
視力|shìlì|thị lực
侷限|júxiàn|bó hẹp
權限|quánxiàn|quyền hạn
載體|zàitǐ|vật chuyên chở
客體|kètǐ|khách thể
蕩然|dàngrán|sạch trơn
週年|zhōunián|kỷ niệm tròn năm
錯綜|cuòzōng|đan xen chằng chịt
飄移|piāoyí|trôi dạt
罔顧|wǎnggù|phớt lờ
毀於|huǐyú|bị hủy vì, tan trong
勇於|yǒngyú|dám, mạnh dạn
相輔|xiāngfǔ|hỗ trợ nhau
看護|kānhù|trông nom người bệnh
僅|jǐn|chỉ
擅|shàn|tự ý; giỏi về
拒|jù|từ chối
詳|xiáng|chi tiết
祥|xiáng|điềm lành
賜|cì|ban cho (賜教 = chỉ giáo)
贈|zèng|tặng
授|shòu|trao, dạy
予|yǔ|cho
如|rú|như, giống như
者|zhě|người (làm gì đó)
由此觀之|yóu cǐ guān zhī|từ đó mà xét
不得而知|bù dé ér zhī|không thể biết được
何足掛齒|hé zú guà chǐ|có gì đáng nhắc tới
姑且不論|gūqiě búlùn|tạm chưa bàn tới
把|bǎ|giới từ đưa tân ngữ lên trước
結|jié|kết (結婚 = kết hôn)
不客氣|bú kèqì|đừng khách sáo
尺寸|chǐcùn|kích thước, cỡ
恐怕|kǒngpà|e rằng
緊張|jǐnzhāng|căng thẳng, hồi hộp
保留|bǎoliú|giữ lại
漲|zhǎng|tăng (giá), dâng (nước)
重新|chóngxīn|lại từ đầu
提|tí|xách; nhắc đến
儲存|chúcún|lưu (dữ liệu), cất trữ
長|zhǎng / cháng|lớn lên (zhǎng); dài (cháng)
否認|fǒurèn|phủ nhận
偏偏|piānpiān|lại đúng lúc, trái ý
反覆|fǎnfù|lặp đi lặp lại
顯示|xiǎnshì|cho thấy; hiển thị
展示|zhǎnshì|trưng bày
設法|shèfǎ|tìm cách
估計|gūjì|ước tính
呼籲|hūyù|kêu gọi
保養|bǎoyǎng|bảo dưỡng
紛紛|fēnfēn|lần lượt, ào ào
未免|wèimiǎn|có phần quá…
引用|yǐnyòng|trích dẫn
個別|gèbié|riêng lẻ
感受|gǎnshòu|cảm nhận, cảm giác
感染|gǎnrǎn|lây nhiễm
贊成|zànchéng|tán thành
分歧|fēnqí|bất đồng, khác biệt
參照|cānzhào|tham chiếu
命名|mìngmíng|đặt tên
深遠|shēnyuǎn|sâu xa
深入|shēnrù|đi sâu
萎縮|wēisuō|teo lại, co lại
濃縮|nóngsuō|cô đặc
衝動|chōngdòng|bốc đồng
修養|xiūyǎng|sự tu dưỡng
修正|xiūzhèng|chỉnh sửa
延攬|yánlǎn|chiêu mộ (người tài)
不堪|bùkān|không chịu nổi
造詣|zàoyì|trình độ tinh thông
造型|zàoxíng|kiểu dáng
徒勞無功|tú láo wú gōng|tốn công vô ích
炫耀|xuànyào|khoe khoang
脫穎而出|tuō yǐng ér chū|nổi bật hơn người
半途而廢|bàn tú ér fèi|bỏ dở giữa chừng
一蹶不振|yì jué bú zhèn|vấp té rồi không gượng dậy
息息相關|xí xí xiāng guān|gắn bó mật thiết
南轅北轍|nán yuán běi chè|làm ngược với mục đích
格格不入|gé gé bú rù|lạc lõng, không hòa hợp
人云亦云|rén yún yì yún|người ta nói sao nói vậy
未雨綢繆|wèi yǔ chóu móu|lo trước khi việc xảy ra
瞭若指掌|liǎo ruò zhǐ zhǎng|rõ như lòng bàn tay
一竅不通|yí qiào bù tōng|mù tịt, không biết gì
一知半解|yì zhī bàn jiě|hiểu lơ mơ
沉默寡言|chén mò guǎ yán|ít nói
深思熟慮|shēn sī shú lǜ|suy nghĩ kỹ càng
全力以赴|quán lì yǐ fù|dốc hết sức
和|hé / hàn|và, với
將|jiāng|sẽ (văn viết)
轉|zhuǎn|rẽ; chuyển
教|jiāo|dạy
空|kòng|thời gian rảnh
拍|pāi|chụp (ảnh); vỗ
特地|tèdì|cất công, riêng để
口氣|kǒuqì|giọng điệu
辦公|bàngōng|làm việc văn phòng
借用|jièyòng|mượn dùng
暫停|zhàntíng|tạm ngừng
尊|zūn|tôn kính
令|lìng|khiến, làm cho
免|miǎn|miễn (不免 = khó tránh)
源自|yuánzì|bắt nguồn từ
是否|shìfǒu|có hay không
追問|zhuīwèn|hỏi dồn
慰問|wèiwèn|thăm hỏi, an ủi
一旦|yídàn|một khi
一時|yìshí|nhất thời
出示|chūshì|xuất trình
則|zé|thì (văn viết)
開設|kāishè|mở (lớp, tiệm)
擔任|dānrèn|đảm nhiệm
開除|kāichú|đuổi việc, khai trừ
除外|chúwài|ngoại trừ
抵制|dǐzhì|tẩy chay
強制|qiángzhì|cưỡng chế
喚起|huànqǐ|khơi dậy
發起|fāqǐ|khởi xướng
隱含|yǐnhán|hàm ý
規矩|guījǔ|phép tắc
保管|bǎoguǎn|cất giữ
交代|jiāodài|dặn dò; bàn giao
爭氣|zhēngqì|cố gắng để không thua kém
風潮|fēngcháo|phong trào, trào lưu
風度|fēngdù|phong thái
轟動|hōngdòng|gây chấn động
得以|déyǐ|nhờ vậy mà có thể
加以|jiāyǐ|tiến hành (+ động từ)
抽|chōu|rút ra
冒|mào|bốc lên; liều
地步|dìbù|mức độ (thường xấu)
低迷|dīmí|trì trệ (kinh tế)
擬|nǐ|dự định
略|lüè|sơ lược
於|yú|ở, vào (văn viết)
之|zhī|trợ từ văn viết, như 的
沿途|yántú|dọc đường
比|bǐ|so với
從|cóng|từ
看|kàn|xem, nhìn, đọc
本|běn|quyển (lượng từ)
張|zhāng|tờ, tấm (lượng từ)
貴|guì|mắc; quý
當|dāng|khi; làm (nghề)
著|zhuó / zhe|bắt tay vào (著手, zhuó); trợ từ (zhe)
降|jiàng|giảm, hạ
倒|dǎo|té, đổ
花|huā|tiêu (tiền); hoa
多少|duōshǎo|bao nhiêu
便宜|piányí|rẻ (giá thấp)
乾淨|gānjìng|sạch sẽ
以為|yǐwéi|tưởng là (nhưng sai)
執行|zhíxíng|thi hành
立場|lìchǎng|lập trường
重|zhòng|nặng
深|shēn|sâu; đậm
只|zhǐ|chỉ
"""
