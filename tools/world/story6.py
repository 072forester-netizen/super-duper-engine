"""Tình huống mới, mỗi vai thêm một chương ở cuối: bão (an5), đánh giá một sao (hai5), tiệc tất niên (bao4), va xe (giao3), đám cưới (song5), ở ghép (thue5).
Được story.py nạp sau story5.py. Câu dễ và khó: level6.py."""
QUAN, TIEC, DUONG, TIEM, CUOI, GHEP = 'Quán Nguyệt Hà', 'Nhà hàng tiệc tất niên', 'Ngã tư', 'Tiệm cắt tóc', 'Nhà hàng tiệc cưới', 'Căn hộ ở Cao Hùng'

# ---------------------------------------------------------------- Minh An: ngày bão
CH['an5'] = dict(start='ya1', nodes=dict(
 ya1=T('lin', TRO, '哎唷，颱風明天就要來了！你東西都準備好了沒有？', 'Ui cha, mai là bão tới rồi! Cháu chuẩn bị đồ đạc xong chưa?', 'Nói về việc chuẩn bị.', [
   OK('還沒有，請問要準備什麼？', 'Chưa ạ, cho cháu hỏi cần chuẩn bị gì?', 'ya2', ('水、電池、手電筒，還有吃的啦！', 'Nước, pin, đèn pin, với đồ ăn nữa!')),
   OK('我第一次遇到颱風，有一點緊張。', 'Cháu lần đầu gặp bão, hơi lo ạ.', 'ya2', ('不用怕，阿姨遇過五十次了啦！', 'Đừng sợ, cô gặp năm mươi lần rồi!'), rel=2),
   BAD('好了，我準備了雨傘，要出去玩。', 'Xong rồi ạ, cháu chuẩn bị dù để đi chơi.', ('玩？哎唷，颱風天雨傘一下就飛走了啦！', 'Chơi? Ui cha, trời bão thì cây dù bay mất ngay!'), 'Ngày bão nên ở trong nhà. Hãy hỏi: 請問要準備什麼？')],
   nar='Chiều thứ Tư. Trời vàng một cách kỳ lạ, và siêu thị đầu phố đông nghịt người.', nat=('颱風天要先準備什麼比較好？', '颱風天: ngày có bão, cách nói gọn rất quen thuộc ở Đài Loan.')),
 ya2=T('xiang', SMS, '欸！明天停班停課耶！我們去海邊看大浪，超酷的！', 'Ê! Mai được nghỉ làm nghỉ học đó! Mình ra biển xem sóng lớn đi, siêu ngầu!', 'Từ chối một ý tưởng nguy hiểm.', [
   OK('不行啦，颱風天去海邊太危險了。', 'Không được đâu, trời bão mà ra biển thì nguy hiểm quá.', 'ya3', ('好吧……你說得對，在家看電影好了。', 'Thôi được… bạn nói đúng, ở nhà xem phim vậy.'), rel=2),
   OK('你來我這裡吧，我們一起吃泡麵。', 'Bạn tới chỗ mình đi, mình cùng ăn mì gói.', 'ya3', ('泡麵加蛋嗎？也太棒了吧！', 'Mì có thêm trứng không? Tuyệt quá đi!'), rel=2),
   BAD('好啊，幾點出發？', 'Được chứ, mấy giờ xuất phát?', ('呃……我開玩笑的啦！新聞說不能去海邊。', 'Ờ… mình đùa thôi! Thời sự bảo không được ra biển.'), '停班停課 là nghỉ làm nghỉ học để ở nhà tránh bão. Từ chối: 太危險了.')],
   nat=('別鬧了，外面風那麼大。', '別鬧了: "đừng đùa nữa", nói với bạn thân.')),
 ya3=T('lin', SMS, '你在超市喔？幫阿姨看看還有什麼可以買！', 'Cháu đang ở siêu thị à? Xem giúp cô còn mua được gì!', 'Báo hàng còn và hết.', [
   OK('水還有，可是泡麵都賣完了。', 'Nước thì còn, nhưng mì gói bán hết sạch rồi ạ.', 'ya4', ('賣完了？沒關係，阿姨有米！買水就好！', 'Hết rồi à? Không sao, cô có gạo! Mua nước là được!')),
   OK('我買到最後一包電池了！', 'Cháu mua được gói pin cuối cùng rồi ạ!', 'ya4', ('哎唷，厲害喔！電池最重要了啦！', 'Ui cha, giỏi quá! Pin là quan trọng nhất!'), set='pindien', rel=2),
   BAD('超市賣完了，我買不起。', 'Siêu thị bán hết rồi, cháu không mua nổi.', ('買不起？是太貴，還是沒有了？', 'Không mua nổi? Là mắc quá, hay là hết hàng?'), '買不起 là không đủ tiền. Hết hàng thì nói 賣完了 hoặc 買不到.')]),
 ya4=T('lin', TRO, '哎唷！停電了！阿姨什麼都看不到啦！', 'Ui cha! Cúp điện rồi! Cô chẳng nhìn thấy gì cả!', 'Trấn an cô Lâm.', [
   O('ok', '別動，我有手電筒，電池是新的！', 'Cô đừng cử động, cháu có đèn pin, pin mới tinh!', 'ya5', r=('亮了亮了！還好你有買電池！', 'Sáng rồi sáng rồi! May mà cháu mua pin!'), need='pindien', by='Nhờ bạn đã mua gói pin cuối cùng', rel=3),
   OK('阿姨，您先坐下，我用手機照亮。', 'Cô ơi, cô ngồi xuống trước đã, cháu lấy điện thoại soi cho.', 'ya5', ('好好好，阿姨坐著，你慢慢走喔。', 'Được được được, cô ngồi yên, cháu đi từ từ nha.')),
   OK('不要緊張，應該很快就會來電。', 'Cô đừng lo, chắc sẽ sớm có điện lại thôi ạ.', 'ya5', ('希望啦！冰箱裡還有三條魚耶！', 'Mong là vậy! Trong tủ lạnh còn ba con cá đó!')),
   BAD('停電了？那我們來看電視吧。', 'Cúp điện ạ? Vậy mình xem tivi đi.', ('哎唷，沒有電怎麼看電視啦！', 'Ui cha, không có điện thì xem tivi kiểu gì!'), '停電 là cúp điện, tivi cũng không dùng được.')],
   nar='Hai giờ chiều thứ Năm. Gió rít qua khe cửa, rồi "tách" một tiếng, cả nhà tối om.'),
 ya5=T('he', DT, '年輕人啊……爺爺這裡，也停電了。小蓮還在路上，回不來。', 'Cháu à… chỗ ông… cũng cúp điện rồi. Tiểu Liên còn trên đường, chưa về được.', 'Giúp ông Hà qua điện thoại.', [
   OK('爺爺，您不要出門，我一直陪您說話。', 'Ông ơi, ông đừng ra ngoài, cháu nói chuyện với ông suốt nha.', 'ya6', ('好……有人說話，就不怕了。', 'Ừ… có người trò chuyện là không sợ nữa.'), rel=2),
   OK('爺爺，您家裡有水跟吃的嗎？', 'Ông ơi, nhà ông có nước và đồ ăn không ạ?', 'ya6', ('有，小蓮……昨天都買好了。', 'Có, Tiểu Liên… hôm qua mua đủ cả rồi.')),
   BAD('爺爺，那您快點出去找她。', 'Ông ơi, vậy ông mau ra ngoài tìm cô ấy đi.', ('外面……風很大啊，孩子。', 'Bên ngoài… gió lớn lắm, cháu à.'), 'Trời bão, người già ở trong nhà là an toàn nhất. Hãy nói 您不要出門.')],
   nat=('爺爺，您先待在家裡，別出門喔。', '待在家裡: ở yên trong nhà.')),
 ya6=T('lin', TRO, '風好像變小了。你要出去看看嗎？', 'Gió hình như nhỏ đi rồi. Cháu có định ra ngoài xem không?', 'Quyết định có ra ngoài không.', [
   OK('先聽新聞怎麼說，再決定吧。', 'Nghe thời sự nói thế nào đã rồi hãy quyết ạ.', 'ya7', ('對對對！有時候風停一下，等一下更大！', 'Đúng đúng đúng! Có khi gió ngừng một lát, lát nữa còn lớn hơn!'), rel=2),
   OK('不要，我在家陪您煮魚湯。', 'Thôi ạ, cháu ở nhà nấu canh cá với cô.', 'ya7', ('好啊！三條魚，今天通通煮掉！', 'Được đó! Ba con cá, hôm nay nấu hết luôn!'), rel=2),
   OFF('好，我出去拍照。', 'Dạ, cháu ra chụp hình.', ('哎唷，招牌會掉下來耶！等明天啦！', 'Ui cha, bảng hiệu rơi xuống đó! Đợi mai đi!'), 'Gió lặng có thể chỉ là lúc mắt bão đi qua. Chờ thông báo hết bão rồi hãy ra.')]),
 ya7=T('xiang', PHO, '欸，整條街都是樹葉！也太誇張了吧！要從哪裡開始？', 'Ê, cả phố toàn lá cây! Quá trời luôn! Bắt đầu từ đâu đây?', 'Rủ mọi người cùng dọn.', [
   OK('我們先把路中間的樹枝搬開。', 'Mình dọn mấy cành cây giữa đường trước.', 'yaA', ('OK！一、二、三，搬！', 'OK! Một, hai, ba, nhấc!')),
   OK('你掃這邊，我去看看何爺爺。', 'Bạn quét bên này, mình sang xem ông Hà thế nào.', 'yaB', ('快去快去！幫我跟爺爺說早安！', 'Đi mau đi mau! Chào ông buổi sáng giúp mình!'), rel=2),
   BAD('我們把樹葉吃掉吧。', 'Mình ăn hết đống lá này đi.', ('吃掉？你昨天泡麵吃太少了嗎？', 'Ăn hết? Hôm qua bạn ăn ít mì quá à?'), '吃掉 là ăn hết. Dọn đi thì nói 掃掉 hoặc 搬開.')],
   nar='Sáng thứ Sáu. Trời xanh ngắt, cả phố xách chổi ra đường.'),
 yaA=E('lin', PHO, '來來來，喝魚湯！掃街的人都有一碗啦！', 'Lại đây lại đây, uống canh cá! Ai quét phố đều có một chén!', 'Canh cá sau bão', 'Ba con cá nuôi cả con phố. Có người bạn chưa gặp bao giờ cũng gật đầu gọi bạn là "người nhà trọ cô Lâm".'),
 yaB=E('he', PHO, '孩子，你看……樹倒了，咖啡館的燈，還亮著呢。', 'Cháu nhìn kìa… cây đổ rồi, mà đèn quán cà phê vẫn sáng.', 'Ngọn đèn còn sáng', 'Tiểu Liên chạy ào về, tóc ướt sũng. Cô ôm ba trước, rồi ôm luôn cả bạn.')))

