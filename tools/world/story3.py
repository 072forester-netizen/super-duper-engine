"""Phần hai của truyện: du học sinh 3–4, nhân viên quán 3–4, nhân viên văn phòng 2–3, vai giao hàng 1–2.
Được story.py nạp sau story2.py (dùng chung T, E, L, O, N, CH, VOC, WORLD). Tên nút không được trùng giữa các chương vì cờ dùng chung."""
def OK(z, v, go, r=None, **k): return O('ok', z, v, go, r=r, **k)
def OFF(z, v, r, why): return O('off', z, v, r=r, why=why)
def BAD(z, v, r, why): return O('bad', z, v, r=r, why=why)

GA_TB, GA_TN, SACH, PHO, TRO, QUAN, SMS, DT, VP = 'Ga Đài Bắc', 'Ga cao tốc Đài Nam', 'Hiệu sách Nam Môn, Đài Nam', 'Phố Nguyệt Hà', 'Nhà trọ', 'Quán Nguyệt Hà', 'Tin nhắn', 'Điện thoại', 'Công ty Thần Quang'

# ---------------------------------------------------------------- Du học sinh 3
CH['an3'] = dict(start='r1', nodes=dict(
 r1=T('xiang', SMS, '欸，你真的要去台南喔？票買了沒？', 'Ê, bạn đi Đài Nam thật hả? Mua vé chưa?', 'Trả lời bạn ấy về vé tàu.', [
   OK('還沒，高鐵票要怎麼買比較快？', 'Chưa, vé tàu cao tốc mua thế nào cho nhanh?', 'r2', ('用手機買啊，或是去車站買，超快的！', 'Mua bằng điện thoại, hoặc ra ga mua, siêu nhanh!')),
   OK('還沒，我現在就去車站買。', 'Chưa, giờ mình ra ga mua luôn.', 'r2', ('讚！早一點到，高鐵不等人的喔！', 'Tuyệt! Tới sớm chút, tàu cao tốc không đợi ai đâu nhé!')),
   BAD('票買我了。', 'Vé mua mình rồi.', ('哈哈哈，票買你？你多少錢啊？', 'Ha ha ha, vé mua bạn á? Bạn bao nhiêu tiền thế?'), 'Người mua đứng trước, vật đứng sau: 我買票了. Đảo lại thành "vé mua tôi".')],
   nar='Sáng thứ Bảy, tám ngày sau đêm mưa. Bạn bỏ cuốn sổ vào ba lô.', nat=('還沒耶，高鐵票怎麼買最快？', '最快 hỏi thẳng cách nhanh nhất, nghe gọn hơn 比較快.')),
 r2=T('zhan', GA_TB, '您好，請問要到哪一站？', 'Xin chào, quý khách đi tới ga nào ạ?', 'Mua vé đi Đài Nam.', [
   OK('到台南，一張單程票，謝謝。', 'Tới Đài Nam, một vé một chiều, cảm ơn.', 'r3', ('好的，台南，單程，一張。', 'Vâng, Đài Nam, một chiều, một vé.')),
   OK('到台南，一張來回票，謝謝。', 'Tới Đài Nam, một vé khứ hồi, cảm ơn.', 'r3', ('好的，台南，來回，一張。', 'Vâng, Đài Nam, khứ hồi, một vé.')),
   BAD('我要買台南。', 'Tôi muốn mua Đài Nam.', ('不好意思，我們只賣車票，不賣台南。', 'Xin lỗi quý khách, chúng tôi chỉ bán vé, không bán Đài Nam.'), 'Thiếu chữ "vé đi": 我要買到台南的票. 買台南 là mua cả thành phố.')],
   nat=('台南，一張，謝謝。', 'Ở quầy vé người ta thường chỉ nói nơi đến và số vé.')),
 r3=T('zhan', GA_TB, '十點四十六分發車，請問要靠窗還是靠走道？', 'Tàu chạy lúc mười giờ bốn mươi sáu, quý khách ngồi cạnh cửa sổ hay cạnh lối đi ạ?', 'Chọn chỗ ngồi.', [
   OK('靠窗，謝謝。我想看風景。', 'Cạnh cửa sổ, cảm ơn. Tôi muốn ngắm cảnh.', 'r4', ('好的，請在十分鐘前到月台候車。', 'Vâng, xin quý khách ra sân ga trước mười phút.')),
   OK('都可以，有位子就好。', 'Chỗ nào cũng được, có ghế là được.', 'r4', ('好的，幫您安排靠走道的位子。', 'Vâng, tôi xếp cho quý khách ghế cạnh lối đi.')),
   BAD('我要靠你。', 'Tôi muốn dựa vào bạn.', ('……不好意思，請問靠窗，還是靠走道？', '…Xin lỗi, cạnh cửa sổ hay cạnh lối đi ạ?'), '靠 + chỗ = ngồi sát chỗ đó. 靠 + người thành "dựa vào người đó".')]),
 r4=T('zhan', GA_TN, '台南站到了。請問需要幫忙嗎？', 'Đã tới ga Đài Nam. Quý khách có cần giúp gì không ạ?', 'Hỏi đường tới Khổng Miếu.', [
   OK('請問到孔廟要怎麼去？', 'Cho hỏi đi tới Khổng Miếu thế nào ạ?', 'r5', ('請先轉搭火車到台南火車站，出站以後，走路大約二十分鐘。', 'Xin chuyển sang tàu thường tới ga xe lửa Đài Nam, ra khỏi ga rồi đi bộ khoảng hai mươi phút.')),
   OK('不好意思，這裡離孔廟遠不遠？', 'Xin lỗi, từ đây tới Khổng Miếu có xa không ạ?', 'r5', ('有一點遠喔。建議您先搭火車到市區。', 'Hơi xa ạ. Quý khách nên đi tàu vào trung tâm trước.')),
   OFF('孔廟呢？', 'Khổng Miếu đâu?', ('不好意思，請問您是要問路嗎？', 'Xin lỗi, có phải quý khách muốn hỏi đường không ạ?'), 'Quá cộc, người nghe không rõ bạn cần gì. Mở bằng 請問, rồi 到……要怎麼去.')],
   nar='Ngoài cửa sổ tàu, trời xám dần thành trời xanh. Miền Nam nắng chang chang.', nat=('請問孔廟怎麼走？', 'Hỏi đường đi bộ thì 怎麼走 là câu quen miệng nhất.')),
 r5=T('shu', SACH, '歡迎光臨南門書店。請問您在找什麼書呢？', 'Chào mừng quý khách tới hiệu sách Nam Môn. Quý khách tìm sách gì ạ?', 'Nói rõ bạn tới gặp ai.', [
   OK('您好，我跟何小蓮小姐約了三點。', 'Xin chào, tôi có hẹn với chị Hà Tiểu Liên lúc ba giờ.', 'r6', ('好的，請稍等，我幫您通知她。', 'Vâng, xin chờ một chút, tôi báo chị ấy giúp quý khách.')),
   OK('我是明安，前幾天打過電話來。', 'Tôi là Minh An, mấy hôm trước có gọi tới.', 'r6', ('啊，是您！她從早上就一直在等您呢。', 'A, là quý khách ạ! Chị ấy đợi quý khách từ sáng đấy ạ.')),
   OFF('我不找書，我找人。快一點。', 'Tôi không tìm sách, tôi tìm người. Nhanh lên.', ('……好的，請問您要找哪一位呢？', '…Vâng, quý khách cần gặp ai ạ?'), 'Đúng ngữ pháp nhưng gắt. Đã hẹn trước thì nói 我跟……約了三點.')],
   nat=('你好，我跟小蓮約三點。', 'Khi nói nhanh có thể bỏ 了: 約三點.')),
 r6=T('lian', SACH, '你就是……明安？謝謝你，跑這麼遠。', 'Em là… Minh An? Cảm ơn em, đi xa thế này.', 'Chào chị ấy và đưa cuốn sổ.', [
   OK('您好，這是您的筆記本，還給您。', 'Chào chị, đây là cuốn sổ của chị, em trả lại chị.', 'r7', ('……謝謝。我以為，再也看不到它了。', '…Cảm ơn em. Chị cứ tưởng không bao giờ thấy lại nó nữa.')),
   OK('不遠，能見到您，我很高興。', 'Không xa đâu ạ, được gặp chị em vui lắm.', 'r7', ('……我也是。只是，有一點緊張。', '…Chị cũng vậy. Chỉ là, hơi hồi hộp.')),
   BAD('對啊，好遠，好累，好貴。', 'Đúng đó, xa quá, mệt quá, đắt quá.', ('……對不起。讓你這麼辛苦。', '…Xin lỗi em. Để em vất vả thế.'), 'Khi được cảm ơn, người Đài Loan thường đáp nhẹ: 不會, 不遠, 沒關係. Than thở làm người ta áy náy.')],
   nar='Đúng ba giờ. Một người phụ nữ tóc ngắn bước xuống cầu thang gỗ.', nat=('不會不會，見到您很開心。', '不會 là cách đáp lời cảm ơn rất Đài Loan.')),
 r7=T('lian', SACH, '這本筆記本裡，寫的……都是咖啡的味道。我以前，想開一家咖啡館。', 'Trong cuốn sổ này, chị viết… toàn là mùi vị cà phê. Ngày trước, chị muốn mở một quán cà phê.', 'Hỏi tiếp một cách tế nhị.', [
   OK('那後來為什麼沒有開呢？', 'Vậy sau đó sao chị không mở ạ?', 'r8', ('因為爸爸說……開店太辛苦，要我當老師。', 'Vì bố chị nói… mở quán cực lắm, muốn chị làm cô giáo.')),
   OK('最後一頁寫的，就是月河咖啡館，對嗎？', 'Trang cuối viết về quán Nguyệt Hà, đúng không chị?', 'r8', ('對……那是我最喜歡的味道。', 'Đúng… đó là mùi vị chị thích nhất.')),
   OFF('所以都是您爸爸的錯嗎？', 'Vậy là lỗi của bố chị hết ạ?', ('……不要這樣說他。', '…Đừng nói ông ấy như vậy.'), 'Chuyện gia đình người khác, đừng kết luận ai sai. Hỏi 後來呢？ hoặc 為什麼 là đủ.')],
   nat=('那後來怎麼沒開？', '怎麼 ở đây là "sao lại", mềm hơn 為什麼.')),
 r8=T('lian', SACH, '那天晚上，我們吵了一架。我說……我再也不回來了。', 'Tối hôm đó, hai bố con cãi nhau. Chị nói… chị không bao giờ về nữa.', 'An ủi chị ấy.', [
   OK('我懂，有時候話一說出口就後悔了。', 'Em hiểu, đôi khi vừa nói ra là đã hối hận rồi.', 'r9', ('……對。就是這種感覺。', '…Ừ. Đúng là cảm giác đó.'), set='hieu', rel=2),
   OK('可是他每個星期五都在等您。', 'Nhưng thứ Sáu nào ông cũng chờ chị.', 'r9', ('……每個星期五？五年？', '…Thứ Sáu nào cũng vậy? Suốt năm năm?')),
   BAD('吵架好玩嗎？', 'Cãi nhau có vui không ạ?', ('……不好玩。一點都不好玩。', '…Không vui. Chẳng vui chút nào.'), '好玩 là vui, thú vị. Người ta đang buồn thì nói 我懂, 一定很難過吧.')],
   nat=('我懂，話說出口就來不及了。', '來不及了: không kịp nữa. Rất hay gặp trong lời tâm sự.')),
 r9=T('lian', SACH, '他……身體還好嗎？', 'Ông ấy… vẫn khỏe chứ?', 'Kể cho chị nghe về ông Hà.', [
   OK('還不錯。他每次都點熱美式，再要一個空杯子。', 'Cũng khá ạ. Lần nào ông cũng gọi Americano nóng, rồi xin thêm một tách không.', 'r10', ('……空杯子？是……給我的嗎？', '…Tách không? Là… dành cho chị à?'), rel=2),
   OK('他走路慢了一點，可是聽力很好。', 'Ông đi chậm hơn một chút, nhưng tai còn thính lắm.', 'r10', ('呵……他以前，也什麼都聽得到。', 'Hì… ngày trước ông cũng cái gì cũng nghe thấy.')),
   OFF('我不知道，您自己去看。', 'Em không biết, chị tự đi mà xem.', ('……也對。是我不好。', '…Cũng phải. Là lỗi của chị.'), 'Câu 您自己去看 nghe như trách. Biết gì thì kể nấy: 他看起來……')]),
 r10=T('lian', SACH, '如果我回去……他會不會生氣？', 'Nếu chị về… liệu ông có giận không?', 'Bạn khuyên chị ấy thế nào?', [
   OK('不會的，他只是想見您。跟我一起回去吧。', 'Không đâu ạ, ông chỉ muốn gặp chị thôi. Chị về cùng em nhé.', 'eK', rel=2),
   OK('您可以先寫一封信，我幫您帶給他。', 'Chị viết một lá thư trước đi, em mang về cho ông.', 'eL', rel=1),
   BAD('會，他一定很生氣。', 'Có, chắc chắn ông giận lắm.', ('……那，我還是……不要回去了。', '…Vậy thì, chị… thôi không về nữa.'), 'Đừng đoán điều xấu khi không chắc. Trấn an bằng 不會的 hoặc 別擔心.')],
   nat=('不會啦，他很想你。', '不會啦: "không đâu mà", lời trấn an thân mật.')),
 eK=E('lian', SACH, '……好。下星期五，你能來車站……接我嗎？', '…Được. Thứ Sáu tuần sau, em ra ga… đón chị được không?', 'Lời hẹn ngày thứ Sáu', 'Trên chuyến tàu về, bạn nhận ra mình đã nói tiếng Trung suốt một ngày mà không mở từ điển.'),
 eL=E('lian', SACH, '……這封信，麻煩你，親手……交給他。', '…Lá thư này, nhờ em, tận tay… đưa cho ông.', 'Lá thư gửi bố', 'Phong thư rất mỏng. Bên ngoài chỉ có một chữ: 爸 (Bố).')))

