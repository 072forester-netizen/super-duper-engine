"""Câu thoại theo cấp cho vai Du học sinh (an, an2, an3, an4). Cách ghi: xem level4.py. pre = các tin trước câu chính, theo thứ tự gốc."""
# ---------------------------------------------------------------- Đêm mưa
V('s1', 'A2', ('下雨了！你找誰？', 'Trời mưa rồi! Cháu tìm ai?'), [
  ('阿姨好，我是明安。我今天來住這裡。', 'Cháu chào cô, cháu là Minh An. Hôm nay cháu tới ở đây.', '啊，是你！', 'A, là cháu à!'),
  ('我的房間呢？', 'Phòng của tôi đâu?', '哎唷，等一下！你是誰？', 'Ối dào, khoan đã! Cháu là ai?', 'Gặp người lớn lần đầu nên chào 阿姨好 và nói tên trước khi hỏi.'), None])
V('s1', 'B2', ('哎唷，這麼晚了，外頭又是風又是雨的，你怎麼拖著行李站在這裡？要找哪一位啊？', 'Ối dào, muộn thế này, ngoài kia vừa gió vừa mưa, sao cháu kéo hành lý đứng đây? Cần tìm ai thế?'), [
  ('阿姨您好，我是之前跟您聯絡過的明安，不好意思，飛機誤點，所以晚到了。', 'Cháu chào cô, cháu là Minh An từng liên lạc với cô, xin lỗi cô, chuyến bay bị chậm nên cháu tới muộn.', '平安到就好，誤點又不是你的錯！', 'Tới nơi bình an là tốt rồi, máy bay chậm có phải lỗi của cháu đâu!'),
  ('我是明安，已經付過訂金了，麻煩直接帶我去房間。', 'Tôi là Minh An, đã trả tiền cọc rồi, phiền dẫn tôi thẳng lên phòng.', '哎唷，先別急啦，進來擦乾再說嘛。', 'Ối dào, đừng vội, vào lau khô đã rồi nói.', 'Có 麻煩 nhưng cả câu vẫn như ra lệnh. Nên chào 您好 và xin lỗi vì tới muộn.'),
  ('我想買您的房子，請問怎麼賣？', 'Tôi muốn mua nhà của cô, bán thế nào ạ?', '哎唷，阿姨是租房子給人，不是賣房子啦！', 'Ối dào, cô cho thuê nhà chứ có bán nhà đâu!', '租 là thuê hoặc cho thuê, 買 là mua, 賣 là bán.')])
V('s2', 'A2', ('是明安啊！你吃飯了嗎？', 'Minh An đấy à! Cháu ăn cơm chưa?'), [
  ('還沒，我剛到。', 'Dạ chưa, cháu vừa tới.', '還沒吃？那怎麼可以！前面的咖啡館有熱湯，快去喝！', 'Chưa ăn á? Sao thế được! Quán cà phê phía trước có canh nóng, đi uống mau!'),
  ('吃了，謝謝阿姨。', 'Cháu ăn rồi, cảm ơn cô.', '那很好。前面有咖啡館，老闆人很好。', 'Thế thì tốt. Phía trước có quán cà phê, ông chủ tốt lắm.'),
  ('為什麼問我吃飯？', 'Sao lại hỏi tôi ăn cơm?', '哎唷，阿姨是關心你！', 'Ối dào, cô quan tâm cháu mà!')])
V('s2', 'B2', ('哎唷，原來是明安啊！我還以為你今天不來了呢。飛了這麼久，肚子一定餓扁了吧？', 'Ối dào, hóa ra là Minh An! Cô cứ tưởng hôm nay cháu không tới nữa. Bay lâu thế, chắc bụng đói lép rồi?'), [
  ('說實話，從早上到現在，我只吃了一個麵包。', 'Nói thật, từ sáng tới giờ cháu mới ăn một cái bánh mì.', '那怎麼撐得住！巷口的咖啡館有熱湯，放好行李就趕快去，聽到沒？', 'Thế sao chịu nổi! Quán cà phê đầu hẻm có canh nóng, cất hành lý xong đi ngay, nghe chưa?'),
  ('在機場吃過了，讓您費心了。', 'Cháu ăn ở sân bay rồi, làm cô phải bận tâm.', '什麼費心，應該的啦！想喝熱的，巷口有家咖啡館，老闆話少，人倒是很好。', 'Bận tâm gì, chuyện nên làm mà! Muốn uống nóng thì đầu hẻm có quán cà phê, ông chủ ít lời nhưng tốt bụng.'),
  ('我餓不餓，跟房租有關係嗎？', 'Tôi đói hay không có liên quan tới tiền nhà không?', '哎唷，當然沒關係，阿姨只是心疼你啦！', 'Ối dào, đương nhiên không liên quan, cô chỉ thương cháu thôi!', 'Hỏi ăn chưa, đói không là cách người Đài Loan hỏi thăm. Đáp 還沒 hoặc 吃過了，讓您費心了.')])
V('s4', 'A2', ('房租一個月八千五。水不用錢，電要錢。', 'Tiền nhà một tháng tám nghìn rưỡi. Nước không mất tiền, điện mất tiền.'), [
  ('電要多少錢？', 'Điện bao nhiêu tiền ạ?', '來，阿姨告訴你。', 'Nào, để cô nói cho.'),
  ('電是什麼？', 'Điện là gì ạ?', '就是開燈、開冷氣要用的啊！', 'Là cái để bật đèn, bật điều hòa đó!', 'Câu này hỏi "điện là gì". Muốn hỏi giá thì nói 電要多少錢？'),
  ('水和電都不用錢，對嗎？', 'Nước và điện đều không mất tiền, đúng không ạ?', '不對！水不用錢，電要錢。', 'Không đúng! Nước không mất tiền, điện mất tiền.', '水不用錢，電要錢: chỉ có nước là miễn phí.')])
V('s4', 'B2', ('來，先把話說清楚。房租每個月八千五，押金兩個月，水費和網路都包含在內，電費按電表另計。', 'Nào, nói rõ trước đã. Tiền nhà mỗi tháng tám nghìn rưỡi, cọc hai tháng, nước và mạng đều gồm trong đó, điện tính riêng theo công tơ.'), [
  ('請問電費一度多少錢？是每個月結算一次嗎？', 'Cho cháu hỏi điện một số bao nhiêu tiền? Mỗi tháng tính một lần ạ?', '你很細心喔，這樣很好！', 'Cháu kỹ tính đấy, thế là tốt!'),
  ('電表長什麼樣子？', 'Công tơ điện trông thế nào ạ?', '哎唷，門口牆上那個就是啦，重點是怎麼算錢吧？', 'Ối dào, cái trên tường ngoài cửa ấy, quan trọng là tính tiền thế nào chứ?', 'Hỏi vậy không sai nhưng chưa trúng ý. Với 另計 (tính riêng), điều cần hỏi là 一度多少錢.'),
  ('既然都包含在內，那我冷氣可以整天開著囉？', 'Đã gồm hết rồi thì cháu bật điều hòa cả ngày được chứ ạ?', '不行不行！電費是另計的，開整天你會哭喔！', 'Không được không được! Điện tính riêng, bật cả ngày là cháu khóc đấy!', '另計 (= 另外計算) là tính riêng. Chỉ có nước và mạng 包含在內.')])
V('s5', 'A2', ('一度五塊。晚上十一點以後，請小聲一點。爺爺要睡覺。', 'Một số năm đồng. Sau mười một giờ đêm, nhớ nhỏ tiếng nhé. Ông cụ cần ngủ.'), [
  ('好，我會小聲。', 'Vâng, cháu sẽ nhỏ tiếng.', '很好，很好！', 'Tốt lắm, tốt lắm!'),
  ('我也想睡覺。', 'Cháu cũng muốn ngủ.', '哎唷，你可以睡，小聲就好。', 'Ối dào, cháu cứ ngủ, nhỏ tiếng là được.', 'Cô nhờ bạn giữ yên lặng. Hãy đáp là mình sẽ làm: 好，我會小聲.'),
  ('爺爺不要睡，好嗎？', 'Ông đừng ngủ nhé?', '明安，不可以這樣說喔。', 'Minh An, không được nói thế đâu.')])
V('s5', 'B2', ('看電表，一度五塊，每個月月底結算。還有，這棟樓隔音不太好，十一點以後盡量別洗衣服，樓下的爺爺睡得淺。', 'Xem công tơ, một số năm đồng, cuối tháng tính. Còn nữa, tòa nhà này cách âm không tốt, sau mười một giờ cố đừng giặt đồ, ông cụ tầng dưới ngủ tỉnh lắm.'), [
  ('沒問題，我會注意音量，盡量不打擾到其他人。', 'Không vấn đề gì ạ, cháu sẽ để ý âm lượng, cố không làm phiền người khác.', '懂事！阿姨就知道沒看錯人。', 'Hiểu chuyện! Cô biết ngay là không nhìn nhầm người.'),
  ('我習慣半夜洗衣服，應該沒關係吧？', 'Cháu quen giặt đồ nửa đêm, chắc không sao chứ ạ?', '哎唷，阿姨剛剛才說爺爺睡得淺嘛。', 'Ối dào, cô vừa nói ông cụ ngủ tỉnh mà.', '盡量別…… là lời nhắc lịch sự nhưng là quy định thật. Nên đáp là mình sẽ để ý.'),
  ('睡得淺是他自己的問題，叫他戴耳塞吧。', 'Ngủ tỉnh là chuyện của ông ấy, bảo ông ấy đeo nút tai đi.', '明安啊，大家住在一起，要互相體諒。', 'Minh An à, ở chung với nhau phải thông cảm cho nhau.', '睡得淺 là ngủ không sâu. Đẩy việc cho người lớn tuổi nghe rất vô lễ. 互相體諒 là thông cảm lẫn nhau.')])
V('s6', 'A2', ('星期五晚上，我在咖啡館等你。', 'Tối thứ Sáu, tôi chờ ở quán cà phê.'), [
  ('問阿姨：「這是誰的？」', 'Hỏi cô: "Cái này của ai ạ?"', '你拿著筆記本，去找阿姨。', 'Bạn cầm cuốn sổ đi tìm cô Lâm.'),
  ('帶筆記本去咖啡館。', 'Mang cuốn sổ tới quán cà phê.', '你帶著筆記本出門。', 'Bạn mang cuốn sổ ra ngoài.'),
  ('不要這本筆記本。', 'Không cần cuốn sổ này.', '……好像有人還在等。', '…Hình như vẫn còn ai đó đang chờ.', 'Câu đúng ngữ pháp. Nhưng bạn cầm sổ lên rồi lại đặt xuống: có người đang chờ ai đó trong dòng chữ này.')])
V('s6', 'B2', ('每到星期五晚上，我都會在月河咖啡館，等你願意聽我說話的那一天。', 'Cứ tới tối thứ Sáu, tôi lại ở quán cà phê Nguyệt Hà, chờ ngày người ấy chịu nghe tôi nói.'), [
  ('下樓請教阿姨：「您知道這本筆記本的主人是誰嗎？」', 'Xuống tầng hỏi cô: "Cô có biết chủ nhân cuốn sổ này là ai không ạ?"', '你決定先弄清楚筆記本的來歷。', 'Bạn quyết định tìm hiểu lai lịch cuốn sổ trước.'),
  ('把筆記本收進包包，親自去咖啡館看個究竟。', 'Cất cuốn sổ vào túi, tự mình tới quán cà phê xem rốt cuộc ra sao.', '你收好筆記本，撐著傘走進雨裡。', 'Bạn cất cuốn sổ, che ô bước vào màn mưa.'),
  ('當作沒看見，把筆記本塞回抽屜。', 'Coi như không thấy, nhét cuốn sổ lại vào ngăn kéo.', '……那句話，卻一直留在心裡。', '…Nhưng câu ấy cứ đọng mãi trong lòng.', '當作沒看見 là câu đúng. Nhưng câu chuyện đang chờ bạn: hãy hỏi cô Lâm hoặc tới quán xem.')])
