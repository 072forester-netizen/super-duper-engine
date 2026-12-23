"""Mạch "Người thuê nhà": Mai (阿梅) tìm phòng, ký hợp đồng, gặp tiếng ồn, đòi lại tiền cọc. Được story.py nạp sau story4.py.
Mỗi lượt ở zb8 luôn để lại một bằng chứng (cờ anh hoặc ghi), chương thue4 dùng lại."""
PHONG3, HANH, LAU, UB = 'Phòng cho thuê', 'Hành lang tầng ba', 'Cửa nhà tầng bốn', 'Văn phòng quận'

# ---------------------------------------------------------------- 1. Tìm phòng
CH['thue'] = dict(start='za1', nodes=dict(
 za1=T('an', SMS, '那個……阿梅，你房子找得怎麼樣了？', 'À… Mai ơi, chuyện tìm nhà của bạn tới đâu rồi?', 'Kể cho Minh An tình hình.', [
   OK('還在找，台北的房租好貴。', 'Vẫn đang tìm, tiền thuê nhà ở Đài Bắc đắt quá.', 'za2', ('對啊……我剛來的時候也嚇了一跳。', 'Đúng rồi… hồi mới tới mình cũng giật mình.')),
   OK('看了三間，都不太適合我。', 'Mình xem ba phòng rồi, đều không hợp lắm.', 'za2', ('三間都不行？那個……你別急。', 'Cả ba đều không được à? À… bạn đừng vội.')),
   BAD('房子已經找到我了。', 'Căn nhà đã tìm thấy mình rồi.', ('咦？房子……會走路嗎？', 'Ơ? Nhà… biết đi à?'), 'Chủ ngữ bị ngược. Người tìm nhà: 我找到房子了.')],
   nar='Bạn là Mai, vừa có việc làm ở Đài Bắc. Ký túc xá công ty chỉ cho ở thêm hai tuần.', nat=('還在找，台北房租真的不便宜。', '不便宜: "không rẻ", cách than giá đắt nhẹ nhàng hơn 好貴.')),
 za2=T('an', SMS, '你想找什麼樣的房間？我可以幫你問問看。', 'Bạn muốn tìm phòng thế nào? Mình hỏi giúp cho.', 'Nói rõ loại phòng bạn cần.', [
   OK('我想找套房，離捷運站近一點。', 'Mình muốn tìm phòng khép kín, gần ga tàu điện một chút.', 'za3', ('套房有自己的浴室，比較方便。我傳一個網站給你！', 'Phòng khép kín có phòng tắm riêng, tiện hơn. Mình gửi bạn một trang web nhé!')),
   OK('雅房也可以，便宜跟安靜最重要。', 'Phòng dùng chung nhà tắm cũng được, quan trọng nhất là rẻ và yên tĩnh.', 'za3', ('安靜……我懂。我傳一個網站給你。', 'Yên tĩnh… mình hiểu. Mình gửi bạn một trang web.')),
   BAD('我想找很有名的公司。', 'Mình muốn tìm công ty thật nổi tiếng.', ('那個……你不是已經有工作了嗎？', 'À… chẳng phải bạn có việc rồi sao?'), 'Bạn ấy hỏi 房間 (phòng ở), không phải 公司 (công ty).')],
   nat=('套房最好，走路能到捷運站就行。', '走路能到……就行: "đi bộ tới được là ổn", cách nêu điều kiện rất tự nhiên.')),
 za3=T('ye', DT, '您好，我是房仲小葉！您是看到網站上那間套房，對不對？', 'Chào chị, em là Tiểu Diệp bên môi giới! Chị xem thấy căn phòng khép kín trên mạng đúng không ạ?', 'Hỏi về căn phòng.', [
   OK('對，請問那間還在嗎？', 'Đúng, cho hỏi phòng đó còn không?', 'za4', ('還在還在！您運氣真好！', 'Còn ạ, còn ạ! Chị may thật đấy!')),
   OK('是的，我想先了解一下租金和地點。', 'Vâng, tôi muốn tìm hiểu trước tiền thuê và địa điểm.', 'za4', ('一個月一萬二，走路五分鐘就到捷運站！', 'Một tháng mười hai nghìn, đi bộ năm phút là tới ga tàu điện!')),
   BAD('對，我要買那間套房。', 'Đúng, tôi muốn mua căn phòng đó.', ('買？哇……那間是出租的，不賣喔。', 'Mua ạ? Ôi… phòng đó cho thuê, không bán đâu ạ.'), '租 là thuê, 買 là mua.')],
   nat=('對，那間租出去了嗎？', '租出去了嗎: "đã cho thuê mất chưa", câu hỏi quen thuộc khi gọi cho môi giới.')),
 za4=T('ye', DT, '這間很搶手，早上已經有三個人問了！您什麼時候方便看房？', 'Phòng này đắt khách lắm, sáng nay đã có ba người hỏi rồi! Khi nào chị tiện đi xem ạ?', 'Hẹn giờ xem phòng.', [
   OK('今天下班以後，六點半可以嗎？', 'Hôm nay sau giờ làm, sáu rưỡi được không?', 'za5', ('六點半！沒問題，我在樓下等您！', 'Sáu rưỡi! Không vấn đề gì, em đợi chị dưới nhà!')),
   OK('我今天晚上就有空，越早越好。', 'Tối nay tôi rảnh luôn, càng sớm càng tốt.', 'za5', ('那就六點半！我先跟房東拿鑰匙！', 'Vậy sáu rưỡi nhé! Em lấy chìa khóa của chủ nhà trước!')),
   BAD('我很方便，走路就到了。', 'Tôi tiện lắm, đi bộ là tới.', ('呵呵，我是問「時間」啦！', 'Hi hi, em hỏi "thời gian" cơ ạ!'), '什麼時候方便 hỏi lúc nào bạn rảnh. Hãy trả lời bằng một giờ cụ thể.')]),
 za5=T('ye', PHONG3, '請進請進！您看，採光多好！', 'Mời vào, mời vào! Chị xem, ánh sáng tự nhiên tốt chưa kìa!', 'Đáp lại lời quảng cáo.', [
   OK('現在是晚上，好像看不出來吧？', 'Bây giờ là buổi tối, hình như đâu có nhìn ra được?', 'za6', ('呃……我是說「燈」的光，也很好！', 'Ờ… ý em là ánh sáng "đèn", cũng tốt mà!'), rel=2),
   OK('請問白天太陽照得進來嗎？', 'Cho hỏi ban ngày nắng có chiếu vào được không?', 'za6', ('早上會！這扇窗戶是朝東的。', 'Buổi sáng có ạ! Cửa sổ này hướng Đông.')),
   BAD('對，彩色很好，我喜歡紅色。', 'Đúng, màu sắc đẹp, tôi thích màu đỏ.', ('紅色？呵呵，我說的是「採光」喔。', 'Màu đỏ? Hi hi, em nói "ánh sáng tự nhiên" cơ ạ.'), '採光 là ánh sáng tự nhiên trong phòng. 彩色 là nhiều màu. Hai từ nghe gần giống nhau.')],
   nar='Ngoài cửa sổ trời đã tối đen. Tiểu Diệp bật hết mọi ngọn đèn trong phòng.'),
 za6=T('ye', PHONG3, '冷氣、冰箱都有，洗衣機在頂樓。您還想看哪裡？', 'Điều hòa, tủ lạnh có đủ, máy giặt ở sân thượng. Chị còn muốn xem chỗ nào ạ?', 'Kiểm tra căn phòng.', [
   OK('我可以開水龍頭，看看水夠不夠大嗎？', 'Tôi mở vòi nước xem nước chảy có mạnh không, được không?', 'za7', ('當然可以！……哇，很會看房喔！', 'Tất nhiên được ạ! …Ôi, chị biết xem nhà ghê!'), rel=2),
   OK('牆角這塊黑黑的是什麼？', 'Chỗ đen đen ở góc tường này là gì vậy?', 'za7', ('喔，那個……以前漏過水，房東說修好了啦。', 'À, cái đó… trước từng bị thấm nước, chủ nhà bảo sửa xong rồi ạ.'), rel=2),
   BAD('我還想看電影。', 'Tôi còn muốn xem phim.', ('電影？那要去西門町喔！我們先看房間。', 'Phim ạ? Vậy phải ra Tây Môn Đình! Mình xem phòng trước đã.'), '看哪裡 ở đây là xem chỗ nào trong phòng: 水龍頭, 牆壁, 窗戶, 浴室.')],
   nat=('我試一下水壓，可以嗎？', '水壓: áp lực nước. 試一下: thử một chút.')),
 za7=T('ye', PHONG3, '一個月一萬二，押金兩個月。您覺得怎麼樣？', 'Một tháng mười hai nghìn, cọc hai tháng. Chị thấy thế nào ạ?', 'Hỏi thêm về tiền.', [
   OK('水費、電費跟網路，都包含在裡面嗎？', 'Tiền nước, tiền điện và mạng đã gồm trong đó chưa?', 'za8', ('水跟網路有包，電費要另外算喔。', 'Nước và mạng thì bao, tiền điện tính riêng ạ.')),
   OK('如果我租一年，房租可以少一點嗎？', 'Nếu tôi thuê một năm, tiền thuê bớt chút được không?', 'za8', ('我幫您問問看……房東說一萬一千五，不能再少了！', 'Để em hỏi giúp… Chủ nhà bảo mười một nghìn rưỡi, không bớt được nữa!'), set='bot', rel=2),
   OFF('太貴了，我不要。', 'Đắt quá, tôi không lấy.', ('別急著走嘛！價錢可以談啊。', 'Chị đừng vội đi mà! Giá cả thương lượng được mà.'), 'Nói vậy là chấm dứt cuộc nói chuyện. Muốn bớt giá, hãy đưa lý do: 如果我租一年，可以少一點嗎？')],
   nat=('租一年的話，可以算便宜一點嗎？', '算便宜一點: "tính rẻ một chút", câu trả giá phổ biến nhất ở Đài Loan.', 1)),
 za8=T('wu', HANH, '你是新來的啊？長得真可愛！', 'Cháu là người mới tới à? Trông dễ thương quá!', 'Chào bà cụ ở phòng bên cạnh.', [
   OK('奶奶好，我今天只是來看房子。', 'Cháu chào bà, hôm nay cháu chỉ tới xem phòng ạ.', 'za9', ('看房子？好啊好啊，搬來跟奶奶作伴！', 'Xem phòng à? Tốt quá, dọn tới bầu bạn với bà!')),
   OK('奶奶，請問這裡晚上安靜嗎？', 'Bà ơi, cho cháu hỏi ở đây buổi tối có yên tĩnh không ạ?', 'za9', ('你說什麼？……喔，安靜！我什麼都聽不到！', 'Cháu nói gì cơ? …À, yên tĩnh! Bà chẳng nghe thấy gì hết!'), rel=2),
   BAD('我不是新的，我二十四歲了。', 'Cháu không mới, cháu hai mươi bốn tuổi rồi.', ('哈哈，奶奶是問你，是不是剛搬來啦！', 'Ha ha, bà hỏi có phải cháu mới dọn tới không cơ!'), '新來的 là người mới tới, không nói về tuổi tác.')]),
 za9=T('ye', HANH, '喜歡的話，今天先付訂金，我就幫您留！', 'Nếu chị thích, hôm nay đặt cọc giữ chỗ trước, em giữ cho chị luôn!', 'Đừng để bị giục.', [
   OK('我想考慮一下，明天中午以前回覆您。', 'Tôi muốn suy nghĩ thêm, trưa mai trước mười hai giờ sẽ trả lời em.', 'zaA', ('好……那您要快一點喔！', 'Vâng… vậy chị nhanh lên nhé!')),
   OK('我很喜歡，不過想先看合約再付錢。', 'Tôi rất thích, nhưng muốn xem hợp đồng trước rồi mới trả tiền.', 'zaB', ('先看合約啊……好，我請房東準備。', 'Xem hợp đồng trước ạ… Vâng, để em nhờ chủ nhà chuẩn bị.'), rel=2),
   BAD('好，我現在就把錢全部給您！', 'Được, tôi đưa hết tiền cho em luôn bây giờ!', ('全部？呃……連我都覺得您太快了。', 'Hết luôn ạ? Ờ… tới em còn thấy chị nhanh quá.'), 'Chưa xem hợp đồng, chưa gặp chủ nhà thì đừng đưa tiền. Nói 我想先看合約.')],
   nat=('我考慮看看，明天跟您說。', '考慮看看: "để tôi cân nhắc xem", cách hoãn quyết định rất lịch sự.')),
 zaA=E('ye', SMS, '好消息！房東說留給您！星期六早上十點簽約，記得帶證件喔！', 'Tin vui! Chủ nhà bảo giữ cho chị! Mười giờ sáng thứ Bảy ký hợp đồng, chị nhớ mang giấy tờ nhé!', 'Một đêm để suy nghĩ', 'Trưa hôm sau bạn nhắn đồng ý. "Ba người cùng hỏi" mà Tiểu Diệp kể hóa ra không ai quay lại.'),
 zaB=E('ye', SMS, '合約寄給您了！房東說，很少有人會先看合約呢。星期六十點見！', 'Em gửi hợp đồng cho chị rồi ạ! Chủ nhà bảo hiếm có ai đòi xem hợp đồng trước đấy. Mười giờ thứ Bảy gặp chị!', 'Xem trước, trả sau', 'Bản hợp đồng dài sáu trang, chữ nhỏ như kiến. Bạn pha một cốc trà và lấy bút dạ quang ra.')))