# ---------------------------------------------------------------- Du học sinh 4
CH['an4'] = dict(start='t1', nodes=dict(
 t1=T('lian', DT, '明安……我到了。人好多，我有一點……緊張。', 'Minh An… chị tới rồi. Đông người quá, chị hơi… hồi hộp.', 'Đón chị ấy ở ga.', [
   OK('別緊張，我就在大門口等您。', 'Chị đừng hồi hộp, em đang đợi ngay cửa chính.', 't2', ('好……啊，我看到你了。', 'Ừ… a, chị thấy em rồi.')),
   OK('您在幾號出口？我過去找您。', 'Chị ở cửa ra số mấy? Em qua tìm chị.', 't2', ('三號……謝謝你，明安。', 'Số ba… cảm ơn em, Minh An.')),
   OFF('人很多，您自己走過來。', 'Đông lắm, chị tự đi qua đây.', ('……好。可是，我不知道該往哪裡走。', '…Ừ. Nhưng chị không biết phải đi hướng nào.'), 'Người ta đang lo mà bảo tự đi thì hơi lạnh. Nói 我過去找您 là ấm nhất.')],
   nar='Thứ Sáu, hai tuần sau đêm mưa. Ga Đài Bắc giờ tan tầm.', alt=('eL', '明安……是我。信給了你以後，我還是……想自己來。', 'Minh An… chị đây. Đưa thư cho em rồi, chị vẫn… muốn tự mình tới.'), nat=('別緊張，你在哪個出口？我去找你。', 'Quen thân rồi thì chuyển từ 您 sang 你.')),
 t2=T('lian', PHO, '這條街……都沒變。那家麵店，也還在。', 'Con phố này… chẳng đổi gì cả. Quán mì kia vẫn còn.', 'Trò chuyện để chị bớt lo.', [
   OK('您以前常常來這裡嗎？', 'Ngày trước chị hay tới đây không ạ?', 't3', ('小時候，爸爸每個星期五……都帶我來吃麵。', 'Hồi nhỏ, thứ Sáu nào bố… cũng dẫn chị tới ăn mì.'), set='mi', rel=2),
   OK('要不要先吃一點東西？', 'Chị có muốn ăn chút gì trước không?', 't3', ('我……吃不下。等一下，再吃吧。', 'Chị… nuốt không nổi. Lát nữa hãy ăn.')),
   BAD('麵店沒變，可是您變老了。', 'Quán mì không đổi, nhưng chị già đi rồi.', ('……呵，你很誠實。', '…Hì, em thật thà ghê.'), 'Chê người khác già là điều kiêng. Nói 您也沒變 thì ai cũng vui.')]),
 t3=T('lin', TRO, '哎唷！這是……小蓮嗎？！阿姨有沒有看錯啊？', 'Ối dào! Đây là… Tiểu Liên phải không?! Cô có nhìn nhầm không đấy?', 'Trả lời cô Lâm.', [
   OK('阿姨，您沒看錯，小蓮姐回來了。', 'Cô không nhìn nhầm đâu, chị Tiểu Liên về rồi ạ.', 't4', ('哎唷，瘦了瘦了！吃飽了沒？晚上有湯，一定要喝啦！', 'Ối dào, gầy đi rồi! Ăn cơm chưa? Tối nay có canh, nhất định phải ăn đấy!')),
   OK('阿姨，先別告訴何爺爺，好嗎？', 'Cô ơi, đừng nói với ông Hà vội nhé?', 't4', ('好好好，阿姨什麼都沒看到啦！', 'Được được được, cô chẳng nhìn thấy gì hết!')),
   BAD('阿姨，您看到鬼了。', 'Cô ơi, cô thấy ma rồi.', ('哎唷！不可以亂說這種話啦！', 'Ối dào! Không được nói linh tinh thế!'), 'Người lớn tuổi ở Đài Loan kiêng nói tới ma quỷ 鬼, nhất là buổi tối.')],
   nat=('對啊阿姨，小蓮姐回來了啦。', 'Thêm 啦 cuối câu báo tin vui, nghe thân như người nhà.')),
 t4=T('lian', PHO, '等一下……我的手在發抖。第一句話，我該說什麼？', 'Khoan… tay chị đang run. Câu đầu tiên, chị nên nói gì?', 'Gợi ý cho chị một câu.', [
   OK('說「爸，我回來了」就夠了。', 'Nói "Bố, con về rồi" là đủ ạ.', 't5', ('「爸……我回來了。」……好，我試試看。', '"Bố… con về rồi."… Được, chị thử xem.'), rel=2),
   OK('不用想太多，坐下來就好。', 'Chị đừng nghĩ nhiều, ngồi xuống là được.', 't5', ('……坐下來就好。嗯。', '…Ngồi xuống là được. Ừm.')),
   BAD('說「歡迎光臨」吧。', 'Nói "Chào mừng quý khách" đi ạ.', ('……呵呵，那是店員說的。不過，謝謝你讓我笑了。', '…Hì hì, câu đó là nhân viên nói mà. Nhưng cảm ơn em đã làm chị cười.'), '歡迎光臨 là lời nhân viên chào khách bước vào tiệm.')],
   nar='Trước cửa quán treo đầy đèn lồng giấy. Bên trong có tiếng cười.'),
 t5=T('hai', QUAN, '歡迎光臨！啊，明安！今天客滿了，請問幾位？', 'Chào mừng quý khách! A, Minh An! Hôm nay hết chỗ rồi, bạn đi mấy người?', 'Nói rõ bạn cần chỗ nào.', [
   OK('兩位。窗邊那個位子，有人在等我們。', 'Hai người. Chỗ bên cửa sổ, có người đang chờ bọn mình.', 't6', ('窗邊……啊！我懂了，馬上帶你們過去！', 'Bên cửa sổ… A! Mình hiểu rồi, dẫn hai người qua ngay!')),
   OK('兩位，可以幫我們想想辦法嗎？', 'Hai người, bạn giúp bọn mình nghĩ cách được không?', 't6', ('沒問題，馬上想！……窗邊那桌，應該可以！', 'Không vấn đề gì, nghĩ ngay đây!… Bàn cạnh cửa sổ chắc là được!')),
   BAD('我們是兩個杯子。', 'Bọn mình là hai cái tách.', ('咦？我是問有幾位客人啦！', 'Ơ? Mình hỏi có mấy khách mà!'), '位 là lượng từ lịch sự cho người. Đáp: 兩位.')],
   nat=('兩位，我們跟窗邊的爺爺一起的。', '跟……一起的: "đi cùng với…", dùng khi vào nhập bàn.')),
 t6=T('he', QUAN, '明安啊，你來了……旁邊這位是……？', 'Minh An đấy à, cháu tới rồi… Người bên cạnh đây là…?', 'Giới thiệu thật nhẹ nhàng.', [
   OK('爺爺，有人想見您，她等很久了。', 'Ông ơi, có người muốn gặp ông, chị ấy chờ lâu lắm rồi.', 't7', ('……這個聲音，這雙眼睛……小蓮？', '…Giọng này, đôi mắt này… Tiểu Liên?'), rel=2),
   OFF('爺爺，您猜猜看她是誰！', 'Ông ơi, ông đoán thử xem chị ấy là ai!', ('孩子啊，爺爺老了……別讓我猜。', 'Cháu à, ông già rồi… đừng bắt ông đoán.'), 'Chuyện hệ trọng thì đừng đố vui. Nói thẳng nhưng nhẹ: 有人想見您.'),
   BAD('她是新來的客人，您不認識。', 'Chị ấy là khách mới, ông không quen đâu.', ('是嗎……可是，她為什麼在哭呢？', 'Vậy à… nhưng sao cô ấy lại khóc?'), 'Câu này sai sự thật và làm lỡ mất khoảnh khắc. Bạn đưa chị tới đây là để hai người gặp nhau.')],
   alt=('h6', '明安啊，你來了……今天有個年輕人，騎車載我來的。旁邊這位是……？', 'Minh An đấy à, cháu tới rồi… Hôm nay có cậu thanh niên chở ông tới. Người bên cạnh đây là…?')),
 t7=T('lian', QUAN, '……爸。我回來了。', '…Bố. Con về rồi.', 'Lúc này bạn nên làm gì?', [
   OK('你們慢慢聊，我先過去幫忙。', 'Hai bố con cứ từ từ nói chuyện, em qua phụ một tay.', 't8', ('……謝謝你，明安。真的，謝謝你。', '…Cảm ơn em, Minh An. Thật lòng, cảm ơn em.'), rel=2),
   OK('何爺爺，這本筆記本，還是給您看吧。', 'Ông Hà ơi, cuốn sổ này, ông xem đi ạ.', 't8', ('……爸，裡面寫的，都是你泡給我喝的咖啡。', '…Bố, trong đó viết, toàn là cà phê bố pha cho con.')),
   BAD('你們怎麼不說話？快說啊！', 'Sao hai người không nói gì? Nói nhanh lên!', ('……讓我，喘一口氣。', '…Để chị, thở một chút.'), 'Có lúc im lặng là đúng. Lui ra bằng 你們慢慢聊 để họ có chỗ riêng.')],
   nat=('你們聊，我去幫忙。', '你們聊: "hai người nói chuyện đi nhé", câu rút lui lịch sự.')),
 t8=T('he', QUAN, '這個杯子啊……等了你五年。咖啡冷了，可是……人回來了。', 'Cái tách này… chờ con năm năm rồi. Cà phê nguội mất, nhưng… người đã về.', 'Bạn làm gì cho hai cha con?', [
   OK('我去請老闆再做兩杯熱的。', 'Cháu nhờ ông chủ pha thêm hai cốc nóng nhé.', 'eM', rel=2),
   OK('爺爺，我可以幫你們拍一張照片嗎？', 'Ông ơi, cháu chụp cho hai người một tấm ảnh được không ạ?', 'eN', rel=2),
   BAD('冷的咖啡比較便宜。', 'Cà phê nguội rẻ hơn.', ('呵呵……孩子啊，爺爺說的，不是咖啡。', 'Hà hà… cháu à, ông có nói chuyện cà phê đâu.'), 'Ông mượn cốc cà phê nguội để nói về năm năm chờ đợi.')],
   nar='Ông Hà đẩy chiếc tách không sang phía đối diện. Tay ông cũng run.'),
 eM=E('zhou', QUAN, '兩杯熱美式。……不收錢。', 'Hai cốc Americano nóng. …Không lấy tiền.', 'Hai tách đều đầy', 'Lần đầu tiên sau năm năm, ông Chu bưng ra bàn cạnh cửa sổ hai tách đầy. Không ai xin tách không nữa.'),
 eN=E('he', QUAN, '好啊，好啊……孩子，你也一起來。', 'Được chứ, được chứ… cháu cũng vào chụp cùng đi.', 'Tấm ảnh bên cửa sổ', 'Trong ảnh có ba người. Người ngồi giữa là bạn, và sau lưng là con phố Nguyệt Hà sáng đèn.')))

