# Câu cấp A2 và B2 cho vai Nhân viên quán (hai, hai2, hai3, hai4). Cùng cách viết với level4.py.
# ---------------------------------------------------------------- Buổi làm đầu tiên
V('w1', 'A2', ('六點零五分。你晚了五分鐘。', 'Sáu giờ năm phút. Cháu muộn năm phút.'), [
  ('對不起，今天車很多。', 'Cháu xin lỗi, hôm nay nhiều xe quá.', '下次早一點。', 'Lần sau sớm hơn.'),
  ('五分鐘不多。', 'Năm phút có nhiều đâu.', '五分鐘，也是晚了。', 'Năm phút cũng là muộn.', '不多 (không nhiều) làm lỗi nghe nhỏ đi. Đến muộn thì nói 對不起 trước.'),
  ('沒關係。', 'Không sao đâu.', '……這是我說的，不是你說的。', '…Câu đó chú nói, không phải cháu nói.', '沒關係 là lời của người tha lỗi. Người có lỗi nói 對不起.')])
V('w1', 'B2', ('現在是六點零五分。第一天上班就遲到，你有什麼要說的？', 'Bây giờ là sáu giờ năm phút. Ngày đầu đi làm đã muộn, cháu có gì để nói?'), [
  ('非常抱歉，我沒把塞車的時間算進去，以後一定提早出門。', 'Cháu thành thật xin lỗi, cháu không tính thời gian kẹt xe, sau này nhất định ra khỏi nhà sớm.', '好。記住就行。', 'Được. Nhớ là được.'),
  ('下這麼大的雨，遲到五分鐘也情有可原吧。', 'Mưa to thế này, muộn năm phút cũng thông cảm được chứ ạ.', '雨，不是只下在你家。', 'Mưa đâu chỉ rơi ở nhà cháu.', '情有可原 (có thể thông cảm) là lời người khác nói giúp mình. Tự nói thì thành bao biện.'),
  ('沒什麼要說的，開始上班吧。', 'Không có gì để nói, bắt đầu làm thôi.', '……你倒是很乾脆。', '…Cháu cũng thẳng thắn đấy.', 'Câu hỏi 你有什麼要說的 là chờ một lời xin lỗi, không phải hỏi chuyện.')])
V('w2', 'A2', ('好。客人來了，你要說什麼？', 'Được. Khách đến, cháu phải nói gì?'), [
  ('歡迎光臨！', 'Chào mừng quý khách!', '嗯。大聲一點。', 'Ừ. To hơn chút.'),
  ('你是誰？', 'Bạn là ai?', '你是店員，不是警察。', 'Cháu là nhân viên, không phải cảnh sát.', '你是誰 nghe như tra hỏi. Nhân viên chào khách bằng 歡迎光臨.'),
  ('再見！', 'Tạm biệt!', '客人來了，你說再見？', 'Khách vừa đến mà cháu nói tạm biệt?', '再見 nói lúc chia tay. Khách vào thì nói 歡迎光臨.')])
V('w2', 'B2', ('好。招呼客人，靠的是第一句話。門一開，你該怎麼開口？', 'Được. Tiếp khách là nhờ câu đầu tiên. Cửa vừa mở, cháu nên mở lời thế nào?'), [
  ('歡迎光臨！外面雨大，裡面請坐，需要毛巾嗎？', 'Chào mừng quý khách! Ngoài trời mưa to, mời vào trong ngồi, quý khách có cần khăn không ạ?', '……不錯。有用心。', '…Được đấy. Có để tâm.'),
  ('請問您有什麼事嗎？', 'Xin hỏi quý khách có việc gì ạ?', '有事，才能來喝咖啡？', 'Phải có việc mới được đến uống cà phê?', '有什麼事嗎 lịch sự nhưng xa cách, như hỏi người lạ gõ cửa. Ở quán thì nói 歡迎光臨.'),
  ('謝謝光臨，慢走不送！', 'Cảm ơn đã ghé, đi thong thả, không tiễn nhé!', '人還沒坐下，你就趕人走？', 'Người ta chưa ngồi mà cháu đã đuổi à?', '謝謝光臨, 慢走 nói khi khách ra về. 不送 còn hơi sỗ sàng.')])
V('w3', 'A2', ('嗨，我是小晴！杯子在上面，牛奶在冰箱。請你給我兩個杯子，好嗎？', 'Chào bạn, mình là Tiểu Tình! Tách ở trên, sữa trong tủ lạnh. Bạn đưa mình hai cái tách nhé?'), [
  ('好，兩個杯子，在上面！', 'Được, hai cái tách, ở trên!', '對對對！你好棒喔！', 'Đúng đúng đúng! Bạn giỏi ghê!'),
  ('不好意思，請再說一次。', 'Xin lỗi, bạn nói lại một lần nữa nhé.', '沒問題！兩個杯子，在上面喔！', 'Không vấn đề gì! Hai cái tách, ở trên nhé!'),
  ('好，牛奶在這裡。', 'Được, sữa đây.', '啊，不是牛奶啦，是杯子喔！', 'A, không phải sữa, là tách cơ!', 'Cô ấy có nhắc tới sữa, nhưng việc nhờ nằm sau 請你給我: 兩個杯子.')])
V('w3', 'B2', ('嗨嗨，我是小晴！杯子收在最上面那一層，牛奶冰在冰箱裡，用完記得放回原位喔。那就先麻煩你拿兩個杯子，順便擦乾，好嗎？', 'Chào bạn, mình là Tiểu Tình! Tách cất ở ngăn trên cùng, sữa để trong tủ lạnh, dùng xong nhớ cất lại chỗ cũ nhé. Giờ phiền bạn lấy giúp mình hai cái tách, tiện thể lau khô luôn được không?'), [
  ('沒問題，最上面那一層，兩個，擦乾以後拿給妳。', 'Không vấn đề gì, ngăn trên cùng, hai cái, lau khô rồi đưa bạn.', '哇，一字不差！你根本是天才嘛！', 'Oa, không sai một chữ! Bạn đúng là thiên tài!'),
  ('妳說得有點快，可以再講一遍拿什麼、放哪裡嗎？', 'Bạn nói hơi nhanh, có thể nói lại lấy gì, để đâu không?', '哎呀抱歉，我一興奮就講超快！兩個杯子，最上面那一層，擦乾喔！', 'Ôi xin lỗi, mình cứ hào hứng là nói siêu nhanh! Hai cái tách, ngăn trên cùng, lau khô nhé!'),
  ('好，牛奶用完了，我放回原位。', 'Được, sữa dùng xong rồi, mình để lại chỗ cũ.', '咦？還沒開始用耶！先拿杯子啦！', 'Ủa? Đã dùng đâu! Lấy tách trước cơ!', 'Việc cần làm ngay nằm sau 先麻煩你. 用完記得…… là lời dặn cho lúc sau.')])
V('w4', 'A2', ('六點半了……年輕人啊，和平常一樣，謝謝你。', 'Sáu giờ rưỡi rồi… cháu trai à, như mọi khi nhé, cảm ơn cháu.'), [
  ('不好意思，我是新來的。您平常喝什麼？', 'Cháu xin lỗi, cháu mới tới. Bình thường ông uống gì ạ?', '新來的啊……好，好。', 'Mới tới à… tốt, tốt.'),
  ('好的，請等一下。', 'Vâng, ông chờ một chút ạ.', '不急，不急。', 'Không vội, không vội.'),
  ('我們沒有「平常」。', 'Quán cháu không có món "bình thường".', '呵呵……就是我每天喝的那個啊。', 'Hà hà… là cái ông vẫn hay uống đó.', '和平常一樣 = giống mọi khi, không phải tên món. Hãy hỏi 您平常喝什麼？')])
V('w4', 'B2', ('六點半，一分不差……咦，新面孔啊。年輕人，照舊就好，麻煩你了。', 'Sáu giờ rưỡi, không sai một phút… ơ, gương mặt mới à. Cháu trai này, cứ như cũ là được, phiền cháu nhé.'), [
  ('不好意思，我今天第一天上班，能不能請您告訴我「照舊」是哪些東西？', 'Cháu xin lỗi, hôm nay cháu đi làm ngày đầu, ông cho cháu biết "như cũ" gồm những gì được không ạ?', '好孩子，不懂就問，這樣很好。', 'Cháu ngoan lắm, không biết thì hỏi, thế là tốt.'),
  ('好的，您先坐，我去跟同事確認一下，馬上就來。', 'Vâng, ông ngồi trước ạ, cháu đi hỏi lại đồng nghiệp rồi tới ngay.', '去吧，去吧。爺爺不趕時間。', 'Đi đi, đi đi. Ông không vội.'),
  ('照舊？我們的杯子都是新的。', 'Như cũ? Tách của quán đều mới cả ạ.', '呵呵……不是杯子舊，是跟從前一樣的意思。', 'Hà hà… không phải tách cũ, ý là giống như trước.', '照舊 = theo như trước. Khách quen nói để gọi đúng món vẫn uống.')])
V('w5', 'A2', ('一杯熱咖啡……還有，請給爺爺一個空杯子。', 'Một cốc cà phê nóng… và cho ông thêm một cái tách trống.'), [
  ('好，一杯熱咖啡，一個空杯子。', 'Vâng, một cốc cà phê nóng, một cái tách trống.', '對，對。謝謝你。', 'Đúng, đúng. Cảm ơn cháu.'),
  ('好的。空杯子是給誰的？', 'Vâng. Tách trống là cho ai ạ?', '我在等一個人……等了五年了。', 'Ông đang đợi một người… đợi năm năm rồi.'),
  ('好，兩杯咖啡。', 'Vâng, hai cốc cà phê.', '不是兩杯喔。是一杯，和一個空杯子。', 'Không phải hai cốc. Là một cốc, và một cái tách trống.', '空杯子 là tách không có gì bên trong. 一杯咖啡 là một cốc cà phê đầy.')])
V('w5', 'B2', ('一杯熱美式，不加糖……另外，再幫爺爺擺一個空杯子，放在對面那個位子上，好嗎？', 'Một cốc Americano nóng, không đường… ngoài ra, bày giúp ông một cái tách trống ở chỗ đối diện nhé?'), [
  ('好的，熱美式不加糖，空杯子我會擺在對面。', 'Vâng, Americano nóng không đường, tách trống cháu sẽ bày ở đối diện.', '你很細心……謝謝。', 'Cháu chu đáo lắm… cảm ơn cháu.'),
  ('沒問題。冒昧請問，對面的位子是留給誰的呢？', 'Vâng ạ. Cho cháu mạo muội hỏi, chỗ đối diện để dành cho ai ạ?', '留給一個……五年沒回來的人。', 'Để cho một người… năm năm rồi chưa về.'),
  ('空的杯子也要算錢喔。', 'Tách trống cũng tính tiền đấy ạ.', '……好，好。該付的，爺爺會付。', '…Được, được. Cần trả thì ông trả.', 'Khách quen xin một cái tách trống mà nhắc tiền thì nghe rất lạnh. Chỉ cần nhắc lại món: 好的，熱美式不加糖.')])
V('w5b', 'A2', ('何爺爺每次都喝一杯熱咖啡，還要一個空杯子喔！', 'Ông Hà lần nào cũng uống một cốc cà phê nóng, và xin một cái tách trống nữa đó!'), [
  ('空杯子是給誰的？', 'Tách trống cho ai vậy?', '他在等一個人，等了五年了耶……', 'Ông đang đợi một người, đợi năm năm rồi đó…'),
  ('好，我拿給他。', 'Được, mình mang cho ông.', '謝謝你！小心，很燙喔！', 'Cảm ơn bạn! Cẩn thận, nóng lắm nhé!'),
  ('熱咖啡是冰的嗎？', 'Cà phê nóng là đồ đá à?', '哈哈，熱咖啡當然是熱的啊！', 'Ha ha, cà phê nóng thì tất nhiên là nóng rồi!', '熱 đứng trước tên món là bản nóng, 冰 là bản lạnh: 冰咖啡.')])
