"""Câu thoại dễ (A2) và khó (B2) cho sáu chương tình huống mới. Câu gốc trong story6.py là bộ vừa. Cách viết: xem level4.py."""
# ---------------------------------------------------------------- Ngày bão
V('ya1', 'A2', ('明天有颱風！你買吃的了嗎？', 'Mai có bão! Cháu mua đồ ăn chưa?'), [
  ('還沒，我要買什麼？', 'Chưa ạ, cháu phải mua gì?', '買水，買吃的，還要買電池啦！', 'Mua nước, mua đồ ăn, còn phải mua pin nữa!'),
  ('還沒，我有一點怕颱風。', 'Chưa ạ, cháu hơi sợ bão.', '不用怕，阿姨在這裡啦！', 'Đừng sợ, có cô ở đây rồi!'),
  ('買了，我明天要去公園吃。', 'Mua rồi ạ, mai cháu ra công viên ăn.', '公園？哎唷，明天不能出去啦！', 'Công viên? Ui cha, mai không ra ngoài được đâu!')])
V('ya1', 'B2', ('哎唷，氣象局說是強烈颱風耶！你該買的、該收的，都弄好了沒有？', 'Ui cha, cục khí tượng bảo là bão mạnh đó! Thứ cần mua, thứ cần cất, cháu làm xong hết chưa?'), [
  ('正要去買，除了食物和水，還有什麼容易忽略的？', 'Cháu đang định đi mua, ngoài đồ ăn và nước, còn thứ gì dễ bỏ sót không ạ?', '電池啦！每次停電大家才想到！', 'Pin đó! Lần nào cúp điện mọi người mới nhớ ra!'),
  ('陽台的花盆我搬進來了，不過我還是很不安。', 'Chậu hoa ngoài ban công cháu đem vào rồi, nhưng cháu vẫn thấy bất an.', '會怕才會小心，這樣很好啦！', 'Biết sợ mới biết cẩn thận, vậy là tốt!'),
  ('都弄好了，窗戶全部打開，比較通風。', 'Xong hết rồi ạ, cháu mở toang cửa sổ cho thoáng.', '打開？哎唷，快去關起來啦！', 'Mở hả? Ui cha, mau đi đóng lại!', 'Trước bão phải đóng chặt cửa sổ: 把窗戶關好.')])
V('ya2', 'A2', ('欸！明天不用上課！我們去看海，好不好？', 'Ê! Mai không phải đi học! Mình đi ngắm biển nha?'), [
  ('不好，有颱風，很危險。', 'Không được, có bão, nguy hiểm lắm.', '好吧……你說得對。', 'Thôi được… bạn nói đúng.'),
  ('來我家吧，我們一起吃麵。', 'Tới nhà mình đi, mình cùng ăn mì.', '好耶！我帶雞蛋去！', 'Hay quá! Mình mang trứng tới!'),
  ('好，我喜歡大海。', 'Được, mình thích biển lắm.', '呃……我開玩笑的，明天風很大耶。', 'Ờ… mình đùa thôi, mai gió lớn lắm đó.')])
V('ya2', 'B2', ('欸！剛剛宣布明天停班停課！趁風還沒來，要不要衝去海邊追浪？', 'Ê! Vừa thông báo mai nghỉ làm nghỉ học! Nhân lúc gió chưa tới, phóng ra biển đuổi sóng không?'), [
  ('你瘋了嗎？颱風天去海邊會被罰錢，還會連累救難人員。', 'Bạn điên à? Trời bão ra biển là bị phạt tiền, còn làm khổ cả đội cứu hộ.', '哇，你說得我好慚愧……那在家打電動好了。', 'Ôi, bạn nói mình xấu hổ quá… thôi ở nhà chơi game vậy.'),
  ('與其去追浪，不如來我這裡煮火鍋。', 'Thay vì đi đuổi sóng, chi bằng tới chỗ mình nấu lẩu.', '火鍋！也太懂我了吧！我帶肉！', 'Lẩu! Hiểu mình quá đi! Mình mang thịt!'),
  ('停課？那老師要停多久的車？', 'Nghỉ học? Vậy cô giáo đậu xe bao lâu?', '蛤？是停「課」，不是停車啦！', 'Hả? Là nghỉ "học", không phải đậu xe!', '停課 là nghỉ học, 停車 là đậu xe. Cùng chữ 停 (dừng).')])
V('ya3', 'A2', ('你在超市嗎？還有水跟麵嗎？', 'Cháu ở siêu thị à? Còn nước và mì không?'), [
  ('有水，沒有麵了。', 'Có nước, hết mì rồi ạ.', '好，買水！麵，阿姨家裡有！', 'Được, mua nước! Mì thì nhà cô có!'),
  ('有水，我也買了電池！', 'Có nước ạ, cháu cũng mua pin rồi!', '哎唷，你好棒！電池很重要啦！', 'Ui cha, cháu giỏi quá! Pin quan trọng lắm!'),
  ('有，超市有很多人。', 'Có ạ, siêu thị có nhiều người lắm.', '阿姨問的是東西，不是人啦！', 'Cô hỏi đồ mà, có hỏi người đâu!', 'Cô hỏi còn nước và mì không. Đáp 有水，沒有麵了.')])
V('ya3', 'B2', ('你在超市喔？聽說架子都被搬空了，能買到什麼就先買什麼啦！', 'Cháu đang ở siêu thị à? Nghe nói kệ bị khuân sạch rồi, mua được gì thì cứ mua cái đó!'), [
  ('蔬菜漲了一倍，泡麵也被搶光了，幸好還有水。', 'Rau tăng giá gấp đôi, mì gói cũng bị giành hết, may mà còn nước ạ.', '每次都這樣！不要買菜，阿姨有高麗菜！', 'Lần nào cũng vậy! Đừng mua rau, cô có bắp cải!'),
  ('我跟一位先生同時伸手，結果他把最後一包電池讓給我了！', 'Cháu với một chú cùng thò tay, cuối cùng chú ấy nhường gói pin cuối cùng cho cháu!', '哎唷，好人耶！有電池就安心了啦！', 'Ui cha, người tốt quá! Có pin là yên tâm rồi!'),
  ('架子太重了，我搬不動。', 'Cái kệ nặng quá, cháu khuân không nổi.', '哎唷，誰叫你搬架子啦！', 'Ui cha, ai bảo cháu khuân cái kệ!', '架子被搬空 nghĩa là hàng trên kệ bị mua hết, không phải khiêng cái kệ đi.')])
V('ya4', 'A2', ('哎唷！沒有電了！好黑喔！', 'Ui cha! Cúp điện rồi! Tối quá!'), [
  ('阿姨，等一下，我有燈！', 'Cô ơi, đợi một chút, cháu có đèn!', '好亮！還好你買了電池！', 'Sáng quá! May mà cháu mua pin!'),
  ('阿姨，請坐，不要走。', 'Cô ơi, cô ngồi đi, đừng đi lại.', '好好好，阿姨不走。', 'Được được được, cô không đi.'),
  ('沒關係，等一下就有電了。', 'Không sao ạ, lát nữa là có điện.', '希望啦！冰箱裡有魚耶！', 'Mong là vậy! Trong tủ lạnh có cá đó!'), None])
V('ya4', 'B2', ('哎唷！怎麼突然黑漆漆的？保險絲燒掉了，還是整條街都停電啦？', 'Ui cha! Sao tự nhiên tối đen vậy? Cháy cầu chì, hay là cả phố cúp điện?'), [
  ('整條街都停了。別慌，手電筒跟新電池我都放在手邊。', 'Cả phố cúp điện hết ạ. Cô đừng hoảng, đèn pin với pin mới cháu để ngay bên tay.', '你想得真周到！比阿姨還可靠啦！', 'Cháu nghĩ chu đáo thật! Đáng tin hơn cả cô!'),
  ('您先別亂走，免得撞到桌角，我用手機照著您。', 'Cô đừng đi lung tung kẻo va vào góc bàn, cháu lấy điện thoại soi cho cô.', '好好好，阿姨這把年紀，摔不起啦！', 'Được được được, tuổi cô vầy rồi, té không nổi đâu!'),
  ('對面也黑了，應該是線路出問題，等搶修就好。', 'Bên kia cũng tối rồi, chắc là đường dây có vấn đề, đợi người ta sửa gấp là được ạ.', '那冰箱先不要開，冷氣才不會跑掉！', 'Vậy thì đừng mở tủ lạnh, cho hơi lạnh khỏi thoát!'),
  ('那我們點蠟燭，睡覺的時候也不要吹掉。', 'Vậy mình thắp nến, lúc ngủ cũng đừng thổi tắt.', '哎唷，睡著了會火災耶！', 'Ui cha, ngủ quên là cháy nhà đó!', 'Nến cháy lúc không ai trông rất nguy hiểm. Cúp điện nên dùng 手電筒.')])
V('ya5', 'A2', ('年輕人啊……爺爺家，沒有電。小蓮，還沒回來。', 'Cháu à… nhà ông… không có điện. Tiểu Liên… chưa về.'), [
  ('爺爺，您不要出去，我跟您說話。', 'Ông ơi, ông đừng ra ngoài, cháu nói chuyện với ông.', '好……有你，爺爺不怕。', 'Ừ… có cháu, ông không sợ.'),
  ('爺爺，您有沒有水？吃飯了嗎？', 'Ông ơi, ông có nước không ạ? Ông ăn cơm chưa?', '有……也吃了。你也要吃飯喔。', 'Có… cũng ăn rồi. Cháu cũng phải ăn nha.'),
  ('爺爺，您來我家吧！', 'Ông ơi, ông tới nhà cháu đi!', '現在……外面，風很大啊。', 'Bây giờ… bên ngoài, gió lớn lắm.', 'Trời đang bão, đừng bảo người già ra đường. Nói 您不要出去.')])
V('ya5', 'B2', ('年輕人啊……小蓮的火車停駛了。屋裡黑黑的，風聲……像有人在哭。', 'Cháu à… tàu của Tiểu Liên ngừng chạy rồi. Trong nhà tối om, tiếng gió… như có ai đang khóc.'), [
  ('爺爺，您就當我坐在您對面，我們聊到電來為止。', 'Ông ơi, ông cứ coi như cháu đang ngồi đối diện, mình trò chuyện tới khi có điện nha.', '坐在對面……好，好。那爺爺，再倒一杯。', 'Ngồi đối diện… được, được. Vậy ông… rót thêm một tách.'),
  ('小蓮待在車站反而安全。您手邊有藥和水嗎？', 'Tiểu Liên ở lại ga lại an toàn hơn ạ. Bên cạnh ông có thuốc và nước không?', '都有……她出門前，一樣一樣，放在桌上了。', 'Có cả… trước khi đi, nó để từng thứ một lên bàn rồi.'),
  ('爺爺，您別胡思亂想，那只是鬼。', 'Ông ơi, ông đừng nghĩ lung tung, chỉ là ma thôi mà.', '鬼……？孩子，你這樣說，爺爺更睡不著了。', 'Ma…? Cháu à, cháu nói vậy ông càng không ngủ được.', 'Muốn trấn an thì nói 那只是風聲 (chỉ là tiếng gió thôi).')])
V('ya6', 'A2', ('沒有風了。你想出去嗎？', 'Hết gió rồi. Cháu muốn ra ngoài không?'), [
  ('等一下，先看新聞。', 'Khoan đã ạ, xem thời sự trước.', '對！等一下可能還有風！', 'Đúng! Lát nữa có thể lại có gió!'),
  ('不要，我想跟您煮飯。', 'Không ạ, cháu muốn nấu cơm với cô.', '好啊！今天吃魚！', 'Được đó! Hôm nay ăn cá!'),
  ('好，我要出去玩。', 'Dạ, cháu muốn ra ngoài chơi.', '哎唷，還不行啦！明天再去！', 'Ui cha, chưa được đâu! Mai rồi hãy đi!')])
V('ya6', 'B2', ('奇怪，風一下子全停了，連鳥都在叫。颱風是不是走了啊？', 'Lạ ha, gió bỗng ngừng hẳn, chim còn hót nữa. Có phải bão đi rồi không?'), [
  ('說不定是颱風眼，還是等警報解除再出門比較保險。', 'Biết đâu là mắt bão, đợi dỡ cảnh báo rồi hãy ra ngoài cho chắc ạ.', '颱風眼！對啦，阿姨小時候就被騙過！', 'Mắt bão! Đúng rồi, hồi nhỏ cô bị lừa rồi đó!'),
  ('不管走了沒有，那三條魚再不煮就要壞了。', 'Đi hay chưa thì ba con cá kia không nấu là hư mất ạ.', '你比阿姨還會過日子！來，開火！', 'Cháu còn biết lo toan hơn cả cô! Nào, bật bếp!'),
  ('走了，我親眼看到它走出巷子。', 'Đi rồi ạ, chính mắt cháu thấy nó đi ra khỏi hẻm.', '哎唷，颱風又不是人！先聽新聞啦！', 'Ui cha, bão có phải người đâu! Nghe thời sự trước đã!', 'Câu đùa vui, nhưng chưa chắc bão đã qua. Nên 等警報解除再出門.')])