# ---------------------------------------------------------------- 2. Ký hợp đồng
CH['thue2'] = dict(start='zb1', nodes=dict(
 zb1=T('lin', DT, '你就是明安的朋友喔？哎唷，簽約不能隨便簽啦！', 'Cháu là bạn của Minh An à? Ối dào, hợp đồng không ký bừa được đâu!', 'Hỏi kinh nghiệm của cô Lâm.', [
   OK('阿姨好，請問我要注意什麼？', 'Cháu chào cô, cho cháu hỏi cần chú ý gì ạ?', 'zb2', ('看押金、看誰付修理費、看能不能提早搬！', 'Xem tiền cọc, xem ai trả tiền sửa chữa, xem có được dọn đi sớm không!')),
   OK('阿姨，合約上的字，我有很多看不懂。', 'Cô ơi, chữ trong hợp đồng cháu nhiều chỗ đọc không hiểu.', 'zb2', ('看不懂就問，問到懂為止！不要不好意思！', 'Không hiểu thì hỏi, hỏi tới khi hiểu thì thôi! Đừng có ngại!'), rel=2),
   BAD('沒關係，我的簽名很漂亮。', 'Không sao, chữ ký của cháu đẹp lắm.', ('哎唷，不是字漂不漂亮的問題啦！', 'Ối dào, đâu phải chuyện chữ đẹp hay không!'), '簽約 là ký hợp đồng. Cô lo nội dung bạn sẽ ký, không phải chữ ký.')],
   nar='Sáng thứ Bảy. Minh An nhờ cô Lâm gọi cho bạn trước giờ ký.', nat=('阿姨好，簽約前我該注意哪些地方？', '該注意哪些地方: hỏi lời khuyên một cách cụ thể và lễ phép.')),
 zb2=T('luo', PHONG3, '我姓羅，是房東。照規矩，先看證件。', 'Tôi họ La, chủ nhà. Theo quy tắc, xem giấy tờ trước.', 'Đưa giấy tờ, hoặc kiểm tra lại chủ nhà.', [
   OK('羅先生您好，這是我的居留證。', 'Chào ông La, đây là thẻ cư trú của tôi.', 'zb3', ('嗯，照片跟本人一樣。', 'Ừm, ảnh giống người.')),
   OK('您好。我也可以看一下您的證件嗎？', 'Chào ông. Tôi cũng xem giấy tờ của ông một chút được không ạ?', 'zb3', ('哦？你很懂。可以，這是房屋權狀。', 'Ồ? Cô rành đấy. Được, đây là giấy chủ quyền nhà.'), rel=2),
   BAD('我沒有證件，只有畢業證書。', 'Tôi không có giấy tờ, chỉ có bằng tốt nghiệp.', ('證書？我又不是要請你上班。', 'Bằng cấp? Tôi có tuyển cô đi làm đâu.'), '證件 là giấy tờ tùy thân (居留證, 護照). 證書 là bằng cấp, chứng chỉ.')]),
 zb3=T('luo', PHONG3, '租約一年，押金兩個月，每個月五號以前付房租。有問題嗎？', 'Hợp đồng một năm, cọc hai tháng, tiền thuê trả trước mùng năm mỗi tháng. Có hỏi gì không?', 'Hỏi cho rõ.', [
   OK('沒問題。請問可以用轉帳的嗎？', 'Không vấn đề gì. Cho hỏi chuyển khoản được không ạ?', 'zb4', ('可以。轉完傳訊息給我，有紀錄。', 'Được. Chuyển xong nhắn tôi, để có dấu vết.')),
   OK('請問退租的時候，押金會全部退嗎？', 'Cho hỏi khi trả phòng, tiền cọc có được trả lại hết không?', 'zb4', ('房子沒壞，就全部退。一塊錢都不會少。', 'Nhà không hỏng thì trả hết. Một đồng cũng không thiếu.'), set='hua', rel=2),
   BAD('五號太早了，我八點才起床。', 'Năm giờ sớm quá, tám giờ tôi mới dậy.', ('五號是日期。不是五點。', 'Mùng năm là ngày. Không phải năm giờ.'), '五號 là ngày mùng năm, 五點 mới là năm giờ.')],
   alt=('bot', '小葉說你很會講價。好，一萬一千五。租約一年，押金兩個月，每個月五號以前付。', 'Tiểu Diệp bảo cô giỏi trả giá. Được, mười một nghìn rưỡi. Hợp đồng một năm, cọc hai tháng, trả trước mùng năm mỗi tháng.'), nat=('房租可以直接轉帳嗎？', '直接轉帳: chuyển khoản thẳng, đỡ phải gặp mặt.')),
 zb4=T('luo', PHONG3, '電費一度五塊，看電表算。', 'Tiền điện năm đồng một số, tính theo đồng hồ.', 'Bàn về tiền điện.', [
   OK('電費可以照台電的帳單算嗎？', 'Tiền điện tính theo hóa đơn của công ty điện lực được không ạ?', 'zb5', ('……你有做功課。好，照帳單算。', '…Cô có tìm hiểu đấy. Được, tính theo hóa đơn.'), rel=2),
   OK('那我先拍一下現在的電表，可以嗎？', 'Vậy tôi chụp đồng hồ điện lúc này trước nhé, được không ạ?', 'zb5', ('好習慣。拍清楚一點。', 'Thói quen tốt. Chụp rõ vào.')),
   BAD('一度？今天三十度，很熱啊。', 'Một độ? Hôm nay ba mươi độ, nóng lắm mà.', ('我說的是電，不是天氣。', 'Tôi nói điện, không phải thời tiết.'), '度 dùng cho nhiệt độ, và cũng là "số" điện: 一度電.')]),
 zb5=T('luo', PHONG3, '東西壞了要先跟我說，不可以自己修。', 'Đồ hỏng phải báo tôi trước, không được tự sửa.', 'Hỏi ai chịu tiền sửa.', [
   OK('如果冷氣壞了，修理費是誰付？', 'Nếu điều hòa hỏng thì ai trả tiền sửa ạ?', 'zb6', ('正常用壞的，我付。你弄壞的，你付。', 'Dùng bình thường mà hỏng, tôi trả. Cô làm hỏng, cô trả.')),
   OK('好，那可以把這個寫進合約裡嗎？', 'Vâng, vậy viết điều này vào hợp đồng được không ạ?', 'zb6', ('可以。寫下來，大家都清楚。', 'Được. Viết ra thì ai cũng rõ.'), rel=2),
   BAD('好，我壞了會跟您說。', 'Vâng, tôi hỏng thì sẽ báo ông.', ('你壞了？那要找醫生，不是找我。', 'Cô hỏng? Thế thì tìm bác sĩ, đừng tìm tôi.'), '我壞了 là "tôi bị hỏng". Phải nói 東西壞了，我會跟您說.')],
   nat=('冷氣要是壞了，算誰的？', '算誰的: "tính cho ai", hỏi ai chịu tiền, rất đời thường.')),
 zb6=T('luo', PHONG3, '不能養寵物，也不能太吵。這裡住的多半是老人家。', 'Không được nuôi thú cưng, cũng không được ồn quá. Ở đây phần lớn là người già.', 'Đáp lại quy định của nhà.', [
   OK('沒問題，我不養寵物，也很早睡。', 'Không vấn đề gì ạ, tôi không nuôi con gì, cũng ngủ sớm.', 'zb7', ('嗯。早睡好。', 'Ừm. Ngủ sớm là tốt.')),
   OK('了解。那朋友偶爾來過夜，可以嗎？', 'Tôi hiểu. Vậy thỉnh thoảng bạn tới ngủ lại có được không ạ?', 'zb7', ('一兩天可以。先跟我說一聲。', 'Một hai hôm thì được. Báo tôi trước một tiếng.')),
   BAD('為什麼不能養老人家？', 'Sao lại không được nuôi người già ạ?', ('……我說的是貓跟狗。', '…Tôi nói mèo với chó.'), '養寵物 là nuôi thú cưng. Với người già phải nói 照顧老人家.')]),
 zb7=T('luo', PHONG3, '沒問題的話，在這裡簽名。', 'Không có vấn đề gì thì ký tên vào đây.', 'Đọc kỹ trước khi ký.', [
   OK('等一下，這一條寫「提早搬走，押金不退」，可以改嗎？', 'Khoan đã, điều này ghi "dọn đi sớm không trả cọc", sửa được không ạ?', 'zb8', ('……可以。改成一個月前通知，最多扣一個月。', '…Được. Sửa thành báo trước một tháng, trừ tối đa một tháng.'), rel=2),
   OK('請等我一下，我想把每一條都看完。', 'Xin đợi tôi một chút, tôi muốn đọc hết từng điều.', 'zb8', ('看吧。……第九條？好，那條我改。提早搬，一個月前通知。', 'Đọc đi. …Điều chín à? Được, điều đó tôi sửa. Dọn sớm thì báo trước một tháng.')),
   BAD('好，我不用看，我相信您。', 'Vâng, tôi không cần đọc, tôi tin ông.', ('不看就簽？那我說什麼你都要聽囉？', 'Không đọc mà ký? Thế tôi nói gì cô cũng phải nghe à?'), 'Tin người là chuyện tốt, nhưng hợp đồng thì phải đọc hết. Nói 我想先看完.')],
   nar='Ông La đẩy cây bút qua. Ở điều chín có dòng chữ nhỏ: "提早搬走，押金不退" (dọn đi trước hạn, không hoàn tiền cọc).', nat=('不好意思，第九條我覺得不太合理。', '不太合理: "không hợp lý lắm", phản đối mà vẫn giữ hòa khí.')),
 zb8=T('luo', PHONG3, '鑰匙兩把，收好。還有事嗎？', 'Hai chìa khóa, cất kỹ. Còn gì nữa không?', 'Giữ lại một bằng chứng cho ngày trả phòng.', [
   OK('搬進來以前，我想把房間都拍下來。', 'Trước khi dọn vào, tôi muốn chụp lại cả căn phòng.', 'zb9', ('拍。牆角那塊黑的，也拍。', 'Chụp đi. Chỗ đen ở góc tường cũng chụp luôn.'), set='anh'),
   OK('牆角的水漬，可以寫在合約後面嗎？', 'Vết nước ở góc tường, ghi vào cuối hợp đồng được không ạ?', 'zb9', ('寫吧。我不會佔你便宜。', 'Ghi đi. Tôi không lợi dụng cô đâu.'), set='ghi'),
   OFF('沒事了，再見。', 'Không còn gì ạ, tạm biệt.', ('就這樣？搬家不留紀錄，以後說不清楚。', 'Thế thôi à? Dọn vào mà không ghi lại gì, sau này khó nói lắm.'), 'Trước khi ở, nên chụp ảnh hoặc ghi lại chỗ đã hỏng sẵn. Đây là bằng chứng khi đòi cọc.')]),
 zb9=T('wu', HANH, '你搬來啦！奶奶煮了綠豆湯，要不要喝？', 'Cháu dọn tới rồi à! Bà nấu chè đậu xanh, uống không?', 'Nhận lòng tốt của bà Ngô.', [
   OK('謝謝奶奶！碗我洗好再還您。', 'Cháu cảm ơn bà! Bát cháu rửa sạch rồi trả bà ạ.', 'zbA', ('不急不急，喝完再說！', 'Không vội, không vội, uống xong đã!')),
   OK('好香喔！奶奶要不要進來坐一下？', 'Thơm quá! Bà có vào ngồi chơi một lát không ạ?', 'zbB', ('你說什麼？……喔，坐！好好好！', 'Cháu nói gì cơ? …À, ngồi! Được được được!'), rel=2),
   OFF('不用。', 'Không cần.', ('喔……不用啊。那奶奶拿回去了。', 'À… không cần à. Thế bà mang về vậy.'), 'Hai chữ này quá cụt với người lớn tuổi. Muốn từ chối: 謝謝奶奶，我剛吃飽.')],
   nar='Năm giờ chiều. Thùng đồ cuối cùng vừa vào phòng thì có tiếng gõ cửa: cốc, cốc, cốc.', nat=('哇，謝謝奶奶，您太客氣了！', '您太客氣了: câu nhận quà quen thuộc, vừa cảm ơn vừa khiêm tốn.')),
 zbA=E('wu', HANH, '碗還得這麼乾淨！明天奶奶再煮紅豆湯！', 'Bát trả sạch thế này! Mai bà lại nấu chè đậu đỏ!', 'Chiếc bát đi qua đi lại', 'Từ hôm đó, chiếc bát sứ hoa xanh cứ đi qua đi lại giữa hai căn phòng. Chưa lần nào nó đi mà rỗng.'),
 zbB=E('wu', PHONG3, '這個房間啊，以前是我兒子的書房喔。', 'Căn phòng này ấy, hồi trước là phòng học của con trai bà đấy.', 'Phòng học cũ', 'Bà Ngô vuốt nhẹ khung cửa sổ. Trên mép gỗ có mấy vạch bút chì đo chiều cao, vạch cuối cùng đề năm lớp sáu.')))

