# Câu cấp A2 và B2 cho vai Người giao hàng (giao, giao2). Cùng cách viết với level4.py.
# ---------------------------------------------------------------- Bốn mươi bảy đơn
V('g1', 'A2', ('您好，外送嗎？請問是幾號？', 'Xin chào, giao hàng ạ? Xin hỏi số mấy ạ?'), [
  ('四七二號，兩杯拿鐵、一個三明治。', 'Số 472, hai latte, một bánh sandwich.', '四七二……有！馬上來！', '472… có! Có ngay!'),
  ('等一下，我看手機……四七二號。', 'Chờ chút, tôi xem điện thoại… số 472.', '好的，不急不急！', 'Dạ, không vội không vội!'),
  ('今天二十號。', 'Hôm nay ngày hai mươi.', '呃，不是今天幾號，是您的單子幾號啦！', 'Ờ, không phải hôm nay ngày mấy, là đơn của anh số mấy!', '幾號 có thể là ngày mấy hoặc số mấy. Ở quầy lấy hàng là hỏi số đơn.')])
V('g1', 'B2', ('您好，外送取餐嗎？不好意思，中午單子爆量，麻煩跟我說一下單號後三碼跟品項，我馬上幫您找！', 'Xin chào, lấy đồ giao hàng ạ? Xin lỗi, trưa đơn quá tải, anh cho em ba số cuối của mã đơn và tên món, em tìm ngay ạ!'), [
  ('後三碼四七二，兩杯拿鐵、一個三明治，其中一杯去冰。', 'Ba số cuối 472, hai latte, một sandwich, trong đó một ly không đá.', '四七二……找到了！餐點齊了，您核對一下！', '472… tìm thấy rồi! Đủ món rồi, anh kiểm tra lại giúp!'),
  ('辛苦了，你先忙，輪到我再叫我，單號四七二。', 'Em vất vả quá, cứ làm đi nha, tới lượt thì gọi anh, mã đơn 472.', '哇，謝謝您體諒！再兩分鐘就好！', 'Oa, cảm ơn anh thông cảm! Hai phút nữa thôi ạ!'),
  ('爆量？哪裡爆炸了？', 'Quá tải? Chỗ nào nổ?', '呃，沒有爆炸，是單子太多了！', 'Ờ, không có nổ, là nhiều đơn quá ạ!', '爆量 = số lượng tăng vọt. 爆 ở đây chỉ mức độ, không phải nổ.')])
V('g2', 'A2', ('一杯熱的，一杯冰的，要分開放嗎？', 'Một ly nóng, một ly đá, có để riêng không ạ?'), [
  ('好，請分開放，謝謝。', 'Được, để riêng giúp, cảm ơn.', '沒問題，馬上好！路上小心喔！', 'Không vấn đề gì, xong ngay! Đi đường cẩn thận nha!'),
  ('放一起就好，很近。', 'Để chung là được, gần lắm.', '好！五分鐘就到，不會變冷！', 'Dạ! Năm phút là tới, không nguội đâu!'),
  ('分開？我們沒有在一起啊。', 'Chia tay? Mình có quen nhau đâu.', '呃……我是說咖啡啦！', 'Ờ… em nói cà phê mà!', '分開 vừa là "tách riêng" vừa là "chia tay". Đi với 放 thì là để riêng.')])
V('g2', 'B2', ('這一單有冷有熱，要不要幫您分兩袋裝？熱的我再加一層杯套，免得半路涼掉。', 'Đơn này có nóng có lạnh, em chia làm hai túi cho anh nha? Ly nóng em bọc thêm một lớp nữa, kẻo giữa đường nguội mất.'), [
  ('你想得真周到，那就麻煩分兩袋，袋口封緊一點。', 'Em nghĩ chu đáo thật, vậy chia hai túi giúp anh, miệng túi dán chặt chút.', '沒問題！封好了，倒過來都不會漏！', 'Không vấn đề gì! Dán xong rồi, lật ngược cũng không rỉ!'),
  ('不用那麼麻煩，就在隔壁街，隔個紙板就行了。', 'Không cần phiền vậy đâu, ngay phố bên cạnh, chèn miếng bìa là được.', '好，省一個袋子，環保！', 'Dạ, đỡ được một cái túi, bảo vệ môi trường!'),
  ('涼掉？那掉在路上誰負責？', '"Nguội rơi"? Vậy rơi trên đường ai chịu trách nhiệm?', '呃，「涼掉」是變涼，不是掉下去啦！', 'Ờ, "涼掉" là nguội đi, không phải rơi xuống ạ!', 'Động từ/tính từ + 掉 chỉ kết quả đã mất đi: 涼掉, 壞掉, 忘掉. Không phải "rơi".')])
V('g3', 'A2', ('少年仔，等一下！外送不可以上樓，先在這裡寫名字。', 'Này cậu trai, khoan! Giao hàng không được lên lầu, viết tên ở đây trước đã.'), [
  ('好，寫在哪裡？', 'Dạ, viết ở đâu ạ?', '這邊這邊，名字、電話，寫一寫就好。', 'Đây đây, tên, điện thoại, viết một chút là được.'),
  ('伯伯，客人在開會，我可以上去嗎？', 'Bác ơi, khách đang họp, cháu lên được không ạ?', '開會喔？好啦，寫名字，快去快回。', 'Đang họp à? Được rồi, viết tên, đi nhanh về nhanh.'),
  ('我不是少年，我二十五歲了。', 'Cháu không phải thiếu niên, cháu hai mươi lăm tuổi rồi.', '哈哈，伯伯六十五歲，你就是少年仔啦！', 'Ha ha, bác sáu mươi lăm tuổi, cháu vẫn là cậu trai thôi!', '少年仔 là cách các bác lớn tuổi ở Đài Loan gọi thân mật người trẻ.')])