V('ya7', 'A2', ('欸，路上好多樹葉！我們要做什麼？', 'Ê, trên đường nhiều lá quá! Mình phải làm gì?'), [
  ('路上的樹枝很大，我們一起搬。', 'Cành cây trên đường lớn quá, mình cùng khiêng.', 'OK！一、二、三！', 'OK! Một, hai, ba!'),
  ('你先掃地，我去看何爺爺。', 'Bạn quét trước đi, mình đi thăm ông Hà.', '好！幫我說早安！', 'Được! Chào ông buổi sáng giúp mình!'),
  ('我們去買樹葉。', 'Mình đi mua lá cây.', '買？這裡已經很多了耶！', 'Mua? Ở đây nhiều lắm rồi mà!', 'Lá đầy đường thì phải 掃 (quét), không phải 買 (mua).')])
V('ya7', 'B2', ('欸，招牌掉了兩塊，樹也倒了一棵，也太慘了吧！我們該從哪裡著手？', 'Ê, rơi hai cái bảng hiệu, đổ một cái cây, thảm quá đi! Mình nên bắt tay từ đâu?'), [
  ('先清出一條路，讓救護車跟垃圾車進得來。', 'Dọn ra một lối đi trước, cho xe cứu thương với xe rác vào được.', '有道理！大家來，一起喊一、二、三！', 'Có lý! Mọi người ơi, cùng hô một, hai, ba!'),
  ('這裡人手夠了，我去看看獨居的老人家，先從何爺爺開始。', 'Ở đây đủ người rồi, mình đi xem mấy ông bà cụ ở một mình, bắt đầu từ ông Hà.', '也太貼心了吧！手套給你，小心玻璃！', 'Chu đáo quá đi! Găng tay đây, cẩn thận kính bể!'),
  ('先拍一百張照片，掃地的事讓別人做。', 'Chụp trăm tấm hình trước đã, quét dọn để người khác làm.', '欸，大家都在看你耶……', 'Ê, mọi người đang nhìn bạn kìa…', 'Cả phố đang dọn mà chỉ đứng chụp thì khó coi. Nhận một việc cụ thể trước.')])
V('yaA', 'A2', ('大家辛苦了！來喝魚湯啦！', 'Mọi người vất vả rồi! Lại uống canh cá nào!'))
V('yaA', 'B2', ('來來來，趁熱喝！颱風把樹吹倒了，可沒把我們這條街吹散啦！', 'Lại đây lại đây, uống lúc còn nóng! Bão thổi đổ cây, chứ có thổi tan được con phố của mình đâu!'))
V('yaB', 'A2', ('孩子，你看……咖啡館的燈，還是亮的。', 'Cháu nhìn kìa… đèn quán cà phê vẫn sáng.'))
V('yaB', 'B2', ('孩子，風雨再大……總有一盞燈，是為你留著的。', 'Cháu à, mưa gió có lớn tới đâu… cũng luôn có một ngọn đèn, để dành cho cháu.'))
# ---------------------------------------------------------------- Một ngôi sao
V('yb1', 'A2', ('哇，怎麼辦！有客人不喜歡我們的店！', 'Ôi, làm sao đây! Có khách không thích quán mình!'), [
  ('為什麼？他說什麼？', 'Vì sao? Người ta nói gì?', '他寫了很多！我念給你聽！', 'Viết nhiều lắm! Mình đọc cho bạn nghe!'),
  ('沒關係，我看看。', 'Không sao, để mình xem.', '呼……還好有你在。', 'Phù… may mà có bạn ở đây.'),
  ('很好啊，我也不喜歡客人。', 'Tốt mà, mình cũng không thích khách.', '蛤？你不可以這樣說啦！', 'Hả? Bạn không được nói vậy!', 'Người làm dịch vụ không nên nói vậy. Hãy hỏi lý do: 為什麼？他說什麼？')])
V('yb1', 'B2', ('哇，慘了慘了！我們的評價從四點八掉到四點五，都是因為這一則！', 'Ôi, thảm rồi thảm rồi! Điểm đánh giá của mình từ bốn phẩy tám tụt xuống bốn phẩy năm, toàn vì bài này!'), [
  ('分數是其次，重點是她到底遇到了什麼事。', 'Điểm số là thứ yếu, quan trọng là rốt cuộc chị ấy gặp chuyện gì.', '你說得對……我念給你聽，超長的。', 'Bạn nói đúng… để mình đọc cho nghe, dài cực.'),
  ('先別急著難過，批評有時候比稱讚有用。', 'Khoan buồn đã, lời chê đôi khi có ích hơn lời khen.', '哇，你今天超成熟的耶！', 'Oa, hôm nay bạn chín chắn ghê!'),
  ('那我們請朋友寫一百則好評，把它蓋過去。', 'Vậy mình nhờ bạn bè viết trăm bài khen, che nó đi.', '這樣是騙人的吧……', 'Vậy là lừa người ta mà…', 'Đánh giá giả làm mất uy tín hơn cả một sao. Nên tìm hiểu lời chê trước.')])
V('yb2', 'A2', ('她說：「咖啡不熱，我等了很久。」', 'Chị ấy viết: "Cà phê không nóng, tôi đợi rất lâu."'), [
  ('她是什麼時候來的？', 'Chị ấy tới lúc nào?', '星期六下午！人很多！', 'Chiều thứ Bảy! Đông lắm!'),
  ('對不起，是我太慢了。', 'Xin lỗi, là mình chậm quá.', '不是啦，那天我們都很忙。', 'Không phải mà, hôm đó tụi mình đều bận.'),
  ('她不對，咖啡很熱。', 'Chị ấy sai, cà phê nóng lắm.', '可是……你沒有喝她的咖啡耶。', 'Nhưng mà… bạn có uống ly của chị ấy đâu.')])
V('yb2', 'B2', ('她說：「拿鐵端來時早就涼了，店員聊得開心，根本沒人理我。」', 'Chị ấy viết: "Latte bưng ra thì đã nguội từ lâu, nhân viên tán gẫu vui vẻ, chẳng ai thèm để ý tới tôi."'), [
  ('把那天的訂單調出來，看看是哪個環節出了問題。', 'Lấy đơn hôm đó ra, xem khâu nào có vấn đề.', '有了！星期六三點十分，拿鐵一杯，三點四十才送！', 'Có rồi! Thứ Bảy ba giờ mười, một latte, ba giờ bốn mươi mới mang ra!'),
  ('那杯是我端的。我以為她在等朋友，就沒有先送。', 'Ly đó mình bưng. Mình tưởng chị ấy đang đợi bạn nên không mang ra trước.', '原來是這樣……你是好意，但她不知道耶。', 'Hóa ra là vậy… bạn có ý tốt, nhưng chị ấy đâu biết.'),
  ('一個人來喝咖啡，本來就會覺得寂寞。', 'Đi uống cà phê một mình thì vốn dĩ sẽ thấy cô đơn.', '這樣講好像是她的問題耶……', 'Nói vậy cứ như là lỗi của chị ấy…', 'Đừng chuyển sang cảm xúc của khách. Hãy tìm khâu sai của quán.')])
V('yb3', 'A2', ('我看了。你要說什麼？', 'Chú xem rồi. Cháu định nói gì?'), [
  ('先說對不起，下次我們會快一點。', 'Nói xin lỗi trước, lần sau mình sẽ nhanh hơn ạ.', '嗯。寫。', 'Ừm. Viết.'),
  ('請她再來，我給她一杯熱的。', 'Mời chị ấy tới lần nữa, cháu pha cho một ly nóng.', '嗯。我請客。', 'Ừm. Chú mời.'),
  ('不要說話，她會忘記。', 'Đừng nói gì, chị ấy sẽ quên thôi.', '她會忘。別人會看到。', 'Cô ấy quên. Người khác vẫn thấy.', 'Im lặng thì người đọc sau tưởng quán không quan tâm. Nên trả lời.')])
V('yb3', 'B2', ('看到了。躲不掉。你打算怎麼處理？', 'Thấy rồi. Không trốn được. Cháu tính xử lý thế nào?'), [
  ('坦白承認疏失，並且說明我們改了哪些流程。', 'Thẳng thắn nhận sơ suất, rồi nói rõ mình đã sửa những khâu nào.', '嗯。不找藉口。好。', 'Ừm. Không viện cớ. Tốt.'),
  ('與其辯解，不如邀她回來，用一杯咖啡證明。', 'Thay vì biện bạch, chi bằng mời chị ấy quay lại, chứng minh bằng một ly cà phê.', '嗯。豆子我挑。', 'Ừm. Hạt để chú chọn.'),
  ('說我們是小店，請她不要要求太高。', 'Nói mình là quán nhỏ, xin chị ấy đừng đòi hỏi cao quá.', '小店，咖啡就可以是冷的？', 'Quán nhỏ thì cà phê được phép nguội?', 'Đây là viện cớ. Quán nhỏ hay lớn thì cà phê nóng vẫn phải nóng.')])
V('yb4', 'A2', ('你寫了什麼？念。', 'Cháu viết gì? Đọc đi.'), [
  ('「對不起，您等太久了，咖啡也不熱。」', '"Xin lỗi, chị đợi quá lâu, cà phê cũng không nóng."', '可以。', 'Được.'),
  ('「謝謝您告訴我們。請您再來，好嗎？」', '"Cảm ơn chị đã cho chúng tôi biết. Mời chị tới lần nữa nha?"', '……不錯。', '…Không tệ.'),
  ('「對不起，可是您也來得太晚了。」', '"Xin lỗi, nhưng chị cũng tới trễ quá."', '有「可是」，就不是道歉。', 'Có chữ "nhưng" thì không phải xin lỗi.', 'Sau lời xin lỗi mà thêm 可是 để trách lại thì lời xin lỗi mất giá trị.')])
V('yb4', 'B2', ('一個字一個字念給我聽。', 'Đọc từng chữ cho chú nghe.'), [
  ('「那天讓您受到冷落，是我們的疏忽，謹向您致歉。」', '"Hôm đó để chị bị bỏ quên là sơ suất của chúng tôi, xin trân trọng gửi lời xin lỗi tới chị."', '正式。誠懇。貼。', 'Trang trọng. Thành khẩn. Đăng.'),
  ('「一杯咖啡涼了可以重做，一位客人失望了，我們很在乎。」', '"Một ly cà phê nguội có thể làm lại, một vị khách thất vọng thì chúng tôi rất bận lòng."', '……這句，我會記得。', '…Câu này chú sẽ nhớ.'),
  ('「如果您覺得不舒服，那我們很遺憾。」', '"Nếu chị cảm thấy khó chịu thì chúng tôi rất tiếc."', '「如果」？她已經說了。重寫。', '"Nếu"? Cô ấy nói rồi còn gì. Viết lại.', 'Chữ 如果 khiến lời xin lỗi thành né tránh. Hãy nhận thẳng: 是我們的疏忽.')])
V('yb5', 'A2', ('一個人。今天要等多久？', 'Một người. Hôm nay phải đợi bao lâu?'), [
  ('五分鐘。請坐這裡。', 'Năm phút ạ. Mời chị ngồi đây.', '五分鐘？好，我看手錶。', 'Năm phút? Được, tôi xem đồng hồ.'),
  ('很快！請先喝水。', 'Nhanh lắm ạ! Mời chị uống nước trước.', '……謝謝。', '…Cảm ơn.'), None])
V('yb5', 'B2', ('一位，靠窗。希望今天不用等到咖啡變冰的。', 'Một người, ngồi gần cửa sổ. Mong là hôm nay không phải đợi tới lúc cà phê thành đá.'), [
  ('您放心，五分鐘之內一定送到，請跟我來。', 'Chị yên tâm, trong vòng năm phút nhất định có, mời chị theo tôi.', '「一定」？好，我開始計時了。', '"Nhất định"? Được, tôi bắt đầu bấm giờ đây.'),
  ('靠窗的位子剛好空著，我先幫您倒杯溫水。', 'Chỗ gần cửa sổ vừa trống, để tôi rót cho chị ly nước ấm trước.', '溫的……嗯，有進步。', 'Ấm… ừm, có tiến bộ.'),
  ('冰咖啡比較貴，要加二十塊喔。', 'Cà phê đá mắc hơn, phải thêm hai mươi đồng ạ.', '……我是在諷刺，你聽不出來嗎？', '…Tôi đang mỉa mai, cậu không nghe ra à?', '等到咖啡變冰 là lời mỉa: đợi lâu quá nên nguội. Hãy đáp bằng cam kết thời gian.')])