# ---------------------------------------------------------------- A Hải: một sao
CH['hai5'] = dict(start='yb1', nodes=dict(
 yb1=T('qing', QUAN, '哇，完蛋了！網路上有人只給我們一顆星耶！', 'Ôi, tiêu rồi! Trên mạng có người chỉ cho quán mình một sao thôi!', 'Hỏi chuyện gì đã xảy ra.', [
   OK('真的嗎？他寫了什麼？', 'Thật à? Người ta viết gì?', 'yb2', ('超長的！我念給你聽喔！', 'Dài cực! Mình đọc cho bạn nghe nha!')),
   OK('先不要緊張，我們一起看看。', 'Đừng cuống, mình cùng coi.', 'yb2', ('好……呼，你好冷靜喔。', 'Ừ… phù, bạn bình tĩnh thật.'), rel=2),
   BAD('一顆星很漂亮啊。', 'Một ngôi sao đẹp mà.', ('不是天上的星星啦！是最低的分數！', 'Không phải sao trên trời! Là điểm thấp nhất đó!'), '一顆星 ở đây là đánh giá một sao, mức thấp nhất.')],
   nar='Sáng thứ Ba, quán chưa mở cửa. Tiểu Tình nhìn chằm chằm vào điện thoại.'),
 yb2=T('qing', QUAN, '她說：「拿鐵是冷的，等了三十分鐘，店員還在聊天。」', 'Chị ấy viết: "Latte thì nguội, đợi ba mươi phút, nhân viên còn mải tán gẫu."', 'Tìm hiểu, đừng đổ lỗi.', [
   OK('她是哪一天來的？我查一下訂單。', 'Chị ấy tới hôm nào? Để mình tra đơn.', 'yb3', ('星期六下午！那天超多人的！', 'Chiều thứ Bảy! Hôm đó đông kinh khủng!')),
   OK('是我的錯，那杯拿鐵我忘了馬上送。', 'Lỗi của mình, ly latte đó mình quên mang ra ngay.', 'yb3', ('不要這樣說啦，那天我們都忙瘋了。', 'Đừng nói vậy mà, hôm đó tụi mình đều bận phát điên.'), rel=2),
   OFF('她一定在說謊。', 'Chắc chắn chị ấy nói dối.', ('可是……那天真的很慢耶。', 'Nhưng mà… hôm đó chậm thật mà.'), 'Chưa kiểm tra mà bảo khách nói dối thì không giải quyết được gì. Hãy tra lại: 我查一下訂單.')],
   nat=('是我沒注意到，不好意思。', '沒注意到: không để ý thấy. Nhận lỗi nhẹ nhàng mà rõ.', 1)),
 yb3=T('zhou', QUAN, '看到了。你想怎麼回？', 'Chú thấy rồi. Cháu định trả lời thế nào?', 'Đề nghị cách trả lời.', [
   OK('先道歉，再告訴她我們怎麼改。', 'Xin lỗi trước, rồi nói cho chị ấy biết mình sửa thế nào.', 'yb4', ('嗯。寫。', 'Ừm. Viết đi.')),
   OK('我想請她再來一次，重新做一杯給她。', 'Cháu muốn mời chị ấy tới lần nữa, làm lại một ly cho chị ấy.', 'yb4', ('嗯。算我的。', 'Ừm. Tính cho chú.'), rel=2),
   BAD('把她的留言刪掉就好了。', 'Xóa bình luận của chị ấy đi là xong.', ('刪不掉。也不該刪。', 'Không xóa được. Cũng không nên xóa.'), 'Quán không tự xóa được đánh giá của khách, và giấu lời chê thì càng mất lòng tin.')]),
 yb4=T('zhou', QUAN, '念。', 'Đọc đi.', 'Viết lời phản hồi cho khách.', [
   OK('「很抱歉讓您久等了，是我們沒有做好。」', '"Rất xin lỗi đã để chị đợi lâu, là chúng tôi chưa làm tốt."', 'yb5', ('可以。貼上去。', 'Được. Đăng lên.')),
   OK('「謝謝您告訴我們，希望您再給我們一次機會。」', '"Cảm ơn chị đã cho chúng tôi biết, mong chị cho chúng tôi thêm một cơ hội."', 'yb5', ('……寫得比我好。', '…Viết hay hơn chú.'), rel=2),
   BAD('「那天人很多，您應該早一點來。」', '"Hôm đó đông khách, chị nên tới sớm hơn."', ('你在怪客人。重寫。', 'Cháu đang trách khách. Viết lại.'), 'Đây là đổ lỗi cho khách. Câu xin lỗi tốt nhận phần sai về mình: 是我們沒有做好.')],
   nat=('「造成您的不便，真的很抱歉。」', '造成您的不便: "gây bất tiện cho chị", câu xin lỗi chuẩn của cửa hàng.')),
 yb5=T('pan', QUAN, '一位。請問……今天也要等很久嗎？', 'Một người. Cho hỏi… hôm nay cũng phải đợi lâu à?', 'Đón vị khách.', [
   OK('不用，大概五分鐘就好，這邊請。', 'Không ạ, khoảng năm phút là có, mời chị lối này.', 'yb6', ('五分鐘。好，我看時間喔。', 'Năm phút. Được, tôi xem giờ đó.')),
   OK('不會，我先給您倒杯水，請坐。', 'Không đâu ạ, để tôi rót cho chị ly nước trước, mời chị ngồi.', 'yb6', ('……謝謝。', '…Cảm ơn.'), rel=2),
   BAD('不知道，您自己看。', 'Không biết, chị tự xem đi.', ('呵，態度也跟上次一樣嘛。', 'Hừ, thái độ cũng y như lần trước ha.'), 'Câu này cụt và bất lịch sự với khách. Hãy cho một khoảng thời gian: 大概五分鐘.')],
   nar='Ba giờ chiều thứ Sáu. Một chị khách bước vào, nói chữ "也" (cũng) hơi nhấn giọng.'),
 yb6=T('pan', QUAN, '說真的，上次的拿鐵是冷的。', 'Nói thật nha, ly latte lần trước nguội ngắt.', 'Bạn đã nhận ra chị ấy là ai.', [
   OK('真的很抱歉，今天這杯我馬上送來，您摸摸看。', 'Thật sự xin lỗi chị, ly hôm nay tôi mang ra ngay, chị sờ thử xem.', 'yb7', ('嗯，是熱的。……四分鐘。', 'Ừm, nóng đó. …Bốn phút.')),
   OK('您就是上次留言的客人嗎？謝謝您願意再來。', 'Chị là vị khách để lại bình luận lần trước phải không ạ? Cảm ơn chị đã chịu quay lại.', 'yb7', ('被你發現了。你的回覆，我看了三次。', 'Bị cậu phát hiện rồi. Lời phản hồi của cậu, tôi đọc ba lần.'), rel=2),
   BAD('冷的也很好喝啊。', 'Nguội cũng ngon mà.', ('我點的是熱的耶。', 'Tôi gọi nóng mà.'), 'Khách gọi 熱 mà nhận đồ nguội là lỗi của quán. Hãy xin lỗi rồi làm lại.')]),
 yb7=T('pan', QUAN, '我只給一顆星，你們怎麼不生氣？', 'Tôi chỉ cho một sao, sao quán không giận?', 'Trả lời chân thành.', [
   OK('因為您說的都是真的。', 'Vì những gì chị nói đều là thật.', 'yb8', ('……你很老實耶。', '…Cậu thật thà ghê.'), rel=2),
   OK('有人告訴我們，我們才知道哪裡要改。', 'Có người nói thì chúng tôi mới biết cần sửa chỗ nào.', 'yb8', ('這句話，應該貼在牆上。', 'Câu này nên dán lên tường.'), rel=2),
   OFF('因為老闆叫我不要生氣。', 'Vì ông chủ bảo tôi đừng giận.', ('所以……其實你很生氣？', 'Vậy là… thật ra cậu giận lắm?'), 'Câu này nghe như bạn chỉ làm theo lệnh. Nói điều bạn thật lòng nghĩ.')]),
 yb8=T('pan', QUAN, '那……推薦我一個甜點吧。', 'Vậy… gợi ý cho tôi một món ngọt đi.', 'Giới thiệu món.', [
   OK('檸檬蛋糕酸酸甜甜的，配拿鐵剛剛好。', 'Bánh chanh chua chua ngọt ngọt, dùng với latte là vừa đẹp.', 'ybA', ('你很會推薦耶。來一塊。', 'Cậu khéo giới thiệu ha. Cho một miếng.')),
   OK('布丁是小晴剛做好的，還溫溫的。', 'Bánh pudding Tiểu Tình vừa làm xong, còn ấm ạ.', 'ybB', ('溫的？好，今天就吃溫的。', 'Ấm à? Được, hôm nay ăn đồ ấm.')),
   BAD('隨便，都一樣。', 'Tùy chị, món nào cũng như nhau.', ('都一樣？那我為什麼要點？', 'Như nhau cả? Vậy tôi gọi làm gì?'), 'Khi được nhờ gợi ý, hãy tả vị: 酸酸甜甜, 配拿鐵剛剛好.')],
   nat=('我個人很喜歡檸檬蛋糕，不會太甜。', '不會太甜: "không ngọt quá", lời khen cao nhất cho món ngọt ở Đài Loan.')),
 ybA=E('pan', SMS, '「五顆星。咖啡是熱的，人也是。」', '"Năm sao. Cà phê nóng, và người cũng vậy."', 'Năm sao', 'Bình luận cũ vẫn còn đó. Chị ấy chỉ viết thêm một dòng ở dưới, và dòng đó được 212 lượt thích.'),
 ybB=E('zhou', QUAN, '看到了。五顆星。……杯子還沒洗。', 'Chú thấy rồi. Năm sao. …Ly còn chưa rửa đó.', 'Tờ giấy trên tường', 'Hôm sau trên tường có thêm một tờ giấy, nét chữ của ông Chu: "有人說，我們才知道。" (Có người nói, chúng tôi mới biết.)')))