V('g3', 'B2', ('少年仔，留步留步！這棟大樓有規定，外送一律在大廳交件，要上樓得先押證件換證，伯伯也是照規矩來喔。', 'Này cậu trai, dừng bước dừng bước! Tòa nhà này có quy định, giao hàng đều giao ở sảnh, muốn lên lầu phải gửi giấy tờ đổi thẻ, bác cũng làm theo quy củ thôi.'), [
  ('了解，不讓您為難。那我請客人下來，可以借我站一下角落嗎？', 'Cháu hiểu, không làm khó bác. Vậy cháu gọi khách xuống, cho cháu đứng nhờ góc kia một lát được không ạ?', '這麼懂事！站什麼站，那邊有椅子，坐！', 'Hiểu chuyện vậy! Đứng gì mà đứng, đằng kia có ghế, ngồi đi!'),
  ('伯伯，客人走不開，我押健保卡換證，五分鐘就下來。', 'Bác ơi, khách không rời ra được, cháu gửi thẻ bảo hiểm đổi thẻ, năm phút là xuống.', '好啦好啦，換一張給你，電梯在左手邊！', 'Được rồi được rồi, đổi cho cháu một thẻ, thang máy ở bên tay trái!'),
  ('規定是死的，人是活的，通融一下啦！', 'Quy định là chết, người là sống, linh động chút đi bác!', '哈哈，伯伯的工作也是活的，不能丟啊！', 'Ha ha, công việc của bác cũng còn sống, không để mất được!', '規定是死的，人是活的 là câu xin linh động, nhưng ép người giữ cửa phá lệ thì làm khó họ.')])
V('g4', 'A2', ('救命，我的午餐呢？我好餓好餓！', 'Cứu với, bữa trưa của tôi đâu? Tôi đói lắm đói lắm!'), [
  ('我在一樓，您可以下來拿嗎？', 'Tôi ở tầng một, bạn xuống lấy được không?', '可以可以！我用跑的！', 'Được được! Tôi chạy xuống!'),
  ('我到了，要放在哪裡？', 'Tôi tới rồi, để ở đâu ạ?', '五樓門口！大哥，謝謝你！', 'Cửa tầng năm! Đại ca, cảm ơn anh!'),
  ('那您先喝水吧。', 'Vậy bạn uống nước trước đi.', '哈哈哈，拜託，喝水不會飽啦！', 'Ha ha ha, trời ơi, uống nước sao no được!', 'Khách hỏi đồ ăn đang ở đâu. Báo chỗ mình đang đứng là đủ: 我在一樓.')])
V('g4', 'B2', ('救命，我的午餐到哪裡了？我盯著地圖上那台小機車整整十分鐘，它一直在原地打轉，我快餓昏了！', 'Cứu với, bữa trưa của tôi tới đâu rồi? Tôi dán mắt vào chiếc xe máy bé xíu trên bản đồ tròn mười phút, nó cứ quay tại chỗ, tôi sắp đói xỉu rồi!'), [
  ('不好意思，地圖慢半拍，我人已經在大廳了，方便下來拿嗎？', 'Xin lỗi, bản đồ chậm nửa nhịp, tôi đã ở sảnh rồi, bạn tiện xuống lấy không?', '方便到不行！電梯太慢，我用滾的下去！', 'Tiện hết sức! Thang máy chậm quá, tôi lăn xuống luôn!'),
  ('剛換好證，正要搭電梯，請問放門口還是親手交給您？', 'Vừa đổi thẻ xong, đang lên thang máy, để ở cửa hay đưa tận tay bạn ạ?', '親手！我要當面跟我的英雄道謝！', 'Tận tay! Tôi muốn cảm ơn trực tiếp người hùng của tôi!'),
  ('餓昏了就叫救護車，我只送便當。', 'Đói xỉu thì gọi xe cấp cứu, tôi chỉ giao cơm hộp.', '哈哈哈，大哥，你好冷喔！', 'Ha ha ha, đại ca, anh lạnh lùng ghê!', 'May là gặp khách vui tính. 餓昏了 chỉ là nói quá, hãy báo vị trí của mình.')])
V('g5', 'A2', ('喂？我的便當呢？我兩點要開會！', 'A lô? Cơm hộp của tôi đâu? Hai giờ tôi họp!'), [
  ('不好意思，車很多，五分鐘就到。', 'Xin lỗi, đông xe quá, năm phút nữa tới.', '五分鐘？好，快快快！', 'Năm phút? Được, nhanh nhanh nhanh!'),
  ('我快到了，請問是哪一個門？', 'Tôi sắp tới rồi, xin hỏi là cửa nào ạ?', '紅色的門！快！', 'Cửa màu đỏ! Nhanh!'),
  ('要開會，就不要吃了。', 'Phải họp thì đừng ăn nữa.', '什麼？！我早上也沒吃耶！', 'Cái gì?! Sáng tôi cũng chưa ăn đó!', 'Câu này như đẩy lỗi cho khách. Xin lỗi, nêu lý do ngắn, rồi báo giờ tới.')])