V('w5b', 'B2', ('噓，我偷偷跟你說喔，何爺爺的「照舊」就是一杯熱美式，外加一個空杯子，五年來從來沒變過耶！', 'Suỵt, mình nói nhỏ bạn nghe, "như cũ" của ông Hà là một cốc Americano nóng, thêm một cái tách trống, năm năm nay chưa từng đổi đó!'), [
  ('五年都沒變？那個空杯子，背後一定有故事吧。', 'Năm năm không đổi? Cái tách trống đó chắc hẳn có câu chuyện phía sau.', '嗯……他在等一個人。每個星期五都來，從來沒有等到……', 'Ừ… ông đang đợi một người. Thứ Sáu nào cũng tới, chưa lần nào đợi được…'),
  ('謝謝妳提醒我，我這就端過去。', 'Cảm ơn bạn đã nhắc, mình bưng ra ngay.', '好喔，杯子記得放在對面！', 'Ok, nhớ để tách ở phía đối diện nhé!'),
  ('偷偷？妳偷了什麼東西？', 'Lén? Bạn lấy trộm cái gì à?', '沒有啦！「偷偷」是小聲說，不是偷東西！', 'Không có! "偷偷" là nói nhỏ, không phải trộm đồ!', '偷偷 + động từ = làm lén, làm khẽ. 偷 đứng một mình mới là ăn trộm.')])
V('w6', 'A2', ('不好意思，雨很大，我可以進來嗎？', 'Xin lỗi, mưa to quá, mình vào được không ạ?'), [
  ('可以！請坐，我去拿毛巾。', 'Được chứ! Mời ngồi, mình đi lấy khăn.', '謝謝你，你真好。', 'Cảm ơn bạn, bạn tốt quá.'),
  ('可以，你要買什麼？', 'Được, bạn mua gì?', '啊，好……我要一杯熱茶。', 'A, vâng… cho mình một cốc trà nóng.', 'Không sai, nhưng người ta đang ướt và lạnh. Mời ngồi trước: 請坐.'),
  ('你不可以下雨。', 'Bạn không được mưa.', '那個……下雨的不是我……', 'Ờm… người mưa đâu phải mình…', '下雨 là trời mưa, người không làm chủ ngữ được.')])
V('w6', 'B2', ('那個……真不好意思，外面雨實在太大了，我可以在這裡躲一下，等雨小一點再走嗎？', 'Ờm… thật ngại quá, ngoài kia mưa to quá, mình trú ở đây một lát, chờ mưa ngớt rồi đi được không ạ?'), [
  ('當然可以，快進來！你都濕透了，我先拿毛巾給你擦一擦。', 'Tất nhiên rồi, vào nhanh đi! Bạn ướt sũng rồi, để mình lấy khăn cho bạn lau.', '那個……謝謝，我怕把地板弄濕。', 'Ờm… cảm ơn, mình sợ làm ướt sàn.'),
  ('可以是可以，不過我們有低消，至少要點一杯飲料。', 'Được thì được, nhưng quán có mức gọi tối thiểu, ít nhất phải gọi một cốc.', '啊，應該的……那我點一杯熱薑茶。', 'A, phải rồi… vậy cho mình một trà gừng nóng.', '低消 (mức tiêu dùng tối thiểu) là có thật, nhưng nói ngay lúc người ta ướt mưa thì lạnh lùng.'),
  ('雨小一點？要多小？我去跟天空說。', 'Mưa nhỏ hơn? Nhỏ cỡ nào? Để mình nói với ông trời.', '呃……你，是在開玩笑嗎？', 'Ờ… bạn đang đùa à?', '等雨小一點 chỉ là chờ mưa ngớt. Đùa với người đang lạnh cóng thì chưa đúng lúc.')])
V('w7', 'A2', ('謝謝，我叫明安。這本筆記本在我的房間裡。你認識「小蓮」嗎？', 'Cảm ơn, mình tên Minh An. Cuốn sổ này ở trong phòng mình. Bạn có biết "Tiểu Liên" không?'), [
  ('不認識，可是那位爺爺每個星期五都在等人。', 'Không biết, nhưng ông cụ kia thứ Sáu nào cũng đợi người.', '真的嗎？他等的人是小蓮嗎？', 'Thật sao? Người ông đợi là Tiểu Liên à?'),
  ('我不認識，我去問老闆。', 'Mình không biết, để mình đi hỏi ông chủ.', '好，謝謝你。', 'Được, cảm ơn bạn.'),
  ('你好，我很好。', 'Chào bạn, mình khỏe.', '啊……我是問你，認不認識小蓮？', 'A… mình hỏi là bạn có biết Tiểu Liên không?', 'Câu hỏi 你認識……嗎 thì đáp 認識 hoặc 不認識.')])
V('w7', 'B2', ('謝謝你，我叫明安。其實……我剛搬進來，就在抽屜裡發現這本筆記本。裡面提到這家咖啡館，也提到一個叫「小蓮」的人，你有沒有聽過？', 'Cảm ơn bạn, mình tên Minh An. Thật ra… mình vừa dọn tới thì thấy cuốn sổ này trong ngăn kéo. Trong đó nhắc tới quán này, và một người tên "Tiểu Liên", bạn từng nghe chưa?'), [
  ('沒聽過，但是窗邊那位爺爺，五年來每個星期五都在等一個人。', 'Chưa nghe, nhưng ông cụ bên cửa sổ kia, năm năm nay thứ Sáu nào cũng đợi một người.', '五年？！這本筆記本……也是五年前留下來的。', 'Năm năm?! Cuốn sổ này… cũng bị bỏ lại từ năm năm trước.'),
  ('我第一天上班，不太清楚。老闆在這裡很久了，我請他來看看。', 'Mình đi làm ngày đầu nên không rõ. Ông chủ ở đây lâu rồi, để mình mời ông ra xem.', '太好了，麻煩你了。', 'Tốt quá, phiền bạn nhé.'),
  ('聽過，我的耳朵很好。', 'Nghe được, tai mình tốt lắm.', '啊，不是……我是問，你聽過這個名字嗎？', 'A, không phải… mình hỏi bạn từng nghe cái tên này chưa?', '聽過 + tên = đã từng nghe nói tới, không phải hỏi về thính lực.')])
V('w8', 'A2', ('小聲。何爺爺等了五年。他年紀大了，我怕他太緊張。', 'Nhỏ tiếng. Ông Hà đợi năm năm rồi. Ông lớn tuổi rồi, chú sợ ông hồi hộp quá.'), [
  ('我懂了。我們要怎麼跟他說？', 'Cháu hiểu rồi. Mình nên nói với ông thế nào ạ?', '慢慢說。', 'Nói từ từ.'),
  ('為什麼不跟他說？', 'Sao không nói với ông ạ?', '不是不說。是要好好說。', 'Không phải không nói. Là phải nói cho khéo.', '我怕…… (tôi lo rằng…) là lo cho ông cụ, không phải bảo giấu.'),
  ('好，我大聲說！', 'Vâng, cháu nói to!', '小聲！', 'Nhỏ tiếng!', '小聲 là nhỏ tiếng, 大聲 là to tiếng.')])
V('w8', 'B2', ('小聲點。這幾個字，何爺爺等了整整五年。他年紀大了，突然聽到，我怕他受不了。', 'Nhỏ tiếng thôi. Mấy chữ này, ông Hà đợi tròn năm năm. Ông lớn tuổi rồi, nghe đột ngột, chú sợ ông chịu không nổi.'), [
  ('我明白您的顧慮。那要不要先鋪陳一下，再慢慢提到筆記本？', 'Cháu hiểu điều ông chủ lo. Hay mình dẫn dắt trước, rồi từ từ nhắc tới cuốn sổ?', '嗯。想得周到。', 'Ừ. Nghĩ chu đáo.'),
  ('可是瞞著他，對他不是更不公平嗎？', 'Nhưng giấu ông thì chẳng phải càng bất công với ông sao?', '沒有要瞞。只是，不能急。', 'Không định giấu. Chỉ là không được vội.', 'Ông chủ không định giấu (瞞), ông lo cho sức khỏe ông cụ. Tỏ ý đã hiểu trước rồi hãy góp ý.'),
  ('受不了就叫他別聽。', 'Chịu không nổi thì bảo ông đừng nghe.', '……你這話，太沒良心了。', '…Cháu nói vậy, thiếu lương tâm quá.', '受不了 ở đây là cơ thể chịu không nổi, không phải "chán ngấy".')])
V('w9', 'A2', ('快九點了。你今天做得不錯。你覺得呢？怎麼跟爺爺說？', 'Sắp chín giờ rồi. Hôm nay cháu làm khá lắm. Cháu thấy sao? Nói với ông thế nào?'), [
  ('我和明安一起去，慢慢跟爺爺說。', 'Cháu đi cùng Minh An, từ từ nói với ông.', '好。去吧。', 'Được. Đi đi.'),
  ('今天先不要說，下星期五再說。', 'Hôm nay khoan nói, thứ Sáu tuần sau hãy nói.', '也好。不急。', 'Cũng được. Không vội.'),
  ('我覺得我要下班了。', 'Cháu thấy cháu nên tan làm rồi.', '十點才下班。', 'Mười giờ mới tan làm.', '下班 là tan làm. Ông đang hỏi nên nói với ông Hà thế nào.')])
V('w9', 'B2', ('快九點了。你今天的表現，比我想的好。這件事，你跟明安看著辦，我相信你的判斷。', 'Sắp chín giờ rồi. Hôm nay cháu làm tốt hơn chú nghĩ. Chuyện này, cháu với Minh An liệu mà làm, chú tin phán đoán của cháu.'), [
  ('那我陪明安過去坐下，讓爺爺自己翻開筆記本。', 'Vậy cháu đưa Minh An qua ngồi, để ông tự mở cuốn sổ.', '嗯。讓他自己看，最好。', 'Ừ. Để ông tự xem là tốt nhất.'),
  ('今晚先別驚動他，等下星期五準備好了，再好好說。', 'Tối nay khoan làm ông xáo động, đợi thứ Sáu tuần sau chuẩn bị xong rồi nói cho tử tế.', '五年都等了，不差一個星期。', 'Năm năm còn đợi được, thêm một tuần cũng không sao.'),
  ('看著辦？好，我站在這裡看。', '"Nhìn mà làm"? Được, cháu đứng đây nhìn.', '……不是叫你看。是叫你決定。', '…Không phải bảo cháu nhìn. Là bảo cháu quyết.', '看著辦 = tùy tình hình mà tự quyết, không phải đứng nhìn.')])
V('eC', 'A2', ('這是小蓮寫的字啊……來，孩子，你們坐。這個杯子，給你們。', 'Đây là chữ Tiểu Liên viết… lại đây, các cháu, ngồi đi. Cái tách này, cho các cháu.'))
V('eC', 'B2', ('這一撇一捺，是小蓮的字沒錯……來，孩子，都坐下來。這個杯子空了五年，今天，總算有人用了。', 'Từng nét phẩy nét mác, đúng là chữ Tiểu Liên rồi… lại đây, các cháu, ngồi cả xuống. Cái tách này trống năm năm, hôm nay cuối cùng cũng có người dùng.'))
V('eD', 'A2', ('年輕人啊，下星期五見。這個位子，我還要坐喔。', 'Cháu à, thứ Sáu tuần sau gặp. Chỗ này, ông còn ngồi nhé.'))
V('eD', 'B2', ('時候不早了……年輕人啊，下星期五，老時間。那個位子，千萬幫爺爺留著。', 'Không còn sớm nữa… cháu à, thứ Sáu tuần sau, giờ cũ. Chỗ đó, nhất định giữ giúp ông nhé.'))
# ---------------------------------------------------------------- Một mình trông quán
V('q1', 'A2', ('九點半了。十點開門。小晴今天不來，你一個人，可以嗎？', 'Chín rưỡi rồi. Mười giờ mở cửa. Tiểu Tình hôm nay không tới, một mình cháu, được không?'), [
  ('可以，很忙的時候我再叫您。', 'Được ạ, lúc nào bận quá cháu gọi chú.', '好。有問題就說。', 'Được. Có vấn đề thì nói.'),
  ('我有一點緊張。', 'Cháu hơi hồi hộp.', '沒關係。我在後面。', 'Không sao. Chú ở phía sau.'),
  ('不可以，我今天也不來。', 'Không được, hôm nay cháu cũng không tới.', '……你已經來了。', '…Cháu tới rồi còn gì.', '不來 là không tới. Bạn đang đứng ở quán rồi.')])