# ---------------------------------------------------------------- A Bảo: tiệc tất niên
CH['bao4'] = dict(start='yc1', nodes=dict(
 yc1=T('jie', VP, '救命！尾牙六點開始，你怎麼還在打報告？', 'Cứu với! Tiệc tất niên sáu giờ bắt đầu, sao cậu còn ngồi gõ báo cáo?', 'Trả lời đồng nghiệp.', [
   OK('再五分鐘就好，你等我一下！', 'Năm phút nữa là xong, đợi mình một chút!', 'yc2', ('五分鐘？我的肚子等不了那麼久！', 'Năm phút? Bụng mình không đợi được lâu vậy đâu!')),
   OK('尾牙要穿什麼？我第一次參加。', 'Tiệc tất niên phải mặc gì? Mình dự lần đầu.', 'yc2', ('舒服就好，重點是口袋要大，可以裝獎品！', 'Thoải mái là được, quan trọng là túi phải lớn để đựng giải thưởng!')),
   BAD('我的牙齒不痛，不用去。', 'Răng mình không đau, không cần đi.', ('不是看牙醫！「尾牙」是年底的大餐啦！', 'Có đi khám răng đâu! "Vĩ nha" là bữa tiệc lớn cuối năm mà!'), '尾牙 là tiệc cuối năm công ty mời nhân viên, không liên quan tới răng.')],
   nar='Chiều thứ Năm, cả tầng năm đã tắt đèn. Chỉ còn màn hình của bạn.'),
 yc2=T('jie', TIEC, '等等！不要坐那裡！雞頭正對著那個位子！', 'Khoan! Đừng ngồi chỗ đó! Đầu gà đang chỉ thẳng vào ghế ấy!', 'Hỏi về một tục lệ vui.', [
   OK('雞頭對著誰，有什麼意思嗎？', 'Đầu gà chỉ vào ai thì có ý nghĩa gì à?', 'yc3', ('以前的說法是，老闆明年不要那個人了！', 'Người xưa bảo là, sang năm ông chủ không cần người đó nữa!')),
   OK('謝謝你救了我，那我坐你旁邊。', 'Cảm ơn cậu cứu mình, vậy mình ngồi cạnh cậu.', 'yc3', ('安啦！跟著我，有肉吃！', 'Yên tâm! Đi theo mình là có thịt ăn!'), rel=2),
   BAD('沒關係，我不吃雞。', 'Không sao, mình không ăn thịt gà.', ('不是吃不吃的問題，是會不會沒工作的問題！', 'Không phải chuyện ăn hay không, mà là chuyện có mất việc hay không!'), 'Tiểu Kiệt đang nói tới tục lệ: đầu gà chỉ vào ai thì người đó sắp bị cho nghỉ. Giờ chỉ là chuyện đùa.')]),
 yc3=T('chen', TIEC, '阿寶。這一年辛苦了，我敬你一杯。', 'A Bảo. Một năm qua cậu vất vả rồi, tôi mời cậu một ly.', 'Đáp lại lời mời rượu.', [
   OK('謝謝經理，我騎車來，以茶代酒敬您。', 'Cảm ơn trưởng phòng, tôi đi xe máy tới, xin lấy trà thay rượu mời ông.', 'yc4', ('騎車不喝酒。很好，有原則。', 'Đi xe thì không uống rượu. Tốt, có nguyên tắc.'), rel=2),
   OK('謝謝經理這一年的照顧，我也敬您。', 'Cảm ơn trưởng phòng đã giúp đỡ suốt năm qua, tôi cũng xin mời ông.', 'yc4', ('嗯。明年，也請多指教。', 'Ừm. Sang năm cũng mong cậu giúp đỡ.')),
   BAD('不用了，我不渴。', 'Thôi ạ, tôi không khát.', ('……這跟渴不渴，沒有關係。', '…Cái này không liên quan tới khát hay không.'), '敬酒 là lời chúc bằng ly rượu. Không uống rượu thì nói 我以茶代酒.')],
   nat=('經理，我開車，用茶敬您。', '用茶敬您: từ chối rượu mà vẫn giữ lễ.')),
 yc4=T('gm', TIEC, '你就是阿寶。這一年，學到了什麼？', 'Cậu là A Bảo đây. Một năm qua học được gì?', 'Trả lời ngắn và cụ thể.', [
   OK('我學到做決定以前，要先聽別人說。', 'Tôi học được là trước khi quyết định phải nghe người khác nói đã.', 'yc5', ('聽。很多人學了二十年，還不會。', 'Nghe. Nhiều người học hai mươi năm vẫn chưa biết.'), rel=2),
   OK('我學到數字後面都是真的人。', 'Tôi học được là đằng sau mỗi con số đều là người thật.', 'yc5', ('……這句，我要記下來。', '…Câu này tôi phải ghi lại.'), rel=2),
   OFF('我學到很多很多東西。', 'Tôi học được rất nhiều, rất nhiều thứ.', ('很多，是多少？說一個。', 'Nhiều là bao nhiêu? Nói một cái.'), 'Trả lời chung chung thì sếp không nhớ được. Nêu một điều cụ thể.')]),
 yc5=T('jie', TIEC, '各位！現在請阿寶上台抽獎！先說幾句話吧！', 'Mọi người ơi! Giờ mời A Bảo lên sân khấu bốc thăm! Nói vài lời trước nào!', 'Nói trước đám đông.', [
   OK('祝大家身體健康，明年少加班！', 'Chúc mọi người mạnh khỏe, sang năm bớt tăng ca!', 'yc6', ('哇！全場都在拍手！你要不要選總經理？', 'Oa! Cả hội trường vỗ tay! Cậu có muốn tranh cử tổng giám đốc không?'), rel=2),
   OK('大家好，我很緊張，所以直接抽吧！', 'Chào mọi người, tôi run quá, nên bốc luôn nha!', 'yc6', ('哈哈，太老實了！好，請抽！', 'Ha ha, thật thà quá! Được, mời bốc!')),
   BAD('對不起，我不抽菸。', 'Xin lỗi, tôi không hút thuốc.', ('抽獎！是抽「獎」！我快瘋了！', 'Bốc thăm! Là bốc "giải"! Mình điên mất!'), '抽獎 là bốc thăm trúng thưởng, 抽菸 là hút thuốc.')]),
 yc6=T('jie', TIEC, '抽到了！是幾號？快說快說！', 'Bốc được rồi! Số mấy? Nói mau nói mau!', 'Đọc số trúng thưởng.', [
   OK('八十八號！請八十八號上台！', 'Số tám mươi tám! Mời số tám mươi tám lên sân khấu!', 'yc7', ('八十八！誰？誰是八十八？', 'Tám mươi tám! Ai? Ai là tám mươi tám?')),
   OK('我再看一次……沒錯，是八十八號。', 'Để tôi xem lại lần nữa… Đúng rồi, là số tám mươi tám.', 'yc7', ('不要吊我胃口！八十八是誰？', 'Đừng làm mình hồi hộp nữa! Tám mươi tám là ai?')),
   BAD('八十八歲！', 'Tám mươi tám tuổi!', ('八十八「歲」？我們公司沒有這麼老的人！', 'Tám mươi tám "tuổi"? Công ty mình làm gì có ai già vậy!'), 'Số thứ tự dùng 號, 歲 là tuổi.')],
   nar='Bạn thò tay vào chiếc thùng đỏ, rút ra một mảnh giấy: 88.'),
 yc7=T('chen', TIEC, '……是我。獎品是什麼？', '…Là tôi. Giải thưởng là gì?', 'Trao giải.', [
   OK('恭喜經理中獎！是一台大電鍋！', 'Chúc mừng trưởng phòng trúng thưởng! Là một chiếc nồi cơm điện lớn!', 'yc8', ('電鍋。……十人份的。', 'Nồi cơm điện. …Loại mười người ăn.')),
   OK('是電鍋，以後您可以煮飯給家人吃。', 'Là nồi cơm điện, sau này ông có thể nấu cơm cho gia đình.', 'yc8', ('……我很久沒有煮飯了。', '…Lâu lắm rồi tôi không nấu cơm.'), rel=2),
   BAD('恭喜經理中毒了！', 'Chúc mừng trưởng phòng trúng độc!', ('……中「獎」。請你注意用詞。', '…Trúng "thưởng". Xin cậu chú ý cách dùng từ.'), '中獎 là trúng thưởng, 中毒 là trúng độc.')]),
 yc8=T('chen', 'Trước cửa nhà hàng', '電鍋，我家已經有了。你一個人住？', 'Nồi cơm điện thì nhà tôi có rồi. Cậu sống một mình à?', 'Ông Trần đứng ôm chiếc nồi. Bạn nói gì?', [
   OK('對，我每天都吃泡麵。', 'Dạ, ngày nào tôi cũng ăn mì gói.', 'ycA', ('每天。……這樣不行。', 'Ngày nào cũng. …Vậy không được.')),
   OK('可以送給小傑，他每天都喊餓。', 'Ông có thể tặng Tiểu Kiệt, ngày nào cậu ấy cũng kêu đói.', 'ycB', ('小傑。……合理。', 'Tiểu Kiệt. …Hợp lý.'), rel=2),
   BAD('對，我一個人住十個人的房子。', 'Dạ, tôi một mình ở căn nhà mười người.', ('……我說的是電鍋，不是房子。', '…Tôi nói cái nồi, không phải căn nhà.'), '十人份 là khẩu phần cho mười người, chỉ dùng với đồ ăn.')]),
 ycA=E('chen', SMS, '電鍋放在你桌上。食譜在裡面。請準時吃飯。', 'Nồi cơm điện tôi để trên bàn cậu. Công thức ở bên trong. Xin ăn cơm đúng giờ.', 'Công thức viết tay', 'Trong nồi có sáu tờ giấy, chữ viết ngay ngắn như công văn. Tờ đầu tiên ghi: "第一步：洗米。請勿省略。"'),
 ycB=E('jie', SMS, '救命！經理送我電鍋！我是不是要被開除了？', 'Cứu với! Trưởng phòng tặng mình nồi cơm điện! Có phải mình sắp bị đuổi việc không?', 'Món quà đáng ngờ', 'Tiểu Kiệt mất ngủ một đêm. Sáng thứ Hai, cậu mang cơm trưa cho cả phòng, từ chiếc nồi mười người ăn.')))