V('g5', 'B2', ('喂？你們平台顯示十二點半送達，現在都一點十分了！我兩點有個重要會議，你到底還要多久？', 'A lô? Ứng dụng ghi mười hai rưỡi giao tới, giờ đã một giờ mười rồi! Hai giờ tôi có cuộc họp quan trọng, rốt cuộc cậu còn bao lâu nữa?'), [
  ('非常抱歉耽誤您用餐，前面有事故，我改走小路，五分鐘內一定到。', 'Rất xin lỗi đã làm lỡ bữa của quý khách, phía trước có tai nạn, tôi đổi đường nhỏ, trong năm phút nhất định tới.', '……好，有個時間就好。騎車小心！', '…Được, có giờ cụ thể là được. Đi xe cẩn thận!'),
  ('我已經到您巷口了，這裡有三棟長得一樣的，請問是哪一棟？', 'Tôi tới đầu hẻm nhà quý khách rồi, ở đây có ba tòa giống hệt nhau, xin hỏi là tòa nào ạ?', '中間那棟，門口有一盆快死掉的花！快！', 'Tòa ở giữa, trước cửa có chậu hoa sắp chết! Nhanh!'),
  ('時間是平台算的，您去罵平台。', 'Thời gian là ứng dụng tính, quý khách đi mà mắng ứng dụng.', '平台會幫我送便當嗎？！', 'Ứng dụng có giao cơm cho tôi không?!', 'Có thể không phải lỗi của bạn, nhưng đổ cho nơi khác làm khách càng bực. Báo giờ tới cụ thể.')])
V('g6', 'A2', ('湯在外面了！你看，袋子都是湯！', 'Canh ra ngoài rồi! Cậu nhìn xem, túi toàn là canh!'), [
  ('對不起，我騎太快了，湯的錢還您。', 'Xin lỗi, tôi chạy nhanh quá, tôi trả lại tiền canh.', '……算了。下次騎慢一點！', '…Thôi bỏ đi. Lần sau chạy chậm chút!'),
  ('對不起，我現在打電話給店裡。', 'Xin lỗi, tôi gọi cho quán ngay.', '好，快打。……其實，還有一半啦。', 'Được, gọi mau. …Thật ra còn một nửa.'),
  ('沒關係，還可以喝。', 'Không sao, vẫn uống được.', '沒關係？這句話是我說的吧！', 'Không sao? Câu đó phải để tôi nói chứ!', '沒關係 là lời của người được xin lỗi. Người làm đổ thì phải nói 對不起.')])
V('g6', 'B2', ('你自己看！湯灑了半碗，飯都泡爛了，我等了四十分鐘，就等到這個？', 'Cậu tự xem đi! Canh đổ nửa chén, cơm nhũn cả rồi, tôi đợi bốn mươi phút chỉ để đợi thứ này?'), [
  ('是我轉彎太急，沒顧好，責任在我。這一份我全額賠給您。', 'Tại tôi cua gấp quá, không giữ kỹ, trách nhiệm ở tôi. Phần này tôi đền toàn bộ.', '……算了，看你也滿頭大汗的。賠湯就好，騎慢一點。', '…Thôi, thấy cậu cũng mồ hôi đầm đìa. Đền canh là được, chạy chậm thôi.'),
  ('真的很對不起，我立刻請店家重做，會議以前送到您手上。', 'Thật sự xin lỗi, tôi nhờ quán làm lại ngay, trước cuộc họp sẽ tới tay quý khách.', '重做來不及啦……好，其實還剩半碗，我湊合著吃。', 'Làm lại không kịp đâu… thôi, thật ra còn nửa chén, tôi ăn tạm.'),
  ('湯泡飯更入味，您吃吃看嘛。', 'Cơm chan canh càng đậm đà, quý khách ăn thử xem.', '……你再說一次？', '…Cậu nói lại lần nữa xem?', '入味 là thấm vị. Đùa trước khi xin lỗi làm khách thấy bị coi thường.')])
V('g7', 'A2', ('少年仔！騎慢一點！雨很大，快進來坐一下！', 'Này cậu kia! Chạy chậm thôi! Mưa lớn lắm, vào ngồi một lát mau!'), [
  ('謝謝阿姨，我還要送一個便當，等一下再來。', 'Cảm ơn cô, cháu còn phải giao một hộp cơm, lát cháu quay lại.', '哎唷，這件雨衣給你，快穿！', 'Ui cha, cái áo mưa này cho cháu, mặc mau!'),
  ('好，我坐五分鐘，謝謝阿姨。', 'Dạ, cháu ngồi năm phút, cảm ơn cô.', '坐坐坐！吃飽了沒？', 'Ngồi ngồi ngồi! Ăn no chưa?'),
  ('您為什麼生氣？', 'Sao cô giận ạ?', '哎唷，阿姨沒有生氣，是怕你受傷啦！', 'Ui cha, cô đâu có giận, sợ cháu bị thương thôi!', 'Giọng lớn nhưng ý là lo lắng: mưa lớn, chạy nhanh nguy hiểm.')])
V('g7', 'B2', ('喂，少年仔！雨下得跟用倒的一樣，你還騎那麼快，命不要了喔？快進來躲一躲，錢再賺就有啦！', 'Này, cậu kia! Mưa như trút nước mà còn chạy nhanh vậy, không cần mạng à? Vào trú mau, tiền thì kiếm lại được!'), [
  ('謝謝阿姨關心，只差最後一單了，送完一定回來跟您報平安。', 'Cảm ơn cô quan tâm, chỉ còn đơn cuối cùng, giao xong cháu nhất định về báo bình an với cô.', '哎唷，那這件雨衣穿走！破了幾個洞，總比沒有好！', 'Ui cha, vậy mặc áo mưa này đi! Thủng mấy lỗ nhưng có còn hơn không!'),
  ('您說得對，安全第一。那我躲個五分鐘，順便擦擦手機。', 'Cô nói đúng, an toàn là trên hết. Vậy cháu trú năm phút, tiện lau điện thoại.', '這才對嘛！來，毛巾，餅乾，熱茶，都拿去！', 'Vậy mới đúng chứ! Nào, khăn, bánh, trà nóng, cầm hết đi!'),
  ('我的命很好，算命的說的。', 'Số cháu tốt lắm, thầy bói bảo vậy.', '哎唷，阿姨是說你不要命，不是說命好不好啦！', 'Ui cha, cô nói cháu không cần mạng, chứ có nói số tốt hay xấu đâu!', '命 vừa là tính mạng vừa là số mệnh. 命不要了喔？ là lời mắng vì lo.')])