V('q1', 'B2', ('九點半了，再半個小時就開門。小晴臨時請假，前面只剩你一個人，撐得住嗎？', 'Chín rưỡi rồi, nửa tiếng nữa mở cửa. Tiểu Tình xin nghỉ đột xuất, phía trước chỉ còn mình cháu, trụ nổi không?'), [
  ('應該沒問題，真的應付不來，我會馬上跟您說。', 'Chắc không sao ạ, nếu thật sự lo không xuể cháu sẽ báo chú ngay.', '嗯。別硬撐。', 'Ừ. Đừng cố quá.'),
  ('說不緊張是騙人的，但我想試試看。', 'Nói không hồi hộp là nói dối, nhưng cháu muốn thử.', '有這句話，就夠了。', 'Có câu này là đủ rồi.'),
  ('撐不住的話，我可以臨時請假嗎？', 'Trụ không nổi thì cháu xin nghỉ đột xuất được không ạ?', '……你也請假，誰來開門？', '…Cháu cũng nghỉ thì ai mở cửa?', '臨時請假 là xin nghỉ đột xuất. Ông chủ đang thiếu người mà hỏi vậy sẽ mất lòng tin.')])
V('q2', 'A2', ('我要一杯冰拿鐵，糖少一點，帶走。快一點，我十二點要開會！', 'Cho một latte đá, ít đường, mang đi. Nhanh lên, mười hai giờ tôi họp!'), [
  ('一杯冰拿鐵，糖少一點，帶走，對嗎？', 'Một latte đá, ít đường, mang đi, đúng không ạ?', '對對對，快一點。', 'Đúng đúng đúng, nhanh lên.'),
  ('好，一杯熱拿鐵，在這裡喝。', 'Vâng, một latte nóng, uống tại đây.', '不是！冰的！帶走！', 'Không! Đá! Mang đi!', '冰 là lạnh, 帶走 là mang đi. Nhắc lại từng ý để khỏi nhầm.'),
  ('您十二點要喝嗎？', 'Mười hai giờ quý khách uống ạ?', '我現在就要！十二點我要開會！', 'Tôi cần ngay bây giờ! Mười hai giờ tôi họp!', '十二點 là giờ họp. Món thì cần ngay bây giờ: 快一點.')])
V('q2', 'B2', ('一杯冰拿鐵，微糖去冰，換燕麥奶，外帶。麻煩快一點，我十二點要跟客戶開會！', 'Một latte lạnh, ít ngọt không đá, đổi sữa yến mạch, mang đi. Phiền nhanh lên, mười hai giờ tôi họp với khách hàng!'), [
  ('跟您確認一下：冰拿鐵、微糖去冰、換燕麥奶，外帶一杯。', 'Cho cháu xác nhận: latte lạnh, ít ngọt không đá, đổi sữa yến mạch, một cốc mang đi.', '沒錯，就是這樣，快！', 'Đúng, vậy đó, nhanh!'),
  ('燕麥奶賣完了，我直接幫您換成牛奶喔。', 'Sữa yến mạch hết rồi, cháu đổi luôn thành sữa bò cho quý khách nhé.', '等等，我喝牛奶會肚子痛！先問我啊！', 'Khoan, tôi uống sữa bò là đau bụng! Phải hỏi tôi trước chứ!', 'Đổi nguyên liệu phải hỏi khách trước (có người dị ứng): 可以換成……嗎？'),
  ('去冰？您要去哪裡拿冰？', '"Đi đá"? Quý khách đi đâu lấy đá ạ?', '去冰就是不要冰塊！你是新來的吧？', '"去冰" là không lấy đá viên! Cậu mới tới à?', '去冰 = bỏ đá. 去 ở đây là "loại bỏ", không phải "đi".')])
V('q3', 'A2', ('多少錢？我沒有帶錢，可以用卡嗎？', 'Bao nhiêu tiền? Tôi không mang tiền mặt, dùng thẻ được không?'), [
  ('不好意思，不能用卡，可以用手機嗎？', 'Xin lỗi quý khách, không dùng thẻ được, dùng điện thoại được không ạ?', '好，用手機。快。', 'Được, dùng điện thoại. Nhanh.'),
  ('不可以。', 'Không được.', '那要怎麼辦？快說啊。', 'Vậy làm sao? Nói nhanh đi.', 'Từ chối cụt lủn làm khách khó xử. Nói 不好意思 rồi đưa ra cách khác.'),
  ('您的卡很漂亮。', 'Thẻ của quý khách đẹp quá.', '謝謝，可是，可以用嗎？', 'Cảm ơn, nhưng dùng được không?', 'Khách hỏi 可以用卡嗎 (trả bằng thẻ được không), không hỏi thẻ đẹp hay không.')])
V('q3', 'B2', ('一共多少？我只帶了信用卡，順便開統編，公司要報帳。', 'Tổng cộng bao nhiêu? Tôi chỉ mang thẻ tín dụng, tiện ghi mã số thuế giúp, để công ty thanh toán.'), [
  ('不好意思，本店不收信用卡，不過可以用手機支付。請問統編幾號？', 'Xin lỗi, quán không nhận thẻ tín dụng, nhưng trả bằng điện thoại được ạ. Xin hỏi mã số thuế số mấy?', '好，手機付。統編我唸給你聽。', 'Được, trả bằng điện thoại. Mã số để tôi đọc cho.'),
  ('我們規定不能刷卡，您去別的地方領錢吧。', 'Quy định quán không quẹt thẻ, quý khách đi chỗ khác rút tiền đi.', '我都快遲到了，你還叫我去領錢？', 'Tôi sắp muộn rồi mà cậu còn bảo đi rút tiền?', 'Câu này đúng quy định nhưng đẩy việc cho khách. Nên đưa ra cách tiện hơn: 可以用手機支付.'),
  ('報帳？您要報警嗎？', '"Báo sổ"? Quý khách muốn báo cảnh sát ạ?', '報帳！公司還我錢的那種！', 'Là để công ty thanh toán chi phí! Kiểu tôi trả trước, công ty hoàn lại ấy!', '報帳 là nộp hóa đơn để công ty hoàn tiền. 報警 là báo cảnh sát. 統編 là mã số thuế công ty.')])
V('q4', 'A2', ('十二點多了！我等了二十分鐘！我的拿鐵呢？', 'Hơn mười hai giờ rồi! Tôi đợi hai mươi phút! Latte của tôi đâu?'), [
  ('對不起，讓您等很久，我現在就做。', 'Cháu xin lỗi để quý khách đợi lâu, cháu làm ngay đây.', '快一點！', 'Nhanh lên!'),
  ('今天人很多。', 'Hôm nay đông người.', '人很多，我就要一直等嗎？', 'Đông thì tôi cứ phải đợi mãi à?', 'Chỉ nói lý do nghe như đổ lỗi. Xin lỗi trước, rồi nói bạn sẽ làm gì.'),
  ('沒關係，您慢慢等。', 'Không sao, quý khách cứ từ từ đợi.', '慢慢等？！', 'Từ từ đợi?!', '沒關係 là lời của người bị phiền. 慢慢等 với người đang vội thì như trêu tức.')])
V('q4', 'B2', ('搞什麼啊，都十二點多了！我足足等了二十分鐘，後面的人都拿到了，我的拿鐵到底做了沒？', 'Làm cái gì vậy, hơn mười hai giờ rồi! Tôi đợi đúng hai mươi phút, người phía sau còn lấy được rồi, latte của tôi rốt cuộc làm chưa?'), [
  ('非常抱歉，是我漏了您的單，我現在第一個幫您做。', 'Cháu thành thật xin lỗi, là cháu sót đơn của quý khách, cháu làm cho quý khách đầu tiên ngay đây.', '……快點，我真的來不及了。', '…Nhanh lên, tôi muộn thật rồi.'),
  ('今天只有我一個人，您也體諒一下嘛。', 'Hôm nay có mình cháu thôi, quý khách cũng thông cảm chút chứ.', '你們人手不夠，關我什麼事？', 'Các cậu thiếu người thì liên quan gì tới tôi?', '體諒 là điều để khách tự nói. Đang có lỗi mà đòi khách thông cảm thì càng làm họ giận.'),
  ('您足足等了二十分鐘，腳會痠嗎？', 'Quý khách đợi "đủ chân" hai mươi phút, chân có mỏi không ạ?', '我的腳不重要！我的拿鐵呢？！', 'Chân tôi không quan trọng! Latte của tôi đâu?!', '足足 = tròn, đủ (nhấn mạnh lâu, nhiều), không liên quan tới chân.')])
V('q5', 'A2', ('不要了！我開會已經晚了！可以把錢還我嗎？', 'Thôi khỏi! Tôi họp muộn rồi! Trả lại tiền cho tôi được không?'), [
  ('可以，錢還您。咖啡也好了，請您喝。', 'Được ạ, cháu trả lại tiền. Cà phê cũng xong rồi, mời quý khách uống.', '……好啦，謝謝。我下次再來。', '…Thôi được, cảm ơn. Lần sau tôi lại tới.'),
  ('可以，請等一下，我拿錢給您。', 'Được ạ, chờ cháu một chút, cháu lấy tiền cho quý khách.', '好，謝了。', 'Được, cảm ơn.'),
  ('不行，錢是我的了。', 'Không được, tiền là của cháu rồi.', '什麼？叫你們老闆來！', 'Cái gì? Gọi ông chủ các cậu ra đây!', 'Lỗi do quán làm chậm mà từ chối thẳng thì khách càng giận.')])
V('q5', 'B2', ('算了算了，會都開始了，我現在喝也沒意義！直接退錢，我不要了！', 'Thôi thôi, cuộc họp bắt đầu rồi, giờ uống cũng chẳng để làm gì! Trả tiền luôn đi, tôi không lấy nữa!'), [
  ('全額退給您，另外這杯剛做好，就當作我們的一點心意。', 'Cháu hoàn lại toàn bộ, còn cốc này vừa làm xong, xem như chút lòng thành của quán.', '……算你會做人。下次別再漏單了。', '…Coi như cậu biết cư xử. Lần sau đừng sót đơn nữa.'),
  ('好的，馬上幫您退。耽誤您的時間，真的很抱歉。', 'Vâng, cháu hoàn tiền ngay. Làm mất thời gian của quý khách, cháu rất xin lỗi.', '好，我也趕時間，就這樣吧。', 'Được, tôi cũng đang vội, vậy đi.'),
  ('飲料已經做好了，照規定不能退。', 'Đồ uống làm xong rồi, theo quy định không hoàn được.', '照規定？那照規定要等二十分鐘嗎？叫你們老闆出來！', 'Theo quy định? Thế quy định phải đợi hai mươi phút à? Gọi ông chủ ra đây!', '照規定 nghe rất cứng khi lỗi thuộc về quán. Giữ khách quan trọng hơn giữ tiền một cốc.')])
V('q6', 'A2', ('您好，我姓陳。請問老闆在嗎？', 'Xin chào, tôi họ Trần. Xin hỏi ông chủ có đây không?'), [
  ('您好，您和老闆約好了嗎？', 'Xin chào, ông có hẹn với ông chủ chưa ạ?', '沒有。不過，他認識我。', 'Chưa. Nhưng ông ấy biết tôi.'),
  ('請坐，我去叫老闆。', 'Mời ông ngồi, cháu đi gọi ông chủ.', '謝謝，我在這裡等。', 'Cảm ơn, tôi chờ ở đây.'),
  ('我不姓陳。', 'Cháu không họ Trần.', '姓陳的是我。請問老闆在嗎？', 'Người họ Trần là tôi. Xin hỏi ông chủ có đây không?', '我姓陳 là ông ấy tự giới thiệu. Đáp lại: 陳先生，您好.')])