V('yb6', 'A2', ('上次，我的咖啡不熱。', 'Lần trước cà phê của tôi không nóng.'), [
  ('對不起！今天的很熱，請小心。', 'Xin lỗi chị! Hôm nay nóng lắm, chị cẩn thận.', '嗯，很熱。……四分鐘。', 'Ừm, nóng thật. …Bốn phút.'),
  ('您是上次那位客人嗎？謝謝您再來。', 'Chị là vị khách lần trước ạ? Cảm ơn chị đã tới lần nữa.', '你知道了喔。你寫的，我看了三次。', 'Cậu biết rồi à. Cái cậu viết, tôi đọc ba lần.'),
  ('上次是上次，今天是今天。', 'Lần trước là lần trước, hôm nay là hôm nay.', '所以……你不想道歉？', 'Vậy là… cậu không muốn xin lỗi?', 'Khách đang nhắc lại chuyện không vui. Hãy xin lỗi trước đã.')])
V('yb6', 'B2', ('老實說，我本來不打算再來。上次那杯涼掉的拿鐵，我印象很深。', 'Nói thật, tôi vốn không định tới nữa. Ly latte nguội lần trước, tôi ấn tượng sâu lắm.'), [
  ('換作是我也會失望。這杯剛做好，請您趁熱嘗嘗。', 'Là tôi thì tôi cũng thất vọng. Ly này vừa pha xong, mời chị nếm lúc còn nóng.', '……四分鐘。奶泡也很細。', '…Bốn phút. Bọt sữa cũng mịn.'),
  ('那則留言讓我們開了一個早上的會，謝謝您肯回來。', 'Bình luận đó khiến chúng tôi họp cả buổi sáng, cảm ơn chị đã chịu quay lại.', '為了我一則留言開會？……你們很認真耶。', 'Họp vì một bình luận của tôi? …Mấy người nghiêm túc ghê.'),
  ('印象深就好，這就是我們的特色。', 'Ấn tượng sâu là tốt, đó là nét riêng của quán.', '……冷咖啡，是特色？', '…Cà phê nguội là nét riêng?', '印象很深 ở đây là ấn tượng xấu. Đừng tự khen, hãy xin lỗi.')])
V('yb7', 'A2', ('我說你們不好，你們不生氣嗎？', 'Tôi chê quán, mọi người không giận à?'), [
  ('不生氣，您說得對。', 'Không giận ạ, chị nói đúng.', '……你很老實。', '…Cậu thật thà.'),
  ('不會，您告訴我們，我們才會更好。', 'Không ạ, chị nói cho chúng tôi biết thì chúng tôi mới tốt hơn được.', '這句話很好聽。', 'Câu này nghe hay đó.'),
  ('很生氣，可是我不能說。', 'Giận lắm ạ, nhưng tôi không được nói.', '你……已經說了耶。', 'Cậu… nói ra rồi còn gì.')])
V('yb7', 'B2', ('別家收到一顆星，不是裝沒看到，就是罵回來。你們怎麼這麼客氣？', 'Quán khác nhận một sao, không giả vờ không thấy thì cũng mắng lại. Sao quán cậu lịch sự vậy?'), [
  ('因為您寫的是事實，我們沒有理由反駁。', 'Vì điều chị viết là sự thật, chúng tôi không có lý do gì để cãi.', '……難怪街上的人都說這家店有人情味。', '…Hèn chi người trong phố đều bảo quán này có tình người.'),
  ('願意花時間批評的客人，其實是在幫我們的忙。', 'Vị khách chịu bỏ thời gian góp ý, thật ra là đang giúp chúng tôi.', '這句話，我可以引用嗎？', 'Câu này tôi trích lại được không?'),
  ('我們罵過了，只是您沒聽到。', 'Chúng tôi mắng rồi, chỉ là chị không nghe thấy thôi.', '哈，你還真敢說。', 'Ha, cậu cũng dám nói thật.', 'Đùa kiểu này với khách khó tính rất dễ mất lòng. Hãy nói điều bạn trân trọng.')])
V('yb8', 'A2', ('你們有什麼好吃的甜點？', 'Quán có món ngọt nào ngon?'), [
  ('檸檬蛋糕，有一點酸，很好吃。', 'Bánh chanh ạ, hơi chua một chút, ngon lắm.', '好，我要一塊。', 'Được, cho tôi một miếng.'),
  ('布丁！小晴剛做好的。', 'Pudding ạ! Tiểu Tình vừa làm xong.', '剛做好的？好，我要這個。', 'Vừa làm xong? Được, tôi lấy cái này.'),
  ('我不知道，我不吃甜的。', 'Tôi không biết, tôi không ăn đồ ngọt.', '那你可以問別人啊。', 'Vậy thì cậu hỏi người khác đi chứ.', 'Nếu không rành món, hãy nói 我幫您問一下, đừng bỏ lửng.')])
V('yb8', 'B2', ('咖啡過關了。甜點呢？別跟我說「都很好吃」，那等於沒說。', 'Cà phê đạt rồi. Còn món ngọt? Đừng bảo tôi "món nào cũng ngon", nói vậy bằng không.'), [
  ('檸檬蛋糕的酸味能把拿鐵的奶香襯托出來，也不會太甜。', 'Vị chua của bánh chanh làm nổi hương sữa của latte, mà cũng không ngọt quá.', '說得出理由，我就願意試。', 'Nói được lý do thì tôi chịu thử.'),
  ('布丁剛出爐，外表普通，但焦糖是小晴熬了一個小時的。', 'Pudding vừa ra lò, bề ngoài bình thường, nhưng caramel là Tiểu Tình nấu suốt một tiếng.', '一個小時？好，我想知道那是什麼味道。', 'Một tiếng? Được, tôi muốn biết đó là vị gì.'),
  ('最貴的那個最好吃。', 'Món mắc nhất là ngon nhất.', '……你剛剛的分數又掉了。', '…Điểm của cậu vừa tụt lại rồi.', 'Giá không nói lên vị. Hãy tả: chua, béo, giòn, hợp với gì.')])
V('ybA', 'A2', ('「五顆星！咖啡很熱，人很好！」', '"Năm sao! Cà phê rất nóng, người rất tốt!"'))
V('ybA', 'B2', ('「從一顆星到五顆星，中間隔著一杯願意重做的拿鐵。」', '"Từ một sao tới năm sao, ở giữa là một ly latte mà họ sẵn lòng làm lại."'))
V('ybB', 'A2', ('五顆星。很好。……去洗杯子。', 'Năm sao. Tốt. …Đi rửa ly đi.'))
V('ybB', 'B2', ('五顆星。別得意。明天的客人，還沒喝到咖啡。', 'Năm sao. Đừng đắc ý. Khách ngày mai vẫn chưa được uống cà phê.'))
# ---------------------------------------------------------------- Tiệc tất niên
V('yc1', 'A2', ('救命！六點要吃尾牙！你還在工作？', 'Cứu với! Sáu giờ ăn tiệc tất niên! Cậu còn làm việc à?'), [
  ('快好了，等我五分鐘！', 'Sắp xong rồi, đợi mình năm phút!', '五分鐘？我好餓！', 'Năm phút? Mình đói lắm!'),
  ('尾牙是什麼？我第一次去。', 'Tiệc 尾牙 là gì? Mình đi lần đầu.', '老闆請大家吃飯，還有禮物！', 'Sếp mời mọi người ăn cơm, còn có quà nữa!'), None])
V('yc1', 'B2', ('救命！一年就這麼一次尾牙，你居然還在跟報告奮鬥？', 'Cứu với! Một năm mới có một lần tiệc tất niên, vậy mà cậu còn vật lộn với báo cáo?'), [
  ('剩最後一段結論，寫完我立刻關機！', 'Còn đoạn kết luận cuối cùng, viết xong là mình tắt máy ngay!', '結論就寫「我餓了」，走啦！', 'Kết luận cứ viết "tôi đói rồi", đi thôi!'),
  ('我是新人，想先請教你，尾牙有什麼規矩嗎？', 'Mình là người mới, muốn hỏi cậu trước, tiệc tất niên có quy tắc gì không?', '有！第一，吃飽。第二，抽大獎。第三，不要坐錯位子！', 'Có! Một là ăn no. Hai là trúng giải lớn. Ba là đừng ngồi nhầm chỗ!'),
  ('奮鬥？我沒有跟任何人打架。', 'Vật lộn? Mình có đánh nhau với ai đâu.', '是「努力工作」的意思啦！我快瘋了！', 'Nghĩa là "làm việc cật lực" mà! Mình điên mất!', '奮鬥 là phấn đấu, nỗ lực. 打架 mới là đánh nhau.')])
V('yc2', 'A2', ('等等！不要坐那裡！雞在看你！', 'Khoan! Đừng ngồi đó! Con gà đang nhìn cậu kìa!'), [
  ('雞為什麼看我？', 'Sao con gà lại nhìn mình?', '以前的人說，雞看誰，誰就沒有工作了！', 'Người xưa bảo gà nhìn ai thì người đó mất việc!'),
  ('謝謝！我坐你旁邊，好嗎？', 'Cảm ơn! Mình ngồi cạnh cậu nha?', '安啦！來，這裡肉最多！', 'Yên tâm! Lại đây, chỗ này nhiều thịt nhất!'), None])
V('yc2', 'B2', ('等等！你有沒有看到雞頭的方向？坐下去就等於遞辭呈啊！', 'Khoan! Cậu có thấy hướng cái đầu gà không? Ngồi xuống là như nộp đơn thôi việc đó!'), [
  ('這個習俗我聽過，不過現在應該只是開玩笑吧？', 'Tục này mình có nghe, nhưng giờ chắc chỉ là đùa thôi chứ?', '是玩笑，但是你看，經理偷偷把盤子轉走了！', 'Là đùa, nhưng cậu xem kìa, trưởng phòng lén xoay cái dĩa đi rồi!'),
  ('多虧你提醒，不然我明天就得找工作了。', 'May nhờ cậu nhắc, không thì mai mình phải đi tìm việc.', '安啦！要走也是我先走，我偷吃了兩塊！', 'Yên tâm! Có đi thì mình đi trước, mình ăn vụng hai miếng rồi!'),
  ('那我把雞頭吃掉，問題就解決了。', 'Vậy mình ăn luôn cái đầu gà là xong chuyện.', '不行！第一個動筷子的要是總經理！', 'Không được! Người động đũa đầu tiên phải là tổng giám đốc!', 'Ở tiệc công ty nên đợi sếp hoặc người lớn tuổi động đũa trước.')])
V('yc3', 'A2', ('阿寶，謝謝你今年的努力。來，喝一杯。', 'A Bảo, cảm ơn cậu đã cố gắng năm nay. Nào, uống một ly.'), [
  ('謝謝經理。我要騎車，我喝茶，好嗎？', 'Cảm ơn trưởng phòng. Tôi phải chạy xe, tôi uống trà được không ạ?', '騎車不能喝酒。你做得對。', 'Chạy xe thì không được uống rượu. Cậu làm đúng.'),
  ('謝謝經理，今年您幫我很多。', 'Cảm ơn trưởng phòng, năm nay ông giúp tôi nhiều lắm.', '嗯。明年也一起努力。', 'Ừm. Sang năm cũng cùng cố gắng.'), None])
V('yc3', 'B2', ('阿寶，月河街的案子，你功不可沒。這杯，我先乾為敬。', 'A Bảo, dự án phố Nguyệt Hà, công của cậu không thể không kể tới. Ly này tôi xin cạn trước để tỏ lòng.'), [
  ('不敢當，都是經理帶得好。待會兒還得騎車，我就以茶代酒了。', 'Tôi không dám nhận, đều nhờ trưởng phòng dẫn dắt. Lát nữa còn phải chạy xe, tôi xin lấy trà thay rượu ạ.', '好。有分寸的人，讓人放心。', 'Tốt. Người biết chừng mực khiến người ta yên tâm.'),
  ('要不是您在會議上替我說話，這個案子早就被退回了。', 'Nếu không nhờ ông nói đỡ trong cuộc họp thì dự án này đã bị trả về từ lâu.', '……我只是說了事實。', '…Tôi chỉ nói sự thật.'),
  ('經理，您喝光就好，我在旁邊看。', 'Trưởng phòng cứ uống cạn đi, tôi đứng xem là được.', '……至少，舉個杯子。', '…Ít nhất cũng nâng ly lên.', 'Người ta kính rượu thì nên nâng ly đáp lại, dù trong ly là trà hay nước.')])