V('g8', 'A2', ('年輕人啊……月河咖啡館，怎麼走？我好像走錯路了。', 'Cháu à… quán Nguyệt Hà đi thế nào? Hình như ông đi nhầm đường rồi.'), [
  ('在那邊，我和您一起走。', 'Ở đằng kia ạ, cháu đi cùng ông.', '你不用工作嗎？……謝謝你啊。', 'Cháu không phải làm việc à? …Cảm ơn cháu.'),
  ('您先坐一下，我看地圖。', 'Ông ngồi một lát, cháu xem bản đồ.', '地圖啊……以前，我不用看地圖的。', 'Bản đồ à… hồi trước ông đâu cần xem bản đồ.'),
  ('您看手機就知道了。', 'Ông xem điện thoại là biết.', '手機啊……爺爺只會打電話。', 'Điện thoại à… ông chỉ biết gọi điện thôi.', 'Người già không phải ai cũng dùng bản đồ trên máy. Chỉ tay hoặc đi cùng là tốt nhất.')])
V('g8', 'B2', ('年輕人啊，打擾你一下……月河咖啡館，不是過了這個路口就到了嗎？我繞來繞去，怎麼每條巷子都長得一樣……', 'Cháu à, làm phiền chút… quán Nguyệt Hà, chẳng phải qua ngã tư này là tới sao? Ông vòng đi vòng lại, sao hẻm nào cũng giống nhau vậy…'), [
  ('下雨天看不清楚，本來就容易繞錯。我陪您走一段吧。', 'Trời mưa nhìn không rõ, vốn dễ đi nhầm mà. Cháu đi với ông một đoạn.', '你還有東西要送吧？……唉，耽誤你了。', 'Cháu còn đồ phải giao mà? …Haiz, làm lỡ việc của cháu.'),
  ('您先到屋簷下，別淋濕了。我查一下，看走哪條比較近。', 'Ông vào dưới mái hiên trước, kẻo ướt. Cháu tra xem đường nào gần hơn.', '這條路，我閉著眼睛都會走的……以前。', 'Con đường này, nhắm mắt ông cũng đi được… hồi trước.'),
  ('每條巷子都不一樣啊，路牌上寫得很清楚。', 'Hẻm nào cũng khác nhau mà, bảng tên đường ghi rõ lắm.', '是嗎……爺爺的眼睛，不中用了。', 'Vậy à… mắt ông vô dụng rồi.', 'Câu đúng nhưng làm ông thấy mình kém cỏi. Nên đỡ lời: 本來就容易繞錯.')])
V('g9', 'A2', ('可是今天不是星期五啊。我怎麼……忘記了呢？', 'Nhưng hôm nay đâu phải thứ Sáu. Sao ông lại… quên mất ha?'), [
  ('沒關係，我也常常忘記。我送您回家，好嗎？', 'Không sao ạ, cháu cũng hay quên. Cháu đưa ông về nhà nha?', '好……好。家，我還記得。', 'Được… được. Nhà thì ông còn nhớ.'),
  ('爺爺，有沒有家人的電話？我幫您打。', 'Ông ơi, ông có số điện thoại người nhà không? Cháu gọi giúp.', '電話啊……有一個。', 'Điện thoại à… có một số.'),
  ('您老了，不要一個人出來。', 'Ông già rồi, đừng ra ngoài một mình.', '……是啊。老了。', '…Ừ. Già rồi.', 'Nói thẳng 您老了 làm ông buồn. An ủi bằng 我也常常忘記 thì nhẹ hơn nhiều.')])
V('g9', 'B2', ('等等，今天……是星期四？那我換了衣服、戴了帽子，走了大半天，是要去見誰呢……我怎麼，連日子都記不住了。', 'Khoan, hôm nay… là thứ Năm? Vậy ông thay quần áo, đội nón, đi cả nửa ngày, là để gặp ai ta… sao đến ngày tháng ông cũng không nhớ nổi nữa.'), [
  ('我忙起來也常常搞不清楚星期幾。天色晚了，我送您回去，好不好？', 'Lúc bận cháu cũng hay lẫn thứ mấy. Trời tối rồi, cháu đưa ông về nha?', '你也會啊……呵呵，那爺爺就放心了。', 'Cháu cũng vậy à… hà hà, vậy ông yên tâm rồi.'),
  ('家裡有人在等您嗎？您給我號碼，我幫您報個平安。', 'Ở nhà có ai đợi ông không? Ông cho cháu số, cháu báo bình an giúp.', '等我的人啊……是我，在等她。', 'Người đợi ông à… là ông đang đợi nó.'),
  ('這很嚴重喔，您應該去檢查腦部。', 'Nghiêm trọng đó, ông nên đi kiểm tra não.', '……是嗎。原來，已經這麼嚴重了。', '…Vậy sao. Thì ra đã nghiêm trọng vậy rồi.', 'Có thể đúng, nhưng nói thẳng lúc ông đang hoang mang chỉ làm ông sợ. Trấn an và đưa ông về trước.')])