V('s7', 'A2', ('那是以前住這裡的人的。她姓何，五年前走了。', 'Cái đó của người từng ở đây. Cô ấy họ Hà, đi năm năm trước rồi.'), [
  ('她去哪裡了？', 'Cô ấy đi đâu rồi ạ?', '她說想去南部。你去問咖啡館的周老闆。', 'Cô ấy nói muốn xuống miền Nam. Cháu đi hỏi ông chủ Chu ở quán cà phê nhé.'),
  ('我想還給她，可以嗎？', 'Cháu muốn trả lại cô ấy, được không ạ?', '你真好！去問咖啡館的周老闆，他認識很多人。', 'Cháu tốt quá! Đi hỏi ông chủ Chu ở quán cà phê, ông ấy quen nhiều người.'),
  ('她姓什麼？', 'Cô ấy họ gì ạ?', '哎唷，阿姨說了，她姓何。', 'Ối dào, cô nói rồi, cô ấy họ Hà.', 'Cô đã nói 她姓何. Nghe không kịp thì nói 不好意思，請您再說一次.')])
V('s7', 'B2', ('啊，那個喔……應該是上一個房客忘了帶走的。姓何，人很安靜，五年前突然搬走，連地址都沒留。', 'À, cái đó à… chắc là của khách trọ trước bỏ quên. Họ Hà, người trầm lắm, năm năm trước bỗng dọn đi, đến địa chỉ cũng không để lại.'), [
  ('她搬走以前，有沒有提過接下來的打算？', 'Trước khi dọn đi, cô ấy có nhắc tới dự định tiếp theo không ạ?', '好像說想到南部重新開始，之後就音訊全無了，唉。你去問問周老闆，他記性好。', 'Hình như nói muốn xuống miền Nam làm lại từ đầu, sau đó bặt vô âm tín, ôi. Cháu hỏi ông chủ Chu xem, ông ấy nhớ dai.'),
  ('這對她來說應該很重要，我想想辦法還給她。', 'Thứ này chắc quan trọng với cô ấy, cháu muốn tìm cách trả lại.', '難得你這麼有心！去問問咖啡館的周老闆，這條街的事他最清楚。', 'Hiếm có người có lòng như cháu! Hỏi ông chủ Chu ở quán cà phê ấy, chuyện con phố này ông rõ nhất.'),
  ('所以她是被您趕走的囉？', 'Vậy là cô ấy bị cô đuổi đi chứ gì ạ?', '哎唷，話不能亂講！是她自己搬走的啦！', 'Ối dào, đừng nói bậy! Là cô ấy tự dọn đi mà!', '搬走 là tự dọn đi, 被趕走 là bị đuổi đi. Nghe chưa rõ thì hỏi lại, đừng suy đoán.')])
V('s8', 'A2', ('歡迎光臨！哇，你都濕了！你要毛巾嗎？', 'Chào mừng bạn! Oa, bạn ướt hết rồi! Bạn cần khăn không?'), [
  ('好，謝謝你！', 'Có, cảm ơn bạn!', '來，給你！', 'Đây, cho bạn!'),
  ('不要，我要喝咖啡。', 'Không, tôi muốn uống cà phê.', '喔……好，我知道了。', 'Ồ… được, mình biết rồi.', 'Khi người ta có ý tốt, đừng nói 不要. Nói 不用了，謝謝 sẽ lịch sự hơn.'),
  ('好，我想洗澡。', 'Được, tôi muốn tắm.', '蛤？我們這裡不能洗澡耶！', 'Hả? Chỗ bọn mình không tắm được đâu!', '毛巾 ở đây để lau khô người. 洗澡 là tắm.')])
V('s8', 'B2', ('歡迎光臨～！天啊，你根本是從河裡爬出來的吧！先站在這裡別動，我去拿毛巾！', 'Chào mừng bạn! Trời ơi, bạn vừa bò từ dưới sông lên đấy à! Đứng yên đây, mình đi lấy khăn!'), [
  ('真是救了我一命，不好意思把地板弄濕了。', 'Bạn cứu mình một mạng, xin lỗi vì làm ướt sàn.', '地板擦一擦就好，你感冒就麻煩了！', 'Sàn lau cái là xong, bạn ốm mới phiền!'),
  ('不必麻煩，給我菜單就好。', 'Khỏi phiền, đưa tôi thực đơn là được.', '喔……好喔，那我先不吵你了。', 'Ồ… được, vậy mình không làm phiền nữa.', 'Câu lịch sự nhưng lạnh, gạt mất ý tốt. Nói 謝謝，不好意思麻煩你了 sẽ ấm hơn.'),
  ('我不是從河裡來的，我是坐飛機來的。', 'Mình không tới từ dưới sông, mình đi máy bay tới.', '哈哈哈，我是說你濕得很誇張啦！', 'Ha ha ha, ý mình là bạn ướt khủng khiếp ấy!', '從河裡爬出來 là nói quá để tả ướt sũng. Người Đài Loan trẻ hay đùa kiểu này.')])
V('s9', 'A2', ('今天很冷，要不要喝熱薑茶？', 'Hôm nay lạnh, uống trà gừng nóng không?'), [
  ('好，我要一杯熱薑茶。', 'Được, cho mình một cốc trà gừng nóng.', '好，請等一下！', 'Được, chờ chút nhé!'),
  ('薑茶可以不要糖嗎？', 'Trà gừng không đường được không?', '可以啊！', 'Được chứ!'), None],
  alt=('林阿姨打電話來，說你還沒吃飯。這碗熱湯給你！你要喝什麼？', 'Cô Lâm gọi điện tới, bảo bạn chưa ăn cơm. Bát canh nóng này cho bạn! Bạn uống gì?'))
V('s9', 'B2', ('這種鬼天氣，不喝熱薑茶對不起自己耶！還是你想來點別的？', 'Thời tiết quỷ quái này mà không uống trà gừng nóng là có lỗi với bản thân đấy! Hay bạn muốn món khác?'), [
  ('被你說服了，就來一杯熱薑茶吧。', 'Bị bạn thuyết phục rồi, cho mình một cốc trà gừng nóng.', '眼光真好！薑給你多放一點！', 'Có mắt nhìn đấy! Mình cho thêm gừng nhé!'),
  ('聽起來不錯，不過我怕太甜，可以少糖嗎？', 'Nghe hay đấy, nhưng mình sợ ngọt quá, ít đường được không?', '沒問題，甜度你說了算！', 'Không vấn đề gì, độ ngọt do bạn quyết!'),
  ('對不起，我不知道我對不起誰。', 'Xin lỗi, tôi không biết mình có lỗi với ai.', '哈哈，我是說不喝太可惜了啦！', 'Ha ha, ý mình là không uống thì tiếc quá!', '對不起自己 là "có lỗi với bản thân", cách nói vui khi rủ người khác tự thưởng cho mình.')],
  alt=('欸欸，林阿姨特地打來，叮嚀我一定要盯著你把湯喝完！喝的呢，想來點什麼？', 'Ê ê, cô Lâm gọi riêng tới, dặn mình nhất định phải canh bạn uống hết canh! Còn đồ uống, bạn muốn gì?'))
V('s10', 'A2', ('……這本筆記本，在哪裡找到的？', '…Cuốn sổ này, cháu tìm thấy ở đâu?'), [
  ('在我的房間。我今天來的。', 'Ở phòng cháu. Hôm nay cháu mới tới.', '……坐。', '…Ngồi đi.'),
  ('這是我的。', 'Cái này của cháu.', '是嗎？這不是你的名字。', 'Thế à? Đây đâu phải tên cháu.', 'Ông hỏi tìm thấy ở đâu. Nói dối ở đây làm ông mất lòng tin.'),
  ('我在越南。', 'Cháu ở Việt Nam.', '我問的是筆記本。', 'Chú hỏi cuốn sổ.', '在哪裡找到的 hỏi nơi tìm thấy cuốn sổ. Đáp 在我的房間.')])
V('s10', 'B2', ('……等等。這本筆記本，怎麼會在你手上？', '…Khoan. Cuốn sổ này, sao lại ở trong tay cháu?'), [
  ('是在房間抽屜旁邊的桌上發現的，我今天才剛搬進去。', 'Cháu thấy trên bàn cạnh ngăn kéo trong phòng, hôm nay cháu mới dọn vào.', '……那間房。難怪。', '…Căn phòng đó. Thảo nào.'),
  ('這是我的私人物品，不方便回答。', 'Đây là đồ riêng của cháu, không tiện trả lời.', '是嗎。那上面的字，你唸給我聽。', 'Thế à. Vậy chữ trên đó, cháu đọc cho chú nghe.', 'Ông nhận ra nét chữ rồi. Nói dối làm ông mất lòng tin, nên kể thật mình tìm thấy ở đâu.'),
  ('因為我的手比較大，拿得住。', 'Vì tay cháu to hơn nên cầm được.', '……我問的是，你從哪裡得到的。', '…Chú hỏi là, cháu có được nó từ đâu.', '怎麼會在你手上 là "sao lại tới tay cháu", hỏi nguồn gốc chứ không hỏi bàn tay.')])
V('s11', 'A2', ('這是小蓮寫的。每個星期五，有一位老先生在這裡等她。', 'Cái này Tiểu Liên viết. Thứ Sáu nào cũng có một ông cụ ở đây chờ cô ấy.'), [
  ('她姓何嗎？阿姨說她五年前走了。', 'Cô ấy họ Hà phải không ạ? Cô Lâm nói cô ấy đi năm năm trước rồi.', '對。那位老先生，也姓何。', 'Đúng. Ông cụ ấy cũng họ Hà.'),
  ('他今天來了嗎？', 'Hôm nay ông ấy có tới không ạ?', '來了。在窗邊。', 'Tới rồi. Cạnh cửa sổ.'),
  ('他幾歲？', 'Ông ấy bao nhiêu tuổi?', '……他在等人。這很重要。', '…Ông ấy đang chờ người. Điều đó mới quan trọng.', 'Câu này lạc khỏi chuyện chính: ai chờ ai, chờ vì sao.')])
V('s11', 'B2', ('小蓮的字，我不會認錯。五年來，每個星期五，都有位老先生坐在窗邊，點兩個杯子，一個人喝。', 'Chữ của Tiểu Liên, chú không nhầm được. Năm năm nay, thứ Sáu nào cũng có một ông cụ ngồi bên cửa sổ, gọi hai cái tách, uống một mình.'), [
  ('她是不是姓何？房東說她五年前走得很突然。', 'Cô ấy họ Hà phải không ạ? Chủ nhà nói năm năm trước cô ấy đi rất đột ngột.', '沒錯。……那位老先生，也姓何。你懂了吧。', 'Đúng. …Ông cụ ấy cũng họ Hà. Cháu hiểu rồi chứ.'),
  ('兩個杯子……難道另一個是留給小蓮的？', 'Hai cái tách… lẽ nào cái kia để dành cho Tiểu Liên?', '他從來沒說。但是，大家都知道。', 'Ông ấy chưa từng nói. Nhưng ai cũng biết.'),
  ('一個人用兩個杯子，不是很浪費嗎？', 'Một người dùng hai cái tách, chẳng phải phí sao ạ?', '……那個杯子，不是用來喝的。', '…Cái tách đó không phải để uống.', 'Chiếc tách thừa là để dành cho người vắng mặt. Hỏi về phí phạm là bỏ lỡ ý ông muốn nói.')])
V('s12', 'A2', ('年輕人啊……你說的是小蓮嗎？', 'Cháu à… cháu nói Tiểu Liên phải không?'), [
  ('爺爺，這是小蓮的筆記本，給您看。', 'Ông ơi, đây là sổ của Tiểu Liên, cháu đưa ông xem.', '小蓮的……讓爺爺看看。', 'Của Tiểu Liên… cho ông xem nào.'),
  ('對不起，我還不知道。我想再問問。', 'Xin lỗi ông, cháu chưa biết. Cháu muốn hỏi thêm.', '好……好，慢慢來。', 'Được… được, cứ từ từ.'),
  ('不是，您聽錯了。', 'Không phải, ông nghe nhầm rồi.', '是嗎……可是，爺爺聽得很清楚啊。', 'Thế à… nhưng ông nghe rõ lắm mà.', '聽錯 là nghe nhầm. Ông không nhầm, ông đã nghe thấy cái tên đó.')])