V('q6', 'B2', ('您好，敝姓陳，是神光公司的經理，這是我的名片。冒昧打擾，請問周老闆方便見個面嗎？', 'Xin chào, tôi họ Trần, trưởng phòng ở công ty Thần Quang, đây là danh thiếp của tôi. Xin lỗi đã đường đột, không biết ông chủ Chu có tiện gặp tôi một lát không?'), [
  ('陳經理您好，請問您事先約過嗎？我好跟老闆說明。', 'Chào trưởng phòng Trần, xin hỏi ông có hẹn trước không ạ? Để cháu tiện trình bày với ông chủ.', '沒有預約。您提我的名字，他就知道了。', 'Không hẹn trước. Cậu nhắc tên tôi là ông ấy biết.'),
  ('您先請坐，我去請示一下老闆。要不要來杯咖啡？', 'Mời ông ngồi trước, cháu đi xin ý kiến ông chủ. Ông dùng cà phê không ạ?', '不必客氣，我在這裡等他就好。', 'Không cần khách sáo, tôi chờ ông ấy ở đây là được.'),
  ('敝姓陳？好特別的姓喔，姓「敝」。', 'Họ "Tệ" ạ? Họ lạ ghê.', '……我姓陳。「敝」是客氣話。', '…Tôi họ Trần. "敝" là lời khiêm tốn.', '敝姓陳 = tôi họ Trần (khiêm nhường, hay dùng trong công việc). Hỏi họ người khác: 您貴姓？')])
V('q7', 'A2', ('他想買這棟房子。跟他說，我不在。', 'Ông ta muốn mua căn nhà này. Nói với ông ta, chú không có đây.'), [
  ('老闆，您自己跟他說比較好。', 'Ông chủ, chú tự nói với ông ấy thì tốt hơn.', '……你說得對。', '…Cháu nói đúng.'),
  ('我說您現在很忙，好嗎？', 'Cháu nói chú đang bận, được không ạ?', '嗯。這樣說比較好。', 'Ừ. Nói vậy tốt hơn.'),
  ('陳先生，老闆說他不在！', 'Ông Trần ơi, ông chủ nói ông ấy không có đây!', '……他現在知道我在了。', '…Giờ thì ông ta biết chú ở đây rồi.', '"Ông chủ nói ông ấy không có đây" là tự lộ. Cách khéo: 老闆現在很忙.')])
V('q7', 'B2', ('又是他。他們公司看上這棟房子，三天兩頭來勸我搬。你去打發他，就說我不在。', 'Lại là ông ta. Công ty họ nhắm căn nhà này, cứ vài ba hôm lại tới khuyên chú dọn đi. Cháu ra tiễn khéo ông ta, cứ nói chú không có đây.'), [
  ('老闆，躲得過今天，躲不過下次，不如當面說清楚。', 'Ông chủ, tránh được hôm nay không tránh được lần sau, chi bằng nói rõ trước mặt.', '……你說得對。躲，不是辦法。', '…Cháu nói đúng. Trốn không phải là cách.'),
  ('說謊不太好，我說您不方便見客，請他留話，可以嗎？', 'Nói dối không hay lắm, cháu nói chú không tiện tiếp khách, mời ông ấy để lại lời nhắn, được không ạ?', '嗯。這樣，不失禮。', 'Ừ. Như vậy không thất lễ.'),
  ('陳經理，老闆叫我打發你走！', 'Trưởng phòng Trần, ông chủ bảo cháu đuổi ông đi!', '……這種話，不能照實說。', '…Lời kiểu đó không được nói y nguyên.', '打發 là tiễn cho xong chuyện, nói thẳng trước mặt thì rất mất lòng. Cách khéo: 老闆現在不方便見客.')])
V('q8', 'A2', ('請跟老闆說，這個月要決定。沒有決定的話，下個月房租會貴一點。', 'Nhờ cậu nói với ông chủ, trong tháng này phải quyết định. Nếu không quyết, tháng sau tiền nhà sẽ đắt hơn một chút.'), [
  ('好，這個月要決定，沒決定的話，房租會貴一點，對嗎？', 'Vâng, tháng này phải quyết, không quyết thì tiền nhà đắt hơn, đúng không ạ?', '對。謝謝你。', 'Đúng. Cảm ơn cậu.'),
  ('好，下個月房租會貴一點。', 'Vâng, tháng sau tiền nhà sẽ đắt hơn.', '不一定。沒有決定，才會貴。', 'Chưa chắc. Không quyết định thì mới đắt.', '……的話 = nếu. Bỏ mất điều kiện là đổi hẳn nghĩa lời nhắn.'),
  ('好，我決定買。', 'Vâng, cháu quyết định mua.', '不是你決定。請跟老闆說。', 'Không phải cậu quyết. Xin nói với ông chủ.', '請跟老闆說 = nhờ nói lại với ông chủ. Bạn chỉ chuyển lời.')])
V('q8', 'B2', ('那就請您代為轉達：月底以前若是沒有答覆，我們就當作他放棄續約，屆時房租也會比照市價調整。', 'Vậy nhờ cậu chuyển lời: nếu trước cuối tháng không có câu trả lời, chúng tôi xem như ông ấy bỏ quyền gia hạn, khi đó tiền thuê cũng sẽ chỉnh theo giá thị trường.'), [
  ('我重複一次：月底前沒答覆，就視同放棄續約，房租也會照市價調整。', 'Cháu nhắc lại: trước cuối tháng không trả lời thì xem như bỏ gia hạn, tiền thuê cũng chỉnh theo giá thị trường.', '完全正確。那就有勞您了。', 'Hoàn toàn chính xác. Vậy phiền cậu nhé.'),
  ('好，我會告訴老闆，月底一定要搬走。', 'Vâng, cháu sẽ nói ông chủ cuối tháng nhất định phải dọn đi.', '不。我說的是「沒有答覆」的話。請務必轉達清楚。', 'Không. Ý tôi là "nếu không trả lời". Xin nhất định chuyển lời cho rõ.', '若是……就…… = nếu… thì…. Chuyển lời mà bỏ điều kiện thì thành tin khác hẳn.'),
  ('市價是哪一家超市的價錢？', '"Thị giá" là giá của siêu thị nào ạ?', '……是一般市場的行情，不是超市。', '…Là mặt bằng giá trên thị trường, không phải siêu thị.', '市價 = giá thị trường, 比照 = tính theo. Không phải giá siêu thị (超市).')])
V('q9', 'A2', ('這家店十五年了。店沒有了，何爺爺星期五要去哪裡？', 'Quán này mười lăm năm rồi. Quán không còn, thứ Sáu ông Hà biết đi đâu?'), [
  ('很多客人喜歡這裡，我們請他們幫忙吧。', 'Nhiều khách thích chỗ này, mình nhờ họ giúp đi ạ.', '客人？……我沒想過。', 'Khách? …Chú chưa nghĩ tới.'),
  ('不要擔心，我們一起想。', 'Chú đừng lo, mình cùng nghĩ cách.', '……好。', '…Được.'),
  ('您可以去別的地方開店。', 'Chú mở quán ở chỗ khác cũng được mà.', '……那，就不是這家店了。', '…Thế thì không còn là quán này nữa.', 'Khi ai đang buồn, đưa giải pháp nhanh quá nghe thiếu đồng cảm. Nói 不要擔心 trước.')])
V('q9', 'B2', ('十五年了，每一張桌子都是我親手釘的。店要是收了，何爺爺星期五，還有哪裡可以去？', 'Mười lăm năm rồi, từng cái bàn đều do tay chú đóng. Quán mà dẹp, thứ Sáu ông Hà còn chỗ nào để đi?'), [
  ('捨不得這裡的不只您一個，何不讓客人也一起出點力？', 'Người không nỡ xa nơi này đâu chỉ có chú, sao không để khách cùng góp sức?', '一起出力……我一直以為，這是我一個人的事。', 'Cùng góp sức… chú cứ tưởng đây là chuyện của riêng mình.'),
  ('我聽了也很難過。離月底還有時間，我們一定想得出辦法。', 'Cháu nghe cũng buồn lắm. Còn thời gian mới tới cuối tháng, mình nhất định nghĩ ra cách.', '……嗯。謝謝你這麼說。', '…Ừ. Cảm ơn cháu nói vậy.'),
  ('往好處想，您終於可以退休了。', 'Nghĩ tích cực thì cuối cùng chú cũng được nghỉ hưu.', '……我還沒想退休。', '…Chú chưa muốn nghỉ hưu.', '往好處想 dùng để an ủi, nhưng ở đây như coi nhẹ điều ông quý nhất. Đồng cảm trước đã.')])
V('q10', 'A2', ('欸，陳先生又來了喔？我的朋友阿寶在他的公司上班耶！', 'Ê, ông Trần lại tới hả? Bạn mình A Bảo làm ở công ty ông ấy đó!'), [
  ('真的？我們可以跟他見面嗎？', 'Thật á? Mình gặp anh ấy được không?', '可以啊！他人很好！', 'Được chứ! Anh ấy tốt lắm!'),
  ('他知道我們的店嗎？', 'Anh ấy biết quán mình không?', '知道啊！他來喝過咖啡耶。', 'Biết chứ! Anh ấy từng tới uống cà phê mà.'),
  ('阿寶多少錢？', 'A Bảo bao nhiêu tiền?', '哈哈哈，他是人，不是東西啦！', 'Ha ha ha, anh ấy là người, không phải đồ vật!', '阿 + tên là cách gọi thân mật tên người: A Bảo, A Hải.')])
V('q10', 'B2', ('欸欸，聽說那個陳經理又來施壓了？超巧的，我朋友阿寶剛好在他底下做事，而且他自己也很掙扎耶！', 'Ê ê, nghe nói ông trưởng phòng Trần đó lại tới gây sức ép hả? Trùng hợp ghê, bạn mình A Bảo làm dưới quyền ông ấy, mà chính anh ấy cũng đang giằng xé đó!'), [
  ('那能不能請妳牽個線，約他出來坐坐，聽聽他的想法？', 'Vậy nhờ bạn làm cầu nối, hẹn anh ấy ra ngồi chút, nghe anh ấy nghĩ gì được không?', '包在我身上！我現在就傳訊息給他！', 'Cứ để mình lo! Mình nhắn anh ấy ngay!'),
  ('他掙扎什麼？難道他也不贊成收掉這家店？', 'Anh ấy giằng xé chuyện gì? Lẽ nào anh ấy cũng không tán thành dẹp quán?', '對啊！他說每次寫報告，都想到何爺爺的空杯子……', 'Đúng rồi! Anh ấy bảo mỗi lần viết báo cáo lại nhớ tới cái tách trống của ông Hà…'),
  ('他在陳經理底下？底下是地下室嗎？', 'Anh ấy ở "bên dưới" trưởng phòng Trần? Dưới tầng hầm à?', '哈哈哈，是當他的部下啦！', 'Ha ha ha, là làm cấp dưới của ông ấy đó!', '在……底下做事 = làm việc dưới quyền ai, không phải ở tầng dưới.')])
V('q11', 'A2', ('快十點了。今天，謝謝你。明天，我們先做什麼？', 'Sắp mười giờ rồi. Hôm nay, cảm ơn cháu. Ngày mai, mình làm gì trước?'), [
  ('我寫一封信給客人看。', 'Cháu viết một lá thư cho khách xem.', '寫信……好。你寫。', 'Viết thư… được. Cháu viết đi.'),
  ('先打電話給房東吧。', 'Gọi điện cho chủ nhà trước đi ạ.', '房東……嗯。也該打了。', 'Chủ nhà… ừ. Cũng nên gọi rồi.'),
  ('先睡覺。', 'Ngủ trước.', '……也對。睡覺以前，再想一想。', '…Cũng phải. Trước khi ngủ, nghĩ thêm chút.', 'Đùa thì được, nhưng ông chủ đang hỏi thật. Trả lời bằng 先…… và một việc cụ thể.')])