V('eW', 'A2', ('謝謝你，孩子。明天是星期五，對吧？', 'Cảm ơn cháu. Ngày mai là thứ Sáu, phải không?'))
V('eW', 'B2', ('謝謝你送我這一程，孩子。明天……明天才是星期五，我沒記錯吧？她最喜歡星期五了。', 'Cảm ơn cháu đưa ông đoạn đường này. Ngày mai… ngày mai mới là thứ Sáu, ông không nhớ nhầm chứ? Nó thích thứ Sáu nhất.'))
V('eX', 'A2', ('有一個電話……五年沒打了。孩子，請你幫我寫下來。', 'Có một số điện thoại… năm năm chưa gọi. Cháu à, viết lại giúp ông nha.'))
V('eX', 'B2', ('有一個號碼，我背得滾瓜爛熟，卻五年不敢撥出去……孩子，哪天爺爺忘了，你替我記著。', 'Có một số điện thoại, ông thuộc làu làu, vậy mà năm năm không dám bấm… cháu à, ngày nào ông quên mất, cháu nhớ thay ông nha.'))
# ---------------------------------------------------------------- Nồi canh và chuyến xe
V('h1', 'A2', ('阿德啊，阿姨做了很多湯，要送到咖啡館，你可以幫我送嗎？', 'A Đức à, cô nấu nhiều canh lắm, phải đưa tới quán cà phê, cháu giao giúp cô được không?'), [
  ('可以，沒問題！', 'Được ạ, không vấn đề gì!', '好！很重喔，小心！', 'Tốt! Nặng lắm đó, cẩn thận!'),
  ('這麼多？要給幾個人喝？', 'Nhiều vậy? Cho mấy người uống ạ?', '很多人啊！今天晚上大家都會來！', 'Nhiều người lắm! Tối nay mọi người đều tới!'),
  ('不可以，我不喜歡喝湯。', 'Không được, cháu không thích uống canh.', '哎唷，不是給你喝的啦！', 'Ui cha, có phải cho cháu uống đâu!', 'Cô nhờ giao canh (送), không mời uống. Đáp: 可以 hoặc 不好意思，我沒有時間.')])
V('h1', 'B2', ('阿德啊，你來得正好！阿姨熬了一整天的排骨湯，三十人份，要送去咖啡館，別人都說載不動，你敢不敢接這一單？', 'A Đức à, cháu tới đúng lúc lắm! Cô hầm canh sườn cả ngày, ba mươi suất, phải đưa tới quán cà phê, ai cũng bảo chở không nổi, cháu dám nhận đơn này không?'), [
  ('阿姨開口，哪有不接的道理？鍋蓋封好，綁牢就行。', 'Cô đã mở lời, làm gì có lý nào không nhận? Đậy kín nắp nồi, buộc chắc là được.', '夠義氣！繩子、膠帶、保鮮膜，阿姨通通準備好了！', 'Trượng nghĩa lắm! Dây, băng keo, màng bọc, cô chuẩn bị đủ cả rồi!'),
  ('三十人份？今天是有什麼大活動嗎？', 'Ba mươi suất? Hôm nay có sự kiện gì lớn ạ?', '月河之夜啊！整條街都要去捧場，你送完也留下來！', 'Đêm Nguyệt Hà đó! Cả phố đều đi ủng hộ, cháu giao xong cũng ở lại nha!'),
  ('熬了一整天？阿姨您熬夜喔？', '"Ngao" cả ngày? Cô thức đêm ạ?', '哎唷，是熬湯，不是熬夜啦！', 'Ui cha, là hầm canh, không phải thức đêm!', '熬湯 (áo) là hầm canh lâu, 熬夜 là thức khuya. Cùng một chữ, khác nghĩa.')])
V('h2', 'A2', ('慢慢騎！湯沒有了沒關係，你受傷了，阿姨會生氣喔！', 'Chạy từ từ thôi! Canh mất cũng không sao, cháu mà bị thương là cô giận đó!'), [
  ('知道了，我到了打電話給您。', 'Cháu biết rồi, tới nơi cháu gọi cô.', '好，好，去吧！', 'Được, được, đi đi!'),
  ('好，我會小心。', 'Dạ, cháu sẽ cẩn thận.', '好好好，安全帽戴好！', 'Được được được, đội nón bảo hiểm cho kỹ!'),
  ('您為什麼要生氣？', 'Sao cô lại giận ạ?', '哎唷，這是關心，關心啦！', 'Ui cha, đây là quan tâm, quan tâm đó!', 'Dọa giận ở đây là cách thương của người lớn: đừng để bị thương nha.')])
V('h2', 'B2', ('路上慢慢來，別逞強。湯灑了，再煮就有；你要是摔了，阿姨可饒不了你，聽到沒？', 'Đi đường cứ từ từ, đừng cố quá. Canh đổ thì nấu lại; cháu mà té là cô không tha cho đâu, nghe chưa?'), [
  ('遵命！我一到就跟您報告，讓您放心。', 'Tuân lệnh! Vừa tới nơi cháu báo cáo ngay cho cô yên tâm.', '這還差不多！快去快回，不對，慢去慢回！', 'Vậy còn được! Đi nhanh về nhanh, à không, đi chậm về chậm!'),
  ('您放一百個心，我寧可遲到，也不闖紅燈。', 'Cô cứ yên tâm trăm phần trăm, cháu thà trễ chứ không vượt đèn đỏ.', '這孩子懂事！來，安全帽扣緊，阿姨檢查一下。', 'Đứa trẻ này hiểu chuyện! Nào, cài chặt nón bảo hiểm, cô kiểm tra xem.'),
  ('饒不了我？阿姨您要告我喔？', 'Không tha cho cháu? Cô định kiện cháu à?', '哎唷，阿姨是疼你啦，傻孩子！', 'Ui cha, cô thương cháu đó, đồ ngốc!', '饒不了你 = không tha cho cậu đâu, ở đây là lời dọa yêu vì lo lắng.')])