V('s12', 'B2', ('年輕人啊……爺爺耳朵不中用了，可是剛才那個名字，我不會聽錯……你認識小蓮？', 'Cháu à… tai ông không còn dùng được mấy, nhưng cái tên vừa rồi, ông không nghe nhầm được… cháu quen Tiểu Liên?'), [
  ('不算認識，可是我找到了這本筆記本，我想，她是寫給您的。', 'Không hẳn là quen, nhưng cháu tìm thấy cuốn sổ này, cháu nghĩ cô ấy viết cho ông.', '寫給……我的？這孩子……', 'Viết cho… ông? Con bé này…'),
  ('爺爺，我怕弄錯了讓您失望，等我確認了，一定第一個告訴您。', 'Ông ơi, cháu sợ nhầm làm ông thất vọng, khi nào chắc chắn cháu nhất định báo ông đầu tiên.', '好孩子……五年都等了，不差這幾天。', 'Cháu ngoan lắm… năm năm còn chờ được, thiếu gì mấy ngày.'),
  ('您耳朵不好，應該去看醫生。', 'Tai ông kém, ông nên đi khám.', '呵呵……爺爺的耳朵，聽得見想聽的事啊。', 'Hà hà… tai ông vẫn nghe được điều muốn nghe chứ.', '不中用了 là lời ông tự than. Đừng bám vào đôi tai, hãy trả lời điều ông thật sự hỏi: Tiểu Liên.')])
V('eA', 'A2', ('五年了……謝謝你，孩子。下星期五，你還會來嗎？', 'Năm năm rồi… cảm ơn cháu. Thứ Sáu tuần sau, cháu còn tới chứ?'))
V('eA', 'B2', ('五年了啊……我以為，這輩子再也看不到她的字了。孩子，下星期五，還願意來陪老人家坐一會兒嗎？', 'Năm năm rồi… ông tưởng đời này không còn thấy nét chữ của nó nữa. Cháu à, thứ Sáu tuần sau, còn chịu tới ngồi với ông già này một lúc chứ?'))
V('eB', 'A2', ('不急，慢慢來。每個星期五，爺爺都在這裡。', 'Không vội, cứ từ từ. Thứ Sáu nào ông cũng ở đây.'))
V('eB', 'B2', ('不急，不急。等了這麼多年，爺爺別的沒有，就是有耐心。每個星期五，我都在。', 'Không vội, không vội. Chờ ngần ấy năm, ông chẳng có gì, chỉ có kiên nhẫn. Thứ Sáu nào ông cũng ở đây.'))
# ---------------------------------------------------------------- Cuộc gọi tới Đài Nam
V('p1', 'A2', ('你好！你是新同學嗎？這裡沒有人坐。', 'Chào bạn! Bạn là học viên mới à? Chỗ này chưa có ai ngồi.'), [
  ('對，我叫明安。我可以坐這裡嗎？', 'Ừ, mình tên Minh An. Mình ngồi đây được không?', '可以啊！我叫宇翔！', 'Được chứ! Mình tên Vũ Tường!'),
  ('為什麼沒有人？', 'Sao lại không có ai?', '呃，因為大家還沒來。', 'Ờ, vì mọi người chưa tới.', 'Bạn ấy đang mời bạn ngồi. Đáp 我可以坐這裡嗎？ là đúng ý.'),
  ('我不是椅子。', 'Mình không phải cái ghế.', '哈哈，你很好笑！我是問你要不要坐！', 'Ha ha, bạn buồn cười thật! Mình hỏi bạn có muốn ngồi không!', '沒有人坐 là chưa có ai ngồi. Đáp 對，我是新同學.')])
V('p1', 'B2', ('欸，生面孔耶！你是新來的吧？這個位子風水超好，老師看不太到，要不要坐？', 'Ê, mặt lạ này! Bạn mới tới phải không? Chỗ này phong thủy siêu tốt, cô ít nhìn thấy, ngồi không?'), [
  ('哈哈，那我就不客氣了。我叫明安，請多關照。', 'Ha ha, vậy mình không khách sáo nhé. Mình tên Minh An, mong bạn giúp đỡ.', '客氣什麼！我叫宇翔，其實我是助教，剛剛那句當我沒說！', 'Khách sáo gì! Mình là Vũ Tường, thật ra mình là trợ giảng, câu vừa rồi coi như chưa nói!'),
  ('我不相信風水。', 'Mình không tin phong thủy.', '呃，我只是開玩笑啦，坐嘛坐嘛。', 'Ờ, mình đùa thôi mà, ngồi đi ngồi đi.', '風水超好 ở đây là lời đùa rủ bạn ngồi. Hùa theo một câu sẽ dễ làm quen hơn.'),
  ('我的面孔不是生的，是熟的。', 'Mặt mình không sống, chín rồi.', '哈哈哈！「生面孔」是沒見過的人啦！', 'Ha ha ha! "Sinh diện khổng" là người chưa gặp bao giờ!', '生面孔 là gương mặt lạ. 生 ở đây là lạ, không phải sống (chưa chín).')])
V('p2', 'A2', ('明安同學，請告訴大家你叫什麼名字，從哪裡來。', 'Em Minh An, em cho mọi người biết em tên gì, từ đâu tới nhé.'), [
  ('大家好，我叫明安，我是越南人。', 'Chào mọi người, mình tên Minh An, mình là người Việt Nam.', '很好！歡迎你！', 'Tốt lắm! Chào mừng em!'),
  ('我叫明安。我完了。', 'Mình tên Minh An. Mình tiêu rồi.', '注意喔，「我完了」是「不好了」的意思。說「謝謝大家」就好。', 'Chú ý nhé, "wǒ wán le" nghĩa là "nguy rồi". Nói "xièxie dàjiā" là được.'),
  ('老師叫什麼名字？', 'Cô tên gì ạ?', '再聽一次：老師問的是你的名字。', 'Nghe lại nhé: cô hỏi tên của em.', 'Cô bảo bạn nói tên và nơi mình tới. Đáp 我叫……，我是越南人.')],
  pre=[('大家早安！九點了，我們上課。', 'Chào buổi sáng mọi người! Chín giờ rồi, mình vào học.'), ('今天有一位新同學。', 'Hôm nay có một bạn mới.')])
V('p2', 'B2', ('明安同學，請你用幾句話，讓大家認識你。除了名字，也說說你的興趣。', 'Em Minh An, em nói vài câu để mọi người biết về em. Ngoài tên, em kể cả sở thích nhé.'), [
  ('大家好，我叫明安，來自越南。平常喜歡逛舊書店，希望能跟大家成為朋友。', 'Chào mọi người, mình tên Minh An, đến từ Việt Nam. Bình thường mình thích dạo hiệu sách cũ, mong được làm bạn với mọi người.', '說得很自然！下課以後，請大家主動跟明安聊聊。', 'Nói rất tự nhiên! Tan học, mọi người chủ động trò chuyện với Minh An nhé.'),
  ('我叫明安，對什麼都沒有興趣，報告完畢。', 'Mình tên Minh An, chẳng hứng thú với gì cả, báo cáo hết.', '呵呵，一定有的。想想看，你放假的時候做什麼？', 'Hì hì, nhất định có mà. Thử nghĩ xem, ngày nghỉ em làm gì?', 'Ngữ pháp đúng nhưng tự đóng cửa làm quen. Nêu một sở thích nhỏ để người khác có chuyện hỏi.'),
  ('大家好，我對大家都很有意思。', 'Chào mọi người, em phải lòng tất cả mọi người.', '注意喔！「對人有意思」是喜歡他的意思，應該說「很高興認識大家」。', 'Chú ý nhé! "Duì rén yǒu yìsi" là thích người ta, phải nói "rất vui được quen mọi người".', '對 + người + 有意思 là có tình ý. Làm quen thì nói 很高興認識大家.')],
  pre=[('各位同學，早安！九點整，我們準時開始。', 'Chào buổi sáng các em! Đúng chín giờ, ta bắt đầu đúng giờ.'), ('今天班上多了一位新成員，請大家用掌聲歡迎。', 'Hôm nay lớp có thêm thành viên mới, mời các em vỗ tay chào đón.')])
V('p3', 'A2', ('很好。你為什麼學中文？', 'Tốt lắm. Vì sao em học tiếng Trung?'), [
  ('因為我想在台灣工作。', 'Vì em muốn làm việc ở Đài Loan.', '很好！那我們要多練習說話。', 'Tốt lắm! Vậy mình phải luyện nói nhiều.'),
  ('因為我很喜歡台灣。', 'Vì em rất thích Đài Loan.', '太好了！下個月我們一起去看廟會。', 'Tuyệt quá! Tháng sau mình cùng đi xem hội chùa.'),
  ('我在學校學中文。', 'Em học tiếng Trung ở trường.', '注意喔，老師問的是「為什麼」，不是「在哪裡」。', 'Chú ý nhé, cô hỏi "vì sao", không phải "ở đâu".', '為什麼 hỏi lý do, đáp bằng 因為……. 在哪裡 mới hỏi nơi chốn.')])
V('p3', 'B2', ('學語言的路很長，中間一定會有想放棄的時候。是什麼讓你決定學中文的？', 'Đường học ngôn ngữ dài lắm, chắc chắn có lúc muốn bỏ cuộc. Điều gì khiến em quyết định học tiếng Trung?'), [
  ('我希望將來能在台灣發展，語言是我給自己的第一個挑戰。', 'Em mong sau này phát triển ở Đài Loan, ngôn ngữ là thử thách đầu tiên em đặt cho mình.', '很務實，也很有志氣！那我們從面試的對話開始練習。', 'Rất thực tế, lại có chí! Vậy ta bắt đầu luyện từ hội thoại phỏng vấn.'),
  ('小時候聽不懂台灣歌的歌詞，我就想，總有一天要聽懂。', 'Hồi nhỏ nghe nhạc Đài Loan không hiểu lời, em nghĩ, sẽ có ngày phải nghe hiểu.', '這個理由很動人！下次上課，我們就來聽一首歌。', 'Lý do này cảm động quá! Buổi tới, ta sẽ cùng nghe một bài hát.'),
  ('因為中文的路比較短，很快就到了。', 'Vì đường tiếng Trung ngắn hơn, đi chút là tới.', '呵呵，老師說的「路」，是學習的過程喔。', 'Hì hì, "con đường" cô nói là quá trình học cơ.', '學語言的路很長 là nói bóng: quá trình học dài. Hãy trả lời điều gì khiến bạn quyết định học.')])
V('p4', 'A2', ('十二點了，我好餓！你的中文很好！我們一起吃飯，好不好？', 'Mười hai giờ rồi, đói quá! Tiếng Trung của bạn tốt lắm! Mình cùng đi ăn nhé?'), [
  ('沒有沒有，還不好。好，一起去！', 'Đâu có đâu có, chưa tốt đâu. Được, cùng đi!', '走！學校旁邊的店很便宜，很好吃！', 'Đi! Quán cạnh trường rẻ lắm, ngon lắm!'),
  ('謝謝！可是我今天有事，下次好嗎？', 'Cảm ơn! Nhưng hôm nay mình có việc, lần sau nhé?', '好啊，下次一起吃！', 'Được thôi, lần sau cùng ăn!'),
  ('對，我的中文很好。', 'Đúng, tiếng Trung của mình tốt lắm.', '呃……哈哈，好喔。', 'Ờ… ha ha, được thôi.', 'Được khen, người Đài Loan thường đáp khiêm tốn: 沒有沒有, hoặc 謝謝.')])
V('p4', 'B2', ('欸，我的肚子已經在抗議了！你剛剛自我介紹也太流利了吧，偷偷練多久？走，邊吃邊聊！', 'Ê, bụng mình biểu tình rồi! Lúc nãy bạn giới thiệu trôi chảy quá, lén luyện bao lâu thế? Đi, vừa ăn vừa nói!'), [
  ('過獎了，我在飛機上背了一整路。走吧，我也餓壞了！', 'Bạn quá khen, mình học thuộc suốt chuyến bay đấy. Đi thôi, mình cũng đói lả rồi!', '哈哈，誠實給過！自助餐走起，一百塊吃到撐！', 'Ha ha, thật thà, cho qua! Đi ăn cơm tự chọn, một trăm đồng ăn no căng!'),
  ('謝謝誇獎，不過我中午得去銀行一趟，改天讓我請你。', 'Cảm ơn bạn khen, nhưng trưa nay mình phải ra ngân hàng, hôm khác để mình mời.', 'OK啊，這頓我記住了喔！', 'OK, bữa này mình ghi nhớ nhé!'),
  ('流利是應該的，你們都沒練習嗎？', 'Trôi chảy là đương nhiên, các bạn không luyện à?', '呃……你這樣很容易沒朋友耶。', 'Ờ… bạn thế này dễ không có bạn lắm đấy.', 'Đáp lời khen bằng câu dạy đời rất dễ mất lòng. Nói 過獎了 hoặc 哪裡哪裡.')])