V('q11', 'B2', ('快打烊了，今天多虧有你。既然決定要撐下去，你認為，該從哪裡著手？', 'Sắp đóng cửa rồi, hôm nay may có cháu. Đã quyết trụ lại, theo cháu nên bắt tay từ đâu?'), [
  ('先寫一封公開信貼在門口，讓街坊知道我們的處境。', 'Trước hết viết một bức thư ngỏ dán trước cửa, để hàng xóm biết hoàn cảnh của mình.', '公開信……你文筆好，你來。', 'Thư ngỏ… cháu viết hay, cháu làm đi.'),
  ('先找房東談，畢竟房子賣不賣，最後還是他說了算。', 'Tìm chủ nhà nói chuyện trước, dù sao nhà bán hay không cuối cùng vẫn do ông ấy quyết.', '有道理。跟他，也好久沒坐下來聊了。', 'Có lý. Với ông ấy, cũng lâu rồi chưa ngồi nói chuyện.'),
  ('從左手開始好了，我是左撇子。', 'Bắt đầu từ tay trái đi, cháu thuận tay trái.', '……著手，不是這個意思。', '…"著手" không phải nghĩa đó.', '著手 = bắt tay vào làm. 從哪裡著手 hỏi việc nào làm trước.')])
V('eG', 'A2', ('「請幫幫我們的咖啡館」……嗯。你寫得很好。', '"Xin hãy giúp quán cà phê của chúng tôi"… ừ. Cháu viết hay lắm.'))
V('eG', 'B2', ('「一家店能留多久，要看有多少人記得它」……嗯。就貼在門口，最顯眼的地方。', '"Một quán ở lại được bao lâu, tùy có bao nhiêu người nhớ tới nó"… ừ. Dán ngay cửa, chỗ dễ thấy nhất.'))
V('eH', 'A2', ('好。明天我打電話給房東。你和我一起去。', 'Được. Mai chú gọi cho chủ nhà. Cháu đi cùng chú.'))
V('eH', 'B2', ('好。明天一早，我就打電話約房東。到時候，你陪我走一趟。', 'Được. Sáng sớm mai chú gọi hẹn chủ nhà. Lúc đó, cháu đi với chú một chuyến.'))
# ---------------------------------------------------------------- Chủ nhà là ai
V('u1', 'A2', ('我找到了。房東……姓林。', 'Chú tìm thấy rồi. Chủ nhà… họ Lâm.'), [
  ('姓林？是林阿姨嗎？', 'Họ Lâm? Là cô Lâm ạ?', '……就是她。', '…Chính là cô ấy.'),
  ('那我們今天就去找她。', 'Vậy hôm nay mình tới gặp cô ấy luôn ạ.', '嗯。帶水果去。', 'Ừ. Mang hoa quả theo.'),
  ('姓林的人很多，不要找了。', 'Người họ Lâm nhiều lắm, đừng tìm nữa ạ.', '不找？這是我的店。', 'Không tìm? Đây là quán của chú.', '不要找了 là buông xuôi. Khi người khác đang lo, hãy đưa ra việc có thể làm.')])
V('u1', 'B2', ('翻了一整晚，合約總算找到了。這麼多年，租金都是匯款，我竟然沒留意，房東……姓林。', 'Lục cả đêm, cuối cùng cũng thấy hợp đồng. Bao năm nay tiền thuê toàn chuyển khoản, vậy mà chú không để ý, chủ nhà… họ Lâm.'), [
  ('姓林，又有房子在這條街上……該不會就是林阿姨吧？', 'Họ Lâm, lại có nhà trên phố này… không lẽ chính là cô Lâm?', '……就是她。繞了一大圈，原來是熟人。', '…Chính là cô ấy. Đi một vòng lớn, hóa ra người quen.'),
  ('既然知道是誰了，事不宜遲，今天就登門拜訪吧。', 'Đã biết là ai rồi thì không nên chậm trễ, hôm nay tới nhà thăm luôn đi ạ.', '嗯。別空手去，帶點水果。', 'Ừ. Đừng đi tay không, mang ít hoa quả.'),
  ('十五年都沒發現，現在知道也太遲了。', 'Mười lăm năm không nhận ra, giờ biết cũng quá muộn.', '太遲？店還開著，就不遲。', 'Quá muộn? Quán còn mở thì chưa muộn.', '太遲了 dập tắt hy vọng. Câu hợp lúc này là 事不宜遲: việc không nên chậm trễ.')])
V('u2', 'A2', ('哎唷，周老闆！阿海！你們怎麼來了？快進來坐！', 'Ối dào, ông chủ Chu! A Hải! Sao lại tới đây? Vào ngồi mau!'), [
  ('阿姨好，這是給您的水果。', 'Chào cô, đây là hoa quả biếu cô ạ.', '哎唷，不用帶東西啦！謝謝喔！', 'Ối dào, không cần mang gì đâu! Cảm ơn nhé!'),
  ('阿姨，不要賣房子。', 'Cô ơi, đừng bán nhà.', '哎唷，先喝茶啦！', 'Ối dào, uống trà trước đã!', 'Vào thẳng việc lớn thì hơi vội. Người lớn tuổi thường hỏi thăm, uống trà rồi mới bàn việc.'),
  ('我們坐車來的。', 'Bọn cháu đi xe tới.', '哎唷，這麼近，你們坐車喔？', 'Ối dào, gần thế này mà đi xe à?', '你們怎麼來了 là câu đón khách ngạc nhiên vui vẻ, không hỏi đi bằng gì.')])
V('u2', 'B2', ('哎唷喂，周老闆，稀客稀客！阿海也來了！今天是吹什麼風啊？別站在門口，快進來喝杯茶！', 'Ôi chao, ông chủ Chu, khách quý khách quý! A Hải cũng tới! Hôm nay gió nào thổi vậy? Đừng đứng ở cửa, vào uống chén trà mau!'), [
  ('一點小意思，不成敬意，請阿姨笑納。', 'Chút quà mọn, không đáng là bao, mong cô nhận cho.', '哎唷，都是老鄰居了，還這麼多禮！', 'Ối dào, hàng xóm lâu năm cả mà còn khách sáo thế!'),
  ('不瞞您說，我們是為了房子的事來的。', 'Không giấu gì cô, bọn cháu tới vì chuyện căn nhà.', '哎唷，椅子都還沒坐熱，就要談正事啦？', 'Ối dào, ghế ngồi chưa ấm đã bàn chính sự rồi à?', 'Câu này lịch sự nhưng hơi sớm. Nên hỏi thăm, nhận chén trà rồi hãy vào chuyện.'),
  ('稀客？我們不是西方人啊。', '"Hi khách"? Bọn cháu đâu phải người phương Tây.', '哎唷，稀客是「很少來的客人」啦！', 'Ối dào, "稀客" là khách hiếm khi tới!', '稀客 = khách quý lâu ngày mới tới. 稀 (hiếm) đọc giống 西 (tây) nhưng khác nghĩa.')])
V('u3', 'A2', ('阿姨跟你們說，那棟房子很舊了，下雨的時候，水會進來。修房子很貴啊。', 'Cô nói này, căn nhà đó cũ lắm rồi, lúc mưa nước vào nhà. Sửa nhà đắt lắm.'), [
  ('所以您才想賣房子，對嗎？', 'Vì vậy cô mới muốn bán nhà, đúng không ạ?', '對啊！那是我爸爸的房子，我也不想賣啊。', 'Đúng rồi! Đó là nhà của bố cô, cô cũng đâu muốn bán.'),
  ('要多少錢呢？', 'Cần bao nhiêu tiền ạ?', '三十萬啊！阿姨沒有那麼多錢啦。', 'Ba trăm nghìn! Cô đâu có nhiều tiền thế.'),
  ('水會進來？可以洗澡啊。', 'Nước vào nhà? Tắm được mà.', '哎唷，阿姨是說真的啦！', 'Ối dào, cô nói thật đấy!', 'Người ta đang kể khó khăn thì đừng đùa. Nói 真辛苦 hoặc 要多少錢呢？')])
V('u3', 'B2', ('不是阿姨狠心啦，那棟房子屋齡四十幾年了，屋頂漏水漏得一塌糊塗，光修理費就把阿姨嚇死了。', 'Không phải cô nhẫn tâm đâu, căn nhà đó hơn bốn mươi năm tuổi rồi, mái dột tơi tả, riêng tiền sửa đã làm cô sợ chết khiếp.'), [
  ('原來您不是不念舊，而是修理費實在負擔不起。', 'Hóa ra không phải cô không trọng tình cũ, mà là tiền sửa thật sự kham không nổi.', '你最懂阿姨了！那是我爸爸留下來的，誰捨得賣啊？', 'Cháu hiểu cô nhất! Đó là nhà bố cô để lại, ai mà nỡ bán?'),
  ('方便請教一下，師傅估價大概是多少嗎？', 'Cho cháu hỏi, thợ báo giá khoảng bao nhiêu ạ?', '三十萬！還不包括油漆，你說嚇不嚇人？', 'Ba trăm nghìn! Còn chưa tính sơn, cháu nói xem có đáng sợ không?'),
  ('四十幾年？那房子比我爸還老，該拆了。', 'Hơn bốn mươi năm? Nhà đó còn già hơn bố cháu, nên phá rồi.', '哎唷，照你這樣說，阿姨也該拆了喔？', 'Ối dào, nói như cháu thì cô cũng nên bị phá à?', '拆 là phá dỡ. Đó là kỷ vật của bố cô, nói vậy vừa mất lòng vừa ngược với việc bạn tới xin.')])
V('u4', 'A2', ('陳經理說，這個月賣給他，就多給我五十萬。你說，阿姨怎麼辦？', 'Trưởng phòng Trần nói, bán cho ông ấy trong tháng này thì trả thêm năm trăm nghìn. Cháu nói xem, cô làm sao đây?'), [
  ('我們幫您修房子，您等我們一下，好嗎？', 'Bọn cháu giúp cô sửa nhà, cô chờ bọn cháu một chút nhé?', '你們幫阿姨修？……讓阿姨想一想。', 'Các cháu sửa giúp cô? …Để cô nghĩ xem.'),
  ('請您先不要決定，給我們五天，好嗎？', 'Cô khoan quyết định, cho bọn cháu năm ngày nhé?', '好啦好啦，五天可以啦。', 'Được rồi được rồi, năm ngày thì được.'),
  ('五十萬很多，您快賣！', 'Năm trăm nghìn nhiều lắm, cô bán mau!', '咦？你不是來幫周老闆的嗎？', 'Ơ? Cháu không phải tới giúp ông chủ Chu à?', '快賣 là giục bán. Bạn tới để xin cô chờ: 先不要決定.')])
V('u4', 'B2', ('那個陳經理開口就說，月底以前簽字，再加碼五十萬。阿姨這幾天翻來覆去，睡都睡不好，你說該怎麼辦才好？', 'Cậu trưởng phòng Trần đó mở miệng là bảo, ký trước cuối tháng thì thêm năm trăm nghìn. Mấy hôm nay cô trằn trọc, ngủ cũng không yên, cháu nói xem phải làm sao?'), [
  ('如果修屋頂的錢由我們想辦法籌，您願不願意再緩一緩？', 'Nếu tiền sửa mái để bọn cháu tìm cách gom, cô có chịu hoãn lại chút không ạ?', '你們要幫阿姨籌錢？哎唷……你們這些孩子喔。', 'Các cháu gom tiền giúp cô? Ối dào… mấy đứa này.'),
  ('字一簽就回不了頭了，請您至少等到這個星期五。', 'Ký rồi là không quay lại được, xin cô ít nhất đợi tới thứ Sáu này.', '說得也是……好啦，阿姨就等到星期五。', 'Nói cũng phải… thôi được, cô đợi tới thứ Sáu.'),
  ('加碼五十萬？換成是我，早就簽了。', 'Thêm năm trăm nghìn? Là cháu thì ký từ lâu rồi.', '咦？你到底是哪一邊的啊？', 'Ơ? Rốt cuộc cháu ở phe nào vậy?', '換成是我 = nếu là tôi. Câu này xúi cô ký, ngược hẳn với việc bạn tới để xin.')])