# ---------------------------------------------------------------- Nhân viên quán 3
CH['hai3'] = dict(start='u1', nodes=dict(
 u1=T('zhou', QUAN, '合約，找到了。房東……姓林。', 'Hợp đồng, tìm thấy rồi. Chủ nhà… họ Lâm.', 'Bạn nghĩ ra điều gì?', [
   OK('姓林？不會是前面那位林阿姨吧？', 'Họ Lâm? Không lẽ là cô Lâm ở phía trước ạ?', 'u2', ('……就是她。', '…Chính bà ấy.')),
   OK('那我們今天就去找她談談。', 'Vậy hôm nay mình đi nói chuyện với bà ấy luôn ạ.', 'u2', ('嗯。帶水果去。', 'Ừ. Mang hoa quả theo.')),
   OFF('姓林的人很多，算了吧。', 'Người họ Lâm nhiều lắm, thôi bỏ đi ạ.', ('算了？這是我的店。', 'Bỏ? Đây là quán của chú.'), '算了吧 là buông xuôi. Khi người khác đang lo, hãy đưa ra việc có thể làm.')],
   nar='Chủ nhật. Trên quầy là tờ hợp đồng đã ố vàng.', nat=('該不會是林阿姨吧？', '該不會……吧: "không lẽ là…", mẫu câu đoán rất hay dùng.')),
 u2=T('lin', TRO, '哎唷，周老闆！阿海！什麼風把你們吹來的啊？快進來坐！', 'Ối dào, ông chủ Chu! A Hải! Ngọn gió nào thổi hai người tới đây thế? Vào ngồi đi!', 'Mở lời cho khéo.', [
   OK('阿姨，這是一點水果，請您收下。', 'Cô ơi, có chút hoa quả, mời cô nhận ạ.', 'u3', ('哎唷，人來就好了，帶什麼東西啦！', 'Ối dào, người tới là được rồi, mang quà cáp làm gì!'), rel=2),
   OFF('阿姨，請您不要賣房子。', 'Cô ơi, xin cô đừng bán nhà.', ('哎唷，茶都還沒喝，怎麼就說這個啦？', 'Ối dào, trà còn chưa uống, sao đã nói chuyện đó?'), 'Vào thẳng việc lớn thì hơi vội. Người lớn tuổi thường hỏi thăm, uống trà rồi mới bàn việc.'),
   BAD('今天沒有風。', 'Hôm nay không có gió ạ.', ('哎唷，阿姨是說「你們怎麼來了」啦！', 'Ối dào, ý cô là "sao hai người lại tới đây" ấy!'), '什麼風把你吹來的 là câu đón khách vui vẻ: "ngọn gió nào đưa anh tới", không hỏi về gió.')]),
 u3=T('lin', TRO, '阿姨跟你們說，那棟房子舊了，屋頂會漏水，修理要很多錢啊。', 'Cô bảo này, căn nhà đó cũ rồi, mái dột, sửa tốn nhiều tiền lắm.', 'Tỏ ý đã hiểu nỗi khó của cô.', [
   OK('原來您是因為修理費才想賣的。', 'Hóa ra cô muốn bán là vì tiền sửa nhà.', 'u4', ('對啊！不然誰想賣啊？那是我爸爸留下來的。', 'Đúng đấy! Chứ ai muốn bán? Đó là của bố cô để lại.')),
   OK('請問大概要多少錢呢？', 'Khoảng bao nhiêu tiền ạ?', 'u4', ('三十萬啊！阿姨哪有那麼多錢啦？', 'Ba trăm nghìn đồng đấy! Cô lấy đâu ra ngần ấy tiền?')),
   BAD('漏水很好，可以洗澡。', 'Dột cũng tốt, tắm được luôn.', ('哎唷，你這孩子，阿姨是說真的啦！', 'Ối dào, cái cậu này, cô nói nghiêm túc đấy!'), 'Người ta đang kể khó khăn thì đừng đùa. Nói 原來是這樣 hoặc 辛苦您了.')],
   nat=('原來是為了修房子喔。', '原來是……喔: "à ra là…", tỏ ý vừa hiểu ra.')),
 u4=T('lin', TRO, '那個陳經理說，月底以前簽約，就多給五十萬。你說，阿姨怎麼辦啊？', 'Cái cậu trưởng phòng Trần bảo ký trước cuối tháng thì thêm năm trăm nghìn. Cháu nói xem, cô phải làm sao?', 'Đề nghị một hướng khác.', [
   OK('如果我們幫您修屋頂，您願意再等等嗎？', 'Nếu bọn cháu giúp cô sửa mái nhà, cô có chịu chờ thêm chút không ạ?', 'u5', ('你們幫阿姨修？哎唷……讓阿姨想一想。', 'Bọn cháu sửa cho cô á? Ối dào… để cô nghĩ đã.'), set='sua', rel=2),
   OK('您先別急著簽約，給我們幾天，好嗎？', 'Cô khoan ký đã, cho bọn cháu vài ngày được không ạ?', 'u5', ('好啦好啦，阿姨也不急這幾天。', 'Được rồi được rồi, cô cũng không vội mấy ngày này.')),
   BAD('五十萬很多，您快簽！', 'Năm trăm nghìn nhiều lắm, cô ký nhanh đi!', ('咦？你到底是哪一邊的啊？', 'Ơ? Rốt cuộc cháu đứng về phía nào đấy?'), '快簽 là giục ký. Bạn tới để xin cô chờ: 先別急著簽.')],
   nat=('您先不要急著簽，我們一起想辦法。', '一起想辦法: "cùng nghĩ cách", nghe là thấy có đồng minh.')),
 u5=T('bao', SMS, '您好，我是阿寶，小晴的朋友。不好意思，請問現在方便說話嗎？', 'Chào bạn, mình là A Bảo, bạn của Tiểu Tình. Xin lỗi, giờ nói chuyện có tiện không?', 'Trả lời người của công ty kia.', [
   OK('方便，謝謝你願意幫忙。', 'Tiện chứ, cảm ơn bạn đã chịu giúp.', 'u6', ('不會。我去過你們店裡，咖啡很好喝。', 'Không có gì. Mình từng ghé quán bạn rồi, cà phê ngon lắm.')),
   OFF('你們公司為什麼要拆我們的店？', 'Sao công ty bạn lại đòi phá quán của bọn mình?', ('真的很抱歉。其實，我也在找別的辦法。', 'Thật sự xin lỗi. Thật ra mình cũng đang tìm cách khác.'), 'Bạn ấy tới để giúp. Trách ngay câu đầu thì khó hợp tác, cảm ơn trước đã.'),
   BAD('我不吃泡麵，謝謝。', 'Mình không ăn mì gói, cảm ơn.', ('呃，我是說「方便」，不是「方便麵」……', 'Ờ, mình nói "tiện", đâu phải "mì ăn liền"…'), '方便 = tiện. 方便麵 là mì gói theo cách gọi ở Trung Quốc, còn Đài Loan gọi 泡麵.')]),
 u6=T('bao', SMS, '老實說，總經理還沒決定。如果能證明這家店對大家很重要，也許還有機會。', 'Nói thật là tổng giám đốc chưa quyết. Nếu chứng minh được quán này quan trọng với mọi người, có lẽ vẫn còn cơ hội.', 'Hỏi cách làm.', [
   OK('要怎麼證明呢？', 'Chứng minh bằng cách nào?', 'u7', ('可以收集簽名，或是辦一個活動。', 'Có thể thu chữ ký, hoặc tổ chức một sự kiện.')),
   OK('我們可以請客人寫下他們的故事。', 'Bọn mình có thể nhờ khách viết lại câu chuyện của họ.', 'u7', ('這個很好。故事比數字更容易記住。', 'Ý này hay đấy. Câu chuyện dễ nhớ hơn con số.'), set='chuyen', rel=2),
   BAD('那你去跟總經理吵架！', 'Vậy bạn đi cãi nhau với tổng giám đốc đi!', ('呃……這樣我可能會先沒有工作。', 'Ờ… làm thế chắc mình mất việc trước.'), '吵架 là cãi nhau. Muốn nhờ nói giúp thì dùng 跟……說說看 hoặc 跟……溝通.')],
   nat=('那我們該怎麼做比較好？', '該怎麼做比較好: hỏi xin lời khuyên một cách khiêm tốn.')),
 u7=T('qing', QUAN, '欸欸，我想到了！星期五晚上辦一個「月河之夜」，超棒的吧！', 'Này này, mình nghĩ ra rồi! Tối thứ Sáu mình tổ chức "Đêm Nguyệt Hà", siêu hay đúng không!', 'Góp ý cho sự kiện.', [
   OK('好主意！可以請大家帶老照片來。', 'Ý hay đó! Mình mời mọi người mang ảnh cũ tới.', 'u8', ('哇，老照片超有感覺的耶！我來做海報！', 'Oa, ảnh cũ siêu có không khí luôn! Để mình làm áp phích!'), set='anh', rel=2),
   OK('聽起來很棒，可是只剩四天，來得及嗎？', 'Nghe hay lắm, nhưng còn có bốn ngày, kịp không?', 'u8', ('來得及來得及！我今天就開始做海報！', 'Kịp mà kịp mà! Hôm nay mình bắt tay làm áp phích luôn!')),
   OFF('星期五晚上我想睡覺。', 'Tối thứ Sáu mình muốn ngủ.', ('蛤～？不要這樣啦！', 'Hả? Đừng thế mà!'), 'Câu này dập tắt ý tưởng của bạn. Nếu lo thì nêu cái lo cụ thể: 來得及嗎？')],
   nat=('這個可以耶！再請大家帶老照片來。', '這個可以耶: "cái này được đó", cách khen ý tưởng của người trẻ.')),
 u8=T('zhou', QUAN, '辦活動？……我不會說話。', 'Tổ chức sự kiện?… Chú không biết ăn nói.', 'Động viên ông chủ.', [
   OK('您不用說話，泡咖啡就好，我們來說。', 'Chú không cần nói, pha cà phê là được, để bọn cháu nói.', 'u9', ('……這個，我會。', '…Cái đó thì chú biết làm.')),
   OK('老闆，您的咖啡就會替您說話。', 'Ông chủ ơi, cà phê của chú sẽ nói thay chú.', 'u9', ('……少來。', '…Thôi đi.'), rel=2),
   BAD('對，您說話很難聽。', 'Vâng, chú nói chuyện khó nghe lắm.', ('……你明天早一點來，洗廁所。', '…Mai cháu tới sớm, cọ nhà vệ sinh.'), '難聽 là khó nghe, thô lỗ. 不會說話 là lời khiêm tốn, nên đáp để người ta yên tâm.')]),
 u9=T('lin', TRO, '辦活動喔？哎唷，好熱鬧。那阿姨能做什麼啊？', 'Tổ chức sự kiện à? Ối dào, vui thế. Thế cô làm được gì nào?', 'Mời cô Lâm tham gia.', [
   OK('想請您來坐坐，聽聽大家怎麼說。', 'Bọn cháu muốn mời cô tới ngồi, nghe mọi người kể chuyện ạ.', 'eO', rel=1),
   OK('您煮的湯最有名了，可以麻煩您嗎？', 'Canh cô nấu là nổi tiếng nhất, nhờ cô được không ạ?', 'eP', rel=2),
   BAD('您在家看電視就好。', 'Cô cứ ở nhà xem tivi là được ạ.', ('哎唷，你是嫌阿姨老喔？', 'Ối dào, cháu chê cô già đấy hả?'), '……就好 ở đây nghe như gạt cô ra. Muốn mời thì nói 想請您…….')],
   nat=('阿姨的湯超有名的，可以拜託您嗎？', '拜託您 thân hơn 麻煩您 một chút, có ý năn nỉ dễ thương.')),
 eO=E('lin', TRO, '好啦好啦，阿姨去聽聽看。合約嘛……星期五以後再說啦。', 'Được rồi được rồi, cô tới nghe thử. Còn hợp đồng ấy mà… để sau thứ Sáu hẵng nói.', 'Tờ hợp đồng nằm lại trong ngăn kéo', 'Cô Lâm cất cây bút vào hộp. Trên tường nhà cô có một tấm ảnh cũ: chính quán cà phê, ngày khai trương.'),
 eP=E('lin', TRO, '湯喔？哎唷，這個阿姨最會了啦！煮一大鍋，夠不夠？', 'Canh hả? Ối dào, cái này cô giỏi nhất! Nấu một nồi thật to, đủ không?', 'Nồi canh của cô Lâm', 'Cô lôi ra chiếc nồi to nhất phố. Lần cuối nó được dùng là đám cưới của chính cô.')))