V('p5', 'A2', ('這本筆記本很舊！是你的嗎？', 'Cuốn sổ này cũ quá! Của bạn à?'), [
  ('不是，是以前住那裡的人的。我想找她。', 'Không, của người từng ở đó. Mình muốn tìm cô ấy.', '真的嗎？我幫你！', 'Thật à? Mình giúp bạn!'),
  ('不要問！', 'Đừng hỏi!', '喔……好。', 'Ồ… được.', '不要問 rất gắt. Chưa muốn kể thì nói 對不起，現在不方便說.'),
  ('對，我很舊。', 'Đúng, mình cũ lắm.', '哈哈，我是說筆記本很舊！', 'Ha ha, mình nói cuốn sổ cũ mà!', '舊 là cũ, dùng cho đồ vật. Câu hỏi là cuốn sổ có phải của bạn không.')],
  alt=('這張照片是誰的筆記本？', 'Tấm ảnh này là sổ của ai thế?'))
V('p5', 'B2', ('欸，這本筆記本很有年代感耶，該不會是什麼藏寶圖吧？', 'Ê, cuốn sổ này đậm mùi thời gian ghê, không lẽ là bản đồ kho báu gì đó?'), [
  ('比藏寶圖還珍貴。是之前的房客留下的，我想物歸原主。', 'Quý hơn bản đồ kho báu. Là khách trọ trước để lại, mình muốn trả về cho chủ cũ.', '哇塞，這劇情我可以！算我一份！', 'Uầy, cốt truyện này mình duyệt! Cho mình một chân!'),
  ('這是別人的隱私，你少管閒事。', 'Đây là chuyện riêng của người khác, bạn bớt lo chuyện bao đồng đi.', '喔，OK……我只是好奇而已啦。', 'Ồ, OK… mình chỉ tò mò thôi.', '少管閒事 rất nặng lời. Muốn giữ kín thì nói 這是別人的東西，我不太方便說.'),
  ('對，裡面有地圖，可是沒有寶。', 'Đúng, bên trong có bản đồ, nhưng không có báu.', '真的假的？我看看……沒有啊，都是字耶！', 'Thật hay đùa? Cho mình xem… đâu có, toàn chữ mà!', '藏寶圖 chỉ là lời đùa vì cuốn sổ trông cũ. Hãy nói cuốn sổ là của ai.')],
  alt=('欸，你手機桌布這本筆記本很有故事喔，誰的啊？', 'Ê, cuốn sổ trong ảnh nền điện thoại của bạn có vẻ nhiều chuyện lắm, của ai vậy?'))
V('p6', 'A2', ('你看！這裡寫「台南的書店」！', 'Nhìn này! Ở đây viết "hiệu sách ở Đài Nam"!'), [
  ('你可以幫我找書店的電話嗎？', 'Bạn tìm giúp mình số điện thoại hiệu sách được không?', '好，等一下……有了！你打吧！', 'Được, chờ chút… có rồi! Bạn gọi đi!'),
  ('我要怎麼做？', 'Mình phải làm sao?', '先打電話問問看！', 'Gọi điện hỏi thử trước đã!'),
  ('台南在哪一國？', 'Đài Nam ở nước nào?', '蛤？台南在台灣啊！在南部！', 'Hả? Đài Nam ở Đài Loan mà! Ở miền Nam!', '台南 là thành phố ở miền Nam Đài Loan. Việc cần làm là tìm cách liên lạc với hiệu sách.')])
V('p6', 'B2', ('等等，你看最後一頁！「台南，孔廟旁邊，南門書店」。這根本就是線索啊！', 'Khoan, nhìn trang cuối kìa! "Đài Nam, cạnh Khổng Miếu, hiệu sách Nam Môn". Đây đúng là manh mối rồi!'), [
  ('能不能麻煩你幫我查一下，這家書店還在不在營業？', 'Phiền bạn tra giúp mình xem hiệu sách này còn mở cửa không?', '查到了！還在，評價四點八顆星！電話給你，你自己打比較有誠意。', 'Tra được rồi! Còn, đánh giá 4,8 sao! Số đây, bạn tự gọi mới thành ý.'),
  ('換作是你，你會直接去找她，還是先打電話？', 'Nếu là bạn, bạn tới tìm cô ấy luôn hay gọi điện trước?', '當然先打啊！突然出現，人家會嚇到啦。', 'Đương nhiên gọi trước! Đột ngột xuất hiện, người ta giật mình đấy.'),
  ('線索？我沒有帶線，也沒有帶繩子。', 'Manh mối? Mình không mang chỉ, cũng không mang dây.', '哈哈哈，「線索」是破案用的那種啦！', 'Ha ha ha, "tuyến sách" là thứ để phá án ấy!', '線索 là manh mối, không phải sợi dây.')])
V('p7', 'A2', ('您好，這裡是南門書店。', 'Xin chào, đây là hiệu sách Nam Môn.'), [
  ('您好，我想找何小蓮小姐。', 'Xin chào, tôi muốn gặp chị Hà Tiểu Liên.', '好的，請等一下。', 'Vâng, xin chờ một chút.'),
  ('你是誰？', 'Chị là ai?', '您好，這裡是書店。您要找誰呢？', 'Xin chào, đây là hiệu sách ạ. Quý khách cần gặp ai?'),
  ('我要買何小蓮。', 'Tôi muốn mua Hà Tiểu Liên.', '不好意思，我們只賣書喔。', 'Xin lỗi, chúng tôi chỉ bán sách ạ.', '買 là mua. Muốn gặp ai thì nói 我想找…….')])
V('p7', 'B2', ('南門書店您好，敝姓許，很高興為您服務，請問有什麼需要協助的嗎？', 'Hiệu sách Nam Môn xin chào, tôi họ Hứa, rất vui được phục vụ quý khách, quý khách cần hỗ trợ gì ạ?'), [
  ('許小姐您好，冒昧打擾，請問有一位何小蓮小姐在貴店工作嗎？', 'Chào chị Hứa, xin phép làm phiền, cho hỏi có chị Hà Tiểu Liên làm việc ở hiệu sách không ạ?', '有的，請問您跟她是……？', 'Có ạ, cho hỏi quý khách với chị ấy là…?'),
  ('不用服務，叫何小蓮來聽。', 'Khỏi phục vụ, gọi Hà Tiểu Liên ra nghe.', '……好的，請問怎麼稱呼您呢？', '…Vâng, xin hỏi xưng hô với quý khách thế nào ạ?', 'Câu này như ra lệnh. Gọi tới nơi lạ thì mở bằng 冒昧打擾 hoặc 不好意思，請問…….'),
  ('您好，您的姓很壞嗎？', 'Xin chào, họ của chị xấu lắm à?', '呵呵，「敝姓」是比較客氣的說法，就是「我姓」喔。', 'Hì hì, "tệ tính" là cách nói khiêm nhường, nghĩa là "tôi họ" ạ.', '敝姓 là cách xưng họ khiêm tốn. Hỏi người khác thì dùng 您貴姓.')])
V('p8', 'A2', ('不好意思，她今天沒有上班，明天早上十點會來。您是哪一位呢？', 'Xin lỗi, hôm nay chị ấy không đi làm, mười giờ sáng mai sẽ tới. Quý khách là ai ạ?'), [
  ('我叫明安，我在台北。請她打電話給我，好嗎？', 'Tôi tên Minh An, tôi ở Đài Bắc. Nhờ chị ấy gọi cho tôi được không?', '好的，請給我您的電話。', 'Vâng, cho tôi xin số điện thoại của quý khách.'),
  ('我是一位。', 'Tôi là một vị.', '呵呵，請問您叫什麼名字呢？', 'Hì hì, xin hỏi quý khách tên gì ạ?', '哪一位 là câu hỏi lịch sự "ai đấy ạ". Đáp bằng tên: 我叫明安.'),
  ('她去哪裡玩？', 'Chị ấy đi chơi ở đâu?', '不好意思，這個不能說喔。', 'Xin lỗi, cái này không nói được ạ.', 'Hỏi chuyện riêng của người lạ là bất lịch sự. Hãy nói tên và nhờ gọi lại.')])
V('p8', 'B2', ('真不巧，她今天休假，最快要明天早上十點才會進來。方便請教您哪裡找嗎？', 'Thật không may, hôm nay chị ấy nghỉ, sớm nhất mười giờ sáng mai mới tới. Tiện cho hỏi ai gọi đấy ạ?'), [
  ('我叫明安，從台北打來的，有一樣東西想親自交還給她。方便請她回電嗎？', 'Tôi tên Minh An, gọi từ Đài Bắc, có một món đồ muốn đích thân trả lại chị ấy. Có tiện nhờ chị ấy gọi lại không?', '好的，我先記下您的電話，一定幫您轉達。', 'Vâng, tôi ghi số của quý khách trước, nhất định chuyển lời giúp.'),
  ('哪裡都找過了，就是找不到她。', 'Chỗ nào cũng tìm rồi, mà không thấy chị ấy.', '呵呵，不好意思，我是想請問您的大名。', 'Hì hì, xin lỗi, ý tôi là xin hỏi quý danh.', 'Trên điện thoại, 您哪裡找 nghĩa là "ai / nơi nào gọi đấy ạ".'),
  ('那給我她的手機跟地址就好。', 'Vậy cho tôi số di động với địa chỉ của chị ấy là được.', '非常抱歉，同事的個人資料，我們不能提供喔。', 'Vô cùng xin lỗi, thông tin cá nhân của đồng nghiệp chúng tôi không cung cấp được ạ.', 'Xin thông tin riêng của người khác là quá giới hạn. Nên để lại số của mình: 方便請她回電嗎？')])
V('p9', 'A2', ('好的。您要告訴她什麼嗎？', 'Vâng. Quý khách có muốn nhắn gì cho chị ấy không?'), [
  ('請告訴她，她的筆記本在我這裡。', 'Nhờ chị báo chị ấy, cuốn sổ của chị ấy đang ở chỗ tôi.', '筆記本，好的，我會告訴她。', 'Cuốn sổ, vâng, tôi sẽ báo chị ấy.'),
  ('不用，謝謝。我明天再打。', 'Không cần đâu, cảm ơn. Mai tôi gọi lại.', '好的，謝謝您的電話。', 'Vâng, cảm ơn quý khách đã gọi.'),
  ('我要告訴你，我很餓。', 'Tôi muốn nói với chị là tôi đói lắm.', '呃……我是問，您要告訴何小姐什麼呢？', 'Ờ… tôi hỏi là quý khách muốn nhắn gì cho chị Hà ạ?', 'Câu hỏi là nhắn gì cho 她 (chị ấy). Đáp 請告訴她…….')])
V('p9', 'B2', ('沒問題，我都記下來了。除了回電以外，需要先幫您轉達什麼嗎？', 'Không vấn đề gì, tôi ghi lại hết rồi. Ngoài việc gọi lại, có cần tôi chuyển lời gì trước không ạ?'), [
  ('麻煩跟她說，她當年留在月河街的筆記本，有人一直好好收著。', 'Phiền chị nói với chị ấy, cuốn sổ ngày ấy chị ấy để lại ở phố Nguyệt Hà vẫn có người giữ gìn cẩn thận.', '月河街的筆記本……好的，我一字不漏地幫您轉達。', 'Cuốn sổ ở phố Nguyệt Hà… vâng, tôi sẽ chuyển lời không sót chữ nào.'),
  ('先不用，有些話，我想還是當面跟她說比較好。', 'Tạm thời chưa cần, có những lời tôi nghĩ nói trực tiếp với chị ấy thì hơn.', '我明白了，那我請她盡快與您聯絡。', 'Tôi hiểu rồi, vậy tôi nhờ chị ấy liên lạc sớm với quý khách.'),
  ('好，請幫我轉達到台北車站。', 'Vâng, nhờ chị "chuyển tới" ga Đài Bắc giúp tôi.', '不好意思，「轉達」是幫您傳話，不是轉車喔。', 'Xin lỗi, "chuyển đạt" là nhắn lời giúp, không phải chuyển tàu ạ.', '轉達 là chuyển lời. Chuyển tàu xe là 轉車, 轉乘.')])