V('yc4', 'A2', ('你是阿寶。今年你學會什麼？', 'Cậu là A Bảo. Năm nay cậu học được gì?'), [
  ('我學會先聽，再說。', 'Tôi học được là nghe trước, nói sau.', '很好。很多人不會。', 'Tốt lắm. Nhiều người không biết đâu.'),
  ('我學會跟店裡的人做朋友。', 'Tôi học được cách làm bạn với người ở các cửa hàng.', '……這個，學校不教。', '…Cái này trường học không dạy.'),
  ('我學會吃很多東西。', 'Tôi học được cách ăn thật nhiều.', '嗯。那工作呢？', 'Ừm. Còn công việc?', 'Tổng giám đốc hỏi về công việc trong năm. Nêu một điều bạn học được khi làm.')])
V('yc4', 'B2', ('阿寶。換成一句話，你這一年最大的收穫是什麼？', 'A Bảo. Gói lại trong một câu, thu hoạch lớn nhất của cậu năm nay là gì?'), [
  ('原來說服別人之前，得先讓自己被說服。', 'Hóa ra trước khi thuyết phục người khác thì phải để chính mình được thuyết phục đã.', '……有意思。明年，你來帶新人。', '…Thú vị. Sang năm cậu hướng dẫn người mới.'),
  ('數字會告訴你發生了什麼，人才會告訴你為什麼。', 'Con số cho ta biết chuyện gì xảy ra, còn con người mới cho ta biết vì sao.', '停。再說一次，我寫下來。', 'Dừng. Nói lại lần nữa, tôi ghi lại.'),
  ('最大的收穫是年終獎金。', 'Thu hoạch lớn nhất là tiền thưởng cuối năm.', '誠實。可是，還沒發。', 'Thành thật đó. Nhưng mà chưa phát.', 'Thành thật nhưng bỏ lỡ cơ hội gây ấn tượng. Nêu một bài học cụ thể.')])
V('yc5', 'A2', ('現在請阿寶來抽獎！先跟大家說幾句話！', 'Giờ mời A Bảo lên bốc thăm! Nói với mọi người vài câu trước nào!'), [
  ('祝大家新年快樂！', 'Chúc mọi người năm mới vui vẻ!', '好！大家拍手！', 'Hay! Mọi người vỗ tay!'),
  ('大家好，我有一點緊張。', 'Chào mọi người, tôi hơi hồi hộp.', '哈哈，沒關係！抽吧！', 'Ha ha, không sao! Bốc đi!'), None])
V('yc5', 'B2', ('各位來賓！接下來最刺激的時刻，有請阿寶上台！來，先炒熱一下氣氛！', 'Thưa quý vị! Tiếp theo là giây phút gay cấn nhất, xin mời A Bảo lên sân khấu! Nào, khuấy động không khí trước đã!'), [
  ('祝各位業績長紅，體重不要跟著漲！', 'Chúc mọi người doanh số tăng đều, còn cân nặng thì đừng tăng theo!', '哇！全場笑翻了！主持棒給你啦！', 'Oa! Cả hội trường cười lăn! Trao luôn micro cho cậu!'),
  ('我不太會說話，那就把時間留給大獎吧！', 'Tôi không khéo nói lắm, vậy xin nhường thời gian cho giải lớn!', '高招！大家最愛聽的就是這一句！', 'Cao tay! Mọi người thích nghe nhất chính là câu này!'),
  ('氣氛很熱，請把冷氣開強一點。', 'Không khí nóng quá, xin mở máy lạnh mạnh lên.', '不是那種熱啦！我快瘋了！', 'Không phải nóng kiểu đó! Mình điên mất!', '炒熱氣氛 là làm không khí sôi động, không liên quan tới nhiệt độ.')])
V('yc6', 'A2', ('幾號？幾號？快說！', 'Số mấy? Số mấy? Nói mau!'), [
  ('八十八號！是誰？', 'Số tám mươi tám! Là ai?', '八十八！誰有八十八？', 'Tám mươi tám! Ai có số tám mươi tám?'),
  ('我看看……是八十八號。', 'Để tôi xem… là số tám mươi tám.', '八十八號！請上台！', 'Số tám mươi tám! Mời lên sân khấu!'),
  ('八十八塊！', 'Tám mươi tám đồng!', '八十八「塊」？獎品這麼便宜！', 'Tám mươi tám "đồng"? Giải thưởng rẻ vậy!', '塊 dùng cho tiền. Số thứ tự dùng 號.')])
V('yc6', 'B2', ('抽出來了！各位手上的號碼看仔細，幸運兒到底是幾號？', 'Bốc ra rồi! Mọi người nhìn kỹ con số trên tay, người may mắn rốt cuộc là số mấy?'), [
  ('兩個八，八十八號！恭喜這位得主！', 'Hai con tám, số tám mươi tám! Chúc mừng người trúng giải!', '八十八！怎麼沒有人站起來？', 'Tám mươi tám! Sao không ai đứng lên?'),
  ('為了公平，我再確認一次：八十八號，沒有念錯。', 'Để công bằng, tôi xác nhận lại lần nữa: số tám mươi tám, không đọc nhầm.', '欸，經理怎麼低著頭在看口袋……', 'Ơ, sao trưởng phòng cúi đầu nhìn túi áo kìa…'),
  ('這個號碼就是我自己，不好意思。', 'Số này chính là của tôi, ngại quá.', '你的是十二號！我看到了！別鬧了！', 'Của cậu là số mười hai! Mình thấy rồi! Đừng đùa nữa!', 'Đọc đúng con số trên giấy: 八十八號.')])
V('yc7', 'A2', ('……八十八號是我。是什麼禮物？', '…Số tám mươi tám là tôi. Quà gì vậy?'), [
  ('恭喜經理！是電鍋，很大！', 'Chúc mừng trưởng phòng! Là nồi cơm điện, lớn lắm!', '電鍋。……真的很大。', 'Nồi cơm điện. …Lớn thật.'),
  ('是電鍋，您可以在家煮飯。', 'Là nồi cơm điện, ông có thể nấu cơm ở nhà.', '……我很久沒煮飯了。', '…Lâu rồi tôi không nấu cơm.'),
  ('恭喜經理！您今年八十八歲！', 'Chúc mừng trưởng phòng! Năm nay ông tám mươi tám tuổi!', '……我四十五歲。', '…Tôi bốn mươi lăm tuổi.', 'Số trúng thưởng không phải tuổi. Nói 恭喜經理中獎.')])
V('yc7', 'B2', ('……是我的號碼。我從來沒有中過獎。獎品是？', '…Là số của tôi. Tôi chưa từng trúng thưởng bao giờ. Giải là gì?'), [
  ('恭喜您破了紀錄！是十人份的大電鍋，實用又氣派！', 'Chúc mừng ông phá kỷ lục! Là nồi cơm điện mười người ăn, vừa thiết thực vừa oách!', '十人份。……我家，沒有十個人。', 'Mười người ăn. …Nhà tôi không có mười người.'),
  ('是電鍋。說不定這是在提醒您，早點下班回家吃飯。', 'Là nồi cơm điện. Biết đâu nó nhắc ông tan làm sớm về nhà ăn cơm.', '……你說的話，有時候比報告還準。', '…Lời cậu nói, đôi khi còn chuẩn hơn báo cáo.'),
  ('獎品太普通了，您還是別期待。', 'Giải thưởng thường lắm, ông đừng mong đợi.', '……已經期待了。', '…Đã mong đợi rồi.', 'Lúc trao giải nên nói vui vẻ, đừng làm người nhận cụt hứng.')])
V('yc8', 'A2', ('我家有電鍋了。你一個人住嗎？', 'Nhà tôi có nồi cơm điện rồi. Cậu sống một mình à?'), [
  ('對，我不會煮飯，常常吃麵。', 'Dạ, tôi không biết nấu cơm, thường ăn mì.', '常常。……這樣對身體不好。', 'Thường xuyên. …Vậy không tốt cho sức khỏe.'),
  ('小傑很愛吃，您可以送他。', 'Tiểu Kiệt thích ăn lắm, ông có thể tặng cậu ấy.', '小傑。……好主意。', 'Tiểu Kiệt. …Ý hay.'),
  ('不是，我跟電鍋一起住。', 'Không, tôi sống cùng nồi cơm điện.', '……你有電鍋？那就不用送了。', '…Cậu có nồi rồi? Vậy khỏi tặng.', 'Đáp 一個人住 hoặc 跟家人一起住. Nói đùa vậy thì mất quà.')])
V('yc8', 'B2', ('這麼大的東西，放在我家只會積灰塵。你平常三餐怎麼解決？', 'Thứ lớn vậy để ở nhà tôi chỉ tổ bám bụi. Bình thường ba bữa cậu giải quyết thế nào?'), [
  ('不瞞您說，加班的日子，我都靠泡麵撐過去。', 'Không giấu gì ông, những ngày tăng ca tôi toàn cầm cự bằng mì gói.', '是我讓你加班的。……這個，你拿去。', 'Là tôi bắt cậu tăng ca. …Cái này cậu cầm lấy.'),
  ('我還好，倒是小傑，月底常常只吃白吐司。', 'Tôi thì ổn, chứ Tiểu Kiệt cuối tháng toàn ăn bánh mì trắng.', '白吐司。……他為什麼不早說？', 'Bánh mì trắng. …Sao cậu ta không nói sớm?'),
  ('三餐不是用來解決的，是用來吃的。', 'Ba bữa không phải để giải quyết, mà là để ăn.', '……你今天，是不是喝了酒？', '…Hôm nay cậu uống rượu à?', '三餐怎麼解決 là cách hỏi "ăn uống thế nào".')])
V('ycA', 'A2', ('電鍋在你桌上。裡面有我寫的食譜。要吃飯。', 'Nồi cơm điện ở trên bàn cậu. Bên trong có công thức tôi viết. Phải ăn cơm đó.'))
V('ycA', 'B2', ('電鍋已置於你的座位，內附食譜六份。本週起，請勿再以泡麵充飢。', 'Nồi cơm điện đã đặt tại chỗ ngồi của cậu, kèm sáu tờ công thức. Kể từ tuần này, xin đừng lót dạ bằng mì gói nữa.'))
V('ycB', 'A2', ('救命！經理給我一個電鍋！他是不是生氣了？', 'Cứu với! Trưởng phòng cho mình một cái nồi cơm điện! Có phải ông ấy giận không?'))
V('ycB', 'B2', ('救命！經理面無表情地塞給我一個電鍋，這是暗示我回家吃自己嗎？', 'Cứu với! Trưởng phòng mặt lạnh tanh dúi cho mình cái nồi cơm điện, đây là ám chỉ mình về nhà tự nuôi thân à?'))
# ---------------------------------------------------------------- Cú va ở ngã tư
V('yd1', 'A2', ('對不起對不起！你還好嗎？', 'Xin lỗi xin lỗi! Anh có ổn không?'), [
  ('我的腳有一點痛。', 'Chân tôi hơi đau.', '有血！怎麼辦怎麼辦！', 'Có máu! Làm sao đây làm sao đây!'),
  ('我沒事。你呢？', 'Tôi không sao. Còn cô?', '我也沒事……你人好好喔。', 'Em cũng không sao… Anh tốt bụng quá.'),
  ('不好，我的餐點很貴。', 'Không ổn, đồ ăn của tôi mắc lắm.', '我是問你的身體啦！', 'Em hỏi người anh mà!', 'Cô ấy hỏi người có sao không. Trước hết nói về cơ thể: 我的腳有一點痛.')])