V('h3', 'A2', ('少年仔，前面在修路，不可以走喔！', 'Này cậu trai, phía trước đang sửa đường, không đi được đâu!'), [
  ('請問，有別的路嗎？', 'Cho cháu hỏi, có đường khác không ạ?', '有啊！前面右轉，看到廟再左轉，兩分鐘就到。', 'Có chứ! Phía trước quẹo phải, thấy miếu thì quẹo trái, hai phút là tới.'),
  ('伯伯，我有熱湯，走哪一條路好？', 'Bác ơi, cháu chở canh nóng, đi đường nào tốt ạ?', '前面右轉，看到廟再左轉，那條路很好走。', 'Phía trước quẹo phải, thấy miếu thì quẹo trái, đường đó dễ đi.'),
  ('那我不送了，湯給您喝。', 'Vậy cháu không giao nữa, canh cho bác uống.', '哈哈，我也想喝，可是人家在等你啦！', 'Ha ha, bác cũng muốn uống, nhưng người ta đang đợi cháu!', 'Đường chính bị chặn thì hỏi đường khác: 有別的路嗎？')])
V('h3', 'B2', ('少年仔，又是你啊！前面在挖馬路，坑坑洞洞的，禁止通行，你載著那麼大一鍋，過去保證灑光光！', 'Này cậu trai, lại là cháu à! Phía trước đang đào đường, ổ gà ổ voi, cấm đi, cháu chở cái nồi lớn vậy, qua đó bảo đảm đổ sạch!'), [
  ('好險有您提醒！那要繞哪邊才到得了月河街？', 'May mà có bác nhắc! Vậy phải vòng lối nào mới tới được phố Nguyệt Hà ạ?', '聽好喔！前面右轉，看到廟再左轉，兩分鐘就到。', 'Nghe kỹ nha! Phía trước quẹo phải, thấy miếu thì quẹo trái, hai phút là tới.'),
  ('伯伯，這附近您最熟，哪條路最平穩，湯才不會晃？', 'Bác ơi, khu này bác rành nhất, đường nào êm nhất để canh khỏi sóng sánh ạ?', '問我就對了！前面右轉，看到廟再左轉，那條剛鋪好，平得很！', 'Hỏi bác là đúng rồi! Phía trước quẹo phải, thấy miếu thì quẹo trái, đường đó mới trải, phẳng lắm!'),
  ('沒差，我技術好，直接衝過去。', 'Không sao, tay lái cháu cứng, phóng thẳng qua luôn.', '不行不行！伯伯站在這裡，就是不讓你衝！', 'Không được không được! Bác đứng đây chính là để không cho cháu phóng!', 'Đường 禁止通行 là cấm đi. Tự tin quá mức vừa nguy hiểm vừa làm khó người gác.')])
V('h4', 'A2', ('你記得嗎？來，你說一次。', 'Cháu nhớ chưa? Nào, cháu nói lại một lần.'), [
  ('前面右轉，看到廟再左轉。', 'Phía trước quẹo phải, thấy miếu thì quẹo trái.', '對對對！你很聰明！', 'Đúng đúng đúng! Cháu thông minh lắm!'),
  ('前面左轉，看到廟再右轉。', 'Phía trước quẹo trái, thấy miếu thì quẹo phải.', '不對不對，那邊是河啦！', 'Không đúng không đúng, bên đó là sông!', '右 là phải, 左 là trái. Bác nói: 前面右轉 trước, rồi mới 左轉.'),
  ('前面右轉，看到廟就到了。', 'Phía trước quẹo phải, thấy miếu là tới.', '還沒到啦！看到廟，還要左轉！', 'Chưa tới đâu! Thấy miếu rồi còn phải quẹo trái!', '看到廟再左轉: thấy miếu rồi mới quẹo trái, chưa phải tới nơi.')])
V('h4', 'B2', ('年輕人都嘛說「知道了知道了」，一騎出去就忘光光。來，你從頭到尾講一遍給伯伯聽。', 'Người trẻ ai cũng "biết rồi biết rồi", chạy ra là quên sạch. Nào, cháu nói lại từ đầu tới cuối cho bác nghe.'), [
  ('先在前面右轉，一直騎到看見廟，再左轉就到了。', 'Trước hết quẹo phải ở phía trước, chạy tới khi thấy miếu, rồi quẹo trái là tới.', '一字不差！記性比伯伯好一百倍！', 'Không sai một chữ! Trí nhớ tốt hơn bác gấp trăm lần!'),
  ('先在前面左轉，一直騎到看見廟，再右轉就到了。', 'Trước hết quẹo trái ở phía trước, chạy tới khi thấy miếu, rồi quẹo phải là tới.', '左右顛倒了啦！那樣你會騎到河裡去餵魚！', 'Ngược trái phải rồi! Vậy là cháu chạy xuống sông cho cá ăn đó!', '左右顛倒 = lẫn lộn trái phải. Bác nói 前面右轉 trước, rồi mới 左轉.'),
  ('先右轉，在廟的前一個路口左轉，就到了。', 'Quẹo phải trước, rồi quẹo trái ở ngã tư trước miếu là tới.', '太早了太早了！要看到廟才轉！', 'Sớm quá sớm quá! Phải thấy miếu mới quẹo!', '看到廟再左轉: 再 ở đây là "rồi mới". Rẽ trước khi thấy miếu là sai.')])