V('p10', 'A2', ('明安，七點二十五分了！垃圾車要來了！你的垃圾呢？', 'Minh An, bảy giờ hai mươi lăm rồi! Xe rác sắp tới! Rác của cháu đâu?'), [
  ('我忘了！車子幾點來？', 'Cháu quên mất! Xe mấy giờ tới ạ?', '七點半！快一點！', 'Bảy rưỡi! Nhanh lên!'),
  ('明天再丟，可以嗎？', 'Mai vứt được không ạ?', '哎唷，明天星期三，沒有垃圾車！', 'Ối dào, mai thứ Tư, không có xe rác!', 'Câu đúng, nhưng ở Đài Bắc thứ Tư và Chủ nhật không thu rác.'),
  ('我不坐車，謝謝。', 'Cháu không đi xe, cảm ơn cô.', '哎唷，是垃圾車，不是公車啦！', 'Ối dào, xe rác chứ có phải xe buýt đâu!', '垃圾車 là xe thu rác. Cô hỏi rác của bạn đâu.')])
V('p10', 'B2', ('明安啊，你有沒有聽到音樂？再五分鐘垃圾車就到巷口了，錯過今天，你就得跟垃圾一起過夜囉！', 'Minh An à, cháu có nghe tiếng nhạc không? Năm phút nữa xe rác tới đầu hẻm, lỡ hôm nay là cháu phải ngủ chung với rác đấy!'), [
  ('糟了，我還沒分類！來得及嗎？', 'Chết rồi, cháu chưa phân loại! Có kịp không ạ?', '來得及來得及，阿姨幫你一起弄，快！', 'Kịp kịp, cô làm giúp, nhanh!'),
  ('沒關係，我的房間很大，放得下。', 'Không sao, phòng cháu rộng, để vừa.', '哎唷，不是放不放得下，明天會臭的啦！', 'Ối dào, không phải chuyện để vừa hay không, mai nó hôi đấy!', 'Cô dọa đùa để giục bạn. Ở Đài Bắc thứ Tư không thu rác, để lại sẽ hôi.'),
  ('音樂很好聽，請問是誰唱的？', 'Nhạc hay quá, ai hát thế ạ?', '哎唷，那是垃圾車的音樂，再聽下去車就走了啦！', 'Ối dào, nhạc của xe rác đấy, nghe nữa là xe đi mất!', 'Xe rác Đài Loan mở nhạc để báo người dân mang rác xuống. Nghe nhạc là phải chạy.')])
V('p11', 'A2', ('在台北，要買垃圾袋。瓶子和紙要分開，知道嗎？', 'Ở Đài Bắc phải mua túi rác. Chai lọ và giấy phải để riêng, biết chưa?'), [
  ('垃圾袋在哪裡買？', 'Túi rác mua ở đâu ạ?', '便利商店就有！今天阿姨給你一個。', 'Cửa hàng tiện lợi là có! Hôm nay cô cho cháu một cái.'),
  ('好，瓶子和紙，我會分開。', 'Vâng, chai lọ và giấy cháu sẽ để riêng.', '很好很好！你很認真！', 'Tốt lắm tốt lắm! Cháu chăm chỉ thật!'),
  ('都放在一起，可以嗎？', 'Để chung hết được không ạ?', '不可以！會被罰錢！', 'Không được! Sẽ bị phạt tiền!', '要分開 là phải để riêng, không để chung.')])
V('p11', 'B2', ('台北是垃圾費隨袋徵收，一定要用專用垃圾袋；回收和廚餘另外倒，分錯了可是會被清潔隊退回來的喔。', 'Đài Bắc thu phí rác theo túi, nhất định phải dùng túi chuyên dụng; đồ tái chế và rác bếp đổ riêng, phân sai là đội vệ sinh trả lại đấy.'), [
  ('那油膩的便當盒要算回收，還是算一般垃圾？', 'Vậy hộp cơm dính mỡ tính là đồ tái chế hay rác thường ạ?', '問得好！洗乾淨就能回收，懶得洗才算一般垃圾。', 'Hỏi hay lắm! Rửa sạch thì tái chế được, lười rửa mới tính là rác thường.'),
  ('了解，用多少袋就付多少錢，這個制度滿公平的。', 'Cháu hiểu rồi, dùng bao nhiêu túi trả bấy nhiêu tiền, chế độ này khá công bằng.', '對嘛！你比以前的房客還有概念！', 'Đúng thế! Cháu còn biết cách phân loại hơn mấy người thuê trước!'),
  ('廚餘就是廚房裡多餘的人嗎？', 'Rác bếp là người thừa trong bếp ạ?', '哎唷，是吃剩的東西啦！', 'Ối dào, là đồ ăn thừa ấy!', '廚餘 là thức ăn thừa, rác bếp.')])
V('p12', 'A2', ('喂？對不起，這麼晚打電話。我是何小蓮。你找我嗎？', 'A lô? Xin lỗi, gọi muộn thế này. Chị là Hà Tiểu Liên. Em tìm chị à?'), [
  ('您好！有一位老先生，每個星期五都在等您。', 'Chào chị! Có một ông cụ, thứ Sáu nào cũng chờ chị.', '……每個星期五？', '…Thứ Sáu nào cũng vậy?'),
  ('您好！我可以去台南找您嗎？', 'Chào chị! Em tới Đài Nam gặp chị được không?', '來台南？……好。', 'Tới Đài Nam? …Được.'),
  ('您為什麼不回家？', 'Sao chị không về nhà?', '……對不起。我現在不想說。', '…Xin lỗi. Giờ chị không muốn nói.', 'Hỏi thẳng như vậy nghe giống trách móc. Hãy kể điều bạn biết trước.')],
  alt=('喂？對不起，這麼晚打電話。你找到我的筆記本了嗎？', 'A lô? Xin lỗi, gọi muộn thế này. Em tìm thấy cuốn sổ của chị à?'))
V('p12', 'B2', ('喂？……抱歉，這個時間打擾你。我是何小蓮。同事說，你打過電話來……我猶豫了很久，才敢撥這個號碼。', 'A lô? …Xin lỗi vì làm phiền giờ này. Chị là Hà Tiểu Liên. Đồng nghiệp nói em đã gọi tới… chị do dự rất lâu mới dám bấm số này.'), [
  ('謝謝您願意打來。這五年，有位老先生每個星期五都替您留著一個空杯子。', 'Cảm ơn chị đã chịu gọi. Năm năm nay, thứ Sáu nào cũng có một ông cụ để dành cho chị một chiếc tách trống.', '……空杯子。他還記得……', '…Chiếc tách trống. Ông ấy vẫn nhớ…'),
  ('有些話在電話裡說不清楚，如果您不介意，我想到台南當面交給您。', 'Có những lời nói qua điện thoại không rõ được, nếu chị không ngại, em muốn tới Đài Nam trao tận tay chị.', '……你願意，為了一本筆記本，跑這麼遠？', '…Em chịu đi xa thế, chỉ vì một cuốn sổ sao?'),
  ('您知不知道，您這樣做有多不孝？', 'Chị có biết chị làm vậy bất hiếu thế nào không?', '……我知道。這句話，我對自己說過很多次。', '…Chị biết. Câu đó chị đã tự nói với mình nhiều lần.', '不孝 (bất hiếu) là lời rất nặng. Bạn chưa biết hết chuyện, hãy kể điều mình thấy và để chị ấy quyết định.')],
  alt=('喂？……抱歉，這個時間打擾你。同事一字不漏地告訴我了……我的筆記本，真的還在嗎？', 'A lô? …Xin lỗi vì làm phiền giờ này. Đồng nghiệp đã nhắn lại không sót chữ nào… cuốn sổ của chị, thật sự vẫn còn sao?'))
V('eE', 'A2', ('他還在等？……我以為，爸爸不想見我了。', 'Ông ấy vẫn chờ? …Chị cứ tưởng bố không muốn gặp chị nữa.'))
V('eE', 'B2', ('……他還在等？這五年，我連經過台北都不敢下車。我以為……爸爸早就當作沒有我這個女兒了。', '…Ông ấy vẫn chờ? Năm năm nay, đi ngang Đài Bắc chị còn không dám xuống tàu. Chị cứ tưởng… bố đã coi như không có đứa con gái này từ lâu.'))
V('eF', 'A2', ('好。星期六下午三點，我在書店等你。', 'Được. Ba giờ chiều thứ Bảy, chị đợi em ở hiệu sách.'))
V('eF', 'B2', ('……好。星期六下午三點，我在書店等你。這一次……我不會再逃走了。', '…Được. Ba giờ chiều thứ Bảy, chị đợi em ở hiệu sách. Lần này… chị sẽ không trốn đi nữa.'))
# ---------------------------------------------------------------- Chuyến tàu đi Đài Nam
V('r1', 'A2', ('你要去台南嗎？你有票嗎？', 'Bạn đi Đài Nam à? Có vé chưa?'), [
  ('還沒有，要在哪裡買？', 'Chưa có, mua ở đâu?', '在車站買，或是用手機買！', 'Mua ở ga, hoặc mua bằng điện thoại!'),
  ('沒有，我現在去買。', 'Chưa, giờ mình đi mua.', '好！快一點，高鐵不等人！', 'Được! Nhanh lên, tàu cao tốc không đợi ai đâu!'),
  ('我有五十張票。', 'Mình có năm mươi vé.', '哈哈哈，你一個人要坐五十個位子嗎？', 'Ha ha ha, một mình bạn ngồi năm mươi chỗ à?', '票 đếm bằng 張, đi một mình chỉ cần 一張票.')])
V('r1', 'B2', ('欸，你還真的要殺去台南喔？週末的高鐵超難買，票搶到了沒？', 'Ê, bạn định phi xuống Đài Nam thật hả? Vé tàu cao tốc cuối tuần siêu khó mua, giành được chưa?'), [
  ('對號座都賣完了，不知道自由座來不來得及。', 'Vé có số ghế hết sạch rồi, không biết ghế tự do có kịp không.', '一定可以啦！早點去排隊，頂多站一下！', 'Chắc chắn được! Đi xếp hàng sớm, cùng lắm đứng một lát!'),
  ('正要去車站碰碰運氣，聽說偶爾會有人退票。', 'Mình đang định ra ga thử vận may, nghe nói thỉnh thoảng có người trả vé.', '讚！祝你好運，有消息要第一個跟我說喔！', 'Tuyệt! Chúc may mắn, có tin gì phải báo mình đầu tiên nhé!'),
  ('我不會殺人，你別亂說！', 'Mình không giết người, đừng nói bậy!', '哈哈哈，「殺去」就是衝過去的意思啦！', 'Ha ha ha, "sát tới" nghĩa là phi tới đó thôi!', '殺去 + nơi chốn là cách nói vui của giới trẻ: lao tới, phi tới ngay.')])
V('r2', 'A2', ('您好，您要去哪裡？', 'Xin chào, quý khách đi đâu ạ?'), [
  ('我要去台南，一張票，謝謝。', 'Tôi đi Đài Nam, một vé, cảm ơn.', '好的，台南，一張。', 'Vâng, Đài Nam, một vé.'),
  ('去台南，再回台北，兩張票。', 'Đi Đài Nam, rồi về Đài Bắc, hai vé.', '好的，去一張，回來一張。', 'Vâng, một vé đi, một vé về.'),
  ('我要去廁所。', 'Tôi muốn đi nhà vệ sinh.', '廁所在那邊。請問您要坐車到哪裡呢？', 'Nhà vệ sinh ở đằng kia. Xin hỏi quý khách đi tàu tới đâu ạ?', 'Ở quầy vé, 您要去哪裡 hỏi ga đến. Đáp 我要去台南.')])
V('r2', 'B2', ('您好，請問要到哪一站？需要對號座，還是自由座？', 'Xin chào, quý khách tới ga nào ạ? Cần ghế có số hay ghế tự do ạ?'), [
  ('到台南，單程，有對號座的話優先，謝謝。', 'Tới Đài Nam, một chiều, ưu tiên ghế có số nếu còn, cảm ơn.', '您運氣真好，剛好有人退了一張。', 'Quý khách may thật, vừa có người trả một vé.'),
  ('台南來回，回程的時間還沒確定，可以之後再劃位嗎？', 'Đài Nam khứ hồi, giờ về chưa chắc, có thể chọn chỗ sau được không ạ?', '可以的，回程請在發車前到櫃檯或機器辦理。', 'Được ạ, chiều về xin làm ở quầy hoặc máy trước giờ tàu chạy.'),
  ('我要自由，不要對號。', 'Tôi cần tự do, không cần số.', '呵呵，好的，自由座。那請問是到哪一站呢？', 'Hì hì, vâng, ghế tự do. Vậy quý khách tới ga nào ạ?', 'Phải nói đủ 自由座 (ghế tự do) và ga đến: 到台南，自由座.')])