# ---------------------------------------------------------------- A Đức: va xe
CH['giao3'] = dict(start='yd1', nodes=dict(
 yd1=T('lan', DUONG, '對不起對不起！我沒看到你！你有沒有怎麼樣？', 'Xin lỗi xin lỗi! Em không nhìn thấy anh! Anh có sao không?', 'Nói tình trạng của bạn.', [
   OK('我還好，只是膝蓋有一點痛。', 'Tôi ổn, chỉ hơi đau đầu gối.', 'yd2', ('流血了耶！怎麼辦怎麼辦！', 'Chảy máu rồi kìa! Làm sao đây làm sao đây!')),
   OK('人沒事。你呢？有沒有受傷？', 'Người không sao. Còn cô? Có bị thương không?', 'yd2', ('我沒有……你被撞了還關心我喔。', 'Em không… Anh bị tông mà còn lo cho em.'), rel=2),
   BAD('我沒有怎麼樣，我是外送員。', 'Tôi không thế nào cả, tôi là người giao hàng.', ('我是問你有沒有受傷啦！', 'Em hỏi anh có bị thương không mà!'), '有沒有怎麼樣 là hỏi "có sao không". Đáp: 我沒事 hoặc 我的腳有點痛.')],
   nar='Sáu giờ tối thứ Ba. Một chiếc xe hơi quẹo phải, và chiếc xe máy của A Đức nằm nghiêng dưới đất.'),
 yd2=T('lan', DUONG, '我第一次開車撞到人……現在要做什麼？', 'Em lần đầu lái xe tông phải người… giờ phải làm gì ạ?', 'Bình tĩnh chỉ việc cần làm.', [
   OK('先打一一零報警，車子不要動。', 'Gọi 110 báo cảnh sát trước, đừng di chuyển xe.', 'yd3', ('一一零……好，我打，我的手在抖。', '110… dạ, em gọi, tay em run quá.')),
   OK('深呼吸。我們先拍照，再報警。', 'Hít sâu vào. Mình chụp hình trước, rồi báo cảnh sát.', 'yd3', ('呼……好。你好冷靜喔。', 'Phù… dạ. Anh bình tĩnh thật.'), rel=2),
   BAD('現在要吃飯。', 'Giờ phải ăn cơm.', ('吃飯？你是不是撞到頭了！', 'Ăn cơm? Có phải anh bị đập đầu không!'), 'Khi va xe: giữ hiện trường, chụp hình, gọi 110 (có người bị thương nặng thì 119).')],
   nat=('先別急，報警讓警察來處理。', '先別急: "đừng cuống", mở đầu câu trấn an.')),
 yd3=T('jing', DUONG, '您好，請出示駕照和行照。請說明一下經過。', 'Chào anh, mời anh xuất trình bằng lái và đăng ký xe. Xin trình bày diễn biến.', 'Kể lại với cảnh sát.', [
   OK('我直走，她突然右轉，就撞到了。', 'Tôi đi thẳng, cô ấy đột ngột quẹo phải, vậy là va vào nhau.', 'yd4', ('您直走，對方右轉。了解。', 'Anh đi thẳng, bên kia quẹo phải. Tôi rõ.')),
   OK('證件在這裡，我車上有行車記錄器。', 'Giấy tờ đây ạ, xe tôi có camera hành trình.', 'yd4', ('有記錄器，那就清楚多了。', 'Có camera thì rõ hơn nhiều rồi.'), set='camera', rel=2),
   BAD('我經過很多地方。', 'Tôi đi qua nhiều chỗ lắm.', ('我是問事故發生的經過。', 'Tôi hỏi diễn biến của vụ va chạm.'), '經過 ở đây là danh từ: diễn biến sự việc.')]),
 yd4=T('jing', DUONG, '當時是什麼燈號？您的時速大概多少？', 'Lúc đó đèn gì? Tốc độ của anh khoảng bao nhiêu?', 'Trả lời chính xác, không đoán bừa.', [
   O('ok', '影片裡看得到，是綠燈，時速三十。', 'Trong video thấy rõ, đèn xanh, tốc độ ba mươi.', 'yd5', r=('跟影片一樣，沒問題。', 'Khớp với video, không vấn đề gì.'), need='camera', by='Nhờ bạn đã nói ngay về camera hành trình', rel=3),
   OK('是綠燈，時速大概三十公里。', 'Đèn xanh, tốc độ khoảng ba mươi cây số.', 'yd5', ('綠燈，三十。我記下來了。', 'Đèn xanh, ba mươi. Tôi ghi lại rồi.')),
   OK('是綠燈。速度我不太確定，不敢亂說。', 'Đèn xanh. Tốc độ thì tôi không chắc lắm, không dám nói bừa.', 'yd5', ('不確定就說不確定，這樣很好。', 'Không chắc thì nói không chắc, vậy là tốt.')),
   BAD('當時沒有開燈，天還很亮。', 'Lúc đó tôi không mở đèn, trời còn sáng.', ('我是問紅綠燈。', 'Tôi hỏi đèn giao thông.'), '燈號 là tín hiệu đèn giao thông: 紅燈, 綠燈, 黃燈.')]),
 yd5=T('ke', DT, '喂！我的餐呢？都四十分鐘了！', 'A lô! Đồ ăn của tôi đâu? Bốn mươi phút rồi!', 'Giải thích với khách.', [
   OK('對不起，我出了車禍，餐點灑了，店家會重做。', 'Xin lỗi chị, tôi bị va xe, đồ ăn đổ rồi, quán sẽ làm lại.', 'yd6', ('車禍？算了算了，人沒事就好！', 'Va xe? Thôi thôi, người không sao là được!'), rel=2),
   OK('不好意思，路上出了事，可以幫您退錢嗎？', 'Xin lỗi chị, trên đường có chuyện, tôi hoàn tiền cho chị được không?', 'yd6', ('出事？你還好嗎？錢不急不急！', 'Có chuyện? Anh ổn không? Tiền không vội không vội!')),
   BAD('在地上，您要來拿嗎？', 'Ở dưới đất, chị có muốn tới lấy không?', ('在地上？！你在開玩笑嗎？', 'Dưới đất?! Anh đùa đó hả?'), 'Khách chưa biết chuyện gì. Hãy xin lỗi, nói lý do, rồi nêu cách giải quyết.')],
   nat=('抱歉，我這邊發生小車禍，餐點沒辦法送了。', '沒辦法送了: không giao được nữa. Nói thẳng tình hình trước.')),
 yd6=T('jing', DUONG, '膝蓋還在流血。需要叫救護車嗎？', 'Đầu gối vẫn còn chảy máu. Có cần gọi xe cấp cứu không?', 'Quyết định chuyện khám.', [
   OK('不用救護車，我自己去醫院檢查。', 'Không cần xe cấp cứu, tôi tự tới bệnh viện kiểm tra.', 'yd7', ('好，記得請醫生開診斷證明。', 'Được, nhớ xin bác sĩ giấy chứng nhận thương tích.')),
   OK('請問筆錄什麼時候做？', 'Cho hỏi khi nào làm biên bản lời khai ạ?', 'yd7', ('先看醫生，明天再來派出所就可以。', 'Khám bác sĩ trước, mai tới đồn cũng được.'), rel=2),
   OFF('不用，男人不怕痛。', 'Không cần, đàn ông không sợ đau.', ('怕不怕痛，都要檢查。有些傷，明天才會痛。', 'Sợ hay không cũng phải kiểm tra. Có vết thương hôm sau mới đau.'), 'Sau va chạm nên đi khám và giữ giấy tờ, sau này còn làm bảo hiểm.')]),
 yd7=T('lan', SMS, '阿德先生，修車要多少錢？我賠你！', 'Anh Đức ơi, sửa xe hết bao nhiêu? Em đền anh!', 'Nói chuyện tiền bạc rõ ràng.', [
   OK('修車三千二，收據我傳給你。', 'Sửa xe ba ngàn hai, tôi gửi hóa đơn cho cô.', 'yd8', ('好！謝謝你沒有亂算。', 'Dạ! Cảm ơn anh không tính bừa.')),
   OK('有保險就先問保險公司，不用急。', 'Có bảo hiểm thì hỏi công ty bảo hiểm trước, không cần vội.', 'yd8', ('對喔，我都忘了我有保險！', 'Ừ ha, em quên mất là em có bảo hiểm!'), rel=2),
   BAD('不用賠，你陪我就好。', 'Khỏi đền, cô đi cùng tôi là được.', ('……蛤？你打錯字了吧？', '…Hả? Anh gõ nhầm chữ rồi phải không?'), '賠 (péi) là đền tiền, 陪 (péi) là đi cùng. Đồng âm nhưng khác nghĩa, rất dễ hiểu lầm.')]),
 yd8=T('lan', QUAN, '和解書我寫好了，你看看對不對。', 'Giấy hòa giải em viết xong rồi, anh xem đúng chưa.', 'Đọc rồi mới ký.', [
   OK('金額跟日期都對，那我們簽名吧。', 'Số tiền và ngày tháng đều đúng, vậy mình ký nha.', 'ydA', ('呼……我這個星期終於可以睡覺了。', 'Phù… tuần này cuối cùng em cũng ngủ được rồi.')),
   OK('對。以後右轉，記得先看後面喔。', 'Đúng rồi. Sau này quẹo phải nhớ nhìn phía sau trước nha.', 'ydB', ('我記得！我現在右轉都看三次！', 'Em nhớ mà! Giờ quẹo phải em nhìn ba lần!'), rel=2),
   BAD('我不看，字太醜了。', 'Tôi không xem, chữ xấu quá.', ('醜？……我重寫一張好了。', 'Xấu hả? …Để em viết lại tờ khác vậy.'), '和解書 phải đọc kỹ số tiền, ngày tháng, tên hai bên trước khi ký.')]),
 ydA=E('lan', QUAN, '謝謝你沒有罵我。這杯，我請！', 'Cảm ơn anh đã không mắng em. Ly này em mời!', 'Ba chữ ký', 'Ông Chu ký tên làm chứng, chữ ký nhỏ nhất và gọn nhất. Chiếc xe máy của A Đức có thêm một miếng dán hình trái táo.'),
 ydB=E('lan', SMS, '我今天點了外送，備註寫：「慢慢來，安全第一。」', 'Hôm nay em gọi đồ ăn, phần ghi chú viết: "Cứ từ từ, an toàn là trên hết."', 'Dòng ghi chú', 'Cả tuần đó, A Đức gặp dòng ghi chú ấy bảy lần, từ bảy địa chỉ khác nhau. Có người đang rủ cả khu phố cùng viết.')))