# ---------------------------------------------------------------- Nhân viên quán 4
CH['hai4'] = dict(start='v1', nodes=dict(
 v1=T('qing', QUAN, '怎麼辦怎麼辦！燈還沒掛，杯子也不夠，七點就要開始了耶！', 'Làm sao đây làm sao đây! Đèn chưa treo, tách cũng thiếu, bảy giờ là bắt đầu rồi!', 'Giúp bạn ấy bình tĩnh lại.', [
   OK('別慌，我掛燈，你去跟麵店借杯子。', 'Đừng cuống, mình treo đèn, bạn qua quán mì mượn tách.', 'v2', ('好！哇，你今天超可靠的！', 'Được! Oa, hôm nay bạn siêu đáng tin luôn!'), rel=2),
   OK('先把要做的事寫下來，一件一件來。', 'Viết hết việc cần làm ra đã, rồi làm từng việc một.', 'v2', ('對喔！寫下來……哇，只有五件嘛！', 'Ừ ha! Viết ra… oa, có năm việc thôi mà!')),
   BAD('那我們取消吧。', 'Vậy mình hủy đi.', ('蛤？！海報都貼了耶！', 'Hả?! Áp phích dán hết rồi mà!'), '取消 là hủy. Bạn ấy cần người chia việc, không phải bỏ cuộc.')],
   nar='Thứ Sáu. Chiều nay phố Nguyệt Hà rực áp phích vẽ tay.', nat=('冷靜冷靜，我們分工一下。', '分工一下: "mình chia việc nhé", rất hay dùng khi làm nhóm.')),
 v2=T('de', QUAN, '您好，外送！林阿姨的湯，一大鍋，小心燙喔！', 'Xin chào, giao hàng đây! Canh của cô Lâm, một nồi to, cẩn thận nóng nhé!', 'Nhận hàng.', [
   OK('辛苦了！放這邊就好，喝杯水再走吧。', 'Vất vả cho anh rồi! Để đây là được, uống cốc nước rồi hãy đi.', 'v3', ('謝啦！不過我還要去接一個人，先走囉！', 'Cảm ơn nhé! Nhưng tôi còn phải đi đón một người, đi trước đây!'), rel=2),
   OK('好重！來，我們一起抬。', 'Nặng quá! Nào, mình cùng khiêng.', 'v3', ('一、二、三！……好，安全送到！', 'Một, hai, ba!… Rồi, giao tới nơi an toàn!')),
   BAD('我們沒有點外送，請拿走。', 'Bọn em không đặt đồ, anh mang đi đi.', ('咦？可是地址寫這裡耶，月河咖啡館。', 'Ơ? Nhưng địa chỉ ghi ở đây mà, quán Nguyệt Hà.'), 'Canh này cô Lâm gửi tới. Chưa chắc thì hỏi: 請問是誰送的？')],
   nat=('辛苦了，放這邊就可以了。', '辛苦了 là câu cửa miệng khi nhận hàng ở Đài Loan.')),
 v3=T('ke', QUAN, '人怎麼這麼多？我說過會再來，我來了。拿鐵！', 'Sao đông thế này? Tôi đã bảo sẽ quay lại, tôi tới rồi đây. Latte!', 'Đón vị khách cũ.', [
   OK('好久不見！半糖少冰，對嗎？', 'Lâu rồi không gặp chị! Nửa đường ít đá, đúng không ạ?', 'v4', ('……你還記得？好啦，今天不趕時間。', '…Bạn vẫn nhớ à? Thôi được, hôm nay tôi không vội.'), rel=2),
   OK('謝謝您來！今天人多，要等十分鐘，可以嗎？', 'Cảm ơn chị đã tới! Hôm nay đông, phải đợi mười phút, được không ạ?', 'v4', ('十分鐘？可以可以。先說清楚就好嘛。', 'Mười phút? Được được. Nói rõ trước thế là được mà.')),
   BAD('您又趕時間了嗎？真可憐。', 'Chị lại vội nữa à? Tội nghiệp ghê.', ('可憐？你說誰可憐？', 'Tội nghiệp? Bạn nói ai tội nghiệp?'), '真可憐 là "thật đáng thương", nói với khách nghe như coi thường. Nói 您辛苦了.')],
   alt=('khach', '是我！上次那杯你們請客，今天我帶了六個同事來！快，七杯拿鐵！', 'Tôi đây! Cốc lần trước quán mời, hôm nay tôi dẫn sáu đồng nghiệp tới! Nhanh, bảy cốc latte!'), nat=('好久不見！一樣半糖少冰嗎？', '一樣……嗎: "vẫn như cũ… chứ?", câu dành cho khách quen.')),
 v4=T('zhou', QUAN, '七點了。阿海，你去開場。', 'Bảy giờ rồi. A Hải, cháu ra mở màn.', 'Mở lời trước đám đông.', [
   OK('各位晚安，謝謝大家今天來到月河咖啡館。', 'Chào buổi tối mọi người, cảm ơn mọi người đã tới quán Nguyệt Hà.', 'v5', ('……不錯。', '…Được đấy.')),
   OK('大家好，今天我們不賣咖啡，請大家說故事。', 'Chào mọi người, hôm nay quán không bán cà phê, mời mọi người kể chuyện.', 'v5', ('不賣？……好。今天，我請客。', 'Không bán?… Được. Hôm nay, chú mời.'), rel=2),
   BAD('大家好，時間到了，請回家。', 'Chào mọi người, hết giờ rồi, mời về nhà.', ('……你叫他們回家？', '…Cháu bảo họ về nhà?'), '時間到了，請回家 là lời đóng cửa. Mở màn thì nói 謝謝大家今天來到…….')],
   nat=('大家晚安！謝謝你們今天過來。', 'Trong không khí thân mật, 大家晚安 tự nhiên hơn 各位晚安.')),
 v5=T('ke', QUAN, '我先說！我每天都趕時間，只有在這裡，有人問我「今天累不累」。', 'Tôi nói trước! Ngày nào tôi cũng vội, chỉ ở đây mới có người hỏi tôi "hôm nay mệt không".', 'Đáp lại câu chuyện của chị.', [
   OK('那今天呢？今天累不累？', 'Thế hôm nay thì sao? Hôm nay chị mệt không ạ?', 'v6', ('……累。可是，很開心。', '…Mệt. Nhưng mà, vui.'), rel=2),
   OK('謝謝您告訴我們，這句話我會記得。', 'Cảm ơn chị đã kể, câu này em sẽ nhớ.', 'v6', ('不用謝！下一個，快快快！', 'Khỏi cảm ơn! Người tiếp theo, nhanh nhanh nhanh!')),
   BAD('那您應該換工作。', 'Vậy chị nên đổi việc đi.', ('……我是來說故事的，不是來找工作的。', '…Tôi tới để kể chuyện, có phải đi tìm việc đâu.'), 'Người ta tâm sự thì cần được nghe, chưa cần lời khuyên.')]),
 v6=T('chen', QUAN, '晚安。我是來……看一看現場的。', 'Chào buổi tối. Tôi tới để… xem qua hiện trường.', 'Cả quán im phăng phắc. Bạn nói gì?', [
   OK('陳經理，歡迎。您要喝點什麼？', 'Trưởng phòng Trần, chào mừng ông. Ông uống gì ạ?', 'v7', ('……熱美式。跟十五年前一樣。', '…Americano nóng. Như mười lăm năm trước.'), rel=2),
   OK('請坐。今天的每一個故事，您都可以聽。', 'Mời ông ngồi. Mọi câu chuyện hôm nay, ông đều nghe được ạ.', 'v7', ('謝謝。我會仔細聽。', 'Cảm ơn. Tôi sẽ nghe kỹ.')),
   OFF('你來做什麼？這裡不歡迎你！', 'Ông tới làm gì? Ở đây không hoan nghênh ông!', ('……我了解你的心情。請讓我把話說完。', '…Tôi hiểu tâm trạng của cậu. Xin để tôi nói hết.'), 'Đuổi đi thì mất cơ hội thuyết phục. Đón tiếp lịch sự lại là cách mạnh nhất.')],
   nar='Cửa mở. Người bước vào mặc vest xám, tay không mang cặp.', nat=('陳經理，請坐，喝點什麼？', 'Bỏ 您要 vẫn lịch sự vì đã có 請坐.')),
 v7=T('zhou', QUAN, '小陳。十五年前，你在這裡準備考試。還欠我三杯咖啡。', 'Tiểu Trần. Mười lăm năm trước, cậu ngồi đây ôn thi. Còn nợ tôi ba cốc cà phê.', 'Làm không khí nhẹ đi.', [
   OK('原來陳經理是我們的老客人啊！', 'Hóa ra trưởng phòng Trần là khách quen của quán mình!', 'v8', ('哼。最老的那一個。', 'Hừ. Người quen lâu nhất.')),
   OK('老闆，那今天可以還了，還有十五年的利息。', 'Ông chủ ơi, vậy hôm nay trả được rồi, kèm mười lăm năm tiền lãi.', 'v8', ('……利息，不用。人來就好。', '…Lãi thì khỏi. Người tới là được.'), rel=2),
   BAD('欠錢不還？我要報警！', 'Nợ không trả? Cháu báo cảnh sát!', ('三杯咖啡，你報警？', 'Ba cốc cà phê mà cháu báo cảnh sát?'), 'Ông Chu đang trêu người quen cũ. 報警 là báo cảnh sát, nặng quá.')]),
 v8=T('lin', QUAN, '大家聽阿姨說！那個合約的事啊，阿姨想好了……', 'Mọi người nghe cô nói này! Chuyện cái hợp đồng ấy, cô nghĩ xong rồi…', 'Nói gì với cô lúc này?', [
   O('ok', '阿姨，修屋頂的錢，我們已經收到十二萬了！', 'Cô ơi, tiền sửa mái nhà, bọn cháu quyên được một trăm hai mươi nghìn rồi!', 'v9', r=('哎唷！你們這些孩子……害阿姨想哭啦！', 'Ối dào! Mấy đứa này… làm cô muốn khóc!'), need='sua', by='Nhờ bạn đã đề nghị giúp sửa mái nhà', rel=3),
   OK('阿姨，不管您怎麼決定，我們都謝謝您。', 'Cô ơi, dù cô quyết thế nào, bọn cháu cũng cảm ơn cô.', 'v9', ('哎唷，你這樣說，阿姨怎麼捨得啦！', 'Ối dào, cháu nói thế, cô nỡ lòng nào!'), rel=2),
   OK('請大家安靜一下，聽阿姨說。', 'Mời mọi người trật tự một chút, nghe cô nói ạ.', 'v9', ('對對對，安靜，阿姨很少上台的啦！', 'Đúng đúng, trật tự, cô ít khi lên sân khấu lắm!')),
   BAD('阿姨，快說，我很忙。', 'Cô nói nhanh lên, cháu bận lắm.', ('哎唷，急什麼啦，讓阿姨喘口氣嘛！', 'Ối dào, vội gì, để cô thở cái đã!'), 'Giục người lớn là thiếu lễ phép, nhất là lúc họ sắp nói điều quan trọng.')],
   nar='Cô Lâm đứng lên, tay còn cầm muôi múc canh.'),
 v9=T('lin', QUAN, '那棟房子，阿姨不賣了啦！可是周老闆，你要答應我一件事。', 'Căn nhà đó, cô không bán nữa! Nhưng ông chủ Chu này, ông phải hứa với tôi một việc.', 'Trả lời thay ông chủ.', [
   OK('什麼事？您說，我們一定做到。', 'Việc gì ạ? Cô nói đi, bọn cháu nhất định làm được.', 'eQ', rel=2),
   OK('太好了！我們馬上寫新的合約！', 'Tuyệt quá! Bọn cháu viết hợp đồng mới ngay!', 'eR', rel=2),
   BAD('不賣？那您會很窮。', 'Không bán? Vậy cô sẽ nghèo lắm.', ('哎唷，你這孩子會不會說話啊！', 'Ối dào, cái cậu này có biết ăn nói không đấy!'), '窮 là nghèo. Người ta vừa hy sinh vì mình thì phải cảm ơn trước.')]),
 eQ=E('lin', QUAN, '每個星期五，留一碗熱湯，給沒吃飯的孩子，聽到沒？', 'Mỗi thứ Sáu, để dành một bát canh nóng cho đứa nào chưa ăn cơm, nghe chưa?', 'Luật mới của quán', 'Từ hôm đó, bảng thực đơn có thêm một dòng không ghi giá: 星期五的湯 (Canh thứ Sáu).'),
 eR=E('zhou', QUAN, '新合約，十五年。……謝謝。', 'Hợp đồng mới, mười lăm năm. …Cảm ơn.', 'Thêm mười lăm năm', 'Ông Chu ký tên xong thì quay đi lau tách. Tiểu Tình thì thầm: đó là lần đầu ông nói 謝謝 (cảm ơn) trước mặt nhiều người như vậy.')))