V('r3', 'A2', ('十點四十六分開車。您想坐窗邊嗎？', 'Tàu chạy lúc mười giờ bốn mươi sáu. Quý khách muốn ngồi cạnh cửa sổ không?'), [
  ('好，我想看外面。', 'Vâng, tôi muốn nhìn ra ngoài.', '好的，請早一點上車。', 'Vâng, xin lên tàu sớm một chút.'),
  ('哪裡都可以。', 'Chỗ nào cũng được.', '好的，這是您的票。', 'Vâng, đây là vé của quý khách.'),
  ('不好，窗戶很冷。', 'Không, cửa sổ lạnh lắm.', '好的，那要坐哪裡呢？走道可以嗎？', 'Vâng, vậy quý khách ngồi đâu ạ? Cạnh lối đi được không?', 'Không sai, nhưng nên nói chỗ mình muốn: 我想坐走道.')])
V('r3', 'B2', ('最近一班是十點四十六分發車，目前只剩靠窗的單人座，以及靠走道的雙人座，您偏好哪一種？', 'Chuyến gần nhất chạy lúc mười giờ bốn mươi sáu, hiện chỉ còn một ghế đơn cạnh cửa sổ và ghế đôi cạnh lối đi, quý khách thích loại nào ạ?'), [
  ('靠窗好了，難得南下，想沿路看看風景。', 'Cạnh cửa sổ vậy, hiếm khi xuống miền Nam, tôi muốn ngắm cảnh dọc đường.', '好的，過了苗栗以後，景色特別好。', 'Vâng, qua Miêu Lật rồi cảnh đặc biệt đẹp.'),
  ('靠走道吧，進出比較方便。', 'Cạnh lối đi đi, ra vào tiện hơn.', '好的，請於發車前十分鐘到月台候車。', 'Vâng, xin ra sân ga chờ trước giờ tàu chạy mười phút.'),
  ('我是單身，所以要坐單人座嗎？', 'Tôi độc thân nên phải ngồi ghế đơn à?', '呵呵，單身或結婚，坐哪裡都可以喔。', 'Hì hì, độc thân hay kết hôn đều ngồi đâu cũng được ạ.', '單人座 là ghế đơn cho một người, 單身 là độc thân.')])
V('r4', 'A2', ('台南到了！您要去哪裡？', 'Tới Đài Nam rồi! Quý khách đi đâu ạ?'), [
  ('請問，孔廟怎麼去？', 'Cho hỏi, tới Khổng Miếu đi thế nào ạ?', '先坐火車到台南車站，再走二十分鐘。', 'Trước hết đi tàu thường tới ga Đài Nam, rồi đi bộ hai mươi phút.'),
  ('孔廟很遠嗎？', 'Khổng Miếu có xa không ạ?', '有一點遠，請坐火車去。', 'Hơi xa, quý khách nên đi tàu.'),
  ('我到了，再見！', 'Tôi tới rồi, tạm biệt!', '您要去孔廟嗎？那不是這個門喔。', 'Quý khách đi Khổng Miếu ạ? Không phải cửa này đâu ạ.', 'Ga cao tốc cách trung tâm khá xa, bạn cần hỏi đường: 請問，孔廟怎麼去？')])
V('r4', 'B2', ('台南站到了。看您在這裡站了一會兒，是不是找不到轉乘的地方？', 'Đã tới ga Đài Nam. Thấy quý khách đứng đây một lúc, có phải không tìm thấy chỗ chuyển tàu không ạ?'), [
  ('對，我要去孔廟附近，搭火車還是坐計程車比較划算？', 'Vâng, tôi tới gần Khổng Miếu, đi tàu hay taxi lợi hơn ạ?', '火車便宜很多，跟著「轉乘台鐵」的指標走就對了。', 'Đi tàu thường rẻ hơn nhiều, cứ đi theo biển "Chuyển sang tàu Đường sắt Đài Loan" là tới.'),
  ('是啊，我三點以前要到孔廟旁邊，不曉得來不來得及？', 'Vâng, trước ba giờ tôi phải tới cạnh Khổng Miếu, không biết có kịp không ạ?', '放心，火車大約半小時一班，綽綽有餘。', 'Yên tâm, tàu khoảng nửa tiếng một chuyến, dư sức kịp.'),
  ('我沒有站一會兒，我站很久了。', 'Tôi không đứng một lúc, tôi đứng lâu lắm rồi.', '不好意思，讓您久等了。請問您要去哪裡呢？', 'Xin lỗi để quý khách chờ lâu. Quý khách muốn đi đâu ạ?', 'Nhân viên đang ngỏ ý giúp. Nói luôn nơi cần tới: 我要去孔廟附近.')])
V('r5', 'A2', ('您好，歡迎光臨！您要找什麼書？', 'Xin chào, chào mừng quý khách! Quý khách tìm sách gì ạ?'), [
  ('您好，我找何小蓮小姐。我們三點見面。', 'Xin chào, tôi tìm chị Hà Tiểu Liên. Chúng tôi gặp lúc ba giờ.', '好的，我去叫她。', 'Vâng, tôi đi gọi chị ấy.'),
  ('您好，我是明安，我打過電話。', 'Xin chào, tôi là Minh An, tôi từng gọi điện tới.', '啊，是您！她在等您！', 'A, là quý khách! Chị ấy đang đợi ạ!'),
  ('我不要書。', 'Tôi không cần sách.', '……好的，那您需要什麼呢？', '…Vâng, vậy quý khách cần gì ạ?', 'Nói cộc như vậy nghe khó chịu. Hãy nói mình tìm ai: 我找何小蓮小姐.')])
V('r5', 'B2', ('歡迎光臨南門書店。需要幫您介紹本店的二手書專區嗎？', 'Chào mừng quý khách tới hiệu sách Nam Môn. Có cần tôi giới thiệu khu sách cũ của tiệm không ạ?'), [
  ('謝謝，待會兒一定看。不過我先跟何小蓮小姐有約，三點。', 'Cảm ơn, lát nữa tôi nhất định xem. Nhưng tôi có hẹn chị Hà Tiểu Liên trước, lúc ba giờ.', '原來您就是那位客人！請稍候，我馬上通知她。', 'Hóa ra quý khách là vị khách ấy! Xin chờ chút, tôi báo chị ấy ngay.'),
  ('您的聲音很耳熟，上次接電話的就是您吧？我是明安。', 'Giọng chị nghe quen quá, lần trước nghe máy là chị phải không? Tôi là Minh An.', '您記性真好！她今天一早就來了，坐立難安呢。', 'Quý khách nhớ giỏi thật! Hôm nay chị ấy tới từ sớm, đứng ngồi không yên.'),
  ('二手書？我只有兩隻手，拿不了那麼多。', 'Sách "nhị thủ"? Tôi chỉ có hai tay, không cầm được nhiều thế.', '呵呵，二手書是別人看過的舊書喔。', 'Hì hì, sách "nhị thủ" là sách cũ người khác đọc rồi ạ.', '二手 là đồ cũ, đã qua tay người khác, không phải "hai bàn tay".')])
V('r6', 'A2', ('你是……明安？謝謝你來。很遠吧？', 'Em là… Minh An? Cảm ơn em đã tới. Xa lắm phải không?'), [
  ('您好！這是您的筆記本。', 'Chào chị! Đây là cuốn sổ của chị.', '……謝謝。真的是我的。', '…Cảm ơn em. Đúng là của chị rồi.'),
  ('不遠！看到您，我很高興。', 'Không xa ạ! Gặp chị em vui lắm.', '……我也很高興。', '…Chị cũng vui lắm.'),
  ('很遠，我不喜歡坐車。', 'Xa lắm, em không thích đi tàu xe.', '……對不起。', '…Xin lỗi em.', 'Được cảm ơn mà than thở thì người ta áy náy. Đáp nhẹ: 不遠, 沒關係.')])
V('r6', 'B2', ('你就是……明安？比我想像中年輕。真不好意思，為了我的事，讓你專程跑一趟。', 'Em là… Minh An? Trẻ hơn chị tưởng. Thật ngại quá, vì chuyện của chị mà để em phải đi riêng một chuyến.'), [
  ('千萬別這麼說。筆記本終於回到主人手上了，請收下。', 'Chị đừng nói vậy. Cuốn sổ cuối cùng cũng về tay chủ, chị nhận đi ạ.', '……連封面的咖啡漬都還在。謝謝你。', '…Đến vết cà phê trên bìa cũng còn nguyên. Cảm ơn em.'),
  ('別放在心上，我也想聽聽這本筆記本的故事。', 'Chị đừng bận lòng, em cũng muốn nghe chuyện của cuốn sổ này.', '故事……說來，有一點長。', 'Chuyện… kể ra thì hơi dài.'),
  ('是啊，您確實欠我一個人情。', 'Vâng, đúng là chị nợ em một ân tình.', '……嗯。我會記得的。', '…Ừ. Chị sẽ nhớ.', '欠人情 là mắc nợ ân tình. Người ta đang áy náy mà nói vậy thì như đòi nợ. Nói 別放在心上.')])
V('r7', 'A2', ('我寫的都是咖啡。以前，我想開咖啡館。', 'Chị viết toàn về cà phê. Trước đây, chị muốn mở quán cà phê.'), [
  ('後來呢？為什麼沒有開？', 'Rồi sao ạ? Vì sao chị không mở?', '爸爸說開店很累，他要我當老師。', 'Bố nói mở quán mệt lắm, ông muốn chị làm cô giáo.'),
  ('您喜歡月河咖啡館嗎？', 'Chị thích quán Nguyệt Hà không ạ?', '……很喜歡。那是我最喜歡的店。', '…Thích lắm. Đó là quán chị thích nhất.'),
  ('您爸爸不好。', 'Bố chị không tốt.', '……不要這樣說他。', '…Đừng nói ông ấy như vậy.', 'Đừng chê người nhà của người khác. Hỏi 後來呢？ là đủ.')])
V('r7', 'B2', ('這些年，我一頁都不敢翻。裡面記的，全是咖啡的味道……那時候，我一心想開一家自己的咖啡館。', 'Bao năm nay, chị không dám giở một trang nào. Trong đó ghi toàn mùi vị cà phê… hồi đó, chị một lòng muốn mở quán của riêng mình.'), [
  ('是什麼讓您放棄了這個夢想？', 'Điều gì khiến chị từ bỏ giấc mơ ấy ạ?', '爸爸說，開店太不穩定，女孩子當老師最好。我們誰都不肯讓步。', 'Bố nói mở quán bấp bênh lắm, con gái làm cô giáo là tốt nhất. Hai bố con chẳng ai chịu nhường.'),
  ('從字裡行間看得出來，您真的很懂咖啡。', 'Đọc từng dòng là thấy chị thật sự hiểu cà phê.', '……已經很久，沒有人這樣跟我說了。', '…Lâu lắm rồi, không ai nói với chị như vậy.'),
  ('父母總是這樣，毀了孩子的夢想。', 'Cha mẹ lúc nào cũng vậy, phá nát giấc mơ của con.', '……他不是壞人。他只是，怕我吃苦。', '…Ông không phải người xấu. Ông chỉ sợ chị khổ.', 'Kết tội cha mẹ người khác khiến họ phải bênh vực. Hỏi mở: 是什麼讓您……？')])
V('r8', 'A2', ('那天晚上，我和爸爸吵架。我說，我不回來了。', 'Tối hôm đó, chị cãi nhau với bố. Chị nói, chị không về nữa.'), [
  ('我懂，您一定很難過。', 'Em hiểu, chắc chị buồn lắm.', '……對。真的很難過。', '…Ừ. Buồn lắm.'),
  ('可是，他每個星期五都在等您。', 'Nhưng thứ Sáu nào bác ấy cũng chờ chị.', '……五年，都在等？', '…Năm năm, vẫn chờ?'),
  ('你們吵得很大聲嗎？', 'Hai người cãi to lắm ạ?', '……嗯。很大聲。', '…Ừ. To lắm.', 'Câu đúng nhưng tò mò không đúng lúc. Người ta đang buồn thì nói 我懂, 您一定很難過.')])