# ---------------------------------------------------------------- 3. Hàng xóm ồn
CH['thue3'] = dict(start='zc1', nodes=dict(
 zc1=T('an', SMS, '阿梅？這麼晚了，你怎麼還沒睡？', 'Mai à? Muộn thế này rồi, sao bạn còn chưa ngủ?', 'Kể chuyện tiếng ồn.', [
   OK('有人一直在放音樂，我睡不著。', 'Có ai cứ bật nhạc suốt, mình không ngủ được.', 'zc2', ('現在？都十一點半了耶……', 'Bây giờ á? Mười một giờ rưỡi rồi mà…')),
   OK('我被吵醒了，好像是樓上的聲音。', 'Mình bị ồn làm tỉnh, hình như là tiếng ở trên tầng.', 'zc2', ('樓上啊……那個，你知道是誰住的嗎？', 'Trên tầng à… À, bạn có biết ai ở đó không?')),
   BAD('因為我睡著了。', 'Vì mình ngủ mất rồi.', ('咦？睡著了……還可以傳訊息嗎？', 'Ơ? Ngủ mất rồi… mà vẫn nhắn tin được à?'), '睡著 là đã ngủ được. Không ngủ được là 睡不著.')],
   nar='Đêm thứ ba ở phòng mới. Đúng mười một giờ, có tiếng nhạc cũ vọng vào phòng bạn.', nat=('不知道誰在放音樂，吵得我睡不著。', '吵得我睡不著: ồn tới mức mình không ngủ được.')),
 zc2=T('an', SMS, '那個……要不要先跟鄰居好好說？我第一次也很緊張。', 'À… hay là nói chuyện tử tế với hàng xóm trước? Lần đầu mình cũng hồi hộp lắm.', 'Quyết định sẽ làm gì.', [
   OK('好，我明天去樓上問問看。', 'Ừ, mai mình lên tầng hỏi thử xem.', 'zc3', ('嗯！加油。說的時候記得笑一下。', 'Ừ! Cố lên. Lúc nói nhớ cười một chút.')),
   OK('我怕吵架，不知道怎麼開口。', 'Mình sợ cãi nhau, không biết mở lời thế nào.', 'zc3', ('先說「不好意思」，再說你的感覺，就不像罵人了。', 'Nói "ngại quá" trước, rồi nói cảm giác của bạn, thì không giống mắng người.'), rel=2),
   OFF('我現在就上去罵他！', 'Mình lên mắng họ ngay bây giờ!', ('現在？等、等一下……你先喝杯水好不好？', 'Bây giờ á? Khoan, khoan đã… bạn uống cốc nước trước được không?'), 'Đi mắng lúc nửa đêm chỉ làm to chuyện. Để hôm sau rồi hỏi nhẹ nhàng: 不好意思，想問一下……')]),
 zc3=T('kai', LAU, '誰啊？……喔，你是樓下新搬來的？', 'Ai đấy? …Ồ, bạn là người mới dọn tới tầng dưới à?', 'Chào và mở lời.', [
   OK('你好，我住三樓。不好意思，想問你一件事。', 'Chào bạn, mình ở tầng ba. Ngại quá, mình muốn hỏi bạn một chuyện.', 'zc4', ('問啊問啊，不用這麼客氣！', 'Hỏi đi hỏi đi, khỏi khách sáo thế!')),
   OK('早安，我叫阿梅。現在方便說話嗎？', 'Chào buổi sáng, mình là Mai. Giờ bạn tiện nói chuyện không?', 'zc4', ('方便！我叫阿凱，剛起床，別嚇到。', 'Tiện! Mình là A Khải, vừa ngủ dậy, đừng hoảng nhé.')),
   BAD('對，我是樓下。', 'Đúng, tôi là tầng dưới.', ('你是「樓下」？哈哈，我是「樓上」！', 'Bạn là "tầng dưới"? Ha ha, mình là "tầng trên"!'), 'Nói nơi ở phải có 住: 我住樓下.')],
   nar='Sáng thứ Bảy. Người mở cửa cầm một đôi dùi trống.', nat=('不好意思打擾了，我是住樓下的阿梅。', '我是住樓下的……: cách tự giới thiệu với hàng xóm.')),
 zc4=T('kai', LAU, '真的假的？我吵到你了？', 'Thật hay đùa đấy? Mình làm ồn bạn à?', 'Nói về tiếng ồn mà không buộc tội.', [
   OK('晚上十一點以後，我常常聽到音樂的聲音。', 'Sau mười một giờ đêm, mình hay nghe thấy tiếng nhạc.', 'zc5', ('十一點？等等，不對喔！', 'Mười một giờ? Khoan, không đúng nhé!')),
   OK('我不確定是不是你，所以想先問問看。', 'Mình không chắc có phải bạn không, nên muốn hỏi trước.', 'zc5', ('哇，你人也太好了吧。不過，不是我耶。', 'Ôi, bạn tử tế quá đi. Nhưng mà không phải mình đâu.'), rel=2),
   BAD('對，你這個人很吵。', 'Đúng, con người bạn ồn ào lắm.', ('欸欸欸，我們才認識一分鐘耶！', 'Ê ê ê, mình mới quen nhau một phút thôi mà!'), 'Câu này chê con người chứ không nói sự việc. Nói lúc nào, nghe thấy gì: 晚上十一點以後……')]),
 zc5=T('kai', LAU, '我打的是電子鼓，都戴耳機。而且十一點，我在便利商店上班！', 'Mình đánh trống điện tử, lúc nào cũng đeo tai nghe. Mà mười một giờ thì mình đang làm ở cửa hàng tiện lợi!', 'Bạn đã hiểu lầm. Sửa thế nào?', [
   OK('啊，是我誤會你了，真的很抱歉。', 'A, là mình hiểu lầm bạn, thật sự xin lỗi.', 'zc6', ('沒事沒事！換成我，我也會先懷疑打鼓的。', 'Không sao không sao! Là mình thì mình cũng nghi thằng đánh trống trước.'), rel=2),
   OK('那你有沒有聽到什麼聲音？', 'Vậy bạn có nghe thấy tiếng gì không?', 'zc6', ('有！放假的時候聽過，好像是老歌，從你們那層來的。', 'Có! Hôm nghỉ mình từng nghe, hình như là nhạc xưa, từ tầng của bạn đấy.')),
   BAD('你不要騙我，一定是你。', 'Đừng lừa tôi, chắc chắn là bạn.', ('真的不是我啦！你看，我的班表。', 'Thật sự không phải mình mà! Bạn xem, lịch làm của mình đây.'), 'Chưa có bằng chứng mà nói 一定是你 thì dễ mất lòng. Khi sai, nói 是我誤會了.')],
   nat=('抱歉抱歉，我搞錯了。', '搞錯了: nhầm rồi, cách nhận lỗi thoải mái giữa người trẻ.')),
 zc6=T('kai', LAU, '不然今天晚上你仔細聽，看聲音是從哪裡來的。', 'Hay là tối nay bạn nghe kỹ xem tiếng đó từ đâu tới.', 'Nhận lời làm thám tử.', [
   OK('好，我一聽到就傳訊息給你。', 'Được, vừa nghe thấy là mình nhắn bạn ngay.', 'zc7', ('讚！三樓偵探，靠你了！', 'Tuyệt! Thám tử tầng ba, trông vào bạn đấy!')),
   OK('會不會是隔壁？可是隔壁只住了一位奶奶。', 'Liệu có phải phòng bên không? Nhưng bên đó chỉ có một bà cụ ở.', 'zc7', ('奶奶開演唱會？真的假的！', 'Bà cụ mở liveshow? Thật hay đùa vậy!'), rel=2),
   BAD('我是從越南來的。', 'Mình từ Việt Nam tới.', ('哈哈，我是說「聲音」從哪裡來啦！', 'Ha ha, mình nói "tiếng nhạc" từ đâu tới cơ!'), 'Chủ ngữ ở đây là 聲音 (tiếng động), không phải bạn.')]),
 zc7=T('kai', SMS, '十一點了！怎麼樣，聽到了嗎？', 'Mười một giờ rồi! Sao, nghe thấy chưa?', 'Báo điều bạn nghe được.', [
   OK('聽到了，是隔壁奶奶的收音機！', 'Nghe thấy rồi, là đài radio của bà phòng bên!', 'zc8', ('真的是奶奶！破案了！', 'Đúng là bà cụ! Phá án rồi!')),
   OK('是一首很老的歌，奶奶還跟著唱。', 'Là một bài hát rất xưa, bà còn hát theo nữa.', 'zc8', ('也太可愛了吧……這樣誰敢去罵她啊？', 'Đáng yêu quá đi… thế này ai dám mắng bà chứ?'), rel=2),
   BAD('我聽說了，是奶奶。', 'Mình nghe nói rồi, là bà cụ.', ('聽說？誰跟你說的？你不是在現場嗎？', 'Nghe nói? Ai nói với bạn? Chẳng phải bạn đang ở hiện trường sao?'), '聽說 là nghe người khác kể. Tự tai mình nghe thấy là 聽到.')],
   nar='Bạn áp tai vào tường. Tiếng hát xưa vọng qua từ phòng bà Ngô.'),
 zc8=T('wu', HANH, '你說什麼？大聲一點！奶奶耳朵不好。', 'Cháu nói gì cơ? Nói to lên! Tai bà kém lắm.', 'Mở lời với bà, nói chậm và rõ.', [
   OK('奶奶，您每天晚上都聽收音機嗎？', 'Bà ơi, tối nào bà cũng nghe đài ạ?', 'zc9', ('對啊！那是爺爺以前最愛的節目。', 'Ừ! Đó là chương trình ông nhà bà ngày xưa thích nhất.'), rel=2),
   OK('奶奶，您最近是不是聽不太清楚？', 'Bà ơi, dạo này có phải bà nghe không rõ lắm không ạ?', 'zc9', ('是啊，所以收音機要開大聲一點嘛！', 'Ừ, thế nên đài phải mở to lên chứ!')),
   OFF('奶奶，您太吵了，不要再聽了。', 'Bà ơi, bà ồn quá, đừng nghe nữa.', ('啊……不要聽了？可是，那是爺爺的……', 'A… đừng nghe nữa? Nhưng mà, đó là của ông…'), 'Câu này làm bà buồn mà chưa giải quyết được gì. Hãy hỏi thăm trước: 奶奶，您是不是聽不太清楚？')],
   nat=('奶奶，您晚上都有聽廣播喔？', '廣播: chương trình phát thanh. Người Đài Loan nói 聽廣播 hay 聽收音機 đều được.')),
 zc9=T('wu', HANH, '唉呀……是不是我吵到你睡覺了？怎麼不早說呢！', 'Ôi chao… có phải bà làm cháu mất ngủ không? Sao không nói sớm!', 'Thành thật mà vẫn ấm áp.', [
   OK('有一點。不過沒關係，我們一起想辦法。', 'Có một chút ạ. Nhưng không sao, mình cùng nghĩ cách bà nhé.', 'zc10', ('好，好。你這孩子，真乖。', 'Được, được. Con bé này ngoan thật.'), rel=2),
   OK('那些歌很好聽，只是晚上聲音大了一點。', 'Mấy bài đó hay lắm ạ, chỉ là buổi tối tiếng hơi to một chút.', 'zc10', ('你也喜歡？那奶奶教你唱！', 'Cháu cũng thích à? Thế bà dạy cháu hát!')),
   OFF('沒有，我每天都睡得很好。', 'Không ạ, ngày nào cháu cũng ngủ rất ngon.', ('可是……你的眼睛黑黑的耶，像熊貓。', 'Nhưng mà… mắt cháu thâm quầng kìa, như gấu trúc ấy.'), 'Giấu đi thì tối nay vẫn ồn. Nói thật mà nhẹ: 有一點，不過沒關係.')]),
 zc10=T('kai', HANH, '我有一個主意！我多一副耳機，送奶奶好不好？', 'Mình có ý này! Mình thừa một cái tai nghe, tặng bà nhé?', 'Chọn cách giải quyết.', [
   OK('太好了！我來教奶奶怎麼用。', 'Tuyệt quá! Để mình dạy bà cách dùng.', 'zcA', ('分工合作！我負責充電！', 'Chia nhau mà làm! Mình lo sạc pin!')),
   OK('好啊，不過我想先陪奶奶去檢查耳朵。', 'Được đó, nhưng mình muốn đưa bà đi khám tai trước.', 'zcB', ('對耶！我怎麼沒想到。我騎車載你們……啊，坐不下。', 'Ừ nhỉ! Sao mình không nghĩ ra. Mình chở hai người… à, không đủ chỗ.'), rel=2),
   BAD('好主意，我們把收音機丟掉吧。', 'Ý hay, mình vứt cái đài đi.', ('丟掉？那是爺爺留給她的耶！', 'Vứt đi? Đó là đồ ông để lại cho bà mà!'), '丟掉 là vứt đi. Chiếc đài là kỷ vật, cách tốt là giữ đài mà bớt tiếng.')],
   nar='Cửa cầu thang bật mở. A Khải chạy xuống, tay giơ cao một chiếc hộp.'),
 zcA=E('wu', HANH, '聽到了！聽到了！好像爺爺就在旁邊唱！', 'Nghe thấy rồi! Nghe thấy rồi! Cứ như ông đang hát ngay bên cạnh!', 'Mười một giờ, yên lặng', 'Đêm đó cả tầng ba lặng như tờ. Chỉ có bà Ngô đeo tai nghe, vừa cười vừa gõ nhịp lên thành ghế.'),
 zcB=E('wu', HANH, '醫生幫我戴了助聽器。……唉呀，原來你的聲音這麼好聽！', 'Bác sĩ đeo máy trợ thính cho bà rồi. …Ôi chao, hóa ra giọng cháu hay thế này!', 'Lần đầu nghe rõ', 'Bà Ngô đứng ở hành lang nghe tiếng mưa rất lâu. Bà bảo đã ba năm rồi bà tưởng trời không còn mưa nữa.')))