# ---------------------------------------------------------------- Nhân viên văn phòng 2
CH['bao2'] = dict(start='c1', nodes=dict(
 c1=T('jie', VP, '嘿，聽說你在報告裡寫「不要拆」？拜託，你膽子也太大了吧！', 'Hê, nghe nói trong báo cáo cậu viết "đừng phá"? Trời ạ, cậu gan quá đi!', 'Đáp lại đồng nghiệp.', [
   OK('我只是把看到的事寫下來。', 'Mình chỉ viết lại những gì đã thấy thôi.', 'c2', ('厲害。我看到的只有便當。', 'Đỉnh. Mình thì chỉ thấy mỗi cơm hộp.')),
   OK('你覺得我做錯了嗎？', 'Cậu thấy mình làm sai à?', 'c2', ('沒有啦，我是佩服你！安啦，我挺你！', 'Đâu có, mình phục cậu ấy chứ! Yên tâm, mình ủng hộ cậu!'), rel=2),
   BAD('我的膽子不大，我很瘦。', 'Gan mình không to, mình gầy lắm.', ('哈哈哈，救命，不是那個意思啦！', 'Ha ha ha, cứu với, có phải nghĩa đó đâu!'), '膽子大 là gan dạ, không nói về cơ thể.')],
   nar='Thứ Hai. Tin về bản báo cáo của bạn đã lan khắp tầng năm.', nat=('沒有啦，我只是實話實說。', '實話實說: "có sao nói vậy", thành ngữ rất thông dụng.')),
 c2=T('chen', VP, '要說服總經理，光有感情是不夠的。請準備數字。', 'Muốn thuyết phục tổng giám đốc, chỉ có tình cảm là chưa đủ. Hãy chuẩn bị số liệu.', 'Nhận việc và nêu cách làm.', [
   OK('我可以做一份問卷，調查居民的意見。', 'Tôi có thể làm một bảng hỏi, khảo sát ý kiến người dân.', 'c3', ('可以。至少三十份，星期四以前完成。', 'Được. Ít nhất ba mươi bản, xong trước thứ Năm.'), set='khaosat', rel=2),
   OK('請問需要哪方面的數字？', 'Xin hỏi cần số liệu về mặt nào ạ?', 'c3', ('成本、時間、風險。三項，缺一不可。', 'Chi phí, thời gian, rủi ro. Ba mục, không được thiếu mục nào.')),
   BAD('數字我會，一二三四五。', 'Số thì tôi biết, một hai ba bốn năm.', ('……我指的是，資料與數據。', '…Ý tôi là, tài liệu và dữ liệu.'), '數字 trong công việc là số liệu chứng minh, không phải đếm số.')],
   nat=('了解，我先做一份問卷。', 'Với cấp trên, 了解 + việc sẽ làm ngay là câu trả lời ghi điểm.')),
 c3=T('lin', PHO, '哎唷，你是那個公司的人喔？問卷？阿姨眼睛不好，看不清楚啦。', 'Ối dào, cháu là người công ty đó hả? Bảng hỏi à? Mắt cô kém, nhìn không rõ đâu.', 'Thuyết phục cô trả lời.', [
   OK('沒關係，我唸給您聽，您說，我來寫。', 'Không sao ạ, cháu đọc cho cô nghe, cô nói, cháu viết.', 'c4', ('這樣喔？好啦，你這孩子有耐心。', 'Thế à? Được rồi, cháu kiên nhẫn đấy.'), rel=2),
   OK('不會耽誤您太久，三分鐘就好。', 'Không làm mất nhiều thời gian của cô đâu, ba phút thôi ạ.', 'c4', ('三分鐘喔？阿姨講話，三分鐘是不夠的啦！', 'Ba phút á? Cô mà nói thì ba phút không đủ đâu!')),
   BAD('那您應該去買眼鏡。', 'Vậy cô nên đi mua kính.', ('哎唷，這麼沒禮貌！不寫了不寫了！', 'Ối dào, vô lễ thế! Không viết nữa, không viết nữa!'), 'Có thể cô nói mắt kém để từ chối khéo. Đề nghị giúp thì cô mới mở lòng.')]),
 c4=T('lin', PHO, '來，第一題是什麼？阿姨準備好了啦。', 'Nào, câu thứ nhất là gì? Cô sẵn sàng rồi.', 'Đặt câu hỏi cho khéo.', [
   OK('如果這條街拆了，您最捨不得什麼？', 'Nếu con phố này bị phá, cô tiếc nhất điều gì ạ?', 'c5', ('捨不得人啊。房子可以再蓋，人散了，就回不來了啦。', 'Tiếc người chứ. Nhà thì xây lại được, người tản đi rồi là không về nữa đâu.'), set='nguoi', rel=2),
   OK('請問您在這條街住了多久？', 'Cô sống ở con phố này bao lâu rồi ạ?', 'c5', ('四十年囉！我嫁來的時候，台北還沒有捷運呢。', 'Bốn mươi năm rồi! Hồi cô về làm dâu, Đài Bắc còn chưa có tàu điện ngầm.')),
   BAD('您幾歲？有錢嗎？', 'Cô mấy tuổi? Có tiền không?', ('哎唷！第一題就問這個喔？', 'Ối dào! Câu đầu tiên đã hỏi thế à?'), '幾歲 dùng cho trẻ nhỏ hoặc người ngang hàng. Hỏi người lớn thì 您今年貴庚, còn tiền bạc thì tránh.')],
   nat=('要是這條街沒了，您最捨不得什麼？', '要是……沒了 nghe đời thường hơn 如果……拆了.')),
 c5=T('zhou', QUAN, '又是你。', 'Lại là cậu.', 'Nói rõ lần này bạn tới làm gì.', [
   OK('這次不是來買房子的，是來請教您的。', 'Lần này tôi không tới mua nhà, tôi tới xin chú chỉ giáo ạ.', 'c6', ('……請教？說吧。', '…Chỉ giáo? Nói đi.')),
   OK('今天我是客人，一杯熱美式，謝謝。', 'Hôm nay cháu là khách, một Americano nóng ạ, cảm ơn chú.', 'c6', ('……坐。', '…Ngồi.'), rel=2),
   BAD('對，又是我，您高興嗎？', 'Vâng, lại là tôi đây, chú vui không?', ('你看我像高興嗎？', 'Cậu nhìn tôi có giống đang vui không?'), '又是你 thường mang ý "lại là cậu à", không vui. Nên nói ngay lý do mình tới.')]),
 c6=T('zhou', QUAN, '數字？一天八十杯。一杯六十塊。沒了。', 'Số liệu? Một ngày tám mươi cốc. Một cốc sáu mươi đồng. Hết.', 'Hỏi thêm cho có ích.', [
   OK('八十杯裡面，有多少是老客人？', 'Trong tám mươi cốc, bao nhiêu là khách quen ạ?', 'c7', ('六十杯。名字，我都記得。', 'Sáu mươi cốc. Tên từng người, tôi nhớ hết.'), set='khachquen', rel=2),
   OK('所以一天的收入大概是四千八，對嗎？', 'Vậy một ngày thu khoảng bốn nghìn tám, đúng không ạ?', 'c7', ('嗯。算得快。', 'Ừ. Tính nhanh đấy.')),
   BAD('所以一天的收入是四百八，對嗎？', 'Vậy một ngày thu bốn trăm tám, đúng không ạ?', ('……我早就關門了。', '…Thế thì tôi dẹp tiệm lâu rồi.'), '80 × 60 = 4.800, đọc là 四千八. 四百八 là 480.')],
   nat=('八十杯裡面，老客人占幾成？', '幾成: mấy phần mười. 六成 = 60%.')),
 c7=T('he', QUAN, '年輕人啊，你在寫什麼……寫得這麼認真？', 'Cháu à, cháu viết gì… mà chăm chú thế?', 'Trả lời ông cụ bàn bên.', [
   OK('我在寫這條街的故事，可以請教您嗎？', 'Cháu đang viết câu chuyện của con phố này, cháu hỏi ông được không ạ?', 'c8', ('故事啊……爺爺這裡，倒是有一個。', 'Chuyện à… ông thì có một chuyện đây.'), rel=2),
   OK('公司的報告，下個月要用的。', 'Báo cáo của công ty ạ, tháng sau cần dùng.', 'c8', ('報告啊……那要寫真的事情，對吧？', 'Báo cáo à… vậy phải viết chuyện thật, đúng không?')),
   OFF('跟您沒有關係。', 'Không liên quan tới ông.', ('是嗎……那爺爺不打擾你了。', 'Vậy à… thế ông không làm phiền cháu nữa.'), 'Rất lạnh lùng với người lớn tuổi. Muốn từ chối nhẹ thì nói 沒什麼，只是工作.')]),
 c8=T('he', QUAN, '這裡啊……有我女兒的椅子。你的報告裡，有沒有地方……寫一張椅子呢？', 'Ở đây… có chiếc ghế của con gái ông. Trong báo cáo của cháu, có chỗ nào… viết về một chiếc ghế không?', 'Hứa với ông điều gì?', [
   OK('有的。我會把它寫在第一頁。', 'Có ạ. Cháu sẽ viết nó ở trang đầu tiên.', 'c9', ('第一頁啊……那爺爺要去買一副新眼鏡了。', 'Trang đầu à… thế thì ông phải đi mua kính mới thôi.'), set='ghe', rel=3),
   OK('數字寫不出來的，我會用說的。', 'Điều gì con số không viết được, cháu sẽ nói bằng lời.', 'c9', ('好孩子……那就麻煩你，替我說了。', 'Ngoan lắm… vậy nhờ cháu nói thay ông nhé.'), rel=2),
   BAD('有，椅子一張多少錢？', 'Có ạ, ghế một chiếc bao nhiêu tiền?', ('呵呵……孩子，那張椅子，不賣的。', 'Hà hà… cháu à, chiếc ghế đó không bán.'), 'Ông nói về nỗi nhớ con, không phải giá đồ đạc.')]),
 c9=T('jie', VP, '救命，都八點半了，你還在加班？要不要我幫你看一下？', 'Cứu với, tám rưỡi rồi mà cậu còn tăng ca? Có cần mình xem giúp không?', 'Nhận hay từ chối cho khéo.', [
   OK('太好了，你幫我看看哪裡不清楚。', 'Hay quá, cậu xem giúp mình chỗ nào chưa rõ.', 'c10', ('第三頁！字太多了，我看到一半就餓了。', 'Trang ba! Nhiều chữ quá, mình đọc tới nửa là đói rồi.'), rel=2),
   OK('謝謝，你先回家吧，我快寫完了。', 'Cảm ơn, cậu về trước đi, mình sắp viết xong rồi.', 'c10', ('好吧，桌上的泡麵給你，別餓死喔！', 'Thôi được, mì gói trên bàn cho cậu đấy, đừng chết đói nhé!')),
   BAD('好，你看我，我很帥。', 'Được, cậu nhìn mình đi, mình đẹp trai lắm.', ('拜託，我是說看報告！', 'Trời ạ, mình nói xem báo cáo cơ!'), '幫你看一下 là xem hộ việc của bạn, không phải ngắm bạn.')],
   nat=('好啊，那就麻煩你了！', '那就麻煩你了: nhận lời giúp đỡ vừa vui vừa lịch sự.')),
 c10=T('chen', VP, '你還沒走。……這張照片，是從哪裡來的？', 'Cậu chưa về. …Tấm ảnh này, ở đâu ra?', 'Trả lời thật cẩn thận.', [
   OK('是周老闆借我的。照片裡的人，是您嗎？', 'Chú Chu cho tôi mượn. Người trong ảnh, là ông phải không ạ?', 'eS', rel=2),
   OK('居民提供的。如果不方便，我可以拿掉。', 'Người dân cung cấp ạ. Nếu không tiện, tôi có thể bỏ ra.', 'eT', rel=1),
   BAD('網路上隨便找的。', 'Tôi tìm bừa trên mạng.', ('隨便？報告裡，沒有「隨便」這兩個字。', 'Bừa? Trong báo cáo không có hai chữ "bừa".'), '隨便 là đại khái, bừa. Trong công việc phải nêu nguồn rõ ràng.')],
   nar='Trong ảnh, quán cà phê mười lăm năm trước. Bên cửa sổ có một thanh niên gục ngủ trên chồng sách.'),
 eS=E('chen', VP, '……是我。這一頁，請保留。', '…Là tôi. Trang này, hãy giữ lại.', 'Người trong tấm ảnh', 'Ông Trần tắt đèn phòng mình rồi đứng đó một lúc. Lần đầu bạn thấy ông không nhìn đồng hồ.'),
 eT=E('chen', VP, '不必。事實，就應該留下來。', 'Không cần. Sự thật thì nên được giữ lại.', 'Không gỡ trang nào', 'Sáng hôm sau, trên bàn bạn có một mẩu giấy viết tay: "Trang ba nhiều chữ quá." Nét chữ rất ngay ngắn.')))