V('yd1', 'B2', ('對不起對不起！我轉彎沒注意後面，你別亂動，有沒有傷到哪裡？', 'Xin lỗi xin lỗi! Em quẹo mà không để ý phía sau, anh đừng cử động, có bị thương chỗ nào không?'), [
  ('骨頭應該沒斷，不過膝蓋擦傷了一大塊。', 'Xương chắc không gãy, nhưng đầu gối trầy một mảng lớn.', '一大塊！怎麼辦怎麼辦，我車上有衛生紙！', 'Một mảng lớn! Làm sao đây làm sao đây, trên xe em có khăn giấy!'),
  ('我還能站。倒是你，臉色好白，先坐下來。', 'Tôi còn đứng được. Cô thì mặt trắng bệch, ngồi xuống trước đã.', '嗚……應該是我照顧你才對吧……', 'Hu… đáng ra em phải lo cho anh mới đúng…'),
  ('傷到我的心了。', 'Tổn thương trái tim tôi rồi.', '心臟？！我馬上叫救護車！', 'Tim hả?! Em gọi xe cấp cứu ngay!', '傷心 là đau lòng. Lúc va chạm mà nói đùa về tim thì người ta tưởng thật.')])
V('yd2', 'A2', ('我很怕……我要打電話給誰？', 'Em sợ quá… em phải gọi cho ai ạ?'), [
  ('打一一零，叫警察來。', 'Gọi 110, gọi cảnh sát tới.', '一一零……好，我打！', '110… dạ, em gọi!'),
  ('不要怕。我們先拍車子的照片。', 'Đừng sợ. Mình chụp hình xe trước.', '好……我拍，我拍。', 'Dạ… em chụp, em chụp.'),
  ('打給你的朋友，一起吃飯。', 'Gọi cho bạn cô, cùng đi ăn.', '現在吃飯？！你撞到頭了嗎？', 'Ăn bây giờ?! Anh bị đập đầu à?', 'Có va chạm thì gọi 110. Có người bị thương nặng thì gọi 119.')])
V('yd2', 'B2', ('我腦袋一片空白……是不是應該先把車開到旁邊？後面的人一直按喇叭！', 'Đầu em trống rỗng… có phải nên lái xe vào lề trước không? Người phía sau cứ bấm còi!'), [
  ('先別動，把警示燈打開，報了警再說。', 'Khoan đã, mở đèn cảnh báo lên, báo cảnh sát rồi tính.', '警示燈、警示燈……是這個！好了！', 'Đèn cảnh báo, đèn cảnh báo… cái này! Xong!'),
  ('先把現場拍清楚，四個角度都要，再移車也不遲。', 'Chụp hiện trường cho rõ trước, đủ bốn góc, rồi dời xe cũng chưa trễ.', '四個角度……你怎麼這麼有經驗？', 'Bốn góc… sao anh có kinh nghiệm vậy?'),
  ('腦袋空白的話，畫一點東西上去吧。', 'Đầu trống rỗng thì vẽ gì đó lên đi.', '……蛤？你是不是有腦震盪？', '…Hả? Có phải anh bị chấn động não không?', '腦袋一片空白 là hoảng tới mức không nghĩ được gì.')])
V('yd3', 'A2', ('您好，請給我看駕照。發生什麼事？', 'Chào anh, cho tôi xem bằng lái. Có chuyện gì vậy?'), [
  ('我往前走，她往右邊走，就撞到了。', 'Tôi đi thẳng, cô ấy đi sang phải, vậy là va vào nhau.', '好，我寫下來。', 'Được, tôi ghi lại.'),
  ('駕照在這裡。我的車有錄影。', 'Bằng lái đây ạ. Xe tôi có quay phim.', '有錄影？太好了。', 'Có quay phim? Tốt quá.'),
  ('沒事，我們在聊天。', 'Không có gì, chúng tôi đang tán gẫu.', '在馬路中間聊天？', 'Tán gẫu giữa đường?', 'Cảnh sát cần biết vụ va chạm: ai đi hướng nào, va vào đâu.')])
V('yd3', 'B2', ('您好，請出示駕照、行照。雙方的行進方向和碰撞位置，請您描述一下。', 'Chào anh, mời xuất trình bằng lái, đăng ký xe. Xin mô tả hướng di chuyển của hai bên và vị trí va chạm.'), [
  ('我沿著右側直行，對方沒打方向燈就切過來。', 'Tôi đi thẳng dọc bên phải, bên kia không bật xi nhan đã cắt sang.', '沒打方向燈。小姐，是這樣嗎？……好，了解。', 'Không bật xi nhan. Cô ơi, có đúng vậy không? …Được, tôi rõ.'),
  ('與其由我描述，不如看行車記錄器，比較客觀。', 'Thay vì để tôi mô tả, chi bằng xem camera hành trình cho khách quan.', '很好，請保留檔案，不要刪除。', 'Rất tốt, xin giữ lại tệp, đừng xóa.'),
  ('方向是往前，位置是在地球上。', 'Hướng là về phía trước, vị trí là trên Trái Đất.', '請配合，我需要具體的資訊。', 'Xin hợp tác, tôi cần thông tin cụ thể.', '具體 là cụ thể: đường nào, làn nào, va ở phần nào của xe.')])
V('yd4', 'A2', ('那時候是紅燈還是綠燈？您騎多快？', 'Lúc đó đèn đỏ hay đèn xanh? Anh chạy nhanh cỡ nào?'), [
  ('您看錄影，是綠燈，三十公里。', 'Anh xem đoạn phim đi, đèn xanh, ba mươi cây số.', '對，看得很清楚。', 'Đúng, thấy rất rõ.'),
  ('綠燈。我騎得不快，三十公里。', 'Đèn xanh. Tôi chạy không nhanh, ba mươi cây số.', '好，綠燈，三十。', 'Được, đèn xanh, ba mươi.'),
  ('綠燈。多快，我不知道。', 'Đèn xanh. Nhanh cỡ nào thì tôi không biết.', '沒關係，不知道就說不知道。', 'Không sao, không biết thì nói không biết.'),
  ('我騎得比她快。', 'Tôi chạy nhanh hơn cô ấy.', '請說數字，大概幾公里？', 'Xin nói con số, khoảng mấy cây số?', 'Câu này không cho biết đèn gì, tốc độ bao nhiêu, mà còn dễ gây hiểu lầm.')])
V('yd4', 'B2', ('請您回想一下，通過路口時的燈號，還有煞車前的車速。', 'Xin anh nhớ lại đèn tín hiệu khi qua giao lộ, và tốc độ trước khi thắng.'), [
  ('影片右下角有時速，三十一，燈號也拍到了，是綠燈。', 'Góc phải dưới video có ghi tốc độ, ba mươi mốt, đèn cũng quay được, là đèn xanh.', '證據完整，這樣責任就好釐清了。', 'Chứng cứ đầy đủ, như vầy thì dễ làm rõ trách nhiệm.'),
  ('綠燈剛亮不久，我才起步，頂多三十公里。', 'Đèn xanh vừa bật, tôi mới lăn bánh, nhiều nhất ba mươi cây số.', '起步不久，三十以內。我記錄了。', 'Vừa lăn bánh, trong vòng ba mươi. Tôi ghi rồi.'),
  ('確定是綠燈。至於車速，我只能說不快，不想隨便猜。', 'Chắc chắn là đèn xanh. Còn tốc độ, tôi chỉ có thể nói là không nhanh, không muốn đoán bừa.', '這樣回答很負責任，我們會再比對。', 'Trả lời vậy là có trách nhiệm, chúng tôi sẽ đối chiếu thêm.'),
  ('反正錯的不是我，燈號不重要。', 'Dù sao người sai không phải tôi, đèn gì không quan trọng.', '很重要。責任就是靠這個判斷的。', 'Rất quan trọng. Trách nhiệm được phán đoán nhờ cái này.', 'Đèn tín hiệu là căn cứ chính. Hãy trả lời đúng câu hỏi, đừng tự kết luận ai sai.')])
V('yd5', 'A2', ('喂！我的飯呢？我等了四十分鐘！', 'A lô! Cơm của tôi đâu? Tôi đợi bốn mươi phút rồi!'), [
  ('對不起，我的車被撞了，店家會再做一份。', 'Xin lỗi chị, xe tôi bị tông, quán sẽ làm lại một phần.', '被撞了？你沒事吧？算了算了，不急！', 'Bị tông? Anh không sao chứ? Thôi thôi, không vội!'),
  ('對不起，今天不能送了，錢會還您。', 'Xin lỗi chị, hôm nay không giao được nữa, tiền sẽ trả lại chị.', '怎麼了？你的聲音怪怪的，還好嗎？', 'Sao vậy? Giọng anh lạ lắm, ổn không?'), None])
V('yd5', 'B2', ('喂！地圖上你四十分鐘沒動了！我的餐是去環島了嗎？', 'A lô! Trên bản đồ anh đứng yên bốn mươi phút rồi! Đồ ăn của tôi đi vòng quanh đảo à?'), [
  ('非常抱歉，路上發生擦撞，餐點翻了，我已經通知店家重做。', 'Vô cùng xin lỗi, trên đường xảy ra va quẹt, đồ ăn đổ rồi, tôi đã báo quán làm lại.', '擦撞？快快快，先顧你自己！餐我自己去拿！', 'Va quẹt? Mau mau mau, lo cho anh trước đi! Đồ ăn tôi tự đi lấy!'),
  ('我出了點狀況，沒辦法繼續送，取消的話不會跟您收錢。', 'Tôi gặp chút chuyện, không giao tiếp được, nếu hủy thì không thu tiền chị.', '什麼狀況？……車禍？！算了算了，人平安就好！', 'Chuyện gì? …Tai nạn?! Thôi thôi, người bình an là được!'),
  ('對，它現在到花蓮了。', 'Đúng, giờ nó tới Hoa Liên rồi.', '你還有心情開玩笑？！', 'Anh còn tâm trạng đùa à?!', '環島 ở đây là lời mỉa của khách. Đang trễ thì nên xin lỗi và giải thích, đừng đùa theo.')])
V('yd6', 'A2', ('您的腳還有血。要叫救護車嗎？', 'Chân anh vẫn còn máu. Có cần gọi xe cấp cứu không?'), [
  ('不用，我可以自己去看醫生。', 'Không cần, tôi tự đi khám được.', '好，看完醫生，請拿證明。', 'Được, khám xong nhớ lấy giấy chứng nhận.'),
  ('我明天還要去警察局嗎？', 'Mai tôi có phải tới đồn cảnh sát nữa không?', '要。今天先看醫生。', 'Có. Hôm nay khám trước đã.'),
  ('不用，喝水就好了。', 'Không cần, uống nước là khỏi.', '喝水沒有用，請去看醫生。', 'Uống nước không có tác dụng, xin đi khám.')])
V('yd6', 'B2', ('傷口不小，有些內傷當下不一定有感覺。需要幫您叫救護車嗎？', 'Vết thương không nhỏ, có những chấn thương bên trong lúc đó chưa chắc cảm thấy. Có cần gọi xe cấp cứu giúp anh không?'), [
  ('我請同事載我去急診，診斷證明也會一起申請。', 'Tôi nhờ đồng nghiệp chở tới phòng cấp cứu, cũng sẽ xin luôn giấy chứng nhận thương tích.', '很好，那份證明以後理賠會用到。', 'Rất tốt, giấy đó sau này dùng khi đòi bồi thường.'),
  ('我就醫以後再補做筆錄，這樣程序上可以嗎？', 'Tôi đi khám xong rồi mới bổ sung lời khai, về thủ tục có được không ạ?', '可以，傷者優先。這是我的聯絡電話。', 'Được, ưu tiên người bị thương. Đây là số liên lạc của tôi.'),
  ('內傷？我的心情確實不好。', 'Tổn thương bên trong? Tâm trạng tôi đúng là không tốt.', '內傷是指身體裡面的傷。請您務必就醫。', 'Nội thương là vết thương bên trong cơ thể. Xin anh nhất định phải đi khám.', '內傷 là chấn thương bên trong người, không phải chuyện tâm trạng.')])
V('yd7', 'A2', ('阿德先生，車子修好了嗎？多少錢？', 'Anh Đức ơi, xe sửa xong chưa ạ? Bao nhiêu tiền?'), [
  ('修好了，三千二。我傳收據給你。', 'Sửa xong rồi, ba ngàn hai. Tôi gửi hóa đơn cho cô.', '好！謝謝你！', 'Dạ! Cảm ơn anh!'),
  ('你有保險嗎？先問他們吧。', 'Cô có bảo hiểm không? Hỏi họ trước đi.', '有耶！我忘記了！', 'Có ạ! Em quên mất!'),
  ('修好了，一百萬。', 'Sửa xong rồi, một triệu.', '一、一百萬？！', 'Một, một triệu?!', 'Đừng đùa về số tiền bồi thường. Nói đúng con số và gửi 收據.')])