V('u5', 'A2', ('你好，我是阿寶，小晴的朋友。現在可以跟你說話嗎？', 'Chào bạn, mình là A Bảo, bạn của Tiểu Tình. Giờ nói chuyện với bạn được không?'), [
  ('可以，謝謝你幫忙。', 'Được, cảm ơn bạn giúp đỡ.', '不會。你們的咖啡很好喝。', 'Có gì đâu. Cà phê quán bạn ngon lắm.'),
  ('你們公司不好！', 'Công ty các bạn không tốt!', '對不起。其實，我也想幫你們。', 'Xin lỗi. Thật ra mình cũng muốn giúp các bạn.', 'Bạn ấy tới để giúp. Trách ngay câu đầu thì khó hợp tác, cảm ơn trước đã.'),
  ('不可以，我不認識你。', 'Không được, mình không biết bạn.', '呃，我是小晴的朋友……她沒有跟你說嗎？', 'Ờ, mình là bạn của Tiểu Tình… cô ấy chưa nói với bạn à?', 'Bạn ấy vừa giới thiệu là 小晴的朋友, và bạn đang cần giúp. Hãy đáp 可以.')])
V('u5', 'B2', ('您好，冒昧傳訊息給您。我是阿寶，在神光公司上班，是小晴介紹的。不好意思，請問現在方便聊幾句嗎？', 'Chào bạn, mạo muội nhắn tin cho bạn. Mình là A Bảo, làm ở công ty Thần Quang, Tiểu Tình giới thiệu. Xin lỗi, giờ có tiện nói vài câu không?'), [
  ('方便。你在那邊上班，還願意幫我們，真的很感謝。', 'Tiện. Bạn làm bên đó mà vẫn chịu giúp bọn mình, thật sự cảm ơn.', '老實說，我也猶豫過。但那杯咖啡，我忘不了。', 'Nói thật, mình cũng từng do dự. Nhưng cốc cà phê đó, mình không quên được.'),
  ('神光公司？你該不會是來打聽消息的吧？', 'Công ty Thần Quang? Không phải bạn tới dò tin đấy chứ?', '我能理解您的懷疑。其實，我是想找別的辦法。', 'Mình hiểu bạn nghi ngờ. Thật ra, mình muốn tìm cách khác.', 'Nghi ngờ cũng dễ hiểu, nhưng hỏi thẳng vậy làm người có ý tốt chùn lại. Cảm ơn trước rồi hãy hỏi.'),
  ('冒昧？我不認識姓冒的人。', '"Mạo muội"? Mình không quen ai họ Mạo.', '呃，「冒昧」是我怕打擾您的意思……', 'Ờ, "mạo muội" là ý mình sợ làm phiền bạn…', '冒昧 = mạo muội, lời mở đầu khi bất ngờ liên lạc với người chưa quen.')])
V('u6', 'A2', ('我們的老闆還沒決定。如果很多人都喜歡這家店，也許他會聽。', 'Sếp mình vẫn chưa quyết. Nếu rất nhiều người thích quán này, có lẽ ông ấy sẽ nghe.'), [
  ('那我們要怎麼做呢？', 'Vậy bọn mình phải làm thế nào?', '可以請大家寫名字，或是一起來店裡。', 'Có thể nhờ mọi người ghi tên, hoặc cùng tới quán.'),
  ('我們可以請客人寫他們的故事。', 'Bọn mình có thể nhờ khách viết câu chuyện của họ.', '這個很好。大家都喜歡聽故事。', 'Cái này hay. Ai cũng thích nghe chuyện.'),
  ('你去跟他吵架！', 'Bạn đi cãi nhau với ông ấy đi!', '呃……我會沒有工作。', 'Ờ… mình sẽ mất việc.', '吵架 là cãi nhau. Muốn nhờ nói giúp thì dùng 跟他說說看.')])
V('u6', 'B2', ('老實說，總經理那邊還沒有定案。只要能證明這家店對這一帶的居民不可或缺，說不定還有轉圜的餘地。', 'Nói thật, bên tổng giám đốc vẫn chưa chốt. Chỉ cần chứng minh quán này không thể thiếu với cư dân quanh đây, biết đâu vẫn còn đường xoay chuyển.'), [
  ('具體來說，他比較看重哪一類的證明？', 'Cụ thể thì ông ấy coi trọng loại bằng chứng nào hơn?', '連署和媒體報導都有用，但最好讓他親自來一趟。', 'Chữ ký và báo chí đều có ích, nhưng tốt nhất là để ông ấy tự tới một lần.'),
  ('與其給他看數字，不如讓他聽聽客人的故事。', 'Thay vì cho ông ấy xem con số, chi bằng để ông ấy nghe chuyện của khách.', '說得好。數字會忘，故事不會。', 'Nói hay lắm. Con số thì quên, câu chuyện thì không.'),
  ('既然還沒定案，那就不用擔心了。', 'Đã chưa chốt thì không cần lo nữa.', '呃，不好意思，月底就要定了，還是得快一點。', 'Ờ, xin lỗi, cuối tháng là chốt rồi, vẫn phải nhanh lên.', '還沒定案 nghĩa là còn cơ hội, không phải đã an toàn. Nên hỏi tiếp cần làm gì.')])
V('u7', 'A2', ('欸，我想到了！星期五晚上，請大家都來店裡，好不好？', 'Ê, mình nghĩ ra rồi! Tối thứ Sáu, mời mọi người tới quán, được không?'), [
  ('好！請大家帶舊照片來。', 'Được! Mời mọi người mang ảnh cũ tới.', '哇，舊照片超棒的耶！', 'Oa, ảnh cũ thì tuyệt quá!'),
  ('很好，可是只有四天，時間夠嗎？', 'Hay đó, nhưng chỉ có bốn ngày, đủ thời gian không?', '夠夠夠！我今天就開始！', 'Đủ đủ đủ! Hôm nay mình bắt đầu luôn!'),
  ('星期五晚上我想睡覺。', 'Tối thứ Sáu mình muốn ngủ.', '蛤～？不要這樣啦！', 'Hả~? Đừng vậy mà!', 'Câu này dập tắt ý tưởng của bạn. Nếu lo thì nêu cái lo cụ thể: 時間夠嗎？')])
V('u7', 'B2', ('欸欸，我靈感來了！乾脆星期五晚上辦一場「月河之夜」，請老客人輪流上台講故事，超有畫面的吧！', 'Ê ê, mình có cảm hứng rồi! Hay tối thứ Sáu tổ chức luôn "Đêm Nguyệt Hà", mời khách quen lần lượt lên kể chuyện, nghĩ thôi đã thấy cảnh rồi!'), [
  ('這點子太讚了，再布置一面老照片牆，氣氛一定更好。', 'Ý này quá đỉnh, dựng thêm một bức tường ảnh cũ thì không khí còn hay hơn.', '老照片牆！我起雞皮疙瘩了！海報交給我！', 'Tường ảnh cũ! Mình nổi da gà rồi! Áp phích để mình!'),
  ('構想很好，只是剩下四天，人手跟經費夠嗎？', 'Ý tưởng hay đấy, chỉ là còn có bốn ngày, có đủ người và kinh phí không?', '時間是有點趕，可是大家一起拚，一定行！', 'Thời gian hơi gấp, nhưng cùng cố thì nhất định được!'),
  ('月河之夜？聽起來會虧錢。', 'Đêm Nguyệt Hà? Nghe như sẽ lỗ vốn.', '蛤～？又不是為了賺錢才辦的！', 'Hả~? Có phải tổ chức để kiếm tiền đâu!', '虧錢 là lỗ vốn. Lo tiền thì hỏi cụ thể 經費夠嗎？, đừng phán luôn kết quả.')])
V('u8', 'A2', ('請很多人來？……我不會說話。', 'Mời nhiều người tới? …Chú không biết ăn nói.'), [
  ('您做咖啡就好，我們來說。', 'Chú chỉ cần pha cà phê, để bọn cháu nói.', '……這個，我會。', '…Cái đó thì chú biết.'),
  ('沒關係，大家都喜歡您的咖啡。', 'Không sao đâu, ai cũng thích cà phê của chú.', '……少來。', '…Thôi đi.'),
  ('對，您說話不好聽。', 'Đúng, chú nói chuyện khó nghe.', '……你明天早一點來，洗廁所。', '…Mai cháu tới sớm, cọ nhà vệ sinh.', '我不會說話 là lời khiêm tốn, nên đáp để người ta yên tâm, đừng gật theo.')])
V('u8', 'B2', ('辦活動？要我站在一堆人面前講話？……我這個人，嘴巴笨，你們饒了我吧。', 'Tổ chức sự kiện? Bắt chú đứng nói trước cả đám người? …Chú vụng miệng lắm, các cháu tha cho chú đi.'), [
  ('您負責泡咖啡，主持的事交給我們，各做各的拿手活。', 'Chú lo pha cà phê, việc dẫn chương trình để bọn cháu, ai làm việc nấy giỏi.', '……泡咖啡，倒是難不倒我。', '…Pha cà phê thì không làm khó được chú.'),
  ('您十五年來泡的每一杯，比什麼話都有說服力。', 'Từng cốc chú pha suốt mười lăm năm nay thuyết phục hơn mọi lời nói.', '……少灌我迷湯。', '…Bớt nịnh chú đi.'),
  ('嘴巴笨沒關係，臉不要那麼兇就好。', 'Vụng miệng không sao, mặt đừng dữ vậy là được.', '……我天生就長這樣。', '…Trời sinh mặt chú thế.', '嘴巴笨 là lời tự nhận khiêm tốn. Chê thêm vẻ mặt thì chỉ làm ông chủ ngại hơn.')])
V('u9', 'A2', ('星期五有很多人來喔？哎唷，好熱鬧。阿姨可以做什麼？', 'Thứ Sáu nhiều người tới hả? Ối dào, vui quá. Cô làm được gì nào?'), [
  ('請您來坐坐，聽大家說話。', 'Mời cô tới ngồi, nghe mọi người nói chuyện ạ.', '好啊，阿姨最喜歡聽故事了。', 'Được chứ, cô thích nghe chuyện nhất.'),
  ('您的湯很好喝，可以請您做湯嗎？', 'Canh của cô ngon lắm, nhờ cô nấu canh được không ạ?', '做湯？可以啊！你們要幾碗？', 'Nấu canh? Được chứ! Các cháu cần mấy bát?'),
  ('您在家看電視就好。', 'Cô ở nhà xem tivi là được.', '哎唷，你覺得阿姨老了喔？', 'Ối dào, cháu thấy cô già rồi à?', '……就好 ở đây nghe như gạt cô ra. Muốn mời thì nói 請您來…….')])
V('u9', 'B2', ('辦活動喔？哎唷，這條街好久沒這麼熱鬧了。阿姨雖然年紀一大把，手腳還俐落得很，有什麼要阿姨幫忙的？', 'Tổ chức sự kiện à? Ối dào, phố này lâu lắm chưa vui thế. Cô tuy có tuổi nhưng tay chân còn nhanh nhẹn lắm, cần cô giúp gì nào?'), [
  ('您什麼都不用做，只要到場聽聽大家的心聲，就是最大的支持。', 'Cô không cần làm gì, chỉ cần tới nghe nỗi lòng mọi người là ủng hộ lớn nhất rồi ạ.', '心聲喔……聽起來，你是有話要跟阿姨說吧。', 'Nỗi lòng à… nghe như cháu có điều muốn nói với cô nhỉ.'),
  ('整條街都知道您的湯是一絕，不曉得能不能麻煩您煮一鍋？', 'Cả phố đều biết canh của cô là nhất, không biết nhờ cô nấu một nồi được không ạ?', '哎唷，嘴巴這麼甜，不煮都不行了！', 'Ối dào, miệng ngọt thế, không nấu không được!'),
  ('您年紀大了，還是別添麻煩比較好。', 'Cô lớn tuổi rồi, tốt nhất đừng gây thêm phiền.', '哎唷，嫌阿姨礙手礙腳喔？', 'Ối dào, chê cô vướng chân vướng tay à?', '添麻煩 là gây thêm phiền. Cô đang muốn góp sức, nói vậy rất tổn thương.')])