# ---------------------------------------------------------------- Minh An: đi ăn cưới
CH['song5'] = dict(start='ye1', nodes=dict(
 ye1=T('hu', SMS, '明安，我是診所的護理師。我要結婚了，想請您來喝喜酒！', 'Minh An ơi, mình là y tá ở phòng khám đây. Mình sắp cưới, muốn mời bạn tới dự tiệc!', 'Đáp lại lời mời cưới.', [
   OK('恭喜恭喜！我一定會到！', 'Chúc mừng chúc mừng! Mình nhất định sẽ tới!', 'ye2', ('太好了！星期六晚上六點，這樣清楚嗎？', 'Tốt quá! Sáu giờ tối thứ Bảy, rõ chưa ạ?')),
   OK('恭喜！請問新郎是做什麼的？', 'Chúc mừng! Cho hỏi chú rể làm nghề gì vậy?', 'ye2', ('呵呵，您見過他喔。星期六六點，來了就知道！', 'Hì hì, bạn gặp anh ấy rồi đó. Sáu giờ thứ Bảy, tới là biết!'), rel=2),
   BAD('對不起，我不喝酒。', 'Xin lỗi, mình không uống rượu.', ('呵呵，「喝喜酒」是來參加婚禮的意思喔。', 'Hì hì, "uống rượu mừng" nghĩa là tới dự đám cưới ấy.'), '喝喜酒 là đi ăn cưới, không bắt buộc uống rượu.')],
   nar='Trưa thứ Ba. Một tấm thiệp đỏ hiện lên trên màn hình.'),
 ye2=T('lin', TRO, '要去喝喜酒喔？哎唷，紅包準備了沒有？', 'Đi ăn cưới à? Ui cha, chuẩn bị phong bì đỏ chưa?', 'Hỏi về tục mừng cưới.', [
   OK('還沒，紅包要包多少比較好？', 'Chưa ạ, mừng bao nhiêu thì hợp lý ạ?', 'ye3', ('普通朋友，兩千二就可以了啦！', 'Bạn bè bình thường thì hai ngàn hai là được rồi!')),
   OK('聽說數字有學問，要注意什麼？', 'Cháu nghe nói con số cũng có ý nghĩa, cần chú ý gì ạ?', 'ye3', ('要雙數，而且不要有四，聽起來像「死」啦！', 'Phải là số chẵn, mà đừng có số bốn, nghe giống "tử"!'), rel=2),
   BAD('有，我有一個紅色的書包。', 'Có ạ, cháu có một cái cặp màu đỏ.', ('不是書包，是裝錢的紅包啦！', 'Không phải cặp sách, là phong bì đỏ đựng tiền mà!'), '紅包 là phong bì đỏ đựng tiền mừng, 書包 là cặp sách.')],
   nat=('阿姨，這種場合通常要包多少？', '這種場合: những dịp như vầy. 通常: thường thường.')),
 ye3=T('fa', TIEM, '齁，頭髮好長了喔！今天想怎麼剪？', 'Hờ, tóc dài lắm rồi nha! Hôm nay muốn cắt thế nào?', 'Nói kiểu tóc bạn muốn.', [
   OK('幫我修短一點就好，不要太短。', 'Tỉa ngắn đi một chút giúp tôi thôi, đừng ngắn quá.', 'ye4', ('了解！修一下，自然自然的！', 'Hiểu rồi! Tỉa một chút, tự nhiên thôi!')),
   OK('我晚上要去喝喜酒，想整齊一點。', 'Tối nay tôi đi ăn cưới, muốn gọn gàng một chút.', 'ye4', ('喝喜酒！齁，包在我身上！', 'Ăn cưới! Hờ, cứ để tôi lo!'), rel=2),
   BAD('請幫我剪頭。', 'Làm ơn cắt đầu giúp tôi.', ('剪頭？齁，我只敢剪頭「髮」啦！', 'Cắt đầu? Hờ, tôi chỉ dám cắt "tóc" thôi!'), 'Cắt tóc là 剪頭髮. Thiếu chữ 髮 thì thành cắt cái đầu.')]),
 ye4=T('fa', TIEM, '好了！你看一下鏡子，後面這樣可以嗎？', 'Xong rồi! Bạn nhìn gương đi, đằng sau như vầy được chưa?', 'Nhận xét kiểu tóc.', [
   OK('很好看，謝謝！剛剛好。', 'Đẹp lắm, cảm ơn! Vừa đẹp.', 'ye5', ('齁，超適合你的！今天新郎要小心了！', 'Hờ, hợp bạn cực luôn! Hôm nay chú rể phải dè chừng rồi!')),
   OK('左邊好像比較長，可以再修一下嗎？', 'Bên trái hình như dài hơn, tỉa thêm một chút được không?', 'ye5', ('眼睛很利喔！來，再兩刀！', 'Mắt tinh đó! Nào, thêm hai nhát nữa!')),
   BAD('後面沒有人啊。', 'Đằng sau có ai đâu.', ('我是說你後面的頭髮啦！', 'Tôi nói tóc đằng sau của bạn mà!'), 'Thợ hỏi tóc phía sau đã ổn chưa. Đáp: 可以, 剛剛好, hoặc 再短一點.')],
   nat=('可以，這樣就很清爽了。', '清爽: gọn gàng, mát mẻ. Lời khen quen thuộc cho kiểu tóc mới.')),
 ye5=T('hang', CUOI, '您好，請問是男方還是女方的親友？', 'Chào quý khách, xin hỏi quý khách là khách bên nhà trai hay nhà gái?', 'Ký tên và trao phong bì.', [
   OK('我是新娘的朋友，這是一點心意。', 'Tôi là bạn cô dâu, đây là chút tấm lòng.', 'ye6', ('謝謝您。……咦？您不是來開過戶嗎？', 'Cảm ơn quý khách. …Ơ? Chẳng phải quý khách từng tới mở tài khoản sao?'), rel=2),
   OK('女方的。請問要在哪裡簽名？', 'Nhà gái ạ. Cho hỏi ký tên ở đâu?', 'ye6', ('請簽在這裡。……我記得您的字，在銀行見過。', 'Mời ký ở đây. …Tôi nhớ chữ của quý khách, từng thấy ở ngân hàng.')),
   BAD('都不是，我是外國人。', 'Không bên nào cả, tôi là người nước ngoài.', ('呃……那請問，您認識新郎，還是新娘呢？', 'Ờ… vậy xin hỏi, quý khách quen chú rể hay cô dâu ạ?'), '男方 là bên nhà trai, 女方 là bên nhà gái. Họ hỏi để xếp bàn và ghi sổ.')],
   nar='Sáu giờ tối. Người ngồi bàn tiếp tân trông rất quen: chị nhân viên ngân hàng.'),
 ye6=T('guard2', CUOI, '喔！是你喔！那天來抽號碼牌的！', 'Ồ! Là bạn à! Người tới lấy số thứ tự hôm đó!', 'Bạn nhận ra chú rể là ai.', [
   OK('原來新郎就是您！恭喜恭喜！', 'Hóa ra chú rể chính là anh! Chúc mừng chúc mừng!', 'ye7', ('謝謝喔！今天不用抽號碼牌，直接坐喔！', 'Cảm ơn nha! Hôm nay không cần lấy số, ngồi luôn nha!')),
   OK('你們是怎麼認識的？', 'Hai người quen nhau thế nào vậy?', 'ye7', ('我感冒去看醫生，她幫我掛號，我就……不想好了喔。', 'Tôi bị cảm đi khám, cô ấy đăng ký giúp, vậy là tôi… không muốn khỏi bệnh nữa.'), rel=2),
   BAD('請問今天要辦什麼？', 'Cho hỏi hôm nay cần làm thủ tục gì?', ('哈哈，今天是辦婚禮喔！', 'Ha ha, hôm nay làm đám cưới!'), 'Đây là câu của ngân hàng. Gặp chú rể thì nói 恭喜恭喜.')]),
 ye7=T('hu', CUOI, '明安，謝謝您來！跟我們說一句祝福的話吧！', 'Minh An, cảm ơn bạn đã tới! Nói với tụi mình một câu chúc phúc nha!', 'Chúc cô dâu chú rể.', [
   OK('祝你們百年好合，永遠幸福！', 'Chúc hai bạn trăm năm hòa hợp, mãi mãi hạnh phúc!', 'yeA', ('哇，您的中文進步好多！', 'Oa, tiếng Trung của bạn tiến bộ nhiều quá!')),
   OK('祝你們每天都像今天一樣開心！', 'Chúc hai bạn ngày nào cũng vui như hôm nay!', 'yeB', ('謝謝……我快哭了，妝會花掉。', 'Cảm ơn bạn… mình sắp khóc rồi, trôi hết phấn mất.'), rel=2),
   BAD('祝你們早日康復！', 'Chúc hai bạn sớm bình phục!', ('呵呵，那是我在診所說的話喔。', 'Hì hì, đó là câu mình nói ở phòng khám mà.'), '早日康復 dành cho người bệnh. Đám cưới thì nói 百年好合, 永遠幸福.')],
   nat=('新婚快樂，要一直幸福下去喔！', '新婚快樂: chúc mừng tân hôn. Dễ nhớ và lúc nào cũng đúng.')),
 yeA=E('guard2', CUOI, '來，拍照喔！大家靠近一點，笑一個喔！', 'Nào, chụp hình nha! Mọi người đứng sát vào, cười lên nào!', 'Hàng thứ hai, bên trái', 'Trong tấm hình cưới có đủ y tá, bác sĩ, cả phòng giao dịch ngân hàng, và bạn. Kiểu tóc mới lên hình rất đẹp.'),
 yeB=E('hu', SMS, '謝謝您的祝福。喜餅一定要吃完，這樣清楚嗎？', 'Cảm ơn lời chúc của bạn. Bánh cưới nhất định phải ăn hết, rõ chưa ạ?', 'Hộp bánh cưới', 'Cô Lâm mở hộp bánh cưới, ăn trước hai cái rồi mới hỏi. Cô bảo: đám sau là của ai thì cô biết, nhưng cô không nói.')))