V('yd7', 'B2', ('阿德先生，修車費、醫藥費，還有你那幾天沒辦法工作的損失，請全部算給我。', 'Anh Đức ơi, tiền sửa xe, tiền thuốc, cả phần thu nhập mất mấy hôm anh không đi làm được, xin anh tính hết cho em.'), [
  ('單據我都整理好了，一共五千六，一毛都沒有多算。', 'Giấy tờ tôi sắp xếp xong rồi, tổng cộng năm ngàn sáu, không tính dư một hào.', '連計算過程都有……謝謝你這麼清楚。', 'Có cả cách tính luôn… cảm ơn anh rõ ràng như vậy.'),
  ('你先通知保險公司，理賠的部分由他們處理，你負擔會輕一點。', 'Cô báo công ty bảo hiểm trước, phần bồi thường để họ xử lý, gánh nặng của cô sẽ nhẹ hơn.', '你居然替我省錢……我真的很抱歉。', 'Anh lại còn tiết kiệm giùm em… em thật sự xin lỗi.'),
  ('損失很大，我要你負責我的一輩子。', 'Tổn thất lớn lắm, tôi muốn cô chịu trách nhiệm cả đời tôi.', '……你在求婚嗎？', '…Anh đang cầu hôn à?', '負責一輩子 nghe như cầu hôn. Bàn bồi thường thì chỉ nói các khoản có giấy tờ.')])
V('yd8', 'A2', ('我寫好了。你看一下，可以嗎？', 'Em viết xong rồi. Anh xem thử, được không ạ?'), [
  ('錢跟日期都對，我簽名。', 'Tiền và ngày đều đúng, tôi ký tên.', '太好了……我今天可以睡覺了。', 'Tốt quá… hôm nay em ngủ được rồi.'),
  ('可以。以後開車要小心喔。', 'Được. Sau này lái xe cẩn thận nha.', '會！我現在都看三次！', 'Dạ! Giờ em toàn nhìn ba lần!'),
  ('我看不懂，可是我簽。', 'Tôi đọc không hiểu, nhưng tôi ký.', '不行啦！你要看懂再簽！', 'Không được! Anh phải hiểu rồi mới ký!', 'Không hiểu thì phải hỏi trước khi ký.')])
V('yd8', 'B2', ('和解書我請保險公司的人看過了，條件都寫在上面，你再核對一次。', 'Giấy hòa giải em đã nhờ người bên bảo hiểm xem qua, điều kiện viết hết trên đó, anh kiểm lại lần nữa nha.'), [
  ('金額、日期、雙方姓名都無誤，那就各留一份。', 'Số tiền, ngày tháng, họ tên hai bên đều không sai, vậy mỗi người giữ một bản.', '呼……這是我這輩子最認真寫的一張紙。', 'Phù… đây là tờ giấy em viết nghiêm túc nhất đời.'),
  ('沒問題。事情過去就過去了，以後右轉前多看一眼就好。', 'Không vấn đề gì. Chuyện qua rồi thì cho qua, sau này trước khi quẹo phải nhìn thêm một cái là được.', '嗯！我現在看到機車，都想跟他們揮手。', 'Dạ! Giờ em thấy xe máy là muốn vẫy tay chào.'),
  ('既然和解了，就不用寫下來了吧？', 'Đã hòa giải rồi thì đâu cần viết ra nữa ha?', '不行不行，保險公司說一定要有書面的！', 'Không được không được, bên bảo hiểm bảo nhất định phải có văn bản!', 'Thỏa thuận miệng khó chứng minh. 和解書 bảo vệ cả hai bên.')])
V('ydA', 'A2', ('謝謝你對我這麼好。我請你喝咖啡！', 'Cảm ơn anh tốt với em như vậy. Em mời anh cà phê!'))
V('ydA', 'B2', ('那天要是換成別人，我大概會哭著回家。這杯咖啡，請你一定要收下！', 'Hôm đó mà là người khác, chắc em đã khóc về tới nhà. Ly cà phê này, xin anh nhất định phải nhận!'))
V('ydB', 'A2', ('今天我叫外送，我寫：「不用急，安全重要。」', 'Hôm nay em gọi đồ ăn, em viết: "Không cần vội, an toàn quan trọng."'))
V('ydB', 'B2', ('以後我每次點餐，備註都會寫：「寧可晚到，也要平安到。」', 'Từ nay lần nào đặt món em cũng sẽ ghi chú: "Thà tới trễ, cũng phải tới bình an."'))
# ---------------------------------------------------------------- Tấm thiệp đỏ
V('ye1', 'A2', ('明安，我是診所的護理師。星期六我結婚，您要來嗎？', 'Minh An ơi, mình là y tá ở phòng khám. Thứ Bảy mình cưới, bạn tới nha?'), [
  ('恭喜！我要去！', 'Chúc mừng! Mình sẽ đi!', '太好了！晚上六點，好嗎？', 'Tốt quá! Sáu giờ tối, được không ạ?'),
  ('恭喜！新郎是誰？', 'Chúc mừng! Chú rể là ai?', '呵呵，您認識他！星期六六點見！', 'Hì hì, bạn quen anh ấy đó! Sáu giờ thứ Bảy gặp nha!'),
  ('我不要，我還沒有女朋友。', 'Thôi, mình chưa có bạn gái.', '呵呵，是我結婚，不是您結婚喔。', 'Hì hì, mình cưới mà, đâu phải bạn cưới.', 'Cô ấy mời bạn tới dự đám cưới của cô ấy: 您要來嗎？')])
V('ye1', 'B2', ('明安，好久不見，身體都好了嗎？跟您分享一個喜訊，我下週六要步入禮堂了！', 'Minh An ơi, lâu rồi không gặp, bạn khỏe hẳn chưa? Chia sẻ với bạn một tin vui, thứ Bảy tới mình bước vào lễ đường!'), [
  ('太為您高興了！這麼重要的日子，我一定準時出席。', 'Mừng cho bạn quá! Ngày quan trọng vậy, mình nhất định có mặt đúng giờ.', '謝謝您！晚上六點入席，地圖我等一下傳給您。', 'Cảm ơn bạn! Sáu giờ tối vào tiệc, lát nữa mình gửi bản đồ cho bạn.'),
  ('恭喜！是哪位幸運的先生，能娶到這麼溫柔的護理師？', 'Chúc mừng! Anh nào may mắn cưới được cô y tá dịu dàng vậy?', '呵呵，先賣個關子。您見到他，一定會嚇一跳！', 'Hì hì, để mình giữ bí mật đã. Gặp anh ấy, bạn nhất định sẽ giật mình!'),
  ('禮堂？您要去聽演講嗎？', 'Hội trường? Bạn đi nghe diễn thuyết à?', '呵呵，「步入禮堂」就是結婚的意思喔。', 'Hì hì, "bước vào lễ đường" nghĩa là kết hôn đó.', '步入禮堂 là cách nói trang trọng của 結婚.')])
V('ye2', 'A2', ('要去吃喜酒？你有紅包嗎？', 'Đi ăn cưới à? Cháu có phong bì đỏ chưa?'), [
  ('沒有。要給多少錢？', 'Chưa ạ. Phải mừng bao nhiêu tiền?', '朋友的話，兩千二就好啦！', 'Bạn bè thì hai ngàn hai là được!'),
  ('有。哪個數字不好？', 'Có ạ. Con số nào không tốt?', '四！四不好啦！', 'Số bốn! Số bốn không tốt đâu!'), None])
V('ye2', 'B2', ('喝喜酒可是有很多眉角的喔！紅包包錯了，會鬧笑話啦！', 'Ăn cưới là có nhiều điều tinh tế lắm đó! Mừng sai phong bì là thành trò cười!'), [
  ('以我們的交情，不算很熟，包多少才不失禮？', 'Với mức độ thân của tụi cháu, không hẳn là thân lắm, mừng bao nhiêu thì không thất lễ ạ?', '餐廳吃的話，兩千二、兩千六都很得體啦！', 'Ăn ở nhà hàng thì hai ngàn hai, hai ngàn sáu đều lịch sự cả!'),
  ('除了避開四，還有什麼忌諱嗎？', 'Ngoài tránh số bốn, còn kiêng gì nữa không ạ?', '要雙數！還有，不要穿全黑或全白去啦！', 'Phải số chẵn! Với lại đừng mặc toàn đen hay toàn trắng!'),
  ('眉角？我的眉毛沒有問題啊。', 'Góc lông mày? Lông mày cháu có sao đâu ạ.', '哎唷，「眉角」是小訣竅的意思啦！', 'Ui cha, "mi giác" nghĩa là mẹo nhỏ, điều tinh tế mà!', '眉角 vốn từ tiếng Đài (鋩角), chỉ những chi tiết tinh tế cần biết khi làm việc gì đó.')])
V('ye3', 'A2', ('齁，頭髮很長喔！要剪多短？', 'Hờ, tóc dài quá! Muốn cắt ngắn cỡ nào?'), [
  ('短一點點就好。', 'Ngắn đi một chút xíu thôi.', '一點點，沒問題！', 'Một chút xíu, không vấn đề gì!'),
  ('我今天要去吃喜酒，請剪好看一點。', 'Hôm nay tôi đi ăn cưới, cắt đẹp một chút giúp tôi.', '齁，沒問題！一定好看！', 'Hờ, không vấn đề gì! Nhất định đẹp!'), None])
V('ye3', 'B2', ('齁，你這頭髮多久沒整理了？分岔都出來囉！今天想換造型，還是維持原樣？', 'Hờ, tóc này bao lâu chưa chăm rồi? Chẻ ngọn hết cả! Hôm nay muốn đổi kiểu hay giữ như cũ?'), [
  ('維持原來的感覺，把分岔修掉，打薄一點就好。', 'Giữ cảm giác cũ, tỉa bỏ phần chẻ ngọn, tỉa mỏng một chút là được.', '內行喔！修尾、打薄，交給我！', 'Rành đó! Tỉa ngọn, tỉa mỏng, cứ giao cho tôi!'),
  ('晚上要參加婚禮，想要正式一點，但不要太老氣。', 'Tối nay tôi dự đám cưới, muốn trang trọng một chút, nhưng đừng già quá.', '正式不老氣，齁，這個我最拿手！', 'Trang trọng mà không già, hờ, món này tôi khéo nhất!'),
  ('換一個新的頭好了。', 'Đổi cho tôi cái đầu mới đi.', '齁，頭我沒賣，只能換「髮型」啦！', 'Hờ, đầu thì tôi không bán, chỉ đổi được "kiểu tóc" thôi!', 'Đổi kiểu tóc là 換髮型. 換頭 là đổi cả cái đầu.')])
V('ye4', 'A2', ('好了！你看，喜歡嗎？', 'Xong rồi! Bạn xem, thích không?'), [
  ('喜歡！很好看！', 'Thích! Đẹp lắm!', '齁，你今天超好看的！', 'Hờ, hôm nay bạn đẹp cực!'),
  ('這邊有一點長，可以再剪嗎？', 'Bên này hơi dài, cắt thêm được không?', '可以！再剪一下！', 'Được! Cắt thêm chút nữa!'),
  ('喜歡，我也喜歡你的店。', 'Thích, tôi cũng thích tiệm của anh.', '謝謝啦！那頭髮呢？可以嗎？', 'Cảm ơn nha! Vậy còn tóc? Được chưa?', 'Thợ cần biết tóc đã ổn chưa. Đáp 很好看 hoặc 可以再剪一點嗎？')])
V('ye4', 'B2', ('大功告成！鏡子給你，前後左右都檢查一下，不滿意我再調整！', 'Hoàn thành! Gương đây, kiểm tra trước sau trái phải đi, chưa ưng thì tôi chỉnh tiếp!'), [
  ('層次剪得很自然，整個人都清爽起來了！', 'Tầng tóc cắt rất tự nhiên, cả người thấy nhẹ nhõm hẳn!', '齁，這句話比小費還讓我開心！', 'Hờ, câu này còn làm tôi vui hơn tiền boa!'),
  ('右邊的鬢角好像沒有對齊，麻煩再微調一下。', 'Tóc mai bên phải hình như chưa cân, phiền anh chỉnh lại một chút.', '眼睛真利！來，兩秒鐘！', 'Mắt tinh thật! Nào, hai giây!'),
  ('不滿意，因為我本來就長這樣。', 'Chưa ưng, vì mặt tôi vốn đã như vầy rồi.', '齁，臉我沒辦法，頭髮可以啦！', 'Hờ, mặt thì tôi chịu, tóc thì được!', 'Đùa về mình thì vui, nhưng thợ cần nhận xét về tóc: 右邊再短一點.')])