V('eO', 'A2', ('好啦，阿姨去聽聽看。房子的事，星期五以後再說啦。', 'Được rồi, cô đi nghe thử. Chuyện nhà, để sau thứ Sáu hãy nói.'))
V('eO', 'B2', ('好啦好啦，阿姨就去捧個場。至於簽約的事嘛……等聽完你們怎麼說，再決定也不遲。', 'Được rồi được rồi, cô tới ủng hộ một chuyến. Còn chuyện ký tá… nghe các cháu nói xong rồi quyết cũng chưa muộn.'))
V('eP', 'A2', ('做湯喔？哎唷，阿姨最會了啦！做很多很多，夠不夠？', 'Nấu canh à? Ối dào, cô giỏi nhất đấy! Nấu thật nhiều thật nhiều, đủ không?'))
V('eP', 'B2', ('煮湯喔？哎唷，你們算是找對人了！阿姨把壓箱底的那個大鍋子搬出來，保證每個人喝到飽！', 'Nấu canh à? Ối dào, các cháu tìm đúng người rồi! Cô lôi cái nồi to cất đáy rương ra, bảo đảm ai cũng uống no!'))
# ---------------------------------------------------------------- Đêm Nguyệt Hà
V('v1', 'A2', ('怎麼辦！燈還沒好，杯子也不夠，七點就要開始了耶！', 'Làm sao đây! Đèn chưa xong, tách cũng không đủ, bảy giờ là bắt đầu rồi!'), [
  ('不要怕，我做燈，你去買杯子。', 'Đừng sợ, mình lo đèn, bạn đi mua tách.', '好！哇，你今天超棒的！', 'Được! Oa, hôm nay bạn đỉnh ghê!'),
  ('我們一件一件做。', 'Mình làm từng việc một.', '對喔！一件一件……好，先做燈！', 'Phải ha! Từng việc một… được, đèn trước!'),
  ('那今天不要做了。', 'Vậy hôm nay thôi đừng làm nữa.', '蛤？！大家都要來了耶！', 'Hả?! Mọi người sắp tới cả rồi mà!', 'Bạn ấy cần người chia việc, không phải bỏ cuộc. Nói 不要怕 rồi chia việc.')])
V('v1', 'B2', ('完蛋了完蛋了！燈串打結，杯子少了二十個，投影機又沒反應，離開場只剩兩個多小時耶！', 'Xong đời rồi xong đời rồi! Dây đèn rối, tách thiếu hai mươi cái, máy chiếu không chạy, còn hơn hai tiếng nữa là mở màn rồi!'), [
  ('先深呼吸。燈串我來解，杯子去麵店借，投影機最後再弄。', 'Hít sâu trước đã. Dây đèn mình gỡ, tách sang quán mì mượn, máy chiếu để sau cùng.', '呼……好！你這樣一講，我突然不慌了耶！', 'Phù… được! Bạn nói vậy, tự nhiên mình hết hoảng!'),
  ('我們排個優先順序，沒做也不會怎樣的，就先放掉。', 'Mình xếp thứ tự ưu tiên, việc nào không làm cũng không sao thì bỏ trước.', '對喔，投影機沒有也沒差！那就只剩兩件事了嘛！', 'Phải ha, không có máy chiếu cũng chẳng sao! Vậy chỉ còn hai việc thôi!'),
  ('早就叫你提前準備，你都不聽。', 'Đã bảo bạn chuẩn bị sớm rồi mà không nghe.', '嗚……現在說這個有什麼用啦！', 'Hu… giờ nói cái đó ích gì chứ!', 'Trách móc lúc gấp không giúp được gì. Chia việc trước, rút kinh nghiệm sau.')])
V('v2', 'A2', ('您好，外送！林阿姨的湯，很燙喔，小心！', 'Xin chào, giao hàng! Canh của cô Lâm, nóng lắm nhé, cẩn thận!'), [
  ('謝謝！請放在這裡，喝杯水吧。', 'Cảm ơn! Để đây giúp mình, uống cốc nước đi.', '謝啦！我還有事，先走囉！', 'Cảm ơn nhé! Mình còn việc, đi trước đây!'),
  ('很重吧？我幫你拿。', 'Nặng lắm phải không? Mình cầm giúp.', '謝啦！一、二、三！……好！', 'Cảm ơn! Một, hai, ba! …Xong!'),
  ('我們沒有買湯。', 'Bọn mình có mua canh đâu.', '咦？可是，這裡是月河咖啡館吧？', 'Ủa? Nhưng đây là quán Nguyệt Hà mà?', 'Canh này cô Lâm gửi tới, bạn ấy vừa nói 林阿姨的湯. Hãy cảm ơn và nhận.')])
V('v2', 'B2', ('您好，外送！林阿姨特製排骨湯，一大鍋，一路上一滴都沒灑出來，小心燙喔！', 'Xin chào, giao hàng! Canh sườn đặc biệt của cô Lâm, một nồi to, dọc đường không đổ một giọt, cẩn thận nóng nhé!'), [
  ('一滴都沒灑？太厲害了！歇一會兒，喝杯涼的再走吧。', 'Không đổ một giọt? Giỏi quá! Nghỉ một lát, uống cốc mát rồi hãy đi.', '謝啦！心領了，還有個老人家等著我去載，先走囉！', 'Cảm ơn! Xin nhận tấm lòng, còn một cụ già chờ mình tới chở, đi trước đây!'),
  ('這麼大一鍋，你一個人怎麼搬啊？來，我抬這邊。', 'Nồi to thế này, một mình bạn khiêng sao nổi? Nào, mình khiêng bên này.', '一、二、三，起！……好，安全抵達！', 'Một, hai, ba, lên! …Xong, tới nơi an toàn!'),
  ('特製？裡面加了什麼不能說的東西嗎？', 'Đặc chế? Bên trong có thêm thứ gì không nói được à?', '哈哈，加了阿姨的愛心啦！', 'Ha ha, thêm tấm lòng của cô đó!', '特製 = làm riêng, đặc biệt. Hỏi vậy nghe như nghi ngờ món cô Lâm tặng.')])
V('v3', 'A2', ('人好多！我說過我會再來。我要一杯拿鐵！', 'Đông ghê! Tôi nói sẽ quay lại mà. Cho tôi một latte!'), [
  ('歡迎！冰的，糖少一點，對嗎？', 'Chào mừng! Đá, ít đường, đúng không ạ?', '……你還記得？好啦，今天不急。', '…Cậu còn nhớ à? Được rồi, hôm nay không vội.'),
  ('謝謝您來！今天要等十分鐘，可以嗎？', 'Cảm ơn quý khách đã tới! Hôm nay phải đợi mười phút, được không ạ?', '十分鐘？可以可以。', 'Mười phút? Được được.'),
  ('您今天又很急嗎？', 'Hôm nay quý khách lại vội à?', '什麼「又」？我今天沒有很急！', '"Lại" gì? Hôm nay tôi có vội đâu!', '又 (lại) ở đây nghe như chê trách tính nóng vội của khách. Chào đón trước: 歡迎！')],
  alt=('是我！上次你們請我喝咖啡，今天我帶六個同事來了！我們要七杯拿鐵！', 'Tôi đây! Lần trước các cậu mời tôi cà phê, hôm nay tôi dẫn sáu đồng nghiệp tới! Cho bảy latte!'))
V('v3', 'B2', ('哇，這是什麼陣仗，人擠成這樣？我說過會再來，說到做到。老樣子，拿鐵一杯！', 'Oa, trận thế gì đây, đông nghẹt thế này? Tôi đã nói sẽ quay lại, nói là làm. Như cũ, một latte!'), [
  ('冰拿鐵、微糖去冰、換燕麥奶，我沒記錯吧？', 'Latte lạnh, ít ngọt không đá, đổi sữa yến mạch, cháu nhớ không nhầm chứ ạ?', '……居然一項都沒漏。好啦，今天我不催你。', '…Thế mà không sót món nào. Được rồi, hôm nay tôi không giục cậu.'),
  ('感謝您特地過來！今天單子多，大約要等十分鐘，先跟您說一聲。', 'Cảm ơn quý khách đặc biệt ghé! Hôm nay nhiều đơn, khoảng mười phút, cháu xin báo trước ạ.', '行，有先講就好。我最怕的是不知道要等多久。', 'Được, báo trước là tốt rồi. Tôi sợ nhất là không biết phải đợi bao lâu.'),
  ('老樣子？您是說，老樣子一直催我們嗎？', 'Như cũ? Ý quý khách là vẫn giục bọn cháu như cũ ạ?', '……你這是在挖苦我嗎？', '…Cậu đang mỉa tôi đấy à?', '挖苦 là mỉa mai. Khách đã quay lại ủng hộ thì đừng nhắc chuyện cũ theo kiểu châm chọc.')],
  alt=('是我啦！上次你們請客，我一直記在心裡，今天特地拉了六個同事來捧場。七杯拿鐵，快……不對，慢慢來沒關係！', 'Tôi đây! Lần trước các cậu mời, tôi vẫn nhớ trong lòng, hôm nay cố tình kéo sáu đồng nghiệp tới ủng hộ. Bảy latte, nhanh… à không, cứ từ từ cũng được!'))
V('v4', 'A2', ('七點了。阿海，你先說。', 'Bảy giờ rồi. A Hải, cháu nói trước.'), [
  ('大家好，謝謝你們今天來。', 'Chào mọi người, cảm ơn mọi người hôm nay đã tới.', '……不錯。', '…Khá lắm.'),
  ('大家好，今天請你們說故事，咖啡不用錢！', 'Chào mọi người, hôm nay mời mọi người kể chuyện, cà phê không lấy tiền!', '不用錢？……好。今天，我請客。', 'Không lấy tiền? …Được. Hôm nay chú mời.'),
  ('大家好，再見！', 'Chào mọi người, tạm biệt!', '……才剛開始。', '…Mới bắt đầu thôi.', '再見 là lời kết thúc. Mở màn thì nói 謝謝大家今天來.')])
V('v4', 'B2', ('七點整。人都到齊了。阿海，你去說幾句，把氣氛帶起來。', 'Đúng bảy giờ. Mọi người đến đủ rồi. A Hải, cháu ra nói vài câu, khuấy động không khí lên.'), [
  ('各位街坊鄰居晚安，歡迎來到月河之夜，今晚的主角就是你們。', 'Chào buổi tối bà con hàng xóm, chào mừng tới Đêm Nguyệt Hà, nhân vật chính tối nay là mọi người.', '……有模有樣。', '…Ra dáng lắm.'),
  ('今晚不收錢，只收故事。誰願意第一個上來？', 'Tối nay không thu tiền, chỉ thu câu chuyện. Ai muốn lên đầu tiên?', '不收錢？……算了，今天，我請。', 'Không thu tiền? …Thôi, hôm nay chú mời.'),
  ('各位，這家店快倒了，請大家捐錢。', 'Thưa các vị, quán sắp sập tiệm rồi, xin mọi người quyên tiền.', '……你這樣講，氣氛都沒了。', '…Cháu nói thế thì mất hết không khí.', '倒 là sập tiệm. Mở màn bằng lời xin tiền làm mọi người ngại. Hãy chào đón và mời kể chuyện trước.')])
V('v5', 'A2', ('我先說！我每天都很忙。只有在這裡，有人問我「今天累不累」。', 'Tôi nói trước! Ngày nào tôi cũng bận. Chỉ ở đây mới có người hỏi tôi "hôm nay mệt không".'), [
  ('那今天呢？您累不累？', 'Vậy hôm nay thì sao? Quý khách có mệt không ạ?', '……累。可是，很高興。', '…Mệt. Nhưng vui.'),
  ('謝謝您跟我們說。', 'Cảm ơn quý khách đã kể với bọn cháu.', '不客氣！下一個，快快快！', 'Không có gì! Người tiếp theo, nhanh nhanh nhanh!'),
  ('您可以找別的工作。', 'Quý khách tìm việc khác cũng được mà.', '……我不是來找工作的。', '…Tôi đâu tới để tìm việc.', 'Người ta tâm sự thì cần được nghe, chưa cần lời khuyên.')])