# ---------------------------------------------------------------- Mai: ở ghép tại Cao Hùng
CH['thue5'] = dict(start='yf1', nodes=dict(
 yf1=T('wen', GHEP, '嗨！你就是新室友喔？我叫小雯，家裡有點亂，嘿嘿。', 'Hi! Cậu là bạn cùng nhà mới à? Mình là Tiểu Văn, nhà hơi bừa, hì hì.', 'Làm quen.', [
   OK('你好，我叫阿梅，以後請多多指教。', 'Chào cậu, mình là Mai, sau này mong cậu giúp đỡ.', 'yf2', ('好正式喔！不用這麼客氣啦！', 'Trang trọng vậy! Khỏi khách sáo vậy đâu!')),
   OK('沒關係，我們可以一起整理。', 'Không sao, mình cùng dọn dẹp được mà.', 'yf2', ('一起喔……好啦好啦，等一下嘛。', 'Cùng nhau à… được rồi được rồi, lát nữa nha.'), rel=2),
   BAD('對，真的很亂，好可怕。', 'Đúng, bừa thật, sợ quá.', ('欸……我們才見面三秒耶。', 'Ê… mình mới gặp nhau ba giây thôi mà.'), 'Người ta tự chê nhà mình bừa là để xã giao. Đáp nhẹ: 沒關係 hoặc 不會啊.')],
   nar='Chủ nhật, Cao Hùng ba mươi hai độ. Bạn kéo vali vào căn hộ hai phòng ngủ.'),
 yf2=T('wen', GHEP, '冰箱一人一半，你想用哪一層？', 'Tủ lạnh mỗi người một nửa, cậu muốn dùng ngăn nào?', 'Chia chỗ trong tủ lạnh.', [
   OK('我用下面那層，上面給你。', 'Mình dùng ngăn dưới, ngăn trên cho cậu.', 'yf3', ('好耶！上面比較涼，嘿嘿。', 'Hay quá! Ngăn trên mát hơn, hì hì.')),
   OK('都可以，我們寫上名字比較清楚。', 'Ngăn nào cũng được, mình ghi tên lên cho rõ.', 'yf3', ('寫名字喔？好啦，你好認真。', 'Ghi tên à? Được rồi, cậu nghiêm túc ghê.'), rel=2),
   BAD('我住三樓。', 'Mình ở tầng ba.', ('我是問冰箱啦，不是房子！', 'Mình hỏi tủ lạnh mà, đâu phải nhà!'), '層 vừa là tầng nhà, vừa là ngăn tủ. Ở đây là ngăn tủ lạnh.')]),
 yf3=T('wen', GHEP, '啊……那個布丁是你的喔？我以為是我買的。', 'A… cái pudding đó là của cậu à? Mình tưởng mình mua.', 'Bánh pudding của bạn đã biến mất.', [
   OK('是我的。下次先問我一聲，好嗎？', 'Của mình đó. Lần sau hỏi mình một tiếng nha?', 'yf4', ('好啦好啦，對不起嘛，我買一個還你。', 'Được rồi được rồi, xin lỗi mà, mình mua đền cậu một cái.')),
   OK('沒關係，好吃嗎？下次我多買一個。', 'Không sao, ngon không? Lần sau mình mua thêm một cái.', 'yf4', ('你怎麼這麼好！我好想哭喔！', 'Sao cậu tốt vậy! Mình muốn khóc quá!'), rel=2),
   OFF('你是小偷！', 'Cậu là đồ ăn trộm!', ('蛤……一個布丁而已，不用這樣講吧？', 'Hả… có mỗi cái pudding, đâu cần nói vậy?'), 'Gọi bạn cùng nhà là kẻ trộm vì một cái bánh thì quá nặng. Nói điều bạn mong: 下次先問我一聲.')],
   nar='Tối thứ Sáu. Trong bồn rửa có sáu cái chén, trong tủ lạnh có một hũ pudding rỗng.', nat=('那個是我的耶，下次跟我說一下喔。', '跟我說一下: "báo mình một tiếng". 耶, 喔 làm câu nhắc nhở mềm hẳn đi.')),
 yf4=T('wen', GHEP, '你是不是還在生氣？你的臉怪怪的。', 'Có phải cậu vẫn đang giận không? Mặt cậu cứ sao sao ấy.', 'Nói ra điều thật sự làm bạn khó chịu.', [
   OK('老實說，是碗的事。已經放三天了。', 'Nói thật, là chuyện chén đũa. Để ba ngày rồi.', 'yf5', ('啊……我以為你沒看到。', 'A… mình tưởng cậu không thấy.'), rel=2),
   OK('沒有生氣，可是我們排一個打掃表，好嗎？', 'Mình không giận, nhưng mình lập bảng phân công dọn dẹp nha?', 'yf5', ('表喔？好像學校……好啦，排就排。', 'Bảng à? Cứ như ở trường… Được rồi, lập thì lập.'), rel=2),
   OFF('沒有！我一點都不生氣！', 'Không! Mình chẳng giận chút nào hết!', ('你這樣更可怕耶……', 'Cậu như vầy còn đáng sợ hơn…'), 'Nói không giận bằng giọng giận thì người kia càng khó xử. Nói rõ chuyện gì: 是碗的事.')]),
 yf5=T('wen', GHEP, '先說喔，我最討厭倒垃圾了。', 'Nói trước nha, mình ghét nhất là đổ rác.', 'Chia việc nhà.', [
   OK('那你洗碗，我倒垃圾，怎麼樣？', 'Vậy cậu rửa chén, mình đổ rác, thế nào?', 'yf6', ('成交！洗碗的時候可以聽歌嘛！', 'Chốt! Lúc rửa chén còn nghe nhạc được mà!'), rel=2),
   OK('我們一人一個星期，輪流做。', 'Mỗi người một tuần, mình thay phiên nhau.', 'yf6', ('輪流喔……公平啦。那這個星期你先！', 'Thay phiên à… công bằng. Vậy tuần này cậu trước!')),
   BAD('我也討厭垃圾，所以我討厭這裡。', 'Mình cũng ghét rác, nên mình ghét chỗ này.', ('蛤，那我們要搬家嗎？', 'Hả, vậy mình phải chuyển nhà à?'), 'Hai người cùng ghét thì cần chia việc. Đề nghị: 那你……，我…….')],
   nat=('不然你洗碗，垃圾我來倒。', '不然……: "hay là", mở đầu một đề nghị thỏa hiệp.')),
 yf6=T('wen', GHEP, '電費三千多！是不是你一直開冷氣？', 'Tiền điện hơn ba ngàn! Có phải cậu mở máy lạnh suốt không?', 'Bị nghi oan. Giữ bình tĩnh.', [
   OK('我白天都在公司，我們一起看帳單吧。', 'Ban ngày mình toàn ở công ty, mình cùng xem hóa đơn đi.', 'yf7', ('……啊，上個月我放假，在家吹了十天冷氣。嘿嘿。', '…A, tháng trước mình nghỉ, ở nhà mở máy lạnh mười ngày. Hì hì.'), rel=2),
   OK('高雄這麼熱，以後我們定二十七度好不好？', 'Cao Hùng nóng vậy, sau này mình để hai mươi bảy độ nha?', 'yf7', ('二十七喔……好啦，再加電風扇。', 'Hai bảy à… được rồi, thêm cái quạt nữa.')),
   BAD('不是我，是太陽開的。', 'Không phải mình, là mặt trời bật đó.', ('太陽？那叫太陽付錢啊！', 'Mặt trời? Vậy bảo mặt trời trả tiền đi!'), 'Đùa thì vui nhưng chưa giải quyết được hóa đơn. Hãy đề nghị: 我們一起看帳單.')]),
 yf7=T('wen', GHEP, '阿梅……你睡了嗎？我今天被老闆罵了，好難過。', 'Mai ơi… cậu ngủ chưa? Hôm nay mình bị sếp mắng, buồn quá.', 'An ủi bạn cùng nhà.', [
   OK('還沒睡。發生什麼事？說給我聽。', 'Chưa ngủ. Có chuyện gì? Kể mình nghe đi.', 'yf8', ('說來話長……你真的要聽喔？', 'Chuyện dài lắm… cậu nghe thật à?'), rel=2),
   OK('我煮了綠豆湯，我們一起喝。', 'Mình nấu chè đậu xanh, mình cùng uống đi.', 'yf8', ('嗚……好好喝。你怎麼會煮這個？', 'Hu… ngon quá. Sao cậu biết nấu món này?'), rel=2),
   OFF('那你明天早一點去上班。', 'Vậy mai cậu đi làm sớm hơn đi.', ('我不是要聽這個啦……', 'Mình có muốn nghe câu này đâu…'), 'Lúc buồn, người ta cần được nghe trước, lời khuyên để sau: 說給我聽.')],
   nar='Mười một giờ rưỡi đêm thứ Sáu. Có tiếng gõ cửa rất khẽ.', nat=('怎麼了？要不要聊一聊？', '聊一聊: tâm sự một chút, nhẹ hơn 說給我聽.')),
 yf8=T('wu', DT, '阿梅啊！奶奶打來了！高雄熱不熱？有沒有人陪你？', 'Mai à! Bà gọi đây! Cao Hùng nóng không? Có ai bầu bạn với cháu không?', 'Kể cho bà Ngô nghe.', [
   OK('很熱！可是我有一個很可愛的室友。', 'Nóng lắm ạ! Nhưng cháu có một bạn cùng nhà rất dễ thương.', 'yfA', ('好好好！兩個人吃飯，飯才香！', 'Tốt tốt tốt! Hai người ăn thì cơm mới ngon!')),
   OK('奶奶，我好想您，也想喝您的湯。', 'Bà ơi, cháu nhớ bà lắm, cũng nhớ chè của bà nữa.', 'yfB', ('你說什麼？……想奶奶？唉呀，奶奶也想你！', 'Cháu nói gì? …Nhớ bà? Ôi chao, bà cũng nhớ cháu!'), rel=2),
   BAD('有，太陽每天都陪我。', 'Có ạ, ngày nào mặt trời cũng ở bên cháu.', ('太陽？奶奶是問有沒有朋友啦！', 'Mặt trời? Bà hỏi có bạn bè không mà!'), 'Bà lo bạn ở một mình. Hãy kể về người: 我有一個很可愛的室友.')]),
 yfA=E('wen', GHEP, '碗洗好了！布丁買了兩個！這次有寫名字喔！', 'Chén rửa xong rồi! Pudding mua hai cái! Lần này có ghi tên nha!', 'Hai hũ pudding', 'Trên hũ thứ nhất ghi "阿梅的" (của A Mai), trên hũ thứ hai ghi "也是阿梅的" (cũng của A Mai). Bảng phân công có thêm một dòng: thứ Sáu, ăn cơm chung.'),
 yfB=E('wu', DT, '奶奶下個月去高雄看你！你跟室友說，奶奶會帶一鍋湯！', 'Tháng sau bà xuống Cao Hùng thăm cháu! Cháu nói với bạn cùng nhà, bà mang theo một nồi chè!', 'Nồi chè đi tàu cao tốc', 'Ông La nhắn riêng cho bạn: "我媽買了兩張票。我也去。" (Mẹ tôi mua hai vé rồi. Tôi cũng đi.) Tiểu Văn nghe xong, tự động đi lau nhà.')))