V('r8', 'B2', ('最後一次見面，我們吵得不可開交。我丟下一句「我再也不回來了」，門一關，就是五年。', 'Lần cuối gặp nhau, hai bố con cãi nhau không dứt. Chị ném lại một câu "con không bao giờ về nữa", cánh cửa đóng lại, thế là năm năm.'), [
  ('人在氣頭上，說的往往不是真心話。', 'Lúc đang giận, điều người ta nói thường không phải lời thật lòng.', '……是啊。可是，說出口的話，收不回來。', '…Ừ. Nhưng lời đã nói ra thì không rút lại được.'),
  ('說不定他也一樣，五年來都在後悔那個晚上。', 'Biết đâu bác ấy cũng vậy, năm năm nay vẫn hối hận về buổi tối đó.', '……他也會後悔嗎？他那麼固執的人……', '…Ông ấy cũng biết hối hận sao? Người cố chấp như thế…'),
  ('門關了，再打開就好了，為什麼要等五年？', 'Cửa đóng thì mở lại là được, sao phải chờ năm năm?', '……如果，真的有那麼簡單就好了。', '…Giá mà thật sự đơn giản như thế.', '門一關，就是五年 là nói bóng: đi rồi thì xa nhau năm năm. Đừng hiểu theo nghĩa cánh cửa.')])
V('r9', 'A2', ('他……身體好嗎？', 'Ông ấy… có khỏe không?'), [
  ('很好。他每次都喝熱咖啡，還要一個空杯子。', 'Bác ấy khỏe. Lần nào bác cũng uống cà phê nóng, còn xin thêm một cái tách trống.', '……空杯子？是給我的嗎？', '…Tách trống? Cho chị sao?'),
  ('他走路很慢，可是他很好。', 'Bác ấy đi chậm lắm, nhưng vẫn khỏe.', '……以前，他走得很快。', '…Trước đây ông đi nhanh lắm.'),
  ('我不知道，您去問他。', 'Em không biết, chị đi mà hỏi bác.', '……也對。是我不好。', '…Cũng phải. Là lỗi của chị.', 'Câu này nghe như trách. Biết gì kể nấy: 他很好, 他走路很慢.')])
V('r9', 'B2', ('他……這幾年過得好嗎？冬天的時候，膝蓋還會不會痛？', 'Ông ấy… mấy năm nay sống có tốt không? Mùa đông đầu gối còn đau không?'), [
  ('走路是慢了些，但每個星期五風雨無阻，總會多要一個空杯子。', 'Đi có chậm hơn, nhưng thứ Sáu nào mưa gió cũng tới, và luôn xin thêm một chiếc tách trống.', '……他從來不浪費的人，竟然……', '…Người chưa từng phí thứ gì như ông, vậy mà…'),
  ('精神不錯，只是一提到您的名字，他就說不出話來。', 'Tinh thần vẫn tốt, chỉ là hễ nhắc tới tên chị, bác lại không nói nên lời.', '……我也是。', '…Chị cũng vậy.'),
  ('五年都不聞不問，現在才關心，不會太晚嗎？', 'Năm năm không hỏi han gì, giờ mới quan tâm, chẳng phải quá muộn sao?', '……你說得對。我沒有資格問。', '…Em nói đúng. Chị không có tư cách hỏi.', '不聞不問 là không hỏi han gì. Lời trách khiến chị ấy khép lại, trong khi chị vừa mở lòng.')])
V('r10', 'A2', ('我回去的話……他會生氣嗎？', 'Nếu chị về… ông ấy có giận không?'), [
  ('不會。他想見您。我們一起回去吧。', 'Không đâu. Bác ấy muốn gặp chị. Mình cùng về nhé.', '一起……回去。', 'Cùng nhau… về.'),
  ('您可以寫信，我幫您拿給他。', 'Chị viết thư cũng được, em đưa bác giúp chị.', '寫信……好。', 'Viết thư… được.'),
  ('會，他很生氣。', 'Có, bác ấy giận lắm.', '……那，我不要回去了。', '…Vậy, chị không về nữa.')])
V('r10', 'B2', ('萬一我真的站在他面前……他會不會連看都不想看我一眼？', 'Lỡ chị thật sự đứng trước mặt ông… ông có đến nhìn cũng không muốn nhìn chị không?'), [
  ('一個每週替您留位子的人，怎麼可能不想見您？我陪您回去。', 'Một người tuần nào cũng để dành chỗ cho chị, sao có thể không muốn gặp chị? Em đi cùng chị về.', '……有你陪著，我好像，比較不怕了。', '…Có em đi cùng, hình như chị bớt sợ rồi.'),
  ('如果還沒準備好，不妨先把想說的話寫下來，我替您轉交。', 'Nếu chưa sẵn sàng, chị cứ viết ra điều muốn nói trước, em chuyển giúp chị.', '寫下來……也許，我做得到。', 'Viết ra… có lẽ, chị làm được.'),
  ('有可能，畢竟是您先離開的。', 'Có thể lắm, dù sao chị là người bỏ đi trước.', '……果然。那，還是算了吧。', '…Quả nhiên. Vậy, thôi bỏ đi.', '畢竟…… nêu lý do nghe rất nặng. Không chắc thì đừng gieo điều xấu, hãy kể điều bạn đã thấy.')])
V('eK', 'A2', ('……好。下星期五，你可以來車站接我嗎？', '…Được. Thứ Sáu tuần sau, em tới ga đón chị được không?'))
V('eK', 'B2', ('……好，我回去。下星期五，你能不能到車站接我？我怕一個人，又會轉身逃走。', '…Được, chị về. Thứ Sáu tuần sau, em tới ga đón chị được không? Chị sợ nếu đi một mình, chị lại quay lưng bỏ chạy.'))
V('eL', 'A2', ('……這是給爸爸的信。請你拿給他。', '…Đây là thư cho bố. Em đưa ông giúp chị nhé.'))
V('eL', 'B2', ('……這封信，我寫了又撕，撕了又寫。麻煩你，親手交到他手上。', '…Lá thư này, chị viết rồi xé, xé rồi viết. Phiền em, trao tận tay ông.'))
# ---------------------------------------------------------------- Chiếc ghế đối diện
V('t1', 'A2', ('明安，我到台北了。人很多，我有一點怕。', 'Minh An, chị tới Đài Bắc rồi. Đông người quá, chị hơi sợ.'), [
  ('不要怕，我在門口等您。', 'Chị đừng sợ, em đợi chị ở cửa.', '好……啊，我看到你了。', 'Được… a, chị thấy em rồi.'),
  ('您在哪裡？我去找您。', 'Chị đang ở đâu? Em tới tìm chị.', '我在三號出口。謝謝你。', 'Chị ở cửa số ba. Cảm ơn em.'),
  ('您自己走，我在吃飯。', 'Chị tự đi nhé, em đang ăn cơm.', '……好。可是，我不知道怎麼走。', '…Được. Nhưng chị không biết đi thế nào.', 'Người ta đang sợ mà bảo tự đi thì hơi lạnh. Nói 我去找您 là ấm nhất.')],
  alt=('明安，是我。你給他信了，可是……我想自己來。', 'Minh An, là chị. Em đã đưa thư cho ông, nhưng… chị muốn tự mình tới.'))
V('t1', 'B2', ('明安……我出站了。五年沒回來，連出口都改了，我站在這裡，兩隻腳像生了根一樣。', 'Minh An… chị ra khỏi ga rồi. Năm năm không về, đến cửa ra cũng đổi, chị đứng đây, hai chân như mọc rễ.'), [
  ('不急，您慢慢來。我就在大門口的鐘下面，哪裡都不去。', 'Không vội, chị cứ từ từ. Em ở ngay dưới đồng hồ cửa chính, không đi đâu cả.', '鐘下面……啊，我看見你了。', 'Dưới đồng hồ… a, chị thấy em rồi.'),
  ('您旁邊有什麼明顯的標誌嗎？站著別動，我去接您。', 'Cạnh chị có biển hiệu gì dễ thấy không? Chị đứng yên nhé, em tới đón.', '有一個……很大的「3」。謝謝你，明安。', 'Có một… chữ "3" rất to. Cảm ơn em, Minh An.'),
  ('生了根？您的腳要不要看醫生？', 'Mọc rễ? Chân chị có cần đi khám không?', '呵……不是的。我只是，不敢往前走。', 'Hì… không phải. Chỉ là, chị không dám bước tới.', '像生了根一樣 là ví von: chân không nhấc nổi vì hồi hộp.')],
  alt=('明安……是我。信雖然交給你了，可是我想了一夜，有些話，還是得自己說。', 'Minh An… là chị. Tuy đã đưa thư cho em, nhưng chị nghĩ cả đêm, có những lời vẫn phải tự mình nói.'))
V('t2', 'A2', ('這條街和以前一樣。那家麵店還在。', 'Con phố này vẫn như xưa. Quán mì đó vẫn còn.'), [
  ('您以前常來嗎？', 'Trước đây chị hay tới không?', '小時候，爸爸每個星期五帶我來吃麵。', 'Hồi nhỏ, thứ Sáu nào bố cũng dẫn chị tới ăn mì.'),
  ('您餓不餓？要吃麵嗎？', 'Chị có đói không? Ăn mì nhé?', '我現在吃不下。等一下吧。', 'Giờ chị ăn không nổi. Lát nữa nhé.'),
  ('您老了。', 'Chị già rồi.', '……呵，你很誠實。', '…Hì, em thật thà ghê.')])
V('t2', 'B2', ('我以為這條街早就變得認不出來了……結果，連麵店招牌缺的那一角，都還是老樣子。', 'Chị cứ tưởng con phố này đã đổi tới không nhận ra… ai ngờ, đến góc sứt của biển quán mì vẫn y như cũ.'), [
  ('看來您對這家店，有很深的感情。', 'Xem ra chị có tình cảm rất sâu với quán này.', '小時候考不好，爸爸不罵我，只帶我來這裡吃麵。', 'Hồi nhỏ thi không tốt, bố không mắng, chỉ dẫn chị tới đây ăn mì.'),
  ('時間還早，要不要先進去坐一下，緩一緩？', 'Còn sớm, mình vào ngồi một lát cho bình tâm nhé?', '還是不要……我怕一坐下來，就沒有勇氣了。', 'Thôi… chị sợ ngồi xuống rồi là hết can đảm.'),
  ('缺一角？那應該請老闆賠您一塊錢。', 'Sứt một góc? Vậy phải bảo ông chủ đền chị một đồng.', '呵……不是錢的「一角」啦。', 'Hì… không phải "một hào" tiền đâu.', '一角 ở đây là một góc. 角 cũng là đơn vị tiền (một hào), dễ nhầm.')])
V('t3', 'A2', ('你是小蓮嗎？！真的是你嗎？', 'Cháu là Tiểu Liên à?! Thật là cháu đấy à?'), [
  ('對，阿姨，小蓮姐回來了！', 'Vâng cô, chị Tiểu Liên về rồi!', '哎唷，你瘦了！吃飯了沒？晚上來喝湯！', 'Ối dào, cháu gầy đi rồi! Ăn cơm chưa? Tối tới uống canh!'),
  ('阿姨，請先不要告訴何爺爺。', 'Cô ơi, cô khoan nói với ông Hà nhé.', '好好好，阿姨不說！', 'Được được được, cô không nói!'),
  ('不是，她是我媽媽。', 'Không, đây là mẹ cháu.', '哎唷，不要騙阿姨！我認識小蓮！', 'Ối dào, đừng lừa cô! Cô biết Tiểu Liên mà!', 'Cô Lâm nhận ra chị ấy rồi. Hãy xác nhận: 對，小蓮姐回來了.')])
V('t3', 'B2', ('哎唷！我是不是老花眼了？站在那裡的……該不會是小蓮吧？！', 'Ối dào! Hay là mắt cô lão rồi? Người đứng kia… không lẽ là Tiểu Liên?!'), [
  ('您的眼睛好得很，真的是小蓮姐，她回來了。', 'Mắt cô còn tốt lắm, đúng là chị Tiểu Liên, chị ấy về rồi.', '哎唷，瘦成這樣，在外面都沒好好吃飯吧！晚上那鍋湯，給我喝到見底！', 'Ối dào, gầy thế này, ở ngoài chẳng ăn uống tử tế gì! Nồi canh tối nay phải uống tới cạn đáy cho cô!'),
  ('阿姨，拜託先替我們保密，想給何爺爺一個驚喜。', 'Cô ơi, xin cô giữ kín giúp bọn cháu, muốn cho ông Hà một bất ngờ.', '放心，阿姨的嘴巴最緊了！……哎唷，我眼淚怎麼一直流啦。', 'Yên tâm, miệng cô kín lắm!… Ối dào, sao nước mắt cô cứ chảy thế này.'),
  ('阿姨，您真的老了，連人都認不出來。', 'Cô ơi, cô già thật rồi, đến người cũng không nhận ra.', '哎唷，沒大沒小！阿姨明明一眼就認出來了！', 'Ối dào, hỗn nào! Cô rõ ràng nhận ra ngay từ cái nhìn đầu!', '老花眼 là lời cô tự đùa vì quá bất ngờ. Chê người lớn tuổi già là 沒大沒小 (hỗn).')])