V('ye5', 'A2', ('您好，您是新郎的朋友，還是新娘的朋友？', 'Chào quý khách, quý khách là bạn chú rể hay bạn cô dâu ạ?'), [
  ('我是新娘的朋友。這是紅包。', 'Tôi là bạn cô dâu. Đây là phong bì mừng.', '謝謝您。……咦？您來過我們銀行嗎？', 'Cảm ơn quý khách. …Ơ? Quý khách từng tới ngân hàng chúng tôi phải không?'),
  ('新娘的朋友。我要寫名字嗎？', 'Bạn cô dâu ạ. Tôi có phải viết tên không?', '請寫在這裡。……我在銀行看過您的名字！', 'Mời viết ở đây. …Tôi từng thấy tên quý khách ở ngân hàng!'), None])
V('ye5', 'B2', ('您好，歡迎蒞臨。請問您是男方還是女方的賓客？麻煩在禮金簿上簽名。', 'Chào quý khách, hân hạnh đón tiếp. Xin hỏi quý khách là khách nhà trai hay nhà gái? Phiền quý khách ký vào sổ mừng.'), [
  ('女方的朋友，一點薄禮，祝福兩位新人。', 'Bạn bên nhà gái, chút quà mọn, chúc phúc cho hai người mới.', '感謝您。……恕我冒昧，您是不是在我那裡開過戶？', 'Cảm ơn quý khách. …Xin mạo muội, có phải quý khách từng mở tài khoản ở chỗ tôi không?'),
  ('我是新娘的患者，應該算女方吧？請問簽哪一欄？', 'Tôi là bệnh nhân của cô dâu, chắc tính là nhà gái ha? Cho hỏi ký vào ô nào ạ?', '呵……簽這一欄。您的筆跡我認得，六十八號客人。', 'Ha… ký ô này ạ. Nét chữ của quý khách tôi nhận ra, vị khách số sáu mươi tám.'),
  ('禮金？我可以刷卡嗎？', 'Tiền mừng? Tôi quẹt thẻ được không?', '呃……這裡不是櫃台，只收現金喔。', 'Ờ… đây không phải quầy giao dịch, chỉ nhận tiền mặt ạ.', 'Tiền mừng cưới ở Đài Loan thường bỏ tiền mặt vào phong bì đỏ.')])
V('ye6', 'A2', ('是你喔！你來過我們銀行！', 'Là bạn à! Bạn từng tới ngân hàng của tôi!'), [
  ('您是新郎！恭喜您！', 'Anh là chú rể! Chúc mừng anh!', '謝謝喔！快進來坐喔！', 'Cảm ơn nha! Mau vào ngồi nha!'),
  ('您怎麼認識她的？', 'Sao anh quen chị ấy?', '我感冒，去看醫生，看到她，就不想回家了喔。', 'Tôi bị cảm, đi khám, thấy cô ấy là không muốn về nhà nữa.'), None])
V('ye6', 'B2', ('哎呀！這不是那天抽錯號碼牌的同學嗎？世界真小喔！', 'Ái chà! Đây chẳng phải bạn học sinh hôm đó lấy nhầm số sao? Thế giới nhỏ thật nha!'), [
  ('原來讓護理師賣關子的神祕新郎就是您！', 'Hóa ra chú rể bí ẩn mà cô y tá giấu kín chính là anh!', '神祕喔？我每天站在門口，全世界都看得到我喔！', 'Bí ẩn à? Ngày nào tôi cũng đứng ở cửa, cả thế giới đều thấy tôi mà!'),
  ('一個在診所，一個在銀行，這緣分是怎麼牽起來的？', 'Một người ở phòng khám, một người ở ngân hàng, duyên này nối thế nào vậy?', '我掛了八次號，第九次她問我：「您到底哪裡不舒服？」', 'Tôi đăng ký khám tám lần, lần thứ chín cô ấy hỏi: "Rốt cuộc anh khó chịu ở đâu?"'),
  ('世界不小，地圖上很大。', 'Thế giới đâu có nhỏ, trên bản đồ lớn lắm.', '哈哈，意思是我們很有緣啦！', 'Ha ha, ý là mình có duyên đó!', '世界真小 là câu cảm thán khi tình cờ gặp người quen.')])
V('ye7', 'A2', ('謝謝您來！您想跟我們說什麼？', 'Cảm ơn bạn đã tới! Bạn muốn nói gì với tụi mình?'), [
  ('祝你們新婚快樂！', 'Chúc hai bạn tân hôn vui vẻ!', '謝謝！您的中文越來越好了！', 'Cảm ơn bạn! Tiếng Trung của bạn ngày càng giỏi!'),
  ('祝你們每天都很開心！', 'Chúc hai bạn ngày nào cũng vui!', '謝謝……我好想哭喔。', 'Cảm ơn bạn… mình muốn khóc quá.'),
  ('祝你們生日快樂！', 'Chúc hai bạn sinh nhật vui vẻ!', '呵呵，今天不是生日，是結婚喔。', 'Hì hì, hôm nay không phải sinh nhật, là đám cưới.', '生日快樂 là chúc sinh nhật. Đám cưới nói 新婚快樂.')])
V('ye7', 'B2', ('能請到您，我們真的很高興！來，給我們一句祝福，當作最好的禮物！', 'Mời được bạn, tụi mình thật sự rất vui! Nào, cho tụi mình một lời chúc, coi như món quà quý nhất!'), [
  ('願你們互相照顧，就像照顧病人和守門一樣用心，白頭偕老！', 'Mong hai bạn chăm sóc nhau tận tâm như chăm bệnh nhân và gác cửa, đầu bạc răng long!', '呵呵，這句祝福，全世界只有我們有！', 'Hì hì, lời chúc này cả thế giới chỉ tụi mình có!'),
  ('願往後的日子，有事一起扛，沒事一起笑。', 'Mong những ngày sau này, có chuyện thì cùng gánh, không có chuyện thì cùng cười.', '有事一起扛……我的妝真的要花了。', 'Có chuyện thì cùng gánh… mình trôi hết phấn thật rồi.'),
  ('祝你們一路順風！', 'Chúc hai bạn thuận buồm xuôi gió!', '呵呵，那是送人去旅行的時候說的喔。', 'Hì hì, câu đó nói khi tiễn người đi xa mà.', '一路順風 dùng khi tiễn người đi xa. Đám cưới: 白頭偕老, 永浴愛河.')])
V('yeA', 'A2', ('來，拍照喔！大家笑一個喔！', 'Nào, chụp hình nha! Mọi người cười lên nào!'))
V('yeA', 'B2', ('來來來，大合照喔！以前叫號碼，今天叫名字，一個都不能少喔！', 'Nào nào nào, chụp hình chung nha! Trước đây gọi số, hôm nay gọi tên, không được thiếu ai nha!'))
V('yeB', 'A2', ('謝謝您！喜餅很好吃，要吃完喔！', 'Cảm ơn bạn! Bánh cưới ngon lắm, phải ăn hết nha!'))
V('yeB', 'B2', ('您那句話，我們寫下來貼在冰箱上了。喜餅請趁新鮮吃，這樣清楚嗎？', 'Câu đó của bạn, tụi mình chép ra dán lên tủ lạnh rồi. Bánh cưới xin ăn lúc còn tươi, rõ chưa ạ?'))
# ---------------------------------------------------------------- Bạn cùng nhà
V('yf1', 'A2', ('嗨！你是阿梅嗎？我是小雯！家裡有一點亂，嘿嘿。', 'Hi! Cậu là Mai à? Mình là Tiểu Văn! Nhà hơi bừa, hì hì.'), [
  ('你好！很高興認識你。', 'Chào cậu! Rất vui được quen cậu.', '我也很高興！快進來嘛！', 'Mình cũng vui! Vào nhanh đi!'),
  ('沒關係，我可以幫你打掃。', 'Không sao, mình giúp cậu quét dọn được.', '真的喔？好啦，等一下嘛。', 'Thật à? Được rồi, lát nữa nha.'), None])
V('yf1', 'B2', ('嗨嗨！終於等到新室友了！先說聲抱歉，我本來要收的，結果……就變這樣了，嘿嘿。', 'Hi hi! Cuối cùng cũng đợi được bạn cùng nhà mới! Xin lỗi trước nha, mình định dọn rồi, mà kết quả… thành ra như vầy, hì hì.'), [
  ('別放在心上，搬家本來就很突然。以後請多關照。', 'Đừng để bụng, chuyển nhà vốn đột ngột mà. Sau này mong cậu giúp đỡ.', '你講話好像大人喔！我們會很合的啦！', 'Cậu nói chuyện như người lớn ấy! Mình sẽ hợp nhau thôi!'),
  ('要不要趁現在一起收一收？收完我請你喝飲料。', 'Hay nhân lúc này mình cùng dọn luôn? Dọn xong mình mời cậu uống nước.', '有飲料？好啦好啦，我去拿掃把！', 'Có nước uống? Được rồi được rồi, mình đi lấy chổi!'),
  ('原來你平常就是這樣過日子的。', 'Hóa ra bình thường cậu sống như vầy.', '呃……怎麼聽起來像在罵我？', 'Ờ… sao nghe như đang mắng mình vậy?', 'Câu này nghe như chê bai. Người ta đã xin lỗi trước thì đáp 別放在心上.')])
V('yf2', 'A2', ('冰箱有上面跟下面，你要哪裡？', 'Tủ lạnh có ngăn trên và ngăn dưới, cậu lấy chỗ nào?'), [
  ('我用下面，謝謝。', 'Mình dùng ngăn dưới, cảm ơn.', '好耶！那上面是我的！', 'Hay quá! Vậy ngăn trên là của mình!'),
  ('都可以。我們寫名字，好嗎？', 'Chỗ nào cũng được. Mình ghi tên nha?', '寫名字喔？好啦好啦。', 'Ghi tên à? Được rồi được rồi.'),
  ('我要坐外面。', 'Mình muốn ngồi ngoài.', '哈哈，沒有人要坐冰箱啦！', 'Ha ha, có ai ngồi tủ lạnh đâu!', 'Bạn ấy hỏi để đồ ăn ở ngăn nào: 上面 hay 下面.')])
V('yf2', 'B2', ('冰箱空間有限，我們要怎麼分才不會吵架？我東西有點多耶，嘿嘿。', 'Chỗ trong tủ lạnh có hạn, mình chia thế nào để khỏi cãi nhau? Đồ mình hơi nhiều, hì hì.'), [
  ('我很少開伙，下層給我就夠了，其他你用。', 'Mình ít nấu nướng, cho mình ngăn dưới là đủ, còn lại cậu dùng.', '你也太大方了吧！那我的冰淇淋有家了！', 'Cậu hào phóng quá đi! Vậy là kem của mình có nhà rồi!'),
  ('各用一半，再貼上名字和日期，過期的就丟掉。', 'Mỗi người một nửa, dán thêm tên và ngày, cái nào hết hạn thì vứt.', '日期喔……那我現在要丟掉一半耶，嘿嘿。', 'Ngày à… vậy giờ mình phải vứt đi một nửa mất, hì hì.'),
  ('那你吃快一點，空間就夠了。', 'Vậy cậu ăn nhanh lên là đủ chỗ.', '蛤，那我會胖三公斤啦！', 'Hả, vậy mình mập thêm ba ký mất!', 'Cần một cách chia cụ thể: 各用一半 hoặc 下層給我.')])
V('yf3', 'A2', ('啊……這個布丁是你的嗎？我吃了……', 'A… cái pudding này của cậu à? Mình ăn mất rồi…'), [
  ('是我的。下次先問我，好嗎？', 'Của mình. Lần sau hỏi mình trước nha?', '好啦，對不起嘛！', 'Được rồi, xin lỗi mà!'),
  ('沒關係，好吃嗎？', 'Không sao, ngon không?', '好吃！你人真好！', 'Ngon! Cậu tốt thật!'),
  ('你不可以吃飯！', 'Cậu không được ăn cơm!', '蛤？連飯都不能吃喔？', 'Hả? Tới cơm cũng không được ăn à?', 'Muốn nói bạn ấy đừng ăn đồ của mình: 這是我的，下次先問我.')])