VOC['an5'] = [('颱風', 'bão'), ('準備', 'chuẩn bị'), ('停電', 'cúp điện'), ('電池', 'pin'), ('手電筒', 'đèn pin'), ('危險', 'nguy hiểm'), ('新聞', 'tin tức, thời sự'), ('搬', 'dời, chuyển')]
VOC['hai5'] = [('網路', 'mạng internet'), ('留言', 'bình luận, để lại lời nhắn'), ('道歉', 'xin lỗi'), ('態度', 'thái độ'), ('機會', 'cơ hội'), ('改', 'sửa, thay đổi'), ('推薦', 'gợi ý, giới thiệu'), ('甜點', 'món ngọt')]
VOC['bao4'] = [('尾牙', 'tiệc tất niên'), ('報告', 'báo cáo'), ('抽獎', 'bốc thăm trúng thưởng'), ('獎品', 'giải thưởng'), ('敬', 'kính, mời rượu'), ('照顧', 'chăm sóc, giúp đỡ'), ('緊張', 'hồi hộp'), ('恭喜', 'chúc mừng')]
VOC['giao3'] = [('車禍', 'tai nạn xe'), ('撞', 'tông, va'), ('報警', 'báo cảnh sát'), ('駕照', 'bằng lái xe'), ('受傷', 'bị thương'), ('賠', 'đền, bồi thường'), ('保險', 'bảo hiểm'), ('收據', 'biên nhận, hóa đơn')]
VOC['song5'] = [('結婚', 'kết hôn'), ('紅包', 'phong bì đỏ'), ('新郎', 'chú rể'), ('新娘', 'cô dâu'), ('剪', 'cắt'), ('整齊', 'gọn gàng'), ('祝福', 'chúc phúc'), ('幸福', 'hạnh phúc')]
VOC['thue5'] = [('室友', 'bạn cùng nhà'), ('整理', 'dọn dẹp, sắp xếp'), ('冰箱', 'tủ lạnh'), ('垃圾', 'rác'), ('輪流', 'thay phiên'), ('電費', 'tiền điện'), ('公平', 'công bằng'), ('難過', 'buồn')]