# ---------------------------------------------------------------- 4. Đòi lại tiền cọc
CH['thue4'] = dict(start='zd1', nodes=dict(
 zd1=T('luo', DT, '我是羅先生。什麼事？', 'La đây. Có chuyện gì?', 'Báo trước rằng bạn sẽ dọn đi.', [
   OK('羅先生您好，我下個月底要搬走，先跟您說一聲。', 'Chào ông La, cuối tháng sau tôi dọn đi, xin báo ông trước một tiếng.', 'zd2', ('下個月底。好，我記下來。', 'Cuối tháng sau. Được, tôi ghi lại.')),
   OK('公司要我去高雄上班，所以租約到期就不續租了。', 'Công ty cử tôi xuống Cao Hùng làm, nên hết hạn hợp đồng tôi không thuê tiếp nữa.', 'zd2', ('高雄？……好。工作要緊。', 'Cao Hùng? …Được. Công việc quan trọng.')),
   BAD('我明天就搬走，再見。', 'Mai tôi dọn đi luôn, tạm biệt.', ('明天？合約寫的是一個月前通知。', 'Mai? Hợp đồng ghi là báo trước một tháng.'), 'Hợp đồng đã sửa thành báo trước một tháng. Hãy nói rõ ngày: 我下個月底要搬走.')],
   nar='Gần một năm sau. Công ty chuyển bạn xuống Cao Hùng, bạn nhấc máy gọi cho chủ nhà.', nat=('羅先生，我租到下個月底，之後就不續租了。', '不續租: không thuê tiếp. Nói đúng từ này thì chủ nhà hiểu ngay.')),
 zd2=T('luo', DT, '照規矩，退租那天我去看房子。', 'Theo quy tắc, hôm trả phòng tôi tới xem nhà.', 'Hỏi hoặc hứa về ngày trả phòng.', [
   OK('好，我會先把房間打掃乾淨。', 'Vâng, tôi sẽ dọn phòng sạch sẽ trước.', 'zd3', ('嗯。星期六早上十點。', 'Ừm. Mười giờ sáng thứ Bảy.')),
   OK('請問當天就可以退押金嗎？', 'Cho hỏi trả cọc ngay hôm đó được không ạ?', 'zd3', ('看完房子再說。', 'Xem nhà xong rồi nói.')),
   BAD('好，那天我會退押金給您。', 'Vâng, hôm đó tôi sẽ trả tiền cọc cho ông.', ('……押金在我這裡。是我退給你。', '…Tiền cọc đang ở chỗ tôi. Là tôi trả lại cô.'), 'Người trả lại (退) tiền cọc là chủ nhà: 您退押金給我.')]),
 zd3=T('luo', PHONG3, '牆角這塊黑的，是你弄的吧？重新油漆，要扣一個月押金。', 'Chỗ đen ở góc tường này, cô làm phải không? Sơn lại phải trừ một tháng tiền cọc.', 'Dùng bằng chứng, giữ bình tĩnh.', [
   O('ok', '您看，這是搬進來那天拍的，那時候就有了。', 'Ông xem, đây là ảnh chụp hôm dọn vào, lúc đó đã có rồi ạ.', 'zd4', r=('……這張照片，是我叫你拍的。', '…Tấm ảnh này là tôi bảo cô chụp.'), need='anh', by='Nhờ bạn đã chụp căn phòng hôm nhận chìa khóa', rel=3),
   O('ok', '合約最後一頁有寫，這塊水漬本來就在。', 'Trang cuối hợp đồng có ghi, vết nước này vốn đã có sẵn ạ.', 'zd4', r=('……是我的字。沒錯。', '…Đúng là chữ của tôi. Không sai.'), need='ghi', by='Nhờ bạn đã ghi vết nước vào hợp đồng', rel=3),
   OK('這塊不是我弄的，您可以問小葉，她也看過。', 'Chỗ này không phải tôi làm, ông có thể hỏi Tiểu Diệp, cô ấy cũng thấy rồi.', 'zd4', ('小葉？她只會說採光很好。', 'Tiểu Diệp? Cô ấy chỉ biết nói ánh sáng tốt.')),
   OFF('對不起，都是我的錯。', 'Xin lỗi, đều là lỗi của tôi.', ('你的錯？那就扣囉。……你確定？', 'Lỗi của cô? Thế thì trừ nhé. …Cô chắc không?'), 'Đừng nhận lỗi mình không gây ra. Nói rõ sự thật: 這塊水漬本來就在.')],
   nar='Sáng thứ Bảy. Đồ đạc đã đóng thùng, sàn nhà bóng loáng. Ông La đi thẳng tới góc tường.', nat=('這個我搬進來之前就有了。', '……之前就有了: "có từ trước khi…", câu then chốt khi bị đổ lỗi.')),
 zd4=T('luo', PHONG3, '就算本來就有，油漆的錢，總要有人付。', 'Cho dù có sẵn từ trước, tiền sơn thì vẫn phải có người trả.', 'Đưa ra lý lẽ.', [
   OK('漏水是房子的問題，應該由房東處理。', 'Thấm nước là vấn đề của căn nhà, nên do chủ nhà xử lý ạ.', 'zd5', ('……你讓我想一想。', '…Để tôi nghĩ đã.'), rel=2),
   O('ok', '您說過，房子沒壞，一塊錢都不會少。', 'Ông từng nói, nhà không hỏng thì một đồng cũng không thiếu.', 'zd5', r=('……我說過？……我想一想。', '…Tôi nói thế à? …Để tôi nghĩ đã.'), need='hua', by='Nhờ bạn đã hỏi trước chuyện trả cọc', rel=3),
   OK('我住了一年，都很愛惜房子，希望您再考慮一下。', 'Tôi ở một năm, luôn giữ gìn căn nhà, mong ông cân nhắc lại ạ.', 'zd5', ('地板是很乾淨。……我想一想。', 'Sàn thì sạch thật. …Để tôi nghĩ.')),
   BAD('那請奶奶付吧。', 'Vậy để bà cụ trả đi.', ('關奶奶什麼事？', 'Liên quan gì tới bà cụ?'), 'Đẩy sang người không liên quan thì mất lý. Nói ai có trách nhiệm: 應該由房東處理.')]),
 zd5=T('lin', DT, '押金還沒退喔？哎唷，這個羅先生，小氣是出了名的啦！', 'Cọc còn chưa trả à? Ối dào, cái ông La này, keo kiệt có tiếng đấy!', 'Kể tình hình cho cô Lâm.', [
   OK('他說要想一想，已經五天了。', 'Ông ấy bảo để nghĩ, đã năm ngày rồi ạ.', 'zd6', ('五天！不能再等了，要寫訊息，留紀錄！', 'Năm ngày! Không đợi nữa, phải viết tin nhắn, để lại dấu vết!')),
   OK('阿姨，如果他一直不退，該怎麼辦？', 'Cô ơi, nếu ông ấy cứ không trả thì làm sao ạ?', 'zd6', ('可以去區公所申請調解，不用錢的啦！不過先傳訊息。', 'Có thể ra văn phòng quận xin hòa giải, không mất tiền đâu! Nhưng nhắn tin trước đã.'), rel=2),
   OFF('算了，錢送給他好了。', 'Thôi ạ, cho ông ấy luôn số tiền đó.', ('算了？哎唷，那是你辛苦賺的錢耶！', 'Thôi? Ối dào, đó là tiền cháu vất vả kiếm được mà!'), 'Tiền cọc là của bạn. 算了 là bỏ qua, chỉ nên dùng khi thật sự không cần.')],
   nar='Tối thứ Năm. Tin nhắn cuối của ông La vẫn chỉ có ba chữ: "再想想" (để nghĩ thêm).', nat=('他一直說再想想，都過五天了。', '都過五天了: "đã năm ngày rồi đấy", 都 tỏ ý sốt ruột.')),
 zd6=T('lin', DT, '那你要怎麼寫？念給阿姨聽聽看。', 'Thế cháu định viết thế nào? Đọc cho cô nghe thử.', 'Soạn tin nhắn đòi cọc.', [
   OK('「羅先生您好，我已經搬走了，請您在月底以前退還押金，謝謝。」', '"Chào ông La, tôi đã dọn đi rồi, xin ông trả lại tiền cọc trước cuối tháng, cảm ơn ông."', 'zd7', ('有日期，有禮貌，很好！傳出去！', 'Có ngày, có phép tắc, tốt lắm! Gửi đi!')),
   OK('「羅先生，月底以前如果沒有結果，我會申請調解。」', '"Ông La, nếu trước cuối tháng không có kết quả, tôi sẽ xin hòa giải."', 'zd7', ('哎唷，有氣勢！這樣他就會怕了啦！', 'Ối dào, có khí thế! Thế này là ông ấy sợ ngay!'), rel=2),
   BAD('「快還錢！不還的話，你就慘了！」', '"Trả tiền mau! Không trả thì ông thảm rồi!"', ('不行不行！這樣變成你在恐嚇他了啦！', 'Không được không được! Thế này thành ra cháu đe dọa ông ấy đấy!'), 'Lời đe dọa có thể khiến chính bạn gặp rắc rối. Viết rõ sự việc, số tiền, hạn chót là đủ.')]),
 zd7=T('luo', SMS, '看到了。不必去調解吧，那麼麻煩。', 'Tôi thấy rồi. Không cần hòa giải đâu, phiền phức thế.', 'Chọn cách giải quyết.', [
   OK('我也不想麻煩，那我們見面談，好嗎？', 'Tôi cũng không muốn phiền, vậy mình gặp nói chuyện được không ạ?', 'zd8', ('好。星期六下午兩點，月河咖啡。', 'Được. Hai giờ chiều thứ Bảy, cà phê Nguyệt Hà.')),
   OK('我覺得請別人幫忙看，對我們都公平。', 'Tôi thấy nhờ người khác xem giúp thì công bằng cho cả hai.', 'zd9', ('……公平。好，那就去。', '…Công bằng. Được, vậy thì đi.')),
   BAD('調解很好吃嗎？', 'Hòa giải ngon lắm à?', ('……你是餓了嗎？', '…Cô đói à?'), '調解 là hòa giải: có người thứ ba giúp hai bên thỏa thuận.')],
   nar='Hai phút sau, điện thoại rung.'),
 zd8=T('luo', 'Quán Nguyệt Hà', '我算過了，油漆三千塊。一人一半，怎麼樣？', 'Tôi tính rồi, tiền sơn ba nghìn. Mỗi người một nửa, thế nào?', 'Nhận hoặc giữ lập trường.', [
   OK('可以，但是請寫下來，今天就轉帳給我。', 'Được ạ, nhưng xin viết ra giấy, và chuyển khoản cho tôi ngay hôm nay.', 'zdA', ('好。你做事，跟我一樣清楚。', 'Được. Cô làm việc rõ ràng như tôi vậy.')),
   OK('謝謝您，可是水漬不是我造成的，我希望全部退還。', 'Cảm ơn ông, nhưng vết nước không phải do tôi gây ra, tôi mong được trả lại toàn bộ.', 'zdB', ('……', '…'), rel=2),
   BAD('一人一半？那我要左邊。', 'Mỗi người một nửa? Vậy tôi lấy bên trái.', ('我說的是錢，不是蛋糕。', 'Tôi nói tiền, không phải bánh ngọt.'), '一人一半 ở đây là chia đôi số tiền phải trả.')],
   nat=('那就寫個收據，今天轉給我，可以嗎？', '寫個收據: viết cái biên nhận. Thỏa thuận tiền bạc luôn nên có giấy.')),
 zd9=T('tiao', UB, '兩位請坐，一個一個來。請房客先說明。', 'Mời hai vị ngồi, lần lượt từng người. Mời người thuê trình bày trước.', 'Trình bày sự việc.', [
   OK('我搬進來的時候，牆角就有水漬了，我有紀錄。', 'Lúc tôi dọn vào, góc tường đã có vết nước rồi, tôi có ghi lại ạ.', 'zd10', ('好，紀錄我看到了，日期也很清楚。', 'Được, tôi đã xem bản ghi, ngày tháng cũng rõ ràng.')),
   OK('房子沒有損壞，所以我希望拿回兩個月的押金。', 'Căn nhà không bị hư hại, nên tôi mong lấy lại hai tháng tiền cọc.', 'zd10', ('你的要求很清楚。房東，請先讓她說完。', 'Yêu cầu của cô rất rõ. Chủ nhà, xin để cô ấy nói hết đã.')),
   BAD('他很小氣，他是壞人！', 'Ông ấy keo kiệt, ông ấy là người xấu!', ('請說事情，不要批評人。', 'Xin nói sự việc, đừng phê phán con người.'), 'Khi hòa giải, hãy nói thời gian, sự việc, yêu cầu. Chê bai làm bạn mất điểm.')]),
 zd10=T('tiao', UB, '房東擔心修理費太高。你有什麼建議嗎？', 'Chủ nhà lo phí sửa chữa quá cao. Cô có đề nghị gì không?', 'Đề nghị một cách mà cả hai cùng chịu được.', [
   OK('修理費不應該由我付，請他全部退還。', 'Phí sửa chữa không nên do tôi trả, xin ông ấy trả lại toàn bộ.', 'zdB', ('房客的說法有道理。羅先生，您的意思呢？', 'Người thuê nói có lý. Ông La, ý ông thế nào?')),
   OK('如果他把漏水修好，我可以介紹朋友來租。', 'Nếu ông ấy sửa xong chỗ thấm, tôi có thể giới thiệu bạn tới thuê.', 'zdC', ('這個提議對雙方都好。', 'Đề nghị này tốt cho cả hai bên.'), rel=3),
   BAD('我建議他多運動。', 'Tôi đề nghị ông ấy tập thể dục nhiều hơn.', ('……我是問修理費的事。', '…Tôi hỏi chuyện phí sửa chữa.'), '建議 là đề nghị, nhưng phải đúng chủ đề đang bàn: 修理費.')]),
 zdA=E('luo', 'Quán Nguyệt Hà', '轉好了，你看一下。……高雄熱，多喝水。', 'Chuyển xong rồi, cô xem đi. …Cao Hùng nóng, uống nhiều nước vào.', 'Nửa thùng sơn', 'Tin báo tiền về hiện lên. Ở ô ghi chú, ông La viết: "gửi người thuê tốt nhất từ trước tới nay".'),
 zdB=E('luo', DT, '兩個月，一塊錢都不少。……隔壁的吳奶奶是我媽。她說，你很照顧她。', 'Hai tháng, không thiếu một đồng. …Bà Ngô phòng bên là mẹ tôi. Bà bảo cháu chăm bà lắm.', 'Con trai của bà Ngô', 'Bạn nhớ lại chén chè đậu xanh và những đêm mười một giờ. Ông La ho một tiếng, rồi nói nhỏ câu "cảm ơn cháu" đầu tiên trong một năm.'),
 zdC=E('luo', UB, '漏水，我下星期就修。你的朋友……會不會煮綠豆湯？我媽愛喝。', 'Chỗ thấm, tuần sau tôi sửa. Bạn của cháu… có biết nấu chè đậu xanh không? Mẹ tôi thích uống.', 'Người thuê tiếp theo', 'Hóa ra bà Ngô là mẹ ông La. Tháng sau, căn phòng có người mới, góc tường trắng tinh, và chiếc bát hoa xanh lại bắt đầu đi qua đi lại.')))