V('yf3', 'B2', ('呃……如果我說，那個布丁是自己不見的，你會相信嗎？', 'Ờ… nếu mình bảo cái pudding đó tự biến mất thì cậu có tin không?'), [
  ('你嘴角還有焦糖。下次想吃，跟我說一聲就好。', 'Khóe miệng cậu còn dính caramel kìa. Lần sau muốn ăn thì bảo mình một tiếng là được.', '啊！……好啦，我招了，明天賠你兩個。', 'A! …Được rồi, mình khai, mai đền cậu hai cái.'),
  ('相信啊，看來我們家的布丁需要多買一個備用。', 'Tin chứ, xem ra nhà mình cần mua thêm một cái pudding dự phòng.', '你居然沒罵我……我以後對你好一點啦。', 'Vậy mà cậu không mắng mình… sau này mình sẽ tốt với cậu hơn.'),
  ('這種小事都要說謊，你還能信嗎？', 'Chuyện cỏn con vậy mà cũng nói dối, còn tin cậu được không?', '……我是開玩笑的，你好兇喔。', '…Mình đùa thôi mà, cậu dữ quá.', 'Bạn ấy đang ngượng nên nói đùa. Nhắc thẳng mà nhẹ: 下次跟我說一聲就好.')])
V('yf4', 'A2', ('你生氣了嗎？你都不說話。', 'Cậu giận à? Cậu chẳng nói gì cả.'), [
  ('不是，是那些碗。三天沒洗了。', 'Không, là mấy cái chén kia. Ba ngày chưa rửa rồi.', '啊……對不起，我現在洗。', 'A… xin lỗi, giờ mình rửa.'),
  ('沒有。我們說好誰打掃，好不好？', 'Không. Mình thống nhất ai quét dọn nha?', '好啦……可是我很懶耶。', 'Được rồi… nhưng mình lười lắm.'),
  ('我不說話，因為我是啞巴。', 'Mình không nói vì mình bị câm.', '你明明就會說話啊！', 'Cậu rõ ràng nói được mà!', 'Mỉa mai làm bạn ấy không hiểu chuyện gì. Nói rõ: 是那些碗.')])
V('yf4', 'B2', ('你最近講話都好短，該不會是我做了什麼，你又不好意思講吧？', 'Dạo này cậu nói câu nào cũng cụt, chẳng lẽ mình làm gì mà cậu ngại không nói?'), [
  ('既然你問了，我就直說：水槽裡的碗，讓我每天都很有壓力。', 'Cậu đã hỏi thì mình nói thẳng: đống chén trong bồn làm mình ngày nào cũng thấy áp lực.', '有壓力喔……你早說嘛，我以為你不在意。', 'Áp lực à… nói sớm đi chứ, mình tưởng cậu không để ý.'),
  ('不是針對你，只是家事一直沒分工，我覺得該談一談了。', 'Không phải nhắm vào cậu, chỉ là việc nhà mãi chưa phân công, mình thấy nên nói chuyện rồi.', '好像在開會喔……好啦，會議開始！', 'Cứ như đang họp ấy… được rồi, bắt đầu họp!'),
  ('你自己想想看你做了什麼。', 'Cậu tự nghĩ xem mình đã làm gì.', '嗚……我想到十件，是哪一件啦？', 'Hu… mình nghĩ ra mười chuyện, là chuyện nào?', 'Bắt người ta đoán chỉ thêm căng thẳng. Nói thẳng một việc cụ thể.')])
V('yf5', 'A2', ('我不喜歡倒垃圾，垃圾好臭。', 'Mình không thích đổ rác, rác hôi lắm.'), [
  ('那我倒垃圾，你洗碗。', 'Vậy mình đổ rác, cậu rửa chén.', '好耶！我可以一邊洗一邊唱歌！', 'Hay quá! Mình vừa rửa vừa hát được!'),
  ('這個星期我倒，下個星期你倒。', 'Tuần này mình đổ, tuần sau cậu đổ.', '好啦……很公平。', 'Được rồi… rất công bằng.'),
  ('我喜歡垃圾，都給我吧。', 'Mình thích rác, cho mình hết đi.', '蛤？你好奇怪喔！', 'Hả? Cậu lạ thật đó!', 'Muốn nhận việc thì nói 我來倒垃圾, không phải 我喜歡垃圾.')])
V('yf5', 'B2', ('醜話說在前頭喔，叫我追垃圾車，我寧可餓三天！', 'Nói trước cho khỏi mất lòng nha, bắt mình đuổi theo xe rác thì mình thà nhịn đói ba ngày!'), [
  ('那就各做各擅長的：垃圾歸我，廚房歸你。', 'Vậy ai làm việc nấy giỏi: rác phần mình, bếp phần cậu.', '成交！廚房我最會了，尤其是吃的部分，嘿嘿。', 'Chốt! Bếp mình giỏi nhất, nhất là phần ăn, hì hì.'),
  ('每個人都有討厭的家事，輪流做才不會有人吃虧。', 'Ai cũng có việc nhà mình ghét, thay phiên thì mới không ai thiệt.', '講得好有道理，我好想反駁可是沒辦法。', 'Nói có lý quá, mình muốn cãi mà không cãi được.'),
  ('你不醜啊，不用擔心。', 'Cậu có xấu đâu, đừng lo.', '哈哈，「醜話」不是說我醜啦！', 'Ha ha, "xú thoại" đâu phải nói mình xấu!', '醜話說在前頭 là nói trước điều khó nghe để sau khỏi trách nhau.')])
V('yf6', 'A2', ('電費好貴！你每天都開冷氣嗎？', 'Tiền điện mắc quá! Ngày nào cậu cũng mở máy lạnh à?'), [
  ('沒有，我白天不在家。我們看帳單吧。', 'Không, ban ngày mình không ở nhà. Mình xem hóa đơn đi.', '……啊，是我。我忘記關了，嘿嘿。', '…A, là mình. Mình quên tắt, hì hì.'),
  ('太熱了。以後我們少開一點，好嗎？', 'Nóng quá mà. Sau này mình bật ít đi nha?', '好啦，我們用電風扇。', 'Được rồi, mình dùng quạt.'), None])
V('yf6', 'B2', ('電費三千八！上個月才兩千耶！我們家是不是有人偷偷在開冷凍工廠？', 'Tiền điện ba ngàn tám! Tháng trước mới hai ngàn mà! Có phải nhà mình có ai lén mở xưởng đông lạnh không?'), [
  ('先別互相懷疑，帳單上有用電紀錄，對一下就知道了。', 'Khoan nghi ngờ nhau đã, trên hóa đơn có lịch sử dùng điện, đối chiếu là biết ngay.', '十五號到二十五號……啊，那幾天我放假在家耶，嘿嘿。', 'Từ mười lăm tới hai mươi lăm… A, mấy hôm đó mình nghỉ ở nhà, hì hì.'),
  ('南部夏天難免，不如約定溫度，再把電風扇搬出來。', 'Mùa hè miền Nam khó tránh, chi bằng thống nhất nhiệt độ, rồi lôi quạt ra dùng.', '二十七度喔……好啦，為了錢我可以流汗。', 'Hai mươi bảy độ à… được rồi, vì tiền mình chịu đổ mồ hôi.'),
  ('一定是你，不用查了。', 'Chắc chắn là cậu, khỏi tra.', '蛤，你又沒有證據！', 'Hả, cậu có bằng chứng đâu!', 'Dù đoán đúng, kết tội không bằng chứng vẫn gây cãi nhau. Cùng xem 用電紀錄 trước.')])
V('yf7', 'A2', ('阿梅，你睡了嗎？我今天很難過。', 'Mai ơi, cậu ngủ chưa? Hôm nay mình buồn lắm.'), [
  ('還沒。怎麼了？進來坐。', 'Chưa. Sao vậy? Vào ngồi đi.', '老闆說我做得不好……', 'Sếp bảo mình làm không tốt…'),
  ('來，喝綠豆湯。', 'Nào, uống chè đậu xanh đi.', '嗚……好好喝，謝謝你。', 'Hu… ngon quá, cảm ơn cậu.'),
  ('我睡了，明天再說。', 'Mình ngủ rồi, mai nói.', '你……明明就醒著嘛。', 'Cậu… rõ ràng còn thức mà.', 'Bạn ấy cần có người nghe ngay lúc này. Một câu 怎麼了？ là đủ ấm lòng.')])
V('yf7', 'B2', ('阿梅……不好意思吵你。我今天在大家面前被老闆念了半小時，有點撐不住了。', 'Mai ơi… xin lỗi làm phiền cậu. Hôm nay mình bị sếp cằn nhằn nửa tiếng trước mặt mọi người, hơi trụ không nổi.'), [
  ('在大家面前一定很難受。你慢慢說，我不急著睡。', 'Trước mặt mọi người thì chắc khó chịu lắm. Cậu cứ nói từ từ, mình không vội ngủ.', '嗚……你這樣一說，我反而想哭了。', 'Hu… cậu nói vậy mình lại càng muốn khóc.'),
  ('先別想工作。鍋子裡有綠豆湯，是一位奶奶教我的。', 'Đừng nghĩ tới công việc vội. Trong nồi có chè đậu xanh, một bà cụ dạy mình nấu đó.', '奶奶教的喔……難怪喝起來像被抱了一下。', 'Bà cụ dạy à… hèn chi uống vào như được ôm một cái.'),
  ('老闆罵你，一定有他的道理。', 'Sếp mắng cậu, chắc ông ấy có lý của ông ấy.', '……好，那我回房間了。', '…Ừ, vậy mình về phòng đây.', 'Có thể đúng, nhưng lúc này nghe rất lạnh. Hãy công nhận cảm xúc trước: 一定很難受.')])
V('yf8', 'A2', ('阿梅啊！是奶奶！你在高雄好嗎？有朋友嗎？', 'Mai à! Bà đây! Cháu ở Cao Hùng khỏe không? Có bạn chưa?'), [
  ('很好！我的室友很可愛。', 'Khỏe ạ! Bạn cùng nhà của cháu dễ thương lắm.', '好好好！要一起吃飯喔！', 'Tốt tốt tốt! Nhớ ăn cơm cùng nhau nha!'),
  ('奶奶，我好想您！', 'Bà ơi, cháu nhớ bà lắm!', '奶奶也想你！想得睡不著！', 'Bà cũng nhớ cháu! Nhớ tới không ngủ được!'),
  ('高雄很好，奶奶是我的朋友。', 'Cao Hùng rất tốt, bà là bạn của cháu.', '哈哈，奶奶是問高雄的朋友啦！', 'Ha ha, bà hỏi bạn ở Cao Hùng mà!', 'Dễ thương, nhưng bà lo bạn ở Cao Hùng một mình. Hãy kể về bạn cùng nhà.')])
V('yf8', 'B2', ('阿梅啊！奶奶學會打電話了！你走了以後，隔壁好安靜，奶奶都不習慣囉。在那邊有人照應嗎？', 'Mai à! Bà học được cách gọi điện rồi! Từ khi cháu đi, phòng bên yên ắng quá, bà chẳng quen. Ở đó có ai đỡ đần không?'), [
  ('有，我室友雖然迷糊，心地卻很好，我們常一起吃飯。', 'Có ạ, bạn cùng nhà cháu tuy đãng trí nhưng tốt bụng lắm, tụi cháu hay ăn cơm cùng nhau.', '迷糊好啊！迷糊的人，才不會計較！', 'Đãng trí là tốt! Người đãng trí thì không so đo!'),
  ('說真的，每次煮綠豆湯，我都會想起您敲門的聲音。', 'Nói thật ạ, lần nào nấu chè đậu xanh cháu cũng nhớ tiếng bà gõ cửa.', '唉呀……你這孩子，奶奶的眼睛又不聽話了。', 'Ôi chao… con bé này, mắt bà lại không nghe lời rồi.'),
  ('照應？不用，我會用手機照相。', 'Đỡ đần? Không cần ạ, cháu biết chụp hình bằng điện thoại.', '哈哈，不是照相，是有沒有人照顧你啦！', 'Ha ha, không phải chụp hình, là có ai chăm lo cho cháu không mà!', '照應 là đỡ đần, chăm lo. 照相 là chụp hình.')])
V('yfA', 'A2', ('碗洗好了！我買了兩個布丁，都給你！', 'Chén rửa xong rồi! Mình mua hai cái pudding, cho cậu cả!'))
V('yfA', 'B2', ('報告室長！碗洗好了，地也拖了，布丁兩個，一個都沒有偷吃！', 'Báo cáo trưởng phòng! Chén rửa xong, sàn cũng lau rồi, hai cái pudding, chưa ăn vụng cái nào!'))
V('yfB', 'A2', ('下個月奶奶去高雄找你！奶奶帶湯給你們喝！', 'Tháng sau bà xuống Cao Hùng tìm cháu! Bà mang chè cho hai đứa uống!'))
V('yfB', 'B2', ('奶奶票都買好了！八十歲第一次坐高鐵，就是為了送一鍋湯給你！', 'Bà mua vé xong rồi! Tám mươi tuổi lần đầu đi tàu cao tốc, chỉ để mang cho cháu một nồi chè!'))