# ---------------------------------------------------------------- Nhân viên văn phòng 3
CH['bao3'] = dict(start='d1', nodes=dict(
 d1=T('jie', VP, '嘿，今天就是大日子了！你昨天有沒有睡覺啊？黑眼圈超大的！', 'Hê, hôm nay là ngày trọng đại rồi! Tối qua cậu có ngủ không đấy? Quầng mắt to đùng!', 'Đáp lại bạn ấy.', [
   OK('有一點緊張，你有什麼建議嗎？', 'Hơi run, cậu có lời khuyên gì không?', 'd2', ('拜託，看著我就好，我會一直點頭！', 'Trời ạ, cứ nhìn mình là được, mình sẽ gật đầu liên tục!'), set='gatdau', rel=2),
   OK('睡了三個小時，喝杯咖啡就沒事了。', 'Ngủ ba tiếng, uống cốc cà phê là ổn thôi.', 'd2', ('三個小時？救命，你是機器人嗎？', 'Ba tiếng? Cứu với, cậu là robot à?')),
   BAD('黑眼圈是我朋友送的。', 'Quầng mắt là bạn mình tặng.', ('哈哈，那你朋友對你也太差了吧！', 'Ha ha, vậy bạn cậu tệ với cậu quá đấy!'), '黑眼圈 là quầng thâm mắt do thiếu ngủ, không phải món quà.')],
   nar='Một tháng sau. Phòng họp lớn nhất công ty, tầng mười hai.', nat=('超緊張的，有什麼建議嗎？', '超緊張的: cách nói của người trẻ, mạnh hơn 有一點緊張.')),
 d2=T('gm', VP, '早。我只有十五分鐘。你想讓我記住哪一句話？', 'Chào. Tôi chỉ có mười lăm phút. Cậu muốn tôi nhớ câu nào?', 'Nói câu quan trọng nhất trước.', [
   O('ok', '八成的居民，希望這條街留下來。', 'Tám mươi phần trăm người dân mong con phố này được giữ lại.', 'd3', r=('八成。很清楚。然後呢？', 'Tám mươi phần trăm. Rất rõ. Rồi sao nữa?'), need='khaosat', by='Nhờ bạn đã làm bảng hỏi', rel=3),
   OK('留下這條街，比拆掉它更有價值。', 'Giữ con phố này lại có giá trị hơn phá nó đi.', 'd3', ('更有價值？好，證明給我看。', 'Có giá trị hơn? Được, chứng minh cho tôi xem.'), rel=2),
   OFF('我有很多話想說，請您慢慢聽。', 'Tôi có nhiều điều muốn nói, mời bà nghe từ từ ạ.', ('那就是沒有重點。再想一次。', 'Vậy tức là không có trọng tâm. Nghĩ lại đi.'), 'Người bận muốn nghe kết luận trước. Nói một câu chốt, rồi mới giải thích.')],
   nat=('一句話：留比拆更值得。', '一句話： "tóm một câu", cách mở bài rất gọn.')),
 d3=T('gm', VP, '可是不拆的話，公司要賺什麼？', 'Nhưng nếu không phá, công ty kiếm lời từ đâu?', 'Trả lời về lợi ích.', [
   OK('我們可以整修舊房子，做成有特色的商店街。', 'Ta có thể sửa sang nhà cũ, làm thành phố thương mại có nét riêng.', 'd4', ('有特色。這三個字，要花多少錢？', 'Có nét riêng. Ba chữ đó tốn bao nhiêu tiền?')),
   OK('雖然短期賺得比較少，但是長期的收入更穩定。', 'Tuy ngắn hạn lời ít hơn, nhưng về dài hạn thu nhập ổn định hơn.', 'd4', ('穩定。我喜歡這兩個字。', 'Ổn định. Tôi thích hai chữ này.'), rel=2),
   BAD('公司已經很有錢了，不用賺。', 'Công ty giàu lắm rồi, không cần kiếm lời.', ('是嗎？那下個月的薪水，你也不用拿了？', 'Vậy à? Thế tháng sau cậu cũng khỏi nhận lương nhé?'), 'Với người điều hành, phải nói lợi ích: 短期……，長期…….')],
   nat=('短期賺得少，長期更穩。', 'Cặp 短期……，長期…… rất gọn khi thuyết trình.')),
 d4=T('gm', VP, '你這份報告，最弱的地方在哪裡？', 'Báo cáo này của cậu, điểm yếu nhất nằm ở đâu?', 'Trả lời trung thực mà vẫn vững.', [
   OK('是整修的時間，可能會延後三個月。', 'Là thời gian sửa chữa, có thể bị chậm ba tháng ạ.', 'd5', ('敢說出來，很好。怎麼解決？', 'Dám nói ra, tốt. Giải quyết thế nào?')),
   OK('是第一年的收入，所以我準備了第二個方案。', 'Là thu nhập năm đầu, nên tôi đã chuẩn bị phương án thứ hai.', 'd5', ('有準備的人，我願意多聽五分鐘。', 'Người có chuẩn bị, tôi sẵn lòng nghe thêm năm phút.'), rel=2),
   OFF('沒有弱點，我的報告很完美。', 'Không có điểm yếu, báo cáo của tôi rất hoàn hảo.', ('完美的報告，我一份都沒看過。', 'Báo cáo hoàn hảo, tôi chưa từng thấy bản nào.'), 'Nói không có điểm yếu sẽ mất lòng tin. Nêu một điểm thật, kèm cách xử lý.')],
   nat=('老實說，是時間，可能會晚三個月。', '老實說 mở đầu câu thừa nhận, nghe thành thật.')),
 d5=T('chen', VP, '容我補充一點。這條街，我個人也非常熟悉。', 'Cho phép tôi bổ sung một điểm. Con phố này, cá nhân tôi cũng rất quen thuộc.', 'Đón lời cấp trên.', [
   OK('謝謝經理。您的經驗，正好可以說明這一點。', 'Cảm ơn trưởng phòng. Kinh nghiệm của ông vừa khéo minh họa cho điểm này.', 'd6', ('沒錯。所以，我支持這個方案。', 'Đúng vậy. Vì thế, tôi ủng hộ phương án này.'), rel=2),
   OK('謝謝經理的補充，我接著說明第四頁。', 'Cảm ơn trưởng phòng đã bổ sung, tôi xin nói tiếp trang bốn.', 'd6', ('請。', 'Mời.')),
   BAD('經理，現在是我在說話。', 'Trưởng phòng, giờ là tôi đang nói.', ('……我知道。我是在幫你。', '…Tôi biết. Tôi đang giúp cậu.'), 'Ông đang nói đỡ cho bạn. Đón bằng 謝謝經理的補充 rồi nói tiếp.')],
   alt=('eS', '容我補充一點。第一張照片裡的年輕人，就是我本人。', 'Cho phép tôi bổ sung một điểm. Người thanh niên trong tấm ảnh đầu tiên, chính là tôi.')),
 d6=T('gm', VP, '有居民反對嗎？你怎麼處理？', 'Có người dân nào phản đối không? Cậu xử lý thế nào?', 'Nêu cách giải quyết.', [
   OK('有幾位擔心租金上漲，所以我們建議三年內不漲。', 'Vài người lo tiền thuê tăng, nên chúng tôi đề nghị không tăng trong ba năm.', 'd7', ('三年。可以談。', 'Ba năm. Có thể bàn.'), rel=2),
   OK('我們每個月跟居民開一次會，聽他們的意見。', 'Mỗi tháng chúng tôi họp với người dân một lần để nghe ý kiến.', 'd7', ('聽了以後呢？要做得到，才叫溝通。', 'Nghe xong rồi sao? Làm được thì mới gọi là trao đổi.')),
   BAD('反對的人，請他們搬走。', 'Ai phản đối thì mời họ dọn đi.', ('那你跟拆房子的人，有什麼不同？', 'Vậy cậu khác gì những người muốn phá nhà?'), 'Câu này mâu thuẫn với chính đề xuất của bạn. Hãy nêu nỗi lo của họ và cách giải.')],
   nat=('有，主要是怕漲租金，所以我們先保證三年不漲。', '主要是……，所以……: nêu lý do rồi giải pháp trong một hơi.')),
 d7=T('gm', VP, '最後一個問題。這件事，跟你有什麼關係？', 'Câu hỏi cuối. Chuyện này thì liên quan gì tới cậu?', 'Nói điều bạn thật sự nghĩ.', [
   O('ok', '有一位老先生問我，報告裡能不能寫一張椅子。', 'Có một ông cụ hỏi tôi, trong báo cáo có thể viết về một chiếc ghế không.', 'd8', r=('……就是第一頁的那張椅子。我記住了。', '…Chính là chiếc ghế ở trang đầu. Tôi nhớ rồi.'), need='ghe', by='Nhờ bạn đã hứa với ông Hà', rel=3),
   O('ok', '有人告訴我，房子可以再蓋，人散了就回不來了。', 'Có người nói với tôi, nhà có thể xây lại, người tản đi rồi thì không về nữa.', 'd8', r=('這句話，比你的數字更有力。', 'Câu này còn mạnh hơn số liệu của cậu.'), need='nguoi', by='Nhờ bạn đã hỏi cô Lâm tiếc điều gì', rel=3),
   OK('本來沒有。可是看到了，就不能當作沒看到。', 'Vốn dĩ thì không. Nhưng đã thấy rồi thì không thể coi như chưa thấy.', 'd8', ('嗯。這才是我想聽的。', 'Ừm. Đây mới là điều tôi muốn nghe.'), rel=2),
   BAD('沒關係，沒關係。', 'Không sao, không sao.', ('我不是在道歉，我是在問你。', 'Tôi có xin lỗi đâu, tôi đang hỏi cậu.'), '沒關係 đứng một mình là "không sao". Muốn nói "không liên quan" thì 跟我沒有關係.')]),
 d8=T('gm', VP, '先做一年，做不好就停。誰負責？', 'Làm thử một năm, không tốt thì dừng. Ai chịu trách nhiệm?', 'Câu trả lời của bạn.', [
   OK('我負責。', 'Tôi chịu trách nhiệm.', 'eU', rel=3),
   OK('我負責，也希望陳經理可以帶著我做。', 'Tôi chịu trách nhiệm, và mong trưởng phòng Trần dẫn dắt tôi.', 'eV', rel=2),
   BAD('小傑負責。', 'Tiểu Kiệt chịu trách nhiệm.', ('小傑？後面那位一直搖頭的？', 'Tiểu Kiệt? Cái cậu đằng sau đang lắc đầu lia lịa kia à?'), 'Đẩy việc cho người khác ngay trước mặt sếp là mất điểm. 我負責 là đủ.')]),
 eU=E('gm', VP, '記住你今天說的話。散會。', 'Hãy nhớ lời cậu nói hôm nay. Tan họp.', 'Một năm để chứng minh', 'Cửa phòng họp khép lại. Tiểu Kiệt gật đầu nhiều tới mức trẹo cả cổ.'),
 eV=E('chen', VP, '……由我們兩個人，一起負責。', '…Do hai chúng tôi cùng chịu trách nhiệm.', 'Hai chữ ký', 'Dưới bản kế hoạch có hai chữ ký. Chiều hôm đó, ông Trần rủ bạn đi uống cà phê: "Tôi còn nợ người ta ba cốc."')))

# ---------------------------------------------------------------- Người giao hàng 1
CH['giao'] = dict(start='g1', nodes=dict(
 g1=T('hai', QUAN, '您好，外送嗎？請問是幾號的單？', 'Chào anh, lấy đồ giao ạ? Đơn số mấy ạ?', 'Nói số đơn hàng.', [
   OK('四七二號，兩杯拿鐵、一個三明治。', 'Số 472, hai latte, một bánh sandwich.', 'g2', ('四七二……有！馬上來！', 'Bốn bảy hai… có! Tới ngay!')),
   OK('等一下，我看一下手機……四七二號。', 'Chờ chút, để tôi xem điện thoại… số 472.', 'g2', ('好的，不急不急，馬上幫您裝！', 'Vâng, không vội không vội, em đóng gói ngay ạ!')),
   BAD('我三十號，生日快到了。', 'Tôi ngày ba mươi, sắp sinh nhật rồi.', ('咦？生日快樂！……不過，我是問單號啦！', 'Ơ? Chúc mừng sinh nhật!… Nhưng em hỏi số đơn mà!'), '幾號 có thể là ngày mấy hoặc số mấy. Ở đây là 單號, số đơn hàng.')],
   nar='Thứ Năm, trời âm u. Bạn là A Đức (阿德), chạy xe giao đồ ăn khắp Đài Bắc.', nat=('四七二，謝謝！', 'Shipper thường chỉ đọc số rồi cảm ơn.')),
 g2=T('hai', QUAN, '一杯熱的，一杯冰的，要幫您分開裝嗎？', 'Một cốc nóng, một cốc đá, em đóng riêng cho anh nhé?', 'Chọn cách đóng gói.', [
   OK('麻煩分開裝，謝謝。', 'Phiền bạn đóng riêng, cảm ơn.', 'g3', ('沒問題，馬上好！路上小心喔！', 'Không vấn đề gì, xong ngay! Đi đường cẩn thận nhé!')),
   OK('放一起就好，很近，五分鐘就到。', 'Để chung là được, gần thôi, năm phút là tới.', 'g3', ('好！那我中間放紙板，才不會變溫。', 'Vâng! Vậy em kẹp tấm bìa ở giữa cho khỏi bị nguội.')),
   BAD('分開？我們沒有在一起啊。', 'Chia tay? Mình có quen nhau đâu.', ('呃……我是說咖啡啦！', 'Ờ… em nói cà phê cơ!'), '分開 vừa là "tách riêng" vừa là "chia tay". Đi với 裝 thì là đóng gói riêng.')]),
 g3=T('guard', VP, '少年仔，等一下！外送不能直接上樓喔，要先登記。', 'Cậu trai trẻ, khoan đã! Giao hàng không được lên thẳng đâu, phải ghi tên trước.', 'Làm theo quy định, hoặc xin châm chước.', [
   OK('好，請問要寫在哪裡？', 'Vâng, ghi ở đâu ạ?', 'g4', ('這邊這邊，名字、電話、幾點，寫一寫就好。', 'Đây đây, tên, số điện thoại, mấy giờ, ghi ghi là xong.')),
   OK('伯伯，客人在開會，我可以送上去嗎？', 'Bác ơi, khách đang họp, cháu mang lên được không ạ?', 'g4', ('開會喔？好啦，登記一下，快去快回。', 'Họp à? Được rồi, ghi tên đi, đi nhanh về nhanh.'), rel=2),
   BAD('我不是少年，我二十五歲了。', 'Cháu không phải thiếu niên, cháu hai mươi lăm rồi.', ('哈哈，二十五歲，在伯伯眼裡都是少年仔啦！', 'Ha ha, hai mươi lăm, trong mắt bác vẫn là cậu nhóc thôi!'), '少年仔 là cách các bác lớn tuổi ở Đài Loan gọi thân mật người trẻ.')],
   nat=('好，寫這邊嗎？', 'Vừa cầm bút vừa hỏi 寫這邊嗎 là tự nhiên nhất.')),
 g4=T('jie', DT, '救命，我的午餐呢？我餓到可以吃桌子了！', 'Cứu với, bữa trưa của tôi đâu? Tôi đói tới mức ăn được cả cái bàn rồi!', 'Báo cho khách.', [
   OK('我在一樓大廳，您方便下來拿嗎？', 'Tôi ở sảnh tầng một, anh xuống lấy được không ạ?', 'g5', ('方便方便！我用跑的！', 'Được được! Tôi chạy xuống đây!')),
   OK('已經到了，請問要放在哪裡？', 'Tới rồi ạ, để ở đâu ạ?', 'g5', ('五樓門口！大哥，你是我的英雄！', 'Cửa tầng năm! Đại ca, anh là anh hùng của tôi!'), rel=2),
   OFF('那您先吃桌子吧。', 'Vậy anh ăn cái bàn trước đi.', ('哈哈哈，拜託，桌子沒有醬料啦！', 'Ha ha ha, trời ạ, bàn có nước chấm đâu!'), 'May là gặp khách vui tính. Với khách chưa quen, báo chỗ mình đang đứng là đủ.')],
   nat=('外送到了喔，在一樓大廳。', '……到了喔: câu báo quen thuộc nhất của shipper Đài Loan.')),
 g5=T('ke', DT, '喂？我的便當怎麼還沒到？我兩點要開會！', 'A lô? Cơm hộp của tôi sao chưa tới? Hai giờ tôi họp đấy!', 'Trả lời khách đang sốt ruột.', [
   OK('不好意思，路上塞車，再五分鐘就到。', 'Xin lỗi chị, đường kẹt xe, năm phút nữa tôi tới.', 'g6', ('五分鐘？好，快快快！', 'Năm phút? Được, nhanh nhanh nhanh!')),
   OK('我到巷口了，請問是哪一棟？', 'Tôi tới đầu hẻm rồi, tòa nào vậy chị?', 'g6', ('巷子裡，紅色的門！快！', 'Trong hẻm, cửa màu đỏ! Nhanh!')),
   BAD('您要開會，就不要吃了吧。', 'Chị phải họp thì thôi đừng ăn nữa.', ('什麼？！我從早上餓到現在耶！', 'Cái gì?! Tôi nhịn đói từ sáng tới giờ đấy!'), 'Câu này như đẩy lỗi cho khách. Xin lỗi, nêu lý do ngắn, rồi báo giờ tới.')],
   nat=('抱歉抱歉，塞車，五分鐘到！', 'Lặp 抱歉抱歉 và nói ngắn, hợp với khách đang vội.')),
 g6=T('ke', PHO, '湯灑出來了！你看，袋子都濕了！', 'Canh đổ ra rồi! Nhìn này, túi ướt hết!', 'Xử lý sự cố.', [
   OK('對不起，是我騎太快了，湯的錢我退給您。', 'Xin lỗi chị, tại tôi chạy nhanh quá, tiền canh tôi trả lại chị.', 'g7', ('……算了，你也不是故意的。騎慢一點！', '…Thôi, bạn cũng đâu cố ý. Chạy chậm thôi!'), rel=2),
   OK('真的很抱歉，我馬上幫您聯絡店家。', 'Thật sự xin lỗi chị, tôi liên hệ quán giúp chị ngay.', 'g7', ('好，快打。……其實，還剩一半啦。', 'Được, gọi nhanh đi. …Thật ra vẫn còn một nửa.')),
   BAD('沒關係，還可以喝。', 'Không sao, vẫn uống được mà.', ('沒關係？這句話是我說的吧！', 'Không sao? Câu đó phải là tôi nói chứ!'), '沒關係 là lời của người được xin lỗi. Người làm đổ thì phải nói 對不起.')]),
 g7=T('lin', PHO, '少年仔！騎那麼快幹嘛？雨這麼大，進來躲一下啦！', 'Này cậu kia! Chạy nhanh thế làm gì? Mưa to thế này, vào trú một lát đi!', 'Đáp lại lòng tốt của cô.', [
   OK('謝謝阿姨，我還有一單，送完再來。', 'Cảm ơn cô, cháu còn một đơn, giao xong cháu quay lại ạ.', 'g8', ('哎唷，那這件雨衣拿去，拿去拿去！', 'Ối dào, thế cầm cái áo mưa này đi, cầm đi cầm đi!'), rel=2),
   OK('好，那我躲五分鐘就好，謝謝阿姨。', 'Vâng, vậy cháu trú năm phút thôi, cảm ơn cô.', 'g8', ('坐坐坐！吃飽了沒？這裡有餅乾啦！', 'Ngồi ngồi ngồi! Ăn cơm chưa? Có bánh quy đây này!')),
   BAD('您為什麼罵我？', 'Sao cô mắng cháu?', ('哎唷，阿姨是擔心你啦！', 'Ối dào, cô lo cho cháu mà!'), '幹嘛 với giọng này là lo lắng, không phải mắng.')],
   nat=('謝謝阿姨，我趕這一單，等等回來！', '等等回來: "lát nữa quay lại", 等等 thân hơn 等一下.')),
 g8=T('he', PHO, '年輕人啊……月河咖啡館，是往這邊走嗎？我好像……走錯了。', 'Cháu ơi… quán Nguyệt Hà đi hướng này phải không? Hình như ông… đi nhầm rồi.', 'Giúp ông cụ.', [
   OK('爺爺，在那邊，我陪您走過去。', 'Ông ơi, ở đằng kia, cháu đi cùng ông qua đó.', 'g9', ('不用趕去送東西嗎？……謝謝你啊。', 'Cháu không vội đi giao đồ à?… Cảm ơn cháu nhé.'), rel=3),
   OK('您別急，先躲一下雨，我幫您看地圖。', 'Ông đừng vội, trú mưa một chút đã, cháu xem bản đồ giúp ông.', 'g9', ('地圖啊……以前，我不用地圖的。', 'Bản đồ à… ngày trước, ông đâu cần bản đồ.'), rel=2),
   OFF('您自己看手機就知道了。', 'Ông tự xem điện thoại là biết.', ('手機啊……爺爺的手機，只能打電話。', 'Điện thoại à… điện thoại của ông chỉ gọi được thôi.'), 'Người già không phải ai cũng dùng bản đồ trên máy. Chỉ tay hoặc đi cùng là tốt nhất.')],
   nar='Chập tối. Dưới mái hiên, một ông cụ đội mũ đứng một mình, không có ô.'),
 g9=T('he', PHO, '可是今天……不是星期五啊。我怎麼……記錯了呢？', 'Nhưng hôm nay… có phải thứ Sáu đâu. Sao ông… lại nhớ nhầm nhỉ?', 'Nói gì để ông yên lòng?', [
   OK('沒關係，我也常常記錯。我送您回家，好嗎？', 'Không sao đâu ạ, cháu cũng hay nhớ nhầm. Cháu đưa ông về nhà nhé?', 'eW', rel=2),
   OK('爺爺，您有家人的電話嗎？我幫您打。', 'Ông có số điện thoại người nhà không ạ? Cháu gọi giúp ông.', 'eX', rel=2),
   BAD('您老了，不要一個人出門。', 'Ông già rồi, đừng ra ngoài một mình.', ('……是啊。老了。', '…Ừ. Già rồi.'), 'Nói thẳng 您老了 làm ông buồn. An ủi bằng 我也常常記錯 thì nhẹ hơn nhiều.')],
   nat=('沒事啦爺爺，我也常記錯。我載您回去。', '沒事啦: "không sao đâu ạ", ấm hơn 沒關係.')),
 eW=E('he', PHO, '謝謝你，孩子。明天……明天才是星期五，對吧？', 'Cảm ơn cháu. Mai… mai mới là thứ Sáu, phải không?', 'Đơn hàng không có trên ứng dụng', 'Bạn đưa ông về tận cửa và ghi số mình lên tờ lịch, ngay ô thứ Sáu. Ứng dụng báo bạn giao muộn một đơn. Bạn không thấy tiếc.'),
 eX=E('he', PHO, '有一個號碼……五年沒打了。孩子，你幫爺爺……收著。', 'Có một số… năm năm rồi không gọi. Cháu… giữ hộ ông nhé.', 'Số điện thoại trên mẩu giấy', 'Mẩu giấy ghi mã vùng 06, Đài Nam. Bên dưới là một cái tên: Tiểu Liên. Bạn cũng viết số của mình đưa lại cho ông.')))