VOC['thue'] = [('房租', 'tiền thuê nhà'), ('套房', 'phòng khép kín'), ('捷運', 'tàu điện'), ('押金', 'tiền cọc'), ('漏水', 'thấm nước, rò nước'), ('考慮', 'cân nhắc'), ('適合', 'phù hợp'), ('包含', 'bao gồm')]
VOC['thue2'] = [('簽約', 'ký hợp đồng'), ('房東', 'chủ nhà'), ('證件', 'giấy tờ tùy thân'), ('轉帳', 'chuyển khoản'), ('帳單', 'hóa đơn'), ('修理', 'sửa chữa'), ('寵物', 'thú cưng'), ('提早', 'sớm hơn dự định')]
VOC['thue3'] = [('鄰居', 'hàng xóm'), ('吵', 'ồn'), ('誤會', 'hiểu lầm'), ('抱歉', 'xin lỗi'), ('耳機', 'tai nghe'), ('收音機', 'đài radio'), ('仔細', 'kỹ, cẩn thận'), ('辦法', 'cách giải quyết')]
VOC['thue4'] = [('退租', 'trả phòng'), ('退還', 'hoàn trả'), ('紀錄', 'ghi chép, bằng chứng'), ('申請', 'xin, nộp đơn'), ('調解', 'hòa giải'), ('處理', 'xử lý'), ('公平', 'công bằng'), ('建議', 'đề nghị')]