V('h5', 'A2', ('喂……年輕人嗎？今天是星期五……可是爺爺的腳很痛，不能走了。', 'A lô… cháu phải không? Hôm nay thứ Sáu… nhưng chân ông đau lắm, không đi được nữa.'), [
  ('您在哪裡？我去接您。', 'Ông đang ở đâu? Cháu tới đón ông.', '在家門口……不急，不急。', 'Ở trước cửa nhà… không vội, không vội.'),
  ('您先坐，要不要看醫生？', 'Ông ngồi trước đã, có cần khám bác sĩ không ạ?', '不用，不用……爺爺想去咖啡館。', 'Không cần, không cần… ông muốn tới quán cà phê.'),
  ('那今天不要去了。', 'Vậy hôm nay đừng đi nữa.', '可是……今天是星期五啊。', 'Nhưng… hôm nay là thứ Sáu mà.', 'Với ông, thứ Sáu là ngày không thể bỏ. Hỏi xem mình giúp được gì trước đã.')])
V('h5', 'B2', ('喂……是昨天那位年輕人嗎？真不好意思……今天是星期五，我都走到門口了，這兩條腿，偏偏不聽使喚。', 'A lô… cháu hôm qua phải không? Ngại quá… hôm nay thứ Sáu, ông ra tới cửa rồi, mà hai cái chân này lại chẳng chịu nghe lời.'), [
  ('您打給我就對了！在門口坐好，別急，我十分鐘就到。', 'Ông gọi cháu là đúng rồi! Ông ngồi yên ở cửa, đừng vội, mười phút nữa cháu tới.', '好……爺爺坐著等。等人，爺爺最拿手了。', 'Được… ông ngồi đợi. Đợi người thì ông giỏi nhất.'),
  ('先別勉強站起來。有沒有哪裡特別痛？需不需要叫救護車？', 'Ông khoan gắng đứng lên. Có chỗ nào đau nhiều không? Có cần gọi xe cấp cứu không ạ?', '沒那麼嚴重，天氣一變就這樣……爺爺只是，不想錯過今天。', 'Không tới mức đó, trở trời là vậy thôi… ông chỉ không muốn lỡ hôm nay.'),
  ('少去一次也不會怎麼樣吧？', 'Bớt đi một lần cũng có sao đâu ạ?', '萬一……她偏偏是今天回來呢？', 'Lỡ như… nó lại về đúng hôm nay thì sao?', 'Câu này coi nhẹ điều ông chờ suốt năm năm. Hỏi xem giúp được gì trước.')])
V('h6', 'A2', ('摩托車啊……爺爺三十年沒坐了。', 'Xe máy à… ba mươi năm rồi ông chưa ngồi.'), [
  ('安全帽戴好，我騎很慢。', 'Ông đội nón cho kỹ, cháu chạy chậm lắm.', '好……哎呀，好舒服啊。', 'Được… ôi chao, dễ chịu quá.'),
  ('您怕不怕？我們也可以坐計程車。', 'Ông có sợ không? Mình đi taxi cũng được ạ.', '不怕，不怕……爺爺只怕晚到。', 'Không sợ, không sợ… ông chỉ sợ tới trễ.'),
  ('三十年的車，還可以騎嗎？', 'Xe ba mươi năm rồi, còn chạy được ạ?', '呵呵……不是車，是我啊。', 'Hà hà… không phải xe, là ông mà.', 'Ông nói ba mươi năm chưa ngồi xe máy, không nói tuổi chiếc xe.')])
V('h6', 'B2', ('摩托車啊……上次坐，是載女兒去上學，她在後面抱著我，一路唱歌。一轉眼，三十年囉。', 'Xe máy à… lần cuối ngồi là chở con gái đi học, nó ngồi sau ôm ông, hát suốt dọc đường. Thoáng cái đã ba mươi năm rồi.'), [
  ('那今天換我載您。抱緊囉，想唱歌也可以。', 'Vậy hôm nay đổi lại cháu chở ông. Ôm chặt nha, muốn hát cũng được ạ.', '呵呵……歌詞都忘了，曲子倒還記得。', 'Hà hà… lời thì quên hết rồi, giai điệu lại còn nhớ.'),
  ('您要是不放心，我們改叫計程車，不勉強。', 'Nếu ông không yên tâm thì mình gọi taxi, không gượng ép ạ.', '不用，不用。這風，爺爺想再吹一次。', 'Không cần, không cần. Cơn gió này, ông muốn được thổi qua lần nữa.'),
  ('三十年前就有駕照了？您超速過嗎？', 'Ba mươi năm trước ông đã có bằng lái ạ? Ông từng chạy quá tốc độ chưa?', '呵呵……帶著女兒，哪捨得騎快啊。', 'Hà hà… chở con gái, nỡ nào chạy nhanh.', 'Không sai, nhưng bỏ lỡ kỷ niệm ông vừa kể. Hãy đáp vào chuyện chở con gái.')])