V('t4', 'A2', ('等一下……我很緊張。我要說什麼？', 'Khoan… chị hồi hộp quá. Chị phải nói gì?'), [
  ('說「爸，我回來了」。', 'Chị nói "Bố, con về rồi".', '「爸，我回來了。」……好。', '"Bố, con về rồi." …Được.'),
  ('您坐下來就好。', 'Chị chỉ cần ngồi xuống là được.', '……坐下來就好。嗯。', '…Ngồi xuống là được. Ừ.'),
  ('說「你好，我姓何」。', 'Chị nói "Xin chào, tôi họ Hà".', '……呵呵，他知道我姓什麼。', '…Hì hì, ông ấy biết chị họ gì mà.', 'Đó là lời chào người lạ. Với bố, một câu 我回來了 là đủ.')])
V('t4', 'B2', ('等等……我一路上想好的話，現在腦袋一片空白。五年了，第一句到底該說什麼？', 'Khoan… những lời chị nghĩ sẵn dọc đường, giờ đầu óc trống rỗng. Năm năm rồi, câu đầu tiên rốt cuộc nên nói gì?'), [
  ('不用解釋，也不用道歉，一句「我回來了」，他就懂了。', 'Không cần giải thích, cũng không cần xin lỗi, một câu "con về rồi" là bác ấy hiểu.', '「爸……我回來了。」……好。我試試看。', '"Bố… con về rồi." …Được. Chị thử xem.'),
  ('不說話也沒關係，那個位子本來就是留給您的。', 'Không nói gì cũng không sao, chỗ ngồi đó vốn để dành cho chị.', '……本來就是我的。嗯，我只要坐下來。', '…Vốn là của chị. Ừ, chị chỉ cần ngồi xuống.'),
  ('問他「這五年你為什麼不來找我」。', 'Hỏi bác ấy "năm năm nay sao bố không đi tìm con".', '……那樣，我們又會吵起來的。', '…Như thế, hai bố con lại cãi nhau mất.', 'Mở đầu bằng câu trách sẽ thành cãi nhau. Lời hòa giải nên ngắn và ấm: 我回來了.')])
V('t5', 'A2', ('歡迎光臨！明安！你們幾位？', 'Chào mừng! Minh An! Mấy người vậy?'), [
  ('兩位。有人在窗邊等我們。', 'Hai người. Có người đang đợi bọn mình bên cửa sổ.', '窗邊……啊！我知道了！請跟我來！', 'Bên cửa sổ… a! Mình biết rồi! Mời theo mình!'),
  ('兩位，有位子嗎？', 'Hai người, còn chỗ không?', '有！窗邊有位子！', 'Có! Bên cửa sổ có chỗ!'),
  ('我們兩歲。', 'Bọn mình hai tuổi.', '咦？兩歲？你們是兩位吧！', 'Ủa? Hai tuổi? Hai người chứ!', '位 đếm người, 歲 là tuổi. Đáp 兩位.')])
V('t5', 'B2', ('歡迎光臨！啊，明安！不好意思，今天全滿，連站的地方都快沒了，大概要等四十分鐘耶！', 'Chào mừng! A, Minh An! Xin lỗi nhé, hôm nay kín hết, đến chỗ đứng cũng sắp không còn, chắc phải chờ bốn mươi phút!'), [
  ('不用排，我們的位子五年前就訂好了。窗邊那桌。', 'Không cần xếp hàng, chỗ của bọn mình đặt từ năm năm trước rồi. Bàn bên cửa sổ.', '五年前？……啊！難道是……請、請跟我來！', 'Năm năm trước? …A! Chẳng lẽ là… mời, mời theo mình!'),
  ('能不能通融一下？有位客人，真的不能再等了。', 'Linh động chút được không? Có một vị khách thật sự không chờ thêm được nữa.', '不能再等……我懂了，窗邊那桌，我來想辦法！', 'Không chờ thêm được… mình hiểu rồi, bàn cửa sổ, để mình lo!'),
  ('四十分鐘太久了，你叫別的客人走。', 'Bốn mươi phút lâu quá, bạn bảo khách khác đi đi.', '這、這個不行啦！', 'Cái, cái này không được đâu!', 'Nhờ linh động thì nói 能不能通融一下. Đòi đuổi khách khác là vô lý.')])
V('t6', 'A2', ('明安，你來了……這位是誰？', 'Minh An, cháu tới rồi… vị này là ai?'), [
  ('爺爺，她想見您很久了。', 'Ông ơi, chị ấy muốn gặp ông lâu lắm rồi.', '……這雙眼睛……小蓮？', '…Đôi mắt này… Tiểu Liên?'),
  ('您說呢？', 'Ông nói xem?', '孩子，爺爺老了……看不清楚。', 'Cháu à, ông già rồi… nhìn không rõ.', 'Chuyện hệ trọng thì đừng đố. Nói thẳng nhưng nhẹ: 她想見您.'),
  ('她是我的老師。', 'Đây là cô giáo của cháu.', '老師好……可是，她為什麼哭了？', 'Chào cô giáo… nhưng sao cô ấy lại khóc?', 'Câu này sai sự thật và làm lỡ khoảnh khắc. Bạn đưa chị tới để hai người gặp nhau.')],
  alt=('明安，你來了……今天有個年輕人騎車載我來。這位是誰？', 'Minh An, cháu tới rồi… hôm nay có một cậu thanh niên chở ông tới bằng xe máy. Vị này là ai?'))
V('t6', 'B2', ('明安啊，今天來得比較晚喔。爺爺還以為，你也不來了……咦，你身後那位，怎麼不過來坐？', 'Minh An à, hôm nay tới muộn đấy. Ông cứ tưởng cháu cũng không tới nữa… ơ, vị đứng sau cháu, sao không lại ngồi?'), [
  ('爺爺，您等的人，今天來了。', 'Ông ơi, người ông chờ, hôm nay tới rồi.', '……我等的人？……這個影子……小蓮，是你嗎？', '…Người ông chờ? …Cái bóng này… Tiểu Liên, là con sao?'),
  ('您先答應我，不管看到誰，都不可以太激動。', 'Ông hứa với cháu trước, dù thấy ai cũng không được xúc động quá.', '孩子啊，別繞圈子……爺爺的心，禁不起猜。', 'Cháu à, đừng vòng vo… trái tim ông không chịu nổi trò đoán đâu.', 'Ý tốt nhưng làm ông càng lo. Chuyện này nên nói thẳng mà nhẹ: 您等的人，今天來了.'),
  ('她只是路過，馬上就走。', 'Chị ấy chỉ đi ngang, sẽ đi ngay.', '路過啊……可是，她哭得好傷心呢。', 'Đi ngang à… nhưng cô ấy khóc thương tâm quá.', '路過 là tiện đường đi qua. Nói vậy là sai sự thật và lỡ mất khoảnh khắc đoàn tụ.')],
  alt=('明安啊，你看，今天有個好心的年輕人，特地繞路載我過來……咦，你身後那位，怎麼不過來坐？', 'Minh An à, cháu xem, hôm nay có cậu thanh niên tốt bụng cất công đi vòng chở ông tới… ơ, vị đứng sau cháu, sao không lại ngồi?'))
V('t7', 'A2', ('……爸，我回來了。', '…Bố, con về rồi.'), [
  ('你們說話吧，我去那邊。', 'Hai người nói chuyện đi, em ra đằng kia.', '……謝謝你，明安。', '…Cảm ơn em, Minh An.'),
  ('爺爺，這是小蓮姐的筆記本。', 'Ông ơi, đây là cuốn sổ của chị Tiểu Liên.', '……爸，我寫的都是你的咖啡。', '…Bố, con viết toàn về cà phê của bố.'),
  ('你們為什麼哭？', 'Sao hai người lại khóc?', '……沒事。讓我們，坐一下。', '…Không sao. Để hai bố con ngồi một chút.', 'Có lúc nên để họ yên. Nói 你們說話吧 rồi lui ra.')])
V('t7', 'B2', ('……爸。對不起，路上，耽擱了五年。', '…Bố. Con xin lỗi, dọc đường, con chậm mất năm năm.'), [
  ('我去看看廚房要不要幫忙，兩位慢慢聊。', 'Cháu xem bếp có cần giúp không, hai người cứ thong thả nói chuyện.', '……明安，這份恩情，我一輩子都不會忘。', '…Minh An, ơn này cả đời chị không quên.'),
  ('何爺爺，這本筆記本，每一頁都是寫給您的信。', 'Ông Hà ơi, cuốn sổ này, mỗi trang đều là một bức thư viết cho ông.', '……爸，我學會泡你喜歡的那種咖啡了。', '…Bố, con học được cách pha loại cà phê bố thích rồi.'),
  ('五年都塞在路上？交通也太差了吧。', 'Kẹt đường tận năm năm? Giao thông tệ quá vậy.', '……呵。是啊，塞了好久。', '…Hì. Ừ, kẹt lâu lắm.', '路上耽擱了五年 là cách nói thay cho năm năm xa nhà. Đùa lúc này dễ phá vỡ khoảnh khắc.')])
V('t8', 'A2', ('這個杯子等了你五年。咖啡冷了，可是你回來了。', 'Cái tách này chờ con năm năm. Cà phê nguội rồi, nhưng con đã về.'), [
  ('我去買兩杯熱的！', 'Cháu đi mua hai cốc nóng!', '好，好……要熱的。', 'Được, được… lấy loại nóng.'),
  ('爺爺，我幫你們照一張相，好嗎？', 'Ông ơi, cháu chụp cho hai người một tấm nhé?', '照相……好啊，好啊。', 'Chụp ảnh… được chứ, được chứ.'),
  ('冷咖啡也很好喝。', 'Cà phê nguội cũng ngon mà.', '呵呵……爺爺說的，不是咖啡。', 'Hà hà… điều ông nói không phải là cà phê.', 'Ông mượn cốc cà phê nguội để nói về năm năm chờ đợi.')])
V('t8', 'B2', ('你瞧，這個杯子空了五年，灰塵我天天擦。咖啡冷了可以再泡，人回來了……就什麼都好。', 'Con xem, cái tách này trống năm năm, bụi ngày nào bố cũng lau. Cà phê nguội thì pha lại được, người đã về… là gì cũng tốt.'), [
  ('那這一次，換我請老闆泡兩杯，都要熱的。', 'Vậy lần này, để cháu nhờ ông chủ pha hai cốc, đều nóng cả.', '兩杯……好多年，沒聽過這兩個字了。', 'Hai cốc… nhiều năm rồi, ông chưa nghe lại hai chữ ấy.'),
  ('這一刻一定要留下來，我幫兩位拍張照，好嗎？', 'Khoảnh khắc này nhất định phải giữ lại, cháu chụp cho hai người một tấm nhé?', '拍吧，拍吧……這一次，要笑著拍。', 'Chụp đi, chụp đi… lần này, phải cười mà chụp.'),
  ('既然天天擦，為什麼不把杯子收起來？', 'Đã phải lau hằng ngày, sao ông không cất tách đi?', '收起來啊……那她回來，要用什麼喝呢？', 'Cất đi à… thế lúc nó về, lấy gì mà uống?', 'Lau tách mỗi ngày là cách ông giữ hy vọng. Câu hỏi này bỏ lỡ ý đó.')])
V('eM', 'A2', ('兩杯熱咖啡。……不用錢。', 'Hai cốc cà phê nóng. …Không lấy tiền.'))
V('eM', 'B2', ('兩杯熱美式。……這一桌，永遠不收錢。', 'Hai cốc Americano nóng. …Bàn này, mãi mãi không lấy tiền.'))
V('eN', 'A2', ('好啊，好啊……孩子，你也來一起照。', 'Được chứ, được chứ… cháu à, cháu cũng vào chụp cùng.'))
V('eN', 'B2', ('好啊，好啊……孩子，你也過來。少了你，這張照片就不完整了。', 'Được chứ, được chứ… cháu à, cháu cũng lại đây. Thiếu cháu, tấm ảnh này không trọn vẹn.'))