AT5 = {'thue': dict(za1='3 12:10', za3='3 12:40', za5='3 18:30', za8='3 18:55', zaA='4 12:30', zaB='4 9:30'),
 'thue2': dict(zb1='6 9:20', zb2='6 10:00', zb9='6 17:00', zbB='6 17:10'),
 'thue3': dict(zc1='5 23:30', zc3='6 10:00', zc7='6 23:00', zc8='7 9:30', zc10='7 9:50', zcA='7 23:00', zcB='2 16:00'),
 'thue4': dict(zd1='1 19:00', zd3='6 10:00', zd5='4 19:30', zd7='4 20:10', zd8='6 14:00', zd9='2 10:00')}
for c in AT5:
    for i, t in AT5[c].items():
        d, h, m = re.split('[ :]', t); CH[c]['nodes'][i]['at'] = [int(d), int(h) * 60 + int(m)]
CH['thue3']['nodes']['zcB']['wx'] = 'mua'

P('ye', '房仲小葉', 'fáng zhòng Xiǎo Yè', 'Tiểu Diệp, môi giới nhà', '葉', 'g', 'f', [1.3, 1.14], 'Lời nào cũng như quảng cáo: 很搶手, 您運氣真好, 還在還在！')
P('luo', '羅先生', 'Luó xiān shēng', 'ông La, chủ nhà', '羅', 'b', 'm', [.62, .88], 'Khô khan, tính từng đồng: 照規矩, 寫下來. Nói ít nhưng giữ lời.')
P('wu', '吳奶奶', 'Wú nǎi nai', 'bà Ngô, phòng bên cạnh', '吳', 'o', 'f', [.86, .74], 'Nặng tai, hay hỏi 你說什麼？ Tự xưng 奶奶, lặp chữ: 好好好, 不急不急.')
P('kai', '阿凱', 'Ā Kǎi', 'A Khải, tầng trên, chơi trống', '凱', 'r', 'm', [1.0, 1.18], 'Xởi lởi, hay kêu 真的假的？ 沒事沒事, 也太……了吧.')
P('tiao', '調解委員', 'tiáo jiě wěi yuán', 'hòa giải viên', '調', 'v', 'f', [.92, .82], 'Điềm đạm, công bằng: 請, 一個一個來, 對雙方都好.')
W['roles'].append(dict(id='thue', zh='租屋族 · 阿梅', vi='Người thuê nhà', ds='Mai vừa có việc ở Đài Bắc, phải tự tìm phòng, ký hợp đồng và giữ lấy tiền cọc.', chs=['thue', 'thue2', 'thue3', 'thue4']))
W['chs'].update(thue=['Căn phòng có góc tường đen', 'A2–B1'], thue2=['Từng chữ trong hợp đồng', 'B1'], thue3=['Tiếng nhạc lúc mười một giờ', 'A2–B1'], thue4=['Hai tháng tiền cọc', 'B1–B2'])
W['facts'] += [['za5', 'ye', 'Khen "ánh sáng tự nhiên" cả lúc trời tối.'], ['zaB', 'ye', 'Bị hỏi khó thì đi hỏi chủ nhà thật.'], ['zb3', 'luo', 'Nói gì cũng muốn có dấu vết để lại.'], ['hua', 'luo', 'Từng hứa: nhà không hỏng thì trả đủ cọc.'], ['zd5', 'luo', 'Keo kiệt có tiếng, theo lời cô Lâm.'], ['zdB', 'luo', 'Là con trai bà Ngô.'], ['zdC', 'luo', 'Là con trai bà Ngô.'],
 ['za8', 'wu', 'Bảo khu nhà "yên tĩnh lắm", vì bà không nghe thấy gì.'], ['zb9', 'wu', 'Hay nấu chè cho hàng xóm.'], ['zbB', 'wu', 'Phòng bạn thuê từng là phòng học của con trai bà.'], ['zc8', 'wu', 'Đêm nào cũng nghe chương trình mà ông nhà bà thích.'],
 ['zc5', 'kai', 'Đánh trống nhưng luôn đeo tai nghe. Làm ca đêm ở cửa hàng tiện lợi.'], ['zd9', 'tiao', 'Chỉ nghe sự việc, không nghe lời chê bai.'], ['zd5', 'lin', 'Biết cách xin hòa giải miễn phí ở văn phòng quận.'], ['zc2', 'an', 'Từng rất hồi hộp khi nói chuyện với hàng xóm lần đầu.']]