V('v5', 'B2', ('那我先拋磚引玉！我整天被時間追著跑，連家人都懶得理我。只有在這裡，還有人會問我一句「今天累不累」。', 'Vậy tôi mở hàng trước! Tôi cả ngày bị thời gian rượt đuổi, đến người nhà cũng chẳng buồn để ý. Chỉ ở đây còn có người hỏi tôi một câu "hôm nay mệt không".'), [
  ('那我再問一次，您今天累不累？', 'Vậy cháu hỏi lại lần nữa, hôm nay quý khách có mệt không ạ?', '……累壞了。不過，值得。', '…Mệt rã rời. Nhưng đáng.'),
  ('原來一句簡單的問候，對您這麼重要，我會記在心上。', 'Hóa ra một câu hỏi thăm đơn giản lại quan trọng với quý khách như vậy, cháu sẽ ghi nhớ.', '好了好了，別害我哭！下一個，快上來！', 'Thôi thôi, đừng làm tôi khóc! Người tiếp theo, lên mau!'),
  ('您應該檢討一下，為什麼家人不理您。', 'Quý khách nên tự xem lại vì sao người nhà không để ý mình.', '……我是來說故事的，不是來聽訓的。', '…Tôi tới kể chuyện, không phải tới nghe mắng.', '檢討 là kiểm điểm, rất nặng lời. Người ta mở lòng thì hãy đáp bằng sự lắng nghe.')])
V('v6', 'A2', ('你好。我是來……看一看的。', 'Chào cậu. Tôi tới… xem một chút.'), [
  ('陳經理，歡迎。您要喝什麼？', 'Trưởng phòng Trần, chào mừng ông. Ông uống gì ạ?', '……熱咖啡。和十五年前一樣。', '…Cà phê nóng. Như mười lăm năm trước.'),
  ('請坐，一起聽故事吧。', 'Mời ông ngồi, cùng nghe chuyện nhé.', '謝謝。我會好好聽。', 'Cảm ơn. Tôi sẽ nghe kỹ.'),
  ('你來做什麼？快走！', 'Ông tới làm gì? Đi mau!', '……我懂。可是，請讓我說完。', '…Tôi hiểu. Nhưng xin để tôi nói hết.', 'Đuổi đi thì mất cơ hội thuyết phục. Đón tiếp lịch sự lại là cách mạnh nhất.')])
V('v6', 'B2', ('晚安。不必招呼我，我只是……代表公司，過來了解一下現場的狀況。', 'Chào buổi tối. Không cần tiếp tôi, tôi chỉ… đại diện công ty, tới tìm hiểu tình hình ở đây.'), [
  ('來者是客，陳經理。喝點什麼？今晚老闆請客。', 'Đã tới là khách, trưởng phòng Trần. Ông uống gì? Tối nay ông chủ mời.', '……那就，熱美式。跟十五年前一樣。', '…Vậy thì, Americano nóng. Như mười lăm năm trước.'),
  ('與其看報告，不如坐下來聽。這裡的每個人，都有話想說。', 'Thay vì xem báo cáo, chi bằng ngồi xuống nghe. Ai ở đây cũng có điều muốn nói.', '您說得是。那麼，我就洗耳恭聽。', 'Cậu nói phải. Vậy tôi xin lắng tai nghe.'),
  ('代表公司？那這裡沒有您的位子。', 'Đại diện công ty? Vậy ở đây không có chỗ cho ông.', '……我了解您的心情。請容我把話說完。', '…Tôi hiểu tâm trạng của cậu. Xin cho tôi nói hết lời.', 'Từ chối người có quyền quyết định thì mất cơ hội. 來者是客 = ai tới cũng là khách.')])
V('v7', 'A2', ('小陳。十五年前，你每天在這裡看書。你還有三杯咖啡，沒給錢。', 'Tiểu Trần. Mười lăm năm trước, ngày nào cậu cũng ngồi đây đọc sách. Cậu còn ba cốc cà phê chưa trả tiền.'), [
  ('原來陳經理以前也是客人啊！', 'Hóa ra trước đây trưởng phòng Trần cũng là khách của quán ạ!', '哼。最老的客人。', 'Hừ. Khách lâu năm nhất.'),
  ('那今天可以給了！', 'Vậy hôm nay trả được rồi!', '……不用給。人來就好。', '…Không cần trả. Người tới là được.'),
  ('沒給錢？我要叫警察！', 'Chưa trả tiền? Cháu gọi cảnh sát!', '三杯咖啡，你叫警察？', 'Ba cốc cà phê mà cậu gọi cảnh sát?', 'Ông Chu đang trêu người quen cũ. 叫警察 là gọi cảnh sát, nặng quá.')])
V('v7', 'B2', ('小陳，別裝不認識。十五年前，你窩在角落準備考試，一坐就是一整天。那三杯咖啡，到現在還賒著。', 'Tiểu Trần, đừng giả vờ không quen. Mười lăm năm trước, cậu thu mình ở góc ôn thi, ngồi một cái là cả ngày. Ba cốc cà phê đó, tới giờ vẫn còn thiếu.'), [
  ('真看不出來，陳經理也是在這家店熬過來的！', 'Thật không ngờ, trưởng phòng Trần cũng từng trải qua những ngày vất vả ở quán này!', '哼。他熬夜，我陪著熬。', 'Hừ. Cậu ta thức, tôi thức theo.'),
  ('陳經理，連本帶利，今天是不是該結清了？', 'Trưởng phòng Trần, cả vốn lẫn lời, hôm nay có phải nên thanh toán rồi không ạ?', '……結什麼清。人肯回來，就算還了。', '…Thanh toán gì. Người chịu quay về là coi như trả rồi.'),
  ('賒帳十五年？這種人不能信任。', 'Thiếu nợ mười lăm năm? Loại người này không thể tin được.', '……是我讓他賒的。別亂說。', '…Là tôi cho cậu ta thiếu. Đừng nói bậy.', '賒 là mua chịu. Ông Chu nhắc món nợ cũ vì thân tình, không phải để kết tội.')])
V('v8', 'A2', ('大家聽阿姨說！那個房子的事，阿姨想好了……', 'Mọi người nghe cô nói này! Chuyện căn nhà đó, cô nghĩ xong rồi…'), [
  ('阿姨，修房子的錢，我們已經有十二萬了！', 'Cô ơi, tiền sửa nhà, bọn cháu đã có một trăm hai mươi nghìn rồi!', '哎唷！你們這些孩子……阿姨要哭了啦！', 'Ối dào! Mấy đứa này… cô sắp khóc rồi!'),
  ('阿姨，賣不賣，我們都謝謝您。', 'Cô ơi, bán hay không, bọn cháu đều cảm ơn cô.', '哎唷，你這樣說，阿姨怎麼賣啦！', 'Ối dào, cháu nói thế thì cô bán sao được!'),
  ('大家安靜，聽阿姨說。', 'Mọi người trật tự, nghe cô nói ạ.', '對對對，聽阿姨說！', 'Đúng đúng đúng, nghe cô nói!'),
  ('阿姨，快一點，我很忙。', 'Cô ơi, nhanh lên, cháu bận lắm.', '哎唷，急什麼啦！', 'Ối dào, vội gì chứ!', 'Giục người lớn là thiếu lễ phép, nhất là lúc họ sắp nói điều quan trọng.')])
V('v8', 'B2', ('來來來，換阿姨說幾句！今天聽了一整晚，阿姨的手帕都濕了。那張合約啊，阿姨心裡，已經有答案了……', 'Nào nào nào, tới lượt cô nói vài câu! Nghe cả buổi tối nay, khăn tay cô ướt hết rồi. Tờ hợp đồng đó, trong lòng cô đã có câu trả lời…'), [
  ('阿姨，在您宣布之前，請先看看這個：修屋頂的錢，大家已經湊了十二萬！', 'Cô ơi, trước khi cô tuyên bố, xin cô xem cái này đã: tiền sửa mái, mọi người đã góp được một trăm hai mươi nghìn!', '哎唷！你們這些孩子……是存心要讓阿姨哭死喔！', 'Ối dào! Mấy đứa này… cố tình làm cô khóc chết phải không!'),
  ('無論答案是什麼，您願意坐在這裡聽完，我們就很感激了。', 'Dù câu trả lời là gì, cô chịu ngồi đây nghe hết là bọn cháu biết ơn lắm rồi.', '哎唷，你這樣說，阿姨的心都軟了啦！', 'Ối dào, cháu nói thế làm lòng cô mềm nhũn cả ra!'),
  ('請大家先把杯子放下，仔細聽阿姨說。', 'Mời mọi người đặt tách xuống, lắng nghe cô nói ạ.', '不用那麼正式啦，阿姨會緊張！', 'Không cần trang trọng thế đâu, cô hồi hộp!'),
  ('阿姨，請長話短說，後面還有人排隊。', 'Cô ơi, cô nói vắn tắt giúp, phía sau còn người xếp hàng.', '哎唷，阿姨等了一晚上，才說兩句你就趕人！', 'Ối dào, cô đợi cả buổi tối, mới nói hai câu cháu đã đuổi!', '長話短說 = nói ngắn gọn. Bảo người lớn như vậy ngay lúc quan trọng nhất thì thất lễ.')])
V('v9', 'A2', ('那個房子，阿姨不賣了！可是周老闆，你要幫阿姨做一件事。', 'Căn nhà đó, cô không bán nữa! Nhưng ông chủ Chu, ông phải làm giúp tôi một việc.'), [
  ('什麼事？您說，我們一定做。', 'Việc gì ạ? Cô nói đi, bọn cháu nhất định làm.', '好孩子！聽阿姨說喔……', 'Ngoan lắm! Nghe cô nói này…'),
  ('太好了！謝謝阿姨！', 'Tốt quá! Cảm ơn cô!', '哎唷，不要謝啦，快坐下！', 'Ối dào, cảm ơn gì, ngồi xuống mau!'),
  ('不賣？那您沒有錢了。', 'Không bán? Vậy cô không có tiền rồi.', '哎唷，你這孩子會不會說話啊！', 'Ối dào, thằng bé này có biết ăn nói không vậy!', 'Người ta vừa hy sinh vì mình thì phải cảm ơn trước: 謝謝阿姨.')])
V('v9', 'B2', ('那棟房子，給阿姨再多錢，阿姨也不賣了啦！不過周老闆，咱們醜話說在前頭，你得答應我一個條件。', 'Căn nhà đó, trả cô bao nhiêu cô cũng không bán nữa! Nhưng ông chủ Chu, mình nói thẳng trước, ông phải đồng ý với tôi một điều kiện.'), [
  ('別說一個，十個都行！您儘管開口。', 'Đừng nói một, mười điều cũng được! Cô cứ nói ạ.', '哎唷，這孩子嘴巴真甜！一個就好啦！', 'Ối dào, thằng bé này dẻo miệng thật! Một điều thôi!'),
  ('謝謝阿姨成全！我們馬上擬新的合約，條件白紙黑字寫進去。', 'Cảm ơn cô đã tác thành! Bọn cháu soạn hợp đồng mới ngay, ghi điều kiện vào giấy trắng mực đen.', '好好好，寫清楚，誰都不能賴！', 'Được được được, ghi rõ ràng, không ai chối được!'),
  ('醜話？您今天說的話都很美啊。', '"Lời xấu"? Hôm nay cô nói lời nào cũng đẹp mà.', '哎唷，是「先講清楚」的意思啦！', 'Ối dào, ý là "nói rõ trước" ấy mà!', '醜話說在前頭 = nói trước điều khó nghe để sau khỏi tranh cãi.')])
V('eQ', 'A2', ('每個星期五，給沒吃飯的孩子一碗熱湯，好不好？', 'Mỗi thứ Sáu, cho đứa trẻ nào chưa ăn cơm một bát canh nóng, được không?'))
V('eQ', 'B2', ('每個星期五，都要留一碗熱湯，給那些還沒吃飯的孩子。少一碗，阿姨就來找你算帳，聽到沒？', 'Thứ Sáu nào cũng phải để dành bát canh nóng cho mấy đứa trẻ chưa ăn cơm. Thiếu một bát là cô tới tính sổ, nghe chưa?'))
V('eR', 'A2', ('好，再開十五年。……謝謝。', 'Được, mở thêm mười lăm năm. …Cảm ơn.'))
V('eR', 'B2', ('新合約，一簽就是十五年。……這輩子，我沒說過幾次「謝謝」。今天，謝謝大家。', 'Hợp đồng mới, ký một lần mười lăm năm. …Cả đời tôi chẳng nói "cảm ơn" được mấy lần. Hôm nay, cảm ơn mọi người.'))