AT6 = {'an5': dict(ya1='3 17:00', ya2='3 20:10', ya3='3 20:30', ya4='4 14:00', ya5='4 14:20', ya6='4 17:30', ya7='5 8:00'),
 'hai5': dict(yb1='2 9:40', yb3='2 9:55', yb5='5 15:00', ybA='5 21:00', ybB='5 21:00'),
 'bao4': dict(yc1='4 17:35', yc2='4 18:05', yc5='4 19:30', yc8='4 21:20', ycA='5 9:00', ycB='4 23:50'),
 'giao3': dict(yd1='2 18:10', yd3='2 18:25', yd5='2 18:35', yd7='5 19:00', yd8='7 15:00', ydB='3 12:00'),
 'song5': dict(ye1='2 12:10', ye2='2 19:00', ye3='6 15:00', ye4='6 15:40', ye5='6 18:00', ye7='6 19:45', yeB='7 10:00'),
 'thue5': dict(yf1='7 14:00', yf3='5 21:00', yf6='3 20:00', yf7='5 23:30', yf8='7 10:00', yfA='7 18:00')}
for c in AT6:
    for i, t in AT6[c].items():
        d, h, m = re.split('[ :]', t); CH[c]['nodes'][i]['at'] = [int(d), int(h) * 60 + int(m)]
CH['an5']['nodes']['ya4']['wx'] = 'mua'; CH['an5']['nodes']['ya7']['wx'] = ''

P('pan', '潘小姐', 'Pān xiǎo jiě', 'cô Phan, khách cho một sao', '潘', 'v', 'f', [.98, .96], 'Khó tính mà công bằng: 說真的, 我看時間喔. Khen cũng như chê.')
P('lan', '藍小姐', 'Lán xiǎo jiě', 'cô Lam, người lái xe hơi', '藍', 'b', 'f', [1.34, 1.2], 'Cuống lên là lặp chữ: 對不起對不起, 怎麼辦怎麼辦.')
P('jing', '警察', 'jǐng chá', 'cảnh sát', '警', 'g', 'm', [.78, .9], 'Rõ ràng, đúng thủ tục: 請出示, 了解, 我記下來了.')
P('fa', '髮型師', 'fǎ xíng shī', 'thợ cắt tóc', '髮', 'y', 'm', [1.06, 1.16], 'Vừa cắt vừa nói: 齁, 超適合你, 包在我身上.')
P('wen', '小雯', 'Xiǎo Wén', 'Tiểu Văn, bạn cùng nhà', '雯', 'r', 'f', [1.38, 1.0], 'Hay nũng nịu, trì hoãn: 好啦好啦, 等一下嘛, 嘿嘿.')
for r, k in (('an', 'an5'), ('hai', 'hai5'), ('bao', 'bao4'), ('giao', 'giao3'), ('song', 'song5'), ('thue', 'thue5')): next(x for x in W['roles'] if x['id'] == r)['chs'].append(k)
W['chs'].update(an5=['Ngày bão', 'A2–B1'], hai5=['Một ngôi sao', 'B1'], bao4=['Tiệc tất niên', 'B1–B2'], giao3=['Cú va ở ngã tư', 'B1–B2'], song5=['Tấm thiệp đỏ', 'A2–B1'], thue5=['Bạn cùng nhà', 'A2–B1'])
W['facts'] += [['ya1', 'lin', 'Đã qua năm mươi trận bão, vẫn lo ba con cá trong tủ lạnh.'], ['ya5', 'he', 'Trời bão mà có người trò chuyện là không sợ.'], ['ya2', 'xiang', 'Hay rủ rê chuyện nguy hiểm, nhưng nghe lời can.'], ['yb4', 'zhou', 'Không cho xóa lời chê của khách.'], ['ybB', 'zhou', 'Dán lời khách lên tường quán.'],
 ['yb7', 'pan', 'Tự hẹn giờ để kiểm tra lời hứa của quán.'], ['ybA', 'pan', 'Đổi thành năm sao, nhưng giữ lại lời chê cũ.'], ['yc7', 'chen', 'Trúng chiếc nồi cơm điện mười người ăn.'], ['ycA', 'chen', 'Viết công thức nấu cơm như viết công văn.'], ['ycB', 'jie', 'Được tặng quà là tưởng sắp bị đuổi việc.'], ['yc4', 'gm', 'Ghi lại những câu hay của nhân viên.'],
 ['yd2', 'lan', 'Lần đầu va xe, run tới mức không bấm nổi điện thoại.'], ['ydB', 'lan', 'Rủ cả khu phố viết "慢慢來，安全第一" (Cứ từ từ, an toàn là trên hết) cho người giao hàng.'], ['yd6', 'jing', 'Nhắc người bị thương đi khám dù thấy ổn.'], ['ye6', 'guard2', 'Cưới cô y tá ở phòng khám.'], ['ye6', 'hu', 'Quen chồng lúc anh tới khám cảm.'], ['ye5', 'hang', 'Nhớ chữ ký của từng khách hàng.'], ['ye4', 'fa', 'Nói nhiều nhưng tay kéo rất chắc.'],
 ['yf3', 'wen', 'Thấy đồ ngọt là tưởng của mình.'], ['yf6', 'wen', 'Sợ nóng, ngày nghỉ là mở máy lạnh cả ngày.'], ['yfB', 'wu', 'Mang nồi chè xuống tận Cao Hùng.'], ['yfB', 'luo', 'Đi cùng mẹ xuống Cao Hùng.']]