V('h7', 'A2', ('歡迎光臨！啊，何爺爺！您來了，太好了！請坐！', 'Chào mừng! A, ông Hà! Ông tới rồi, tốt quá! Mời ông ngồi!'), [
  ('爺爺的腳很痛，請給他一杯溫水。', 'Chân ông đau lắm, cho ông một ly nước ấm nha.', '好，馬上來！爺爺，慢慢走。', 'Dạ, có ngay! Ông ơi, đi từ từ thôi ạ.'),
  ('今天最重要的，送到了！', 'Thứ quan trọng nhất hôm nay, giao tới rồi!', '哈哈，收到！謝謝你！', 'Ha ha, đã nhận! Cảm ơn anh!'),
  ('一百二十塊，誰要給？', 'Một trăm hai mươi đồng, ai trả?', '呃……送爺爺也要錢喔？', 'Ờ… đưa ông cũng tính tiền à?', 'Ông cụ đâu phải món hàng. Lúc này nên nhắc tới cái chân đau của ông.')])
V('h7', 'B2', ('歡迎光臨！啊，何爺爺！大家看您六點半還沒到，急得差點要出去找人呢，位子一直幫您留著！', 'Chào mừng! A, ông Hà! Mọi người thấy sáu rưỡi mà ông chưa tới, lo quá suýt nữa đi tìm, chỗ vẫn giữ cho ông đây ạ!'), [
  ('爺爺膝蓋不太舒服，麻煩拿張有靠背的椅子，再來杯溫水。', 'Đầu gối ông không được khỏe, phiền lấy giúp cái ghế có tựa lưng, thêm ly nước ấm.', '沒問題，馬上來！我扶您，慢慢走，不急！', 'Không vấn đề gì, có ngay! Cháu đỡ ông, đi từ từ, không vội!'),
  ('本日最重要的一件，準時……呃，遲了二十分鐘，請簽收！', 'Món quan trọng nhất hôm nay, đúng giờ… ờ, trễ hai mươi phút, xin ký nhận!', '哈哈，簽收！這一單，我給您打滿分！', 'Ha ha, ký nhận! Đơn này em chấm anh điểm tối đa!'),
  ('急什麼？他又不是小孩。', 'Vội gì? Ông có phải trẻ con đâu.', '呃……大家也是關心爺爺嘛。', 'Ờ… mọi người cũng vì quan tâm ông mà.', 'Mọi người lo thật lòng. Đáp bằng tình hình của ông (膝蓋不太舒服) thì hơn.')])
V('h8', 'A2', ('年輕人啊，你也坐，喝碗湯再走吧。', 'Cháu à, cháu cũng ngồi đi, uống tô canh rồi hãy đi.'), [
  ('好，今天我不工作了。', 'Dạ, hôm nay cháu nghỉ làm.', '好，好……坐這邊。', 'Tốt, tốt… ngồi đây.'),
  ('謝謝爺爺，我送完最後一個就回來。', 'Cảm ơn ông, cháu giao nốt cái cuối rồi quay lại.', '好，爺爺等你。', 'Được, ông đợi cháu.'),
  ('不要，我不想喝。', 'Không, cháu không muốn uống.', '……好，好。那，路上小心。', '…Được, được. Vậy, đi đường cẩn thận.', 'Từ chối cụt lủn phụ lòng người mời. Nói 謝謝，我還有事 thì nhẹ hơn.')])
V('h8', 'B2', ('年輕人啊，你送了一整天，都是別人的晚餐，自己的呢？來，坐下，這碗湯，是你載來的，也該有你的份。', 'Cháu à, cháu giao cả ngày toàn là bữa tối của người khác, còn của mình đâu? Nào, ngồi xuống, tô canh này cháu chở tới, cũng nên có phần cháu.'), [
  ('……被您這麼一說，肚子真的餓了。今天，我就收工了。', '…Nghe ông nói vậy, bụng đói thật. Hôm nay cháu nghỉ luôn.', '這就對了……人，不能一直在路上啊。', 'Vậy mới đúng… người ta không thể cứ ở ngoài đường mãi.'),
  ('爺爺這份心意我記住了，還差一單，送完馬上回來陪您喝。', 'Tấm lòng của ông cháu ghi nhớ, còn thiếu một đơn, giao xong cháu về uống cùng ông ngay.', '好……湯，爺爺幫你溫著。', 'Được… canh, ông giữ ấm cho cháu.'),
  ('我一停下來就是賠錢，時間就是金錢。', 'Cháu dừng lại là lỗ tiền, thời gian là tiền bạc.', '時間啊……爺爺用五年，才知道它不是錢。', 'Thời gian à… ông mất năm năm mới biết nó không phải là tiền.', '時間就是金錢 đúng với công việc, nhưng ông đang mời bằng tấm lòng. Cảm ơn trước đã.')])
V('eY', 'A2', ('哇，外送大哥坐下來了耶！來，這碗最大的給你！', 'Oa, anh giao hàng ngồi xuống rồi kìa! Nào, tô lớn nhất này cho anh!'))
V('eY', 'B2', ('哇，傳說中停不下來的外送大哥，終於坐下來了耶！來，最大碗、料最多的，通通給你！', 'Oa, anh giao hàng không bao giờ dừng trong truyền thuyết cuối cùng cũng ngồi xuống! Nào, tô lớn nhất, nhiều đồ nhất, cho anh hết!'))
V('eZ', 'A2', ('好……爺爺等你，這個位子給你。', 'Được… ông đợi cháu, chỗ này cho cháu.'))
V('eZ', 'B2', ('好……那爺爺幫你留個位子。留位子這件事，爺爺，最有經驗了。', 'Được… vậy ông giữ cho cháu một chỗ. Chuyện giữ chỗ thì ông nhiều kinh nghiệm nhất.'))