# ---------------------------------------------------------------- Người giao hàng 2
CH['giao2'] = dict(start='h1', nodes=dict(
 h1=T('lin', TRO, '阿德啊，阿姨煮了一大鍋湯，要送到咖啡館，你敢不敢接這一單？', 'A Đức à, cô nấu một nồi canh to, cần chở tới quán cà phê, cháu dám nhận đơn này không?', 'Nhận chuyến giao lạ đời.', [
   OK('沒問題，綁緊一點就好。', 'Không vấn đề gì ạ, buộc chặt chút là được.', 'h2', ('好！阿姨這裡有繩子，三條夠不夠？', 'Được! Cô có dây đây, ba sợi đủ không?')),
   OK('這麼大一鍋？要給幾個人喝啊？', 'Nồi to thế ạ? Cho mấy người ăn vậy cô?', 'h2', ('整條街的人啊！今天晚上有活動啦！', 'Cả phố chứ mấy! Tối nay có sự kiện mà!')),
   BAD('我不敢，我怕湯。', 'Cháu không dám, cháu sợ canh.', ('哎唷，湯又不會咬你！', 'Ối dào, canh có cắn cháu đâu!'), '敢不敢 là lời thách vui. Nếu ngại vì khó chở thì nói 我怕會灑出來.')],
   nar='Thứ Sáu. Bạn quay lại trả áo mưa, và thấy một chiếc nồi khổng lồ.', nat=('可以啊，綁好就沒問題。', '可以啊: nhận lời nhẹ nhàng, thân mật.')),
 h2=T('lin', TRO, '慢慢騎，湯灑了阿姨不怪你，你摔倒了，阿姨會罵人喔！', 'Chạy từ từ thôi, canh đổ cô không trách, cháu mà ngã là cô mắng đấy!', 'Đáp lại lời dặn.', [
   OK('知道了，我到了打電話給您。', 'Cháu biết rồi, tới nơi cháu gọi cho cô.', 'h3', ('這樣才乖！去吧去吧！', 'Thế mới ngoan! Đi đi đi đi!'), rel=2),
   OK('放心，我今天特別小心。', 'Cô yên tâm, hôm nay cháu cẩn thận đặc biệt.', 'h3', ('好好好，喔對了，安全帽戴好！', 'Được được, à phải rồi, đội mũ bảo hiểm cho kỹ!')),
   BAD('我還沒摔倒，您為什麼要罵人？', 'Cháu đã ngã đâu, sao cô lại mắng?', ('哎唷，這是關心，關心啦！', 'Ối dào, đấy là quan tâm, quan tâm đấy!'), 'Dọa mắng ở đây là cách thương của người lớn: đừng để bị ngã nhé.')]),
 h3=T('guard', PHO, '少年仔，前面在修路，不能過喔！', 'Cậu trai trẻ, phía trước đang sửa đường, không qua được đâu!', 'Hỏi đường khác.', [
   OK('請問有沒有別的路可以到月河街？', 'Bác ơi, có đường khác tới phố Nguyệt Hà không ạ?', 'h4', ('有啊！前面右轉，看到廟再左轉，兩分鐘就到。', 'Có chứ! Phía trước rẽ phải, thấy ngôi đền thì rẽ trái, hai phút là tới.')),
   OK('伯伯，我載了熱湯，哪一條路比較平？', 'Bác ơi, cháu chở canh nóng, đường nào phẳng hơn ạ?', 'h4', ('聰明喔！前面右轉，看到廟再左轉，那條最平。', 'Khôn đấy! Phía trước rẽ phải, thấy ngôi đền thì rẽ trái, đường đó phẳng nhất.'), rel=2),
   BAD('那我不送了，湯給您喝。', 'Vậy cháu không giao nữa, canh cho bác uống.', ('哈哈，我也想喝，可是人家在等你啦！', 'Ha ha, bác cũng muốn uống, nhưng người ta đang đợi cháu kìa!'), 'Đường chính bị chặn thì hỏi đường khác: 有沒有別的路？')],
   nar='Bác bảo vệ hôm qua hôm nay đứng chỉ đường giúp tổ dân phố.', nat=('伯伯，那要怎麼繞？', '繞 (rào) là đi vòng. 怎麼繞: "đi vòng thế nào".')),
 h4=T('guard', PHO, '記得住嗎？來，你說一次給伯伯聽。', 'Nhớ nổi không? Nào, cháu nói lại một lần cho bác nghe.', 'Nhắc lại đường đi.', [
   OK('前面右轉，看到廟再左轉。', 'Phía trước rẽ phải, thấy ngôi đền thì rẽ trái.', 'h5', ('對對對！記性比伯伯好！', 'Đúng đúng đúng! Trí nhớ tốt hơn bác!'), rel=2),
   BAD('前面左轉，看到廟再右轉。', 'Phía trước rẽ trái, thấy ngôi đền thì rẽ phải.', ('不對不對，你會騎到河裡去啦！', 'Không không, thế là cháu chạy xuống sông đấy!'), '右 là phải, 左 là trái. Bác nói: 前面右轉 trước, rồi mới 左轉.'),
   BAD('前面右轉，看到廟就進去拜拜。', 'Phía trước rẽ phải, thấy ngôi đền thì vào thắp hương.', ('拜拜也不錯，可是湯會冷掉啦！', 'Thắp hương cũng hay, nhưng canh nguội mất!'), '看到廟再左轉: thấy đền rồi mới rẽ trái. 拜拜 là cúng, thắp hương.')]),
 h5=T('he', DT, '喂……年輕人嗎？今天是星期五……可是爺爺的腳，走不動了。', 'A lô… cháu đấy à? Hôm nay là thứ Sáu… mà chân ông, đi không nổi nữa.', 'Bạn làm gì?', [
   OK('您在哪裡？我馬上過去接您。', 'Ông đang ở đâu ạ? Cháu tới đón ông ngay.', 'h6', ('在家門口……坐著呢。不急，不急。', 'Trước cửa nhà… đang ngồi đây. Không vội, không vội.'), rel=2),
   OK('您先坐著別動，要不要叫醫生？', 'Ông cứ ngồi yên đã, có cần gọi bác sĩ không ạ?', 'h6', ('不用，不用……只是老毛病。爺爺想去咖啡館。', 'Không cần, không cần… bệnh cũ thôi. Ông muốn tới quán cà phê.'), rel=2),
   OFF('走不動就不要去了。', 'Đi không nổi thì đừng đi nữa ạ.', ('可是……今天是星期五啊。', 'Nhưng mà… hôm nay là thứ Sáu mà cháu.'), 'Với ông, thứ Sáu là ngày không thể bỏ. Hỏi xem mình giúp được gì trước đã.')],
   nar='Giao canh xong, điện thoại bạn rung. Là số của ông cụ hôm qua.', nat=('您在哪？我現在過去。', 'Lúc gấp, câu càng ngắn càng làm người ta yên tâm.')),
 h6=T('he', PHO, '摩托車啊……爺爺上次坐，是三十年前的事了。', 'Xe máy à… lần cuối ông ngồi là chuyện ba mươi năm trước rồi.', 'Đưa ông lên xe.', [
   OK('安全帽戴好，抱緊我，我騎很慢。', 'Ông đội mũ cẩn thận, ôm chặt cháu nhé, cháu chạy chậm lắm.', 'h7', ('好……哎呀，風好涼啊。像年輕的時候。', 'Ừ… ái chà, gió mát quá. Như hồi còn trẻ.'), rel=3),
   OK('您會怕嗎？怕的話，我們叫計程車。', 'Ông có sợ không ạ? Nếu sợ thì mình gọi taxi.', 'h7', ('不怕，不怕……爺爺只怕遲到。', 'Không sợ, không sợ… ông chỉ sợ tới muộn thôi.'), rel=2),
   BAD('三十年前的車，還能騎嗎？', 'Xe ba mươi năm trước còn chạy được ạ?', ('呵呵……不是車，是我啊。', 'Hà hà… không phải xe, là ông cơ.'), 'Ông nói lần cuối ông ngồi xe máy, không nói tuổi chiếc xe.')],
   nat=('帽子戴好，抓緊喔，我慢慢騎。', '抓緊喔: "bám chắc nhé", câu ai chở người khác cũng nói.')),
 h7=T('hai', QUAN, '歡迎光臨！啊，何爺爺！我們正在擔心您呢，位子留好了！', 'Chào mừng quý khách! A, ông Hà! Bọn cháu đang lo cho ông, chỗ giữ sẵn rồi ạ!', 'Bàn giao vị khách đặc biệt.', [
   OK('爺爺腳不舒服，可以給他一杯溫水嗎？', 'Chân ông đang đau, cho ông một cốc nước ấm được không?', 'h8', ('沒問題，馬上來！爺爺，慢慢走。', 'Không vấn đề gì, có ngay! Ông ơi, đi từ từ ạ.'), rel=2),
   OK('最重要的一單，安全送到了。', 'Đơn quan trọng nhất, đã giao an toàn.', 'h8', ('哈哈，收到！這一單，給您五顆星！', 'Ha ha, đã nhận! Đơn này cho anh năm sao!'), rel=2),
   BAD('運費一百二，誰付？', 'Phí giao một trăm hai, ai trả?', ('呃……爺爺也要算運費喔？', 'Ờ… ông mà cũng tính phí giao ạ?'), '運費 là phí giao hàng. Ông cụ đâu phải món hàng.')]),
 h8=T('he', QUAN, '年輕人啊，你也坐下來……喝碗湯，再走吧。', 'Cháu à, cháu cũng ngồi xuống đây… uống bát canh rồi hãy đi.', 'Ở lại hay đi tiếp?', [
   OK('好，今天我下班了。', 'Vâng, hôm nay cháu tan làm rồi.', 'eY', rel=2),
   OK('謝謝爺爺，我還有一單，送完就回來。', 'Cảm ơn ông, cháu còn một đơn, giao xong cháu quay lại.', 'eZ', rel=2),
   OFF('不用了，湯是我送的，我看膩了。', 'Thôi ạ, canh là cháu chở tới, cháu nhìn chán rồi.', ('呵呵……看的，跟喝的，不一樣啊。', 'Hà hà… nhìn với uống, khác nhau chứ.'), '膩 là chán ngấy, nghe phụ lòng người mời. Từ chối thì 謝謝，我還有事.')],
   nat=('好啊，那我就不客氣了。', '那我就不客氣了: "vậy cháu xin phép không khách sáo", câu nhận lời mời ăn.')),
 eY=E('qing', QUAN, '哇，外送大哥終於坐下來了耶！來，最大碗的給你！', 'Oa, anh giao hàng cuối cùng cũng ngồi xuống rồi! Đây, bát to nhất cho anh!', 'Người giao hàng được phục vụ', 'Lần đầu tiên hôm nay có người bưng đồ ăn tới cho bạn. Ngoài cửa sổ, hai bóng người đang đứng ngập ngừng dưới đèn lồng.'),
 eZ=E('he', QUAN, '好……那爺爺幫你，留一個位子。', 'Ừ… vậy ông giữ cho cháu một chỗ.', 'Một chỗ để dành', 'Bạn nổ máy. Qua kính chiếu hậu, bạn thấy một cô gái trẻ và một người phụ nữ tóc ngắn đang bước tới cửa quán.')))

VOC['an3'] = [('單程', 'một chiều'), ('來回', 'khứ hồi'), ('月台', 'sân ga'), ('風景', 'phong cảnh'), ('後悔', 'hối hận'), ('吵架', 'cãi nhau'), ('味道', 'mùi vị'), ('通知', 'thông báo')]
VOC['an4'] = [('緊張', 'căng thẳng, hồi hộp'), ('發抖', 'run rẩy'), ('瘦', 'gầy'), ('聲音', 'giọng nói, âm thanh'), ('猜', 'đoán'), ('誠實', 'thành thật'), ('拍照', 'chụp ảnh'), ('冷', 'lạnh, nguội')]
VOC['hai3'] = [('合約', 'hợp đồng'), ('房東', 'chủ nhà'), ('屋頂', 'mái nhà'), ('修理', 'sửa chữa'), ('證明', 'chứng minh'), ('活動', 'hoạt động, sự kiện'), ('主意', 'ý kiến, sáng kiến'), ('來得及', 'kịp')]
VOC['hai4'] = [('取消', 'hủy'), ('可靠', 'đáng tin'), ('故事', 'câu chuyện'), ('記得', 'nhớ'), ('歡迎', 'hoan nghênh'), ('欠', 'nợ'), ('利息', 'tiền lãi'), ('請客', 'mời, đãi')]
VOC['bao2'] = [('膽子', 'gan, lòng can đảm'), ('說服', 'thuyết phục'), ('問卷', 'bảng hỏi'), ('調查', 'điều tra, khảo sát'), ('耽誤', 'làm lỡ, làm mất thời gian'), ('捨不得', 'tiếc, không nỡ'), ('收入', 'thu nhập'), ('加班', 'tăng ca')]
VOC['bao3'] = [('建議', 'đề nghị, lời khuyên'), ('價值', 'giá trị'), ('穩定', 'ổn định'), ('特色', 'nét riêng'), ('補充', 'bổ sung'), ('反對', 'phản đối'), ('溝通', 'trao đổi, giao tiếp'), ('方案', 'phương án')]
VOC['giao'] = [('外送', 'giao đồ ăn'), ('登記', 'đăng ký, ghi tên'), ('分開', 'tách riêng'), ('大廳', 'sảnh'), ('巷子', 'con hẻm'), ('聯絡', 'liên lạc'), ('雨衣', 'áo mưa'), ('故意', 'cố ý')]
VOC['giao2'] = [('綁', 'buộc'), ('摔倒', 'ngã'), ('轉', 'rẽ, quay'), ('廟', 'đền, miếu'), ('安全帽', 'mũ bảo hiểm'), ('放心', 'yên tâm'), ('接', 'đón, nhận'), ('擔心', 'lo lắng')]

AT3 = {'an3': dict(r1='6 9:40', r2='6 10:15', r4='6 12:35', r5='6 14:50', r6='6 15:00'),
 'an4': dict(t1='5 18:10', t2='5 18:35', t3='5 18:45', t4='5 18:56', t5='5 19:05', t6='5 19:10'),
 'hai3': dict(u1='7 10:00', u2='7 14:00', u5='7 20:00', u7='1 10:30', u8='1 11:00', u9='1 19:00'),
 'hai4': dict(v1='5 16:30', v2='5 17:58', v3='5 18:45', v4='5 19:00', v6='5 19:30', v8='5 20:15'),
 'bao2': dict(c1='1 9:05', c2='1 10:00', c3='2 10:00', c5='2 14:00', c7='2 14:30', c9='3 20:30', c10='3 21:10'),
 'bao3': dict(d1='1 8:40', d2='1 9:00'),
 'giao': dict(g1='4 11:20', g3='4 11:45', g4='4 11:50', g5='4 13:10', g6='4 13:20', g7='4 17:40', g8='4 18:20'),
 'giao2': dict(h1='5 17:25', h3='5 17:40', h5='5 18:10', h6='5 18:25', h7='5 18:50')}
for c in AT3:
    for i, t in AT3[c].items():
        d, h, m = re.split('[ :]', t); CH[c]['nodes'][i]['at'] = [int(d), int(h) * 60 + int(m)]
CH['hai4']['nodes']['v3']['tie'] = 'q2'   # khách nhắc lại món đã gọi ở hai2 nên phải cùng bộ câu
for c, i in (('an', 's1'), ('hai', 'w1'), ('giao', 'g7')): CH[c]['nodes'][i]['wx'] = 'mua'   # trời mưa từ nút này tới hết chương

def P(id, zh, py, vi, ch, col, g, tone, say): WORLD['people'][id] = dict(zh=zh, py=py, vi=vi, ch=ch, col=col, g=g, tone=tone, say=say)
P('hai', '阿海', 'Ā Hǎi', 'A Hải, nhân viên quán', '海', 'b', 'm', [1.08, 1.04], 'Nhanh nhảu, hay nói 馬上, 沒問題, nói gì cũng muốn giúp ngay.')
P('bao', '阿寶', 'Ā Bǎo', 'A Bảo, nhân viên văn phòng', '寶', 'y', 'm', [.92, .9], 'Từ tốn, thành thật: 老實說, 其實, hay xin lỗi trước.')
P('de', '阿德', 'Ā Dé', 'A Đức, người giao hàng', '德', 'o', 'm', [.8, 1.1], 'Phóng khoáng, gọn: 謝啦, 先走囉, 小心燙.')
P('zhan', '站務員', 'zhàn wù yuán', 'nhân viên nhà ga', '站', 'g', 'f', [1.22, .92], 'Như loa thông báo: đủ giờ, đủ ga, câu nào cũng có 請.')
P('guard', '管理員', 'guǎn lǐ yuán', 'bác bảo vệ', '管', 'r', 'm', [.66, .86], 'Gọi ai cũng là 少年仔, tự xưng 伯伯, hay cười 哈哈.')
P('gm', '總經理', 'zǒng jīng lǐ', 'tổng giám đốc', '總', 'r', 'f', [.8, .86], 'Hỏi ngắn và sắc: 然後呢？ 怎麼解決？ Bắt lấy từng chữ của bạn.')
W = WORLD
for r, new in (('an', ['an3', 'an4']), ('hai', ['hai3', 'hai4']), ('bao', ['bao2', 'bao3'])): next(x for x in W['roles'] if x['id'] == r)['chs'] += new
W['roles'].append(dict(id='giao', zh='外送員 · 阿德', vi='Người giao hàng', ds='A Đức, chạy xe khắp thành phố, gặp đủ mọi kiểu người.', chs=['giao', 'giao2']))
W['chs'].update(an3=['Chuyến tàu đi Đài Nam', 'B1'], an4=['Chiếc ghế đối diện', 'B1'], hai3=['Chủ nhà họ Lâm', 'B1'], hai4=['Đêm Nguyệt Hà', 'B1–B2'], bao2=['Hỏi cả con phố', 'B1–B2'], bao3=['Mười lăm phút', 'B2'], giao=['Một ngày mưa chạy đơn', 'A2–B1'], giao2=['Đơn hàng quan trọng nhất', 'B1'])
W['facts'] += [['r7', 'lian', 'Từng mơ mở quán cà phê. Cuốn sổ ghi toàn mùi vị cà phê.'], ['r8', 'lian', 'Bỏ đi sau một trận cãi nhau với bố.'], ['mi', 'lian', 'Hồi nhỏ, thứ Sáu nào cũng được bố dẫn đi ăn mì.'], ['t7', 'lian', 'Đã về phố Nguyệt Hà.'],
 ['t7', 'he', 'Cuối cùng cũng gặp lại con gái.'], ['c8', 'he', 'Gọi chỗ trống đối diện là "chiếc ghế của con gái ông".'], ['g9', 'he', 'Có hôm nhớ nhầm ngày, tưởng là thứ Sáu.'], ['h6', 'he', 'Lần đầu ngồi xe máy sau ba mươi năm, để kịp tới quán.'],
 ['u2', 'lin', 'Là chủ căn nhà của quán cà phê.'], ['u3', 'lin', 'Căn nhà là của bố cô để lại, mái đang dột.'], ['nguoi', 'lin', '"Nhà xây lại được, người tản đi rồi thì không về nữa."'], ['v9', 'lin', 'Quyết định không bán nhà.'],
 ['v7', 'chen', 'Mười lăm năm trước ngồi ở quán ôn thi, còn nợ ba cốc cà phê.'], ['eS', 'chen', 'Là chàng trai ngủ gục trên chồng sách trong tấm ảnh cũ.'], ['d5', 'chen', 'Đứng ra nói đỡ cho A Bảo trước tổng giám đốc.'],
 ['khachquen', 'zhou', 'Nhớ tên cả sáu mươi khách quen mỗi ngày.'], ['v7', 'zhou', 'Nói cứng thế thôi, ai nợ cà phê cũng nhớ mà không đòi.'], ['u7', 'qing', 'Người nghĩ ra Đêm Nguyệt Hà.'], ['v5', 'ke', 'Quay lại vì quán hỏi chị "hôm nay mệt không".'],
 ['c9', 'jie', 'Luôn đói. Nhường cả gói mì cuối cùng cho bạn.'], ['r5', 'shu', 'Đồng nghiệp của Tiểu Liên ở hiệu sách.'], ['g1', 'hai', 'Làm việc nhanh, hay chúc khách đi đường cẩn thận.'], ['t5', 'hai', 'Giữ chỗ bên cửa sổ cho hai cha con.'],
 ['u6', 'bao', 'Làm ở công ty muốn mua phố, nhưng đang tìm cách giữ quán.'], ['v2', 'de', 'Chở cả nồi canh bằng xe máy mà không đổ giọt nào.'], ['g3', 'guard', 'Gác cửa tòa nhà công ty Thần Quang.'], ['h3', 'guard', 'Thuộc mọi ngõ ngách quanh phố Nguyệt Hà.'], ['d2', 'gm', 'Chỉ cho mỗi người mười lăm phút.'], ['d8', 'gm', 'Đồng ý giữ phố thêm một năm.'], ['r2', 'zhan', 'Bán vé ở ga Đài Bắc.']]
