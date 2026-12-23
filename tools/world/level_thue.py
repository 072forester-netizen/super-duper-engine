"""Câu thoại dễ (A2) và khó (B2) cho mạch "Người thuê nhà". Câu gốc trong story5.py là bộ vừa. Cách viết: xem level4.py."""
# ---------------------------------------------------------------- 1. Tìm phòng
V('za1', 'A2', ('那個……阿梅，你找到房子了嗎？', 'À… Mai ơi, bạn tìm được nhà chưa?'), [
  ('還沒有，房子都很貴。', 'Chưa, nhà nào cũng đắt.', '對啊……台北的房子真的很貴。', 'Đúng rồi… nhà ở Đài Bắc đắt thật.'),
  ('還沒有，我不喜歡那些房間。', 'Chưa, mình không thích mấy phòng đó.', '沒關係，我們再找找看。', 'Không sao, mình tìm tiếp xem.'), None])
V('za1', 'B2', ('那個……阿梅，你租房子的事有眉目了嗎？宿舍不是快到期了？', 'À… Mai ơi, chuyện thuê nhà của bạn có manh mối gì chưa? Ký túc xá sắp hết hạn rồi mà?'), [
  ('預算有限，看來看去都是又小又舊的房子。', 'Ngân sách có hạn, xem đi xem lại toàn nhà vừa nhỏ vừa cũ.', '我懂……那個，照片跟實際常常差很多。', 'Mình hiểu… À, ảnh với thực tế thường khác nhau nhiều lắm.'),
  ('跑了三間，不是太吵就是離公司太遠。', 'Mình chạy xem ba phòng, không ồn quá thì cũng xa công ty quá.', '唉……總是差一點點，對不對？', 'Haizz… lúc nào cũng thiếu một chút, phải không?'),
  ('已經到期了，所以我不用再找了。', 'Hết hạn rồi, nên mình không cần tìm nữa.', '咦？到期了……那你今天晚上要睡哪裡？', 'Ơ? Hết hạn rồi… thế tối nay bạn ngủ ở đâu?', '到期 là hết hạn. Hết hạn ở thì càng phải tìm nhà gấp, nên câu này tự mâu thuẫn.')])
V('za2', 'A2', ('你想要什麼房間？我幫你找。', 'Bạn muốn phòng thế nào? Mình tìm giúp.'), [
  ('我想要有浴室的房間，在捷運站旁邊。', 'Mình muốn phòng có nhà tắm, cạnh ga tàu điện.', '這種叫「套房」。我傳一個網站給你！', 'Loại đó gọi là "套房" (phòng khép kín). Mình gửi bạn một trang web nhé!'),
  ('我想要便宜、安靜的房間。', 'Mình muốn phòng rẻ và yên tĩnh.', '安靜……我也喜歡。我傳一個網站給你。', 'Yên tĩnh… mình cũng thích. Mình gửi bạn một trang web.'), None])
V('za2', 'B2', ('你有什麼條件是絕對不能讓步的？我可以幫你留意。', 'Điều kiện nào bạn nhất định không nhượng bộ? Mình để ý giúp cho.'), [
  ('至少要有獨立衛浴，通勤最好不要超過半小時。', 'Ít nhất phải có nhà vệ sinh riêng, đi làm tốt nhất đừng quá nửa tiếng.', '那就是套房了。我傳一個租屋網站給你！', 'Vậy là phòng khép kín rồi. Mình gửi bạn một trang tìm nhà nhé!'),
  ('設備簡單沒關係，但隔音一定要好。', 'Đồ đạc đơn giản không sao, nhưng cách âm nhất định phải tốt.', '隔音……這個要親自去聽才知道。我傳一個網站給你。', 'Cách âm… cái này phải tự tới nghe mới biết. Mình gửi bạn một trang web.'),
  ('我絕對不會讓座的。', 'Mình nhất quyết không nhường ghế đâu.', '那個……我說的是「讓步」，不是捷運上的讓座。', 'À… mình nói "nhượng bộ", không phải nhường ghế trên tàu.', '讓步 là nhượng bộ, 讓座 là nhường ghế.')])
V('za3', 'A2', ('您好，我是小葉！您想看那間套房嗎？', 'Chào chị, em là Tiểu Diệp! Chị muốn xem căn phòng đó ạ?'), [
  ('對，那間房間還有嗎？', 'Đúng, phòng đó còn không?', '有有有！您運氣真好！', 'Có có có! Chị may thật đấy!'),
  ('對，一個月多少錢？在哪裡？', 'Đúng, một tháng bao nhiêu tiền? Ở đâu vậy?', '一萬二！離捷運站很近喔！', 'Mười hai nghìn! Gần ga tàu điện lắm ạ!'), None])
V('za3', 'B2', ('您好，月河房屋小葉為您服務！您詢問的那間套房，條件真的沒話說喔！', 'Chào chị, Tiểu Diệp bên nhà đất Nguyệt Hà xin phục vụ! Căn phòng chị hỏi, điều kiện thật sự không chê vào đâu được!'), [
  ('請問那間還沒租出去吧？我擔心網站沒有更新。', 'Phòng đó chưa cho thuê mất chứ? Tôi lo trang web chưa cập nhật.', '還在還在！剛剛才有人取消，您運氣真好！', 'Còn ạ, còn ạ! Vừa có người hủy xong, chị may thật đấy!'),
  ('照片看起來不錯，不過我想確認實際的坪數跟屋齡。', 'Ảnh trông ổn, nhưng tôi muốn xác nhận diện tích thật và tuổi của căn nhà.', '八坪，屋齡三十年……但是保養得像新的一樣！', 'Tám bình, nhà ba mươi năm… nhưng giữ gìn như mới ạ!'),
  ('既然沒話說，那我們就不用說了。', 'Đã không còn gì để nói thì khỏi nói nữa.', '欸欸，別掛電話！我是說「好得沒話說」！', 'Ấy ấy, chị đừng cúp máy! Ý em là "tốt khỏi chê"!', '沒話說 ở đây là khen: tốt tới mức không chê được. Đừng hiểu theo từng chữ.')])
V('za4', 'A2', ('很多人想看這間！您什麼時候有空？', 'Nhiều người muốn xem phòng này lắm! Khi nào chị rảnh ạ?'), [
  ('今天晚上六點半，可以嗎？', 'Sáu rưỡi tối nay được không?', '可以！我在樓下等您！', 'Được ạ! Em đợi chị dưới nhà!'),
  ('我今天下班以後有空。', 'Hôm nay sau giờ làm tôi rảnh.', '那六點半見！', 'Vậy sáu rưỡi gặp chị!'),
  ('我有空房間。', 'Tôi có phòng trống.', '呵呵，我是問您的「時間」！', 'Hi hi, em hỏi "thời gian" của chị ạ!', '有空 là rảnh. 空房間 là phòng trống.')])
V('za4', 'B2', ('這間詢問度超高，晚一步可能就被別人訂走了！您今天抽得出時間嗎？', 'Phòng này nhiều người hỏi lắm, chậm một bước là người khác đặt mất! Hôm nay chị thu xếp được thời gian không ạ?'), [
  ('我六點下班，最快也要六點半才到得了。', 'Sáu giờ tôi tan làm, nhanh nhất cũng phải sáu rưỡi mới tới được.', '六點半沒問題！我一定幫您保留到那個時候！', 'Sáu rưỡi không vấn đề gì! Em nhất định giữ cho chị tới lúc đó!'),
  ('晚上我可以，不過看完我不一定會馬上決定。', 'Buổi tối thì được, nhưng xem xong chưa chắc tôi quyết định ngay.', '沒關係！六點半，您看了一定會喜歡！', 'Không sao ạ! Sáu rưỡi, chị xem là thích ngay!'),
  ('我抽不出來，抽屜卡住了。', 'Tôi rút không ra, ngăn kéo bị kẹt rồi.', '抽屜？我是說「抽時間」啦！', 'Ngăn kéo ạ? Em nói "thu xếp thời gian" cơ!', '抽時間 là dành ra chút thời gian. 抽屜 là ngăn kéo.')])
V('za5', 'A2', ('請進！您看，這個房間很亮吧？', 'Mời vào! Chị xem, phòng này sáng chứ ạ?'), [
  ('現在是晚上，我看不到太陽。', 'Bây giờ là buổi tối, tôi không thấy mặt trời.', '呃……可是燈很亮啊！', 'Ờ… nhưng đèn sáng mà!'),
  ('早上有太陽嗎？', 'Buổi sáng có nắng không?', '有！早上太陽會從這裡進來。', 'Có ạ! Buổi sáng nắng vào từ chỗ này.'),
  ('對，你的衣服很漂亮。', 'Ừ, áo của em đẹp lắm.', '謝謝！不過，我說的是「很亮」喔。', 'Cảm ơn chị! Nhưng em nói "sáng" cơ ạ.', '亮 là sáng, 漂亮 là đẹp. Hai từ có chung một chữ.')])
V('za5', 'B2', ('請進請進！這間採光、通風都是一流的，住進來心情都會變好！', 'Mời vào, mời vào! Phòng này ánh sáng, thoáng khí đều hạng nhất, dọn vào là tâm trạng tốt lên ngay!'), [
  ('外面天都黑了，您是怎麼看出來的？', 'Ngoài trời tối đen rồi, em nhìn ra bằng cách nào vậy?', '呃……憑我的專業！還有，這幾盞燈也不錯嘛！', 'Ờ… nhờ chuyên môn của em! Với lại mấy cái đèn này cũng tốt mà!'),
  ('窗戶對面就是牆，白天真的不需要開燈嗎？', 'Đối diện cửa sổ là bức tường, ban ngày thật sự không cần bật đèn sao?', '早上九點以前……陽光會從旁邊照進來一點點！', 'Trước chín giờ sáng… nắng sẽ lọt vào từ bên cạnh một chút xíu ạ!'),
  ('通風很好，那我會不會感冒？', 'Thoáng gió thế, vậy tôi có bị cảm không?', '呵呵，通風是空氣好，不是一直吹風啦！', 'Hi hi, thoáng khí là không khí tốt, không phải gió thổi suốt đâu ạ!', '通風 là thoáng khí, một ưu điểm của phòng.')])
V('za6', 'A2', ('這裡有冷氣，也有冰箱。您還想看什麼？', 'Ở đây có điều hòa, có cả tủ lạnh. Chị còn muốn xem gì ạ?'), [
  ('我可以看一下浴室的水嗎？', 'Tôi xem nước trong phòng tắm một chút được không?', '可以可以！您看，水很大喔！', 'Được ạ, được ạ! Chị xem, nước mạnh lắm!'),
  ('這裡為什麼黑黑的？', 'Sao chỗ này đen đen vậy?', '喔，那個……以前下雨，水會進來。現在好了！', 'À, cái đó… trước đây trời mưa thì nước vào. Giờ ổn rồi ạ!'), None])
V('za6', 'B2', ('家具家電一應俱全，拎著行李就能入住！還有哪裡想再確認的嗎？', 'Nội thất, đồ điện đủ cả, xách hành lý là vào ở được! Chị còn chỗ nào muốn kiểm tra thêm không ạ?'), [
  ('我想試一下水壓，順便看看排水順不順。', 'Tôi muốn thử áp lực nước, tiện xem thoát nước có trôi không.', '哇，您是內行人！請請請，隨便試！', 'Ôi, chị là người sành rồi! Mời mời mời, chị cứ thử!'),
  ('牆角這片水漬，是不是代表這裡漏過水？', 'Mảng vết nước ở góc tường này, có phải là chỗ này từng bị thấm không?', '喔，那個……樓上以前漏過水，房東說處理好了啦。', 'À, cái đó… trước đây tầng trên bị rò nước, chủ nhà bảo xử lý xong rồi ạ.'),
  ('我沒有行李，所以不能入住。', 'Tôi không có hành lý nên không vào ở được.', '呵呵，那只是一種說法，意思是什麼都有了！', 'Hi hi, đó chỉ là cách nói, ý là có sẵn mọi thứ rồi ạ!', '拎著行李就能入住 là cách quảng cáo: phòng đủ đồ, chỉ cần mang hành lý tới.')])
V('za7', 'A2', ('一個月一萬二，還要給兩個月的押金。可以嗎？', 'Một tháng mười hai nghìn, còn phải đưa hai tháng tiền cọc. Được không ạ?'), [
  ('水、電跟網路也要付錢嗎？', 'Nước, điện và mạng cũng phải trả tiền à?', '水跟網路不用，電要付喔。', 'Nước và mạng thì không, điện thì phải trả ạ.'),
  ('我想住一年，可以便宜一點嗎？', 'Tôi muốn ở một năm, rẻ hơn chút được không?', '我問問看……房東說一萬一千五！', 'Để em hỏi… Chủ nhà bảo mười một nghìn rưỡi!'), None])
V('za7', 'B2', ('月租一萬二，押金兩個月，以這個地段來說，已經算很划算了！您覺得呢？', 'Tiền thuê mười hai nghìn một tháng, cọc hai tháng, với khu này thì đã là rất hời rồi! Chị thấy sao ạ?'), [
  ('除了房租，每個月還有哪些額外的費用？', 'Ngoài tiền thuê, mỗi tháng còn những khoản phát sinh nào?', '電費要另外算，水費跟網路都包了，沒有管理費！', 'Tiền điện tính riêng, nước và mạng bao hết, không có phí quản lý ạ!'),
  ('如果我一次簽一年，房東願不願意降一點？', 'Nếu tôi ký luôn một năm, chủ nhà có chịu giảm chút không?', '我幫您爭取……成功！一萬一千五，這是底線了喔！', 'Để em xin giúp… Thành công! Mười một nghìn rưỡi, đây là mức thấp nhất rồi ạ!'),
  ('這種房子也敢收一萬二？', 'Phòng thế này mà cũng dám lấy mười hai nghìn?', '唉……您這樣講，我很難幫您跟房東談耶。', 'Haizz… chị nói vậy thì em khó thương lượng với chủ nhà giúp chị lắm.', 'Chê thẳng làm người giúp bạn mất hứng. Đưa điều kiện đổi lấy giá: 如果我一次簽一年……')])
V('za8', 'A2', ('你住這裡嗎？我沒看過你！', 'Cháu sống ở đây à? Bà chưa thấy cháu bao giờ!'), [
  ('奶奶好，我來看房子。', 'Cháu chào bà, cháu tới xem phòng ạ.', '好啊好啊，來住奶奶旁邊！', 'Tốt quá tốt quá, tới ở cạnh bà nhé!'),
  ('奶奶，這裡晚上很安靜嗎？', 'Bà ơi, ở đây buổi tối yên tĩnh không ạ?', '你說什麼？……喔，很安靜！我什麼都聽不到！', 'Cháu nói gì cơ? …À, yên tĩnh lắm! Bà chẳng nghe thấy gì hết!'),
  ('對，我是學生。', 'Vâng, cháu là học sinh.', '學生？奶奶是問你住不住這裡啦！', 'Học sinh? Bà hỏi cháu có sống ở đây không cơ!', 'Bà hỏi 你住這裡嗎. Đáp: 還沒有，我來看房子.')])
V('za8', 'B2', ('唉呀，好久沒有年輕人搬來了！你是要租隔壁這間嗎？', 'Ôi chao, lâu lắm rồi mới có người trẻ dọn tới! Cháu định thuê phòng bên cạnh này à?'), [
  ('我還在考慮，今天先來了解一下環境。', 'Cháu còn đang cân nhắc, hôm nay tới tìm hiểu khu này trước ạ.', '環境好得很！鄰居也好，就是我嘛！', 'Khu này tốt lắm! Hàng xóm cũng tốt, là bà đây này!'),
  ('如果真的租下來，想請教您，這邊晚上會不會很吵？', 'Nếu cháu thuê thật thì cho cháu hỏi, ở đây buổi tối có ồn lắm không ạ?', '你說什麼？……吵？不會不會，我從來沒聽過什麼聲音！', 'Cháu nói gì cơ? …Ồn? Không không, bà chưa từng nghe thấy tiếng gì cả!'),
  ('我不年輕了，您看錯了。', 'Cháu không trẻ nữa, bà nhìn nhầm rồi.', '哈哈，在奶奶面前，誰都是年輕人！', 'Ha ha, đứng trước bà thì ai cũng là người trẻ!', 'Bà đang chào đón, không cần đính chính. Hãy trả lời câu hỏi: 我還在考慮.')])
V('za9', 'A2', ('您喜歡嗎？今天先付一點錢，好不好？', 'Chị thích không ạ? Hôm nay trả trước một chút tiền nhé?'), [
  ('我要想一想，明天早上告訴您。', 'Tôi phải nghĩ đã, sáng mai sẽ nói với em.', '好……那您要早一點打給我喔！', 'Vâng… vậy chị gọi cho em sớm nhé!'),
  ('我喜歡，可是我想先看合約。', 'Tôi thích, nhưng tôi muốn xem hợp đồng trước.', '合約啊……好，我去問房東。', 'Hợp đồng ạ… Vâng, em đi hỏi chủ nhà.'), None])
V('za9', 'B2', ('說真的，等一下還有一組客人要來看。您要是喜歡，先下訂比較保險！', 'Nói thật, lát nữa còn một nhóm khách tới xem. Nếu chị thích thì đặt cọc trước cho chắc ạ!'), [
  ('謝謝您提醒，但我習慣想清楚再決定，明天中午前給您答覆。', 'Cảm ơn em đã nhắc, nhưng tôi quen nghĩ kỹ rồi mới quyết, trước trưa mai sẽ trả lời em.', '好……那我盡量幫您擋一下！', 'Vâng… vậy em cố giữ chân họ giúp chị!'),
  ('我有意願，不過請先把合約給我看，沒問題我就簽。', 'Tôi có ý thuê, nhưng xin cho tôi xem hợp đồng trước, không vấn đề gì tôi ký.', '這麼謹慎！好，我請房東今晚就準備。', 'Cẩn thận thế ạ! Vâng, em nhờ chủ nhà chuẩn bị ngay tối nay.'),
  ('那我先付全額，合約有空再補就好。', 'Vậy tôi trả đủ luôn, hợp đồng khi nào rảnh bổ sung là được.', '全額？您……這樣連我都替您擔心耶。', 'Trả đủ ạ? Chị… thế này tới em còn lo thay chị.', 'Trả tiền trước, hợp đồng sau là cách dễ mất tiền nhất. Hãy đòi xem hợp đồng trước.')])
V('zaA', 'A2', ('房東說可以！星期六早上十點，請帶證件來！', 'Chủ nhà bảo được ạ! Mười giờ sáng thứ Bảy, chị mang giấy tờ tới nhé!'))
V('zaA', 'B2', ('恭喜您搶到了！星期六早上十點簽約，請準備好證件，房東很重視規矩喔！', 'Chúc mừng chị giành được rồi! Mười giờ sáng thứ Bảy ký hợp đồng, chị chuẩn bị sẵn giấy tờ nhé, chủ nhà rất trọng quy tắc đấy ạ!'))
V('zaB', 'A2', ('合約在這裡，請您先看。我們星期六十點見！', 'Hợp đồng đây ạ, mời chị xem trước. Mười giờ thứ Bảy gặp nhau!'))
V('zaB', 'B2', ('合約寄過去了！房東還問我，這位房客是不是當律師的呢。星期六十點見！', 'Em gửi hợp đồng qua rồi ạ! Chủ nhà còn hỏi em, vị khách này có phải làm luật sư không. Mười giờ thứ Bảy gặp chị!'))
# ---------------------------------------------------------------- 2. Ký hợp đồng
V('zb1', 'A2', ('你是明安的朋友喔？今天要簽約，對不對？要小心啦！', 'Cháu là bạn của Minh An à? Hôm nay ký hợp đồng đúng không? Phải cẩn thận đấy!'), [
  ('阿姨好，我要看什麼？', 'Cháu chào cô, cháu phải xem gì ạ?', '看押金多少，看東西壞了誰付錢！', 'Xem cọc bao nhiêu, xem đồ hỏng thì ai trả tiền!'),
  ('阿姨，很多字我看不懂。', 'Cô ơi, nhiều chữ cháu đọc không hiểu.', '不懂就要問！不要怕啦！', 'Không hiểu thì phải hỏi! Đừng sợ!'),
  ('我很小，今年二十四歲。', 'Cháu nhỏ, năm nay hai mươi bốn tuổi.', '哎唷，「小心」不是說你年紀小啦！', 'Ối dào, "cẩn thận" đâu phải nói cháu nhỏ tuổi!', '小心 là cẩn thận, không liên quan tới tuổi hay cỡ.')])
V('zb1', 'B2', ('你就是明安常提起的阿梅喔？哎唷，簽約這種事，寧可囉嗦一點，也不能吃虧啦！', 'Cháu là Mai mà Minh An hay nhắc tới đấy à? Ối dào, chuyện ký hợp đồng thì thà lắm lời một chút còn hơn chịu thiệt!'), [
  ('阿姨好，哪些條款是最容易出問題的？', 'Cháu chào cô, những điều khoản nào dễ xảy ra vấn đề nhất ạ?', '押金怎麼退、誰負責修繕、提早解約罰多少，這三條最要緊！', 'Cọc trả thế nào, ai lo sửa chữa, hủy sớm phạt bao nhiêu, ba điều đó quan trọng nhất!'),
  ('我怕有些用詞太專業，簽了才發現理解錯了。', 'Cháu sợ có từ chuyên môn quá, ký rồi mới biết mình hiểu sai.', '那就請他用白話解釋一遍！解釋不清楚的，就不要簽！', 'Thì bảo ông ấy giải thích lại bằng lời thường! Giải thích không rõ thì đừng ký!'),
  ('我不會吃蝦的，請放心。', 'Cháu không ăn tôm đâu, cô yên tâm.', '哎唷，是「吃虧」不是「吃蝦」啦！', 'Ối dào, là "chịu thiệt" chứ không phải "ăn tôm"!', '吃虧 (chīkuī) là chịu thiệt. 吃蝦 (chī xiā) là ăn tôm.')])
V('zb2', 'A2', ('我姓羅，是房東。請給我看你的證件。', 'Tôi họ La, chủ nhà. Cho tôi xem giấy tờ của cô.'), [
  ('羅先生好，這是我的居留證。', 'Chào ông La, đây là thẻ cư trú của tôi.', '嗯。好。', 'Ừm. Được.'),
  ('好。我也想看您的證件，可以嗎？', 'Vâng. Tôi cũng muốn xem giấy tờ của ông, được không ạ?', '哦？可以。你看。', 'Ồ? Được. Cô xem đi.'),
  ('我沒有證件，我有手機。', 'Tôi không có giấy tờ, tôi có điện thoại.', '手機不能證明你是誰。', 'Điện thoại không chứng minh được cô là ai.', '證件 là giấy tờ có tên và ảnh của bạn, như 居留證 hoặc 護照.')])
V('zb2', 'B2', ('敝姓羅，是這裡的房東。照規矩，簽約前先核對雙方身分。', 'Tôi họ La, chủ nhà này. Theo quy tắc, trước khi ký phải đối chiếu thân phận hai bên.'), [
  ('應該的，這是我的居留證，影本我也準備好了。', 'Nên thế ạ, đây là thẻ cư trú của tôi, bản sao tôi cũng chuẩn bị rồi.', '嗯。影本上寫「僅供租屋使用」，免得被人拿去亂用。', 'Ừm. Trên bản sao ghi "chỉ dùng để thuê nhà", kẻo bị người ta đem dùng bậy.'),
  ('既然是核對雙方，也麻煩您出示房屋所有權的文件。', 'Đã là đối chiếu hai bên, cũng phiền ông cho xem giấy tờ sở hữu nhà ạ.', '……很好。很少有房客會問這一句。', '…Rất tốt. Hiếm có người thuê nào hỏi câu này.'),
  ('您不必客氣，叫我阿梅就好，不用核對了。', 'Ông khỏi khách sáo, gọi tôi là Mai được rồi, khỏi đối chiếu.', '我不是客氣。這是程序。', 'Tôi không khách sáo. Đây là thủ tục.', '核對身分 là kiểm tra giấy tờ, một bước cần có, không phải lời xã giao.')])
V('zb3', 'A2', ('住一年，押金兩個月，每個月五號以前給我房租。好嗎？', 'Ở một năm, cọc hai tháng, đưa tiền thuê cho tôi trước mùng năm mỗi tháng. Được không?'), [
  ('好。我可以從銀行轉錢給您嗎？', 'Vâng. Tôi chuyển tiền từ ngân hàng cho ông được không ạ?', '可以。轉完告訴我。', 'Được. Chuyển xong báo tôi.'),
  ('我搬走的時候，您會還我押金嗎？', 'Lúc tôi dọn đi, ông có trả lại tiền cọc cho tôi không ạ?', '房子沒壞，就全部還你。一塊錢都不會少。', 'Nhà không hỏng thì trả cô hết. Một đồng cũng không thiếu.'), None],
  alt=('小葉說你會講價。好，一萬一千五。押金兩個月，每個月五號以前給我房租。', 'Tiểu Diệp bảo cô biết trả giá. Được, mười một nghìn rưỡi. Cọc hai tháng, đưa tiền thuê trước mùng năm mỗi tháng.'))
V('zb3', 'B2', ('租期一年，押金兩個月，租金最晚每月五號入帳，逾期我會打電話。有異議嗎？', 'Thời hạn một năm, cọc hai tháng, tiền thuê chậm nhất mùng năm mỗi tháng phải vào tài khoản, quá hạn tôi sẽ gọi. Có ý kiến gì không?'), [
  ('沒有異議，我會設定自動轉帳，免得忘記。', 'Tôi không có ý kiến, tôi sẽ đặt chuyển khoản tự động để khỏi quên.', '自動轉帳。好，省得我打電話。', 'Chuyển tự động. Tốt, đỡ mất công tôi gọi.'),
  ('想先跟您確認，押金在什麼情況下會被扣？', 'Tôi muốn xác nhận trước với ông, tiền cọc sẽ bị trừ trong trường hợp nào ạ?', '人為損壞才扣。房子沒壞，一塊錢都不會少。', 'Do người làm hỏng mới trừ. Nhà không hỏng thì một đồng cũng không thiếu.'),
  ('我沒有異議，因為我不知道這個月有幾號。', 'Tôi không có ý kiến, vì tôi không biết tháng này có mấy ngày.', '……每個月都有五號。', '…Tháng nào cũng có mùng năm.', '異議 là ý kiến phản đối. Vế sau không liên quan. Muốn hỏi thêm thì nói 想先跟您確認……')],
  alt=('聽小葉說，你很會討價還價。也罷，一萬一千五。租期一年，押金兩個月，每月五號前入帳。', 'Nghe Tiểu Diệp nói cô rất giỏi mặc cả. Thôi được, mười một nghìn rưỡi. Thời hạn một năm, cọc hai tháng, vào tài khoản trước mùng năm mỗi tháng.'))
V('zb4', 'A2', ('電費一度五塊錢。', 'Tiền điện năm đồng một số.'), [
  ('可以看電力公司的帳單算錢嗎？', 'Tính tiền theo hóa đơn của công ty điện được không ạ?', '……可以。你很聰明。', '…Được. Cô thông minh đấy.'),
  ('我可以先拍電表嗎？', 'Tôi chụp đồng hồ điện trước được không ạ?', '可以。拍清楚。', 'Được. Chụp cho rõ.'), None])
V('zb4', 'B2', ('電費每度五塊，每兩個月結算一次。以前的房客都是這樣算的。', 'Tiền điện năm đồng một số, hai tháng tính một lần. Người thuê trước đều tính như thế.'), [
  ('據我了解，每度的價錢不能超過帳單上的平均電價。', 'Theo tôi được biết, giá mỗi số không được vượt quá giá điện trung bình trên hóa đơn.', '……你查得很仔細。好，以帳單為準。', '…Cô tra kỹ đấy. Được, lấy hóa đơn làm chuẩn.'),
  ('那起算的度數，我們今天一起拍照記錄，好嗎？', 'Vậy số điện bắt đầu tính, hôm nay mình cùng chụp ảnh ghi lại nhé?', '好習慣。以後沒得吵。', 'Thói quen tốt. Sau này khỏi cãi.'),
  ('以前的房客一定很有錢。', 'Người thuê trước chắc giàu lắm.', '他有沒有錢，跟電費沒關係。', 'Anh ta có tiền hay không chẳng liên quan tới tiền điện.', 'Nói bóng gió không giúp được gì. Hãy hỏi thẳng cách tính: 可以照帳單算嗎？')])
V('zb5', 'A2', ('東西壞了，要打電話給我。', 'Đồ hỏng thì phải gọi cho tôi.'), [
  ('冷氣壞了，誰要付錢？', 'Điều hòa hỏng thì ai phải trả tiền ạ?', '太舊了，壞了，我付。你弄壞的，你付。', 'Cũ quá mà hỏng thì tôi trả. Cô làm hỏng thì cô trả.'),
  ('好。這個可以寫在合約上嗎？', 'Vâng. Điều này viết vào hợp đồng được không ạ?', '可以。寫下來比較清楚。', 'Được. Viết ra cho rõ.'), None])
V('zb5', 'B2', ('設備如果故障，務必先通知我。沒經過我同意就找人來修，費用自理。', 'Thiết bị mà hỏng thì nhất định phải báo tôi trước. Chưa được tôi đồng ý mà gọi người tới sửa thì tự chịu tiền.'), [
  ('自然老化造成的故障，應該是由您負擔吧？', 'Hỏng do cũ đi tự nhiên thì chắc là ông chịu chứ ạ?', '那當然。人為的，才算你的。', 'Đương nhiên. Do người làm thì mới tính cho cô.'),
  ('那麼雙方各自負責的範圍，能不能明確寫進合約？', 'Vậy phần trách nhiệm của mỗi bên có thể ghi rõ vào hợp đồng không ạ?', '可以。白紙黑字，大家都安心。', 'Được. Giấy trắng mực đen, ai cũng yên tâm.'),
  ('費用自理，就是您自己處理的意思吧？', '"Phí tự lo" nghĩa là ông tự xử lý, đúng không ạ?', '不是我。是「你」自己付錢。', 'Không phải tôi. Là "cô" tự trả tiền.', '費用自理 là người làm tự trả tiền. Ở đây là người thuê, không phải chủ nhà.')])
V('zb6', 'A2', ('這裡不可以養貓、養狗，晚上也要安靜。', 'Ở đây không được nuôi mèo, nuôi chó, buổi tối cũng phải yên lặng.'), [
  ('好，我沒有貓，也沒有狗。', 'Vâng, tôi không có mèo, cũng không có chó.', '嗯。很好。', 'Ừm. Rất tốt.'),
  ('好。我的朋友可以來玩嗎？', 'Vâng. Bạn tôi tới chơi được không ạ?', '可以。不要太晚。', 'Được. Đừng muộn quá.'),
  ('沒問題，我只養一隻小狗。', 'Không vấn đề gì, tôi chỉ nuôi một con chó nhỏ.', '小狗也是狗。', 'Chó nhỏ cũng là chó.', 'Đã nói không được nuôi chó thì chó nhỏ cũng không được. Đáp: 我沒有養寵物.')])
V('zb6', 'B2', ('不能養寵物，十點以後請降低音量。這棟樓的住戶大多上了年紀，禁不起吵。', 'Không được nuôi thú cưng, sau mười giờ xin giảm âm lượng. Người ở tòa này phần lớn đã có tuổi, không chịu được ồn.'), [
  ('您放心，我作息很規律，也會提醒來訪的朋友。', 'Ông yên tâm, tôi sinh hoạt rất điều độ, cũng sẽ nhắc bạn bè tới chơi.', '嗯。希望你說到做到。', 'Ừm. Mong cô nói được làm được.'),
  ('我能配合。不過，如果家人來台灣，可以借住幾天嗎？', 'Tôi làm theo được ạ. Nhưng nếu người nhà sang Đài Loan thì ở nhờ vài hôm được không ạ?', '家人可以。事先告訴我，幾個人、住幾天。', 'Người nhà thì được. Báo trước cho tôi, mấy người, ở mấy ngày.'),
  ('上了年紀的人，本來就聽不到吧？', 'Người có tuổi thì vốn đâu có nghe thấy gì?', '……這種話，不要在我面前說。', '…Đừng nói câu đó trước mặt tôi.', 'Câu này thiếu tôn trọng người già. Hãy hứa giữ yên lặng: 我會注意音量.')])
V('zb7', 'A2', ('好了，請在這裡寫你的名字。', 'Xong rồi, mời cô viết tên vào đây.'), [
  ('等一下，這裡寫「早一點搬走，不還押金」，我覺得不好。', 'Khoan đã, chỗ này ghi "dọn đi sớm thì không trả cọc", tôi thấy không ổn ạ.', '……好，我改。搬走以前一個月告訴我，就可以。', '…Được, tôi sửa. Trước khi dọn một tháng báo tôi là được.'),
  ('請等一下，我還沒看完。', 'Xin đợi một chút, tôi chưa đọc xong ạ.', '慢慢看。……第九條我改一下：搬走以前一個月告訴我。', 'Cứ đọc từ từ. …Điều chín để tôi sửa: trước khi dọn một tháng báo tôi.'),
  ('好，我不看了，字太多。', 'Vâng, tôi không đọc nữa, nhiều chữ quá.', '字多，更要看。', 'Nhiều chữ thì càng phải đọc.', 'Chưa đọc xong thì đừng ký. Nói 請等一下，我還沒看完.')])
V('zb7', 'B2', ('如果都沒有疑問，就請在最後一頁簽名蓋章。', 'Nếu không còn thắc mắc gì, mời cô ký tên đóng dấu ở trang cuối.'), [
  ('第九條規定提前解約就沒收全部押金，這對我不太公平。', 'Điều chín quy định hủy hợp đồng sớm thì tịch thu toàn bộ tiền cọc, điều này không công bằng với tôi lắm ạ.', '……有道理。改成一個月前通知，最多賠一個月租金。', '…Có lý. Sửa thành báo trước một tháng, bồi thường tối đa một tháng tiền thuê.'),
  ('在簽之前，請容許我把附註也逐條看過。', 'Trước khi ký, xin cho phép tôi xem từng điều cả phần ghi chú ạ.', '……你是說第九條的小字吧。好，我改成一個月前通知就行。', '…Cô nói dòng chữ nhỏ ở điều chín chứ gì. Được, tôi sửa thành báo trước một tháng là xong.'),
  ('疑問是沒有，只是我看不懂第九條，不過算了。', 'Thắc mắc thì không, chỉ là tôi không hiểu điều chín, nhưng mà thôi.', '看不懂就是有疑問。問。', 'Không hiểu tức là có thắc mắc. Hỏi đi.', 'Đừng bỏ qua điều mình không hiểu: 請問第九條是什麼意思？')])
V('zb8', 'A2', ('這是鑰匙，一共兩把。還有問題嗎？', 'Chìa khóa đây, tất cả hai cái. Còn câu hỏi gì không?'), [
  ('我想先給房間拍照。', 'Tôi muốn chụp ảnh căn phòng trước ạ.', '拍吧。那個黑的地方也要拍。', 'Chụp đi. Chỗ đen kia cũng phải chụp.'),
  ('牆上有水的地方，可以寫在合約上嗎？', 'Chỗ tường bị nước, ghi vào hợp đồng được không ạ?', '可以。你寫，我簽名。', 'Được. Cô viết, tôi ký tên.'),
  ('沒有，謝謝，再見。', 'Không có ạ, cảm ơn, tạm biệt.', '真的沒有？牆上黑黑的，你不想先拍照？', 'Thật sự không có? Tường đen đen thế kia, cô không muốn chụp ảnh trước à?')])
V('zb8', 'B2', ('兩把鑰匙，請清點。遺失的話，換鎖的費用由你負擔。還有其他事項嗎？', 'Hai chìa khóa, mời cô kiểm. Nếu làm mất, phí thay khóa cô chịu. Còn việc gì khác không?'), [
  ('為了避免日後的爭議，我想先把屋況拍照存證。', 'Để tránh tranh cãi về sau, tôi muốn chụp ảnh hiện trạng căn phòng làm bằng chứng trước ạ.', '應該的。牆角那塊，拍近一點。', 'Nên thế. Chỗ góc tường ấy, chụp gần vào.'),
  ('牆角原有的水漬，能不能在合約上加註說明？', 'Vết nước có sẵn ở góc tường, có thể ghi chú thêm vào hợp đồng không ạ?', '可以。日期也寫上，我簽名。', 'Được. Ghi cả ngày vào, tôi ký tên.'),
  ('沒有了，屋況有問題，我以後再說。', 'Không còn ạ, căn phòng có vấn đề gì thì sau này tôi nói.', '以後？以後就說不清是誰弄的了。', 'Sau này? Sau này thì khó nói rõ ai làm rồi.', '屋況 là hiện trạng căn nhà. Phải ghi lại ngay hôm nhận phòng, để sau thì không còn bằng chứng.')])
V('zb9', 'A2', ('你來了！奶奶有綠豆湯，你要喝嗎？', 'Cháu tới rồi! Bà có chè đậu xanh, cháu uống không?'), [
  ('謝謝奶奶！我喝完再洗碗。', 'Cháu cảm ơn bà! Uống xong cháu rửa bát ạ.', '好，慢慢喝！', 'Được, uống từ từ thôi!'),
  ('謝謝奶奶！請進來坐。', 'Cháu cảm ơn bà! Mời bà vào ngồi ạ.', '你說什麼？……喔，坐！好好好！', 'Cháu nói gì cơ? …À, ngồi! Được được được!'), None])
V('zb9', 'B2', ('終於搬好啦？奶奶熬了一鍋綠豆湯，天氣這麼熱，來一碗消消暑！', 'Dọn xong rồi à? Bà nấu một nồi chè đậu xanh, trời nóng thế này, uống một bát cho mát người!'), [
  ('您太照顧我了！我喝完把碗洗乾淨，再給您送過去。', 'Bà chăm cháu quá! Cháu uống xong rửa bát sạch rồi mang qua cho bà ạ.', '不急不急，碗放著也不會跑！', 'Không vội không vội, cái bát để đó cũng có chạy đâu!'),
  ('光聞味道就覺得涼快了！您要不要進來一起喝？', 'Chỉ ngửi mùi thôi đã thấy mát rồi! Bà có vào uống cùng cháu không ạ?', '你說什麼？……一起喝？好好好，奶奶去拿碗！', 'Cháu nói gì cơ? …Uống cùng à? Được được được, bà đi lấy bát!'),
  ('不用麻煩，我不習慣跟鄰居來往。', 'Khỏi phiền ạ, cháu không quen qua lại với hàng xóm.', '喔……這樣啊。那奶奶不吵你了。', 'À… vậy à. Thế bà không làm phiền cháu nữa.', 'Câu này đóng sập cửa với một người tốt bụng. Nếu bận: 謝謝奶奶，我晚一點再喝.')])
V('zbA', 'A2', ('碗好乾淨！明天奶奶再煮紅豆湯給你喝！', 'Bát sạch quá! Mai bà nấu chè đậu đỏ cho cháu uống nữa!'))
V('zbA', 'B2', ('唉呀，你還在碗裡放了水果？你這孩子，比我兒子還貼心！', 'Ôi chao, cháu còn để hoa quả trong bát nữa à? Con bé này, còn chu đáo hơn cả con trai bà!'))
V('zbB', 'A2', ('以前，我兒子在這個房間念書。', 'Ngày trước, con trai bà học bài ở căn phòng này.'))
V('zbB', 'B2', ('這間以前是我兒子的書房。他啊，從小就什麼都要算得清清楚楚。', 'Phòng này hồi trước là phòng học của con trai bà. Nó ấy à, từ bé cái gì cũng phải tính cho rõ ràng rành mạch.'))
# ---------------------------------------------------------------- 3. Tiếng nhạc lúc mười một giờ
V('zc1', 'A2', ('阿梅，已經很晚了，你怎麼不睡覺？', 'Mai ơi, muộn lắm rồi, sao bạn không ngủ?'), [
  ('外面有音樂，太大聲了。', 'Bên ngoài có nhạc, to quá.', '現在嗎？都十一點半了耶……', 'Bây giờ á? Mười một giờ rưỡi rồi mà…'),
  ('我聽到樓上有聲音。', 'Mình nghe thấy trên tầng có tiếng động.', '樓上啊……你認識他們嗎？', 'Trên tầng à… Bạn có quen họ không?'),
  ('因為我已經睡覺了。', 'Vì mình ngủ rồi.', '咦？你在睡覺……可是你在傳訊息耶。', 'Ơ? Bạn đang ngủ… nhưng bạn đang nhắn tin mà.', 'Đang nhắn tin tức là chưa ngủ. Nói lý do: 太吵了，我睡不著.')])
V('zc1', 'B2', ('阿梅？你平常不是十點就睡了嗎？該不會又在加班吧？', 'Mai à? Bình thường mười giờ bạn đã ngủ rồi mà? Chẳng lẽ lại tăng ca à?'), [
  ('不是，是有人半夜放老歌，害我翻來覆去睡不著。', 'Không, có người nửa đêm bật nhạc xưa, làm mình trằn trọc không ngủ được.', '半夜放老歌……那個，聽起來有點可怕耶。', 'Nửa đêm bật nhạc xưa… À, nghe hơi đáng sợ đấy.'),
  ('連續三天了，每到十一點就有音樂，我猜是樓上。', 'Ba ngày liên tiếp rồi, cứ tới mười một giờ là có nhạc, mình đoán là tầng trên.', '三天啊……那個，你確定是樓上嗎？', 'Ba ngày à… À, bạn chắc là tầng trên không?'),
  ('對，我在加油站。', 'Ừ, mình đang ở trạm xăng.', '咦？我是說「加班」，不是「加油」……', 'Ơ? Mình nói "tăng ca", không phải "đổ xăng"…', '加班 là làm thêm giờ, 加油 là đổ xăng hoặc cố lên.')])
V('zc2', 'A2', ('那個……你可以去跟他說，要客氣一點。', 'À… bạn có thể tới nói với họ, nhẹ nhàng một chút.'), [
  ('好，我明天去樓上問他。', 'Ừ, mai mình lên tầng hỏi họ.', '嗯！加油！', 'Ừ! Cố lên!'),
  ('我有一點怕，要怎麼說？', 'Mình hơi sợ, phải nói thế nào?', '先說「不好意思」，再慢慢說。', 'Nói "ngại quá" trước, rồi nói từ từ.'),
  ('我不客氣，我現在就去！', 'Mình không khách sáo đâu, mình đi ngay bây giờ!', '等、等一下……你先喝水好不好？', 'Khoan, khoan đã… bạn uống nước trước được không?')])
V('zc2', 'B2', ('那個……與其一直忍耐，不如好好溝通。不過，講話的方式很重要。', 'À… thay vì cứ nhịn mãi, chi bằng nói chuyện tử tế. Có điều cách nói rất quan trọng.'), [
  ('你說得對，明天我先去打個招呼，再慢慢提這件事。', 'Bạn nói đúng, mai mình tới chào hỏi trước rồi từ từ nhắc chuyện này.', '嗯！先認識，就比較好說話了。', 'Ừ! Quen nhau trước thì dễ nói hơn.'),
  ('我怕話說重了，以後見面會尷尬。', 'Mình sợ nói nặng lời, sau này gặp nhau sẽ ngại.', '那就說你的感受，不要說他的錯。我是這樣學的。', 'Vậy thì nói cảm giác của bạn, đừng nói lỗi của họ. Mình học được như thế.'),
  ('溝通沒用，我直接報警比較快。', 'Nói chuyện vô ích, mình báo cảnh sát luôn cho nhanh.', '報警？那個……你們都還沒見過面耶。', 'Báo cảnh sát? À… hai người còn chưa gặp nhau mà.', 'Báo cảnh sát là bước sau cùng. Lần đầu nên gõ cửa nói chuyện.')])
V('zc3', 'A2', ('你是誰？……喔，你住樓下，對不對？', 'Bạn là ai? …Ồ, bạn ở tầng dưới, đúng không?'), [
  ('對，我住三樓。我想問你一件事。', 'Đúng, mình ở tầng ba. Mình muốn hỏi bạn một chuyện.', '好啊，你問！', 'Được chứ, bạn hỏi đi!'),
  ('對，我叫阿梅。你現在忙嗎？', 'Đúng, mình tên Mai. Giờ bạn bận không?', '不忙！我叫阿凱，剛起床！', 'Không bận! Mình là A Khải, vừa ngủ dậy!'), None])
V('zc3', 'B2', ('誰啊，一大早的……喔！你就是那個新搬來的鄰居？抱歉抱歉，我頭髮很亂。', 'Ai đấy, sáng sớm thế… Ồ! Bạn là hàng xóm mới dọn tới à? Xin lỗi xin lỗi, tóc mình rối quá.'), [
  ('不好意思，吵醒你了嗎？我有件小事想請教你。', 'Ngại quá, mình làm bạn thức giấc à? Mình có chuyện nhỏ muốn hỏi bạn.', '沒事沒事，反正也該起床了！', 'Không sao không sao, đằng nào cũng tới giờ dậy rồi!'),
  ('別在意。我住你正下方，早就該來打個招呼了。', 'Đừng bận tâm. Mình ở ngay dưới phòng bạn, đáng ra phải tới chào từ sớm.', '太客氣了吧！我叫阿凱，以後缺什麼就上來借！', 'Khách sáo quá đi! Mình là A Khải, sau này thiếu gì cứ lên mượn!'),
  ('你的頭髮真的很亂，應該去剪。', 'Tóc bạn rối thật đấy, nên đi cắt đi.', '呃……我們才剛認識耶。', 'Ờ… mình vừa mới quen nhau mà.', 'Người ta tự chê mình là để xã giao. Đáp nhẹ: 別在意 hoặc 沒關係.')])
V('zc4', 'A2', ('什麼事？我太吵了嗎？', 'Chuyện gì thế? Mình ồn quá à?'), [
  ('晚上十一點，我聽到音樂。', 'Mười một giờ đêm mình nghe thấy tiếng nhạc.', '十一點？不對喔！', 'Mười một giờ? Không đúng nhé!'),
  ('我不知道是誰，所以來問你。', 'Mình không biết là ai, nên tới hỏi bạn.', '你人真好。可是，不是我耶。', 'Bạn tốt bụng thật. Nhưng không phải mình đâu.'), None])
V('zc4', 'B2', ('看你的表情，該不會是我打鼓吵到你了吧？真的假的？', 'Nhìn vẻ mặt bạn, chẳng lẽ mình đánh trống làm ồn bạn à? Thật hay đùa đấy?'), [
  ('這幾天過了十一點，總會傳來音樂聲，我有點睡不好。', 'Mấy hôm nay quá mười một giờ là lại có tiếng nhạc vọng tới, mình ngủ không ngon lắm.', '過了十一點？等等，時間對不起來啊！', 'Quá mười một giờ? Khoan, giờ giấc không khớp mà!'),
  ('我也不敢肯定，所以想先聽聽你的說法。', 'Mình cũng không dám chắc, nên muốn nghe bạn nói trước.', '哇，你也太講道理了吧！可是真的不是我。', 'Ôi, bạn biết điều quá đi! Nhưng thật sự không phải mình.'),
  ('除了你，還會有誰這麼沒水準？', 'Ngoài bạn ra thì còn ai thiếu ý thức thế này?', '欸欸欸，話不能這樣講吧！', 'Ê ê ê, không thể nói thế được đâu nhé!', '沒水準 là lời chê nặng (thiếu ý thức). Chưa chắc chắn thì chỉ nên tả sự việc.')])
V('zc5', 'A2', ('我打鼓的時候都用耳機。晚上十一點，我在上班！', 'Lúc đánh trống mình đều dùng tai nghe. Mười một giờ đêm thì mình đang đi làm!'), [
  ('對不起，我弄錯了。', 'Xin lỗi, mình nhầm rồi.', '沒事沒事！很多人都這樣想！', 'Không sao không sao! Nhiều người cũng nghĩ thế!'),
  ('那你有聽到音樂嗎？', 'Vậy bạn có nghe thấy nhạc không?', '有！好像是從三樓來的！', 'Có! Hình như là từ tầng ba!'), None])
V('zc5', 'B2', ('拜託，我練的是電子鼓，外面根本聽不到。再說，十一點我都在便利商店搬貨！', 'Trời ơi, mình tập trống điện tử, bên ngoài hoàn toàn không nghe thấy. Vả lại mười một giờ mình toàn đang bê hàng ở cửa hàng tiện lợi!'), [
  ('原來是我錯怪你了，實在很過意不去。', 'Hóa ra mình trách nhầm bạn, thật sự áy náy quá.', '沒事沒事！請我喝罐咖啡就原諒你！', 'Không sao không sao! Mời mình lon cà phê là tha!'),
  ('這樣說來，聲音另有來源。你自己有聽過嗎？', 'Nói vậy thì tiếng đó từ chỗ khác. Bản thân bạn có nghe thấy bao giờ chưa?', '有！放假那天聽過，是老歌，從你們那層傳上來的！', 'Có! Hôm nghỉ mình nghe rồi, là nhạc xưa, từ tầng của bạn vọng lên!'),
  ('誰知道你說的是真是假。', 'Ai biết bạn nói thật hay giả.', '真的啦！不信你去問店長！', 'Thật mà! Không tin thì hỏi cửa hàng trưởng đi!', 'Bạn ấy đã giải thích rõ mà vẫn nghi thì dễ mất lòng. Nhận lỗi: 是我錯怪你了.')])
V('zc6', 'A2', ('今天晚上你再聽一次，看是哪一間。', 'Tối nay bạn nghe lại lần nữa, xem là phòng nào.'), [
  ('好，聽到的時候，我告訴你。', 'Được, lúc nghe thấy mình báo bạn.', '讚！等你的訊息！', 'Tuyệt! Chờ tin của bạn!'),
  ('是旁邊那間嗎？可是那裡住一位奶奶。', 'Có phải phòng bên cạnh không? Nhưng ở đó là một bà cụ.', '奶奶？真的假的！', 'Bà cụ? Thật hay đùa vậy!'),
  ('我住三樓那一間。', 'Mình ở phòng tầng ba đó.', '我知道啊！我是問「聲音」在哪一間！', 'Mình biết mà! Mình hỏi "tiếng nhạc" ở phòng nào cơ!', 'Bạn ấy muốn biết 聲音 phát ra từ phòng nào.')])
V('zc6', 'B2', ('這樣好了，今晚你當偵探，循著聲音找，看源頭到底在哪裡！', 'Thế này đi, tối nay bạn làm thám tử, lần theo tiếng nhạc xem rốt cuộc nguồn ở đâu!'), [
  ('沒問題，一有線索我立刻通知你。', 'Không vấn đề gì, có manh mối là mình báo bạn ngay.', '讚！我在店裡待命，隨時支援！', 'Tuyệt! Mình trực ở cửa hàng, lúc nào cũng sẵn sàng hỗ trợ!'),
  ('其實我心裡有個人選，只是不太敢相信。', 'Thật ra trong lòng mình có một người rồi, chỉ là không dám tin lắm.', '誰？……你隔壁的奶奶？真的假的！', 'Ai? …Bà cụ phòng bên bạn? Thật hay đùa vậy!'),
  ('我沒有源頭，只有枕頭。', 'Mình không có nguồn, chỉ có gối thôi.', '哈哈哈，你是不是真的很睏？', 'Ha ha ha, có phải bạn buồn ngủ lắm rồi không?', '源頭 là nguồn gốc, 枕頭 là cái gối. Chỉ giống nhau chữ 頭.')])
V('zc7', 'A2', ('十一點了！有音樂嗎？', 'Mười một giờ rồi! Có nhạc không?'), [
  ('有！是隔壁奶奶的房間！', 'Có! Là phòng của bà cụ bên cạnh!', '真的是奶奶！', 'Đúng là bà cụ thật!'),
  ('有，是很老的歌，奶奶也在唱。', 'Có, là bài hát rất xưa, bà cũng đang hát.', '好可愛喔！我不敢生氣了！', 'Đáng yêu quá! Mình không dám giận nữa!'),
  ('有，我很喜歡聽音樂。', 'Có, mình rất thích nghe nhạc.', '哈哈，我是問你「現在」有沒有聽到啦！', 'Ha ha, mình hỏi "bây giờ" bạn có nghe thấy không cơ!', 'Bạn ấy hỏi 現在有音樂嗎, không hỏi sở thích.')])
V('zc7', 'B2', ('十一點整！偵探，現場狀況如何？請回報！', 'Đúng mười một giờ! Thám tử, tình hình hiện trường ra sao? Xin báo cáo!'), [
  ('確認了，聲音來自隔壁，應該是奶奶的收音機。', 'Xác nhận rồi, tiếng phát ra từ phòng bên, chắc là đài của bà cụ.', '破案！兇手居然是綠豆湯奶奶！', 'Phá án! Thủ phạm hóa ra là bà cụ chè đậu xanh!'),
  ('是一首老情歌，她一邊聽一邊跟著哼，我都不忍心敲門了。', 'Là một bản tình ca xưa, bà vừa nghe vừa ngân nga theo, mình không nỡ gõ cửa nữa.', '唉唷……這誰狠得下心去抗議啊？', 'Ôi trời… ai mà nỡ lòng đi phản đối chứ?'),
  ('現場沒有人受傷。', 'Hiện trường không ai bị thương.', '哈哈哈，不是那種現場啦！聲音呢？', 'Ha ha ha, không phải hiện trường kiểu đó! Tiếng nhạc đâu?', '現場 ở đây là nói đùa, ý hỏi tình hình tiếng nhạc.')])
V('zc8', 'A2', ('你說什麼？奶奶聽不到，請大聲一點！', 'Cháu nói gì cơ? Bà không nghe thấy, nói to lên nào!'), [
  ('奶奶，您晚上喜歡聽歌嗎？', 'Bà ơi, buổi tối bà thích nghe hát ạ?', '喜歡啊！爺爺以前也喜歡這些歌。', 'Thích chứ! Ông nhà bà ngày xưa cũng thích mấy bài này.'),
  ('奶奶，您的耳朵不舒服嗎？', 'Bà ơi, tai bà khó chịu ạ?', '老了嘛！聽不清楚，要開大聲一點！', 'Già rồi mà! Nghe không rõ, phải mở to lên!'), None])
V('zc8', 'B2', ('你說什麼？唉呀，奶奶這對耳朵，十句話只聽得到三句！', 'Cháu nói gì cơ? Ôi chao, đôi tai này của bà, mười câu chỉ nghe được ba!'), [
  ('奶奶，我晚上聽到很懷念的老歌，是您在聽嗎？', 'Bà ơi, buổi tối cháu nghe thấy mấy bài nhạc xưa rất hoài niệm, là bà đang nghe ạ?', '是啊！爺爺走了以後，我每天都聽他最愛的節目。', 'Ừ! Từ khi ông mất, ngày nào bà cũng nghe chương trình ông thích nhất.'),
  ('奶奶，您的聽力是最近才變差的嗎？有沒有去檢查過？', 'Bà ơi, thính lực của bà mới kém đi gần đây ạ? Bà đã đi khám chưa?', '好幾年囉！檢查？年紀大了都這樣啦，聲音開大就好。', 'Mấy năm rồi! Khám à? Có tuổi ai chẳng thế, mở tiếng to lên là được.'),
  ('既然聽不到，那收音機關掉不是更省電？', 'Đã không nghe thấy thì tắt đài đi chẳng phải đỡ tốn điện hơn sao ạ?', '……關掉的話，這個家就太安靜了。', '…Tắt đi thì cái nhà này yên lặng quá.', 'Có lý về tiền điện nhưng vô tâm: chiếc đài là bạn của bà. Hãy hỏi thăm trước.')])
V('zc9', 'A2', ('唉呀，你晚上睡不好，是因為奶奶嗎？', 'Ôi chao, buổi tối cháu ngủ không ngon là vì bà à?'), [
  ('有一點，可是沒關係，奶奶。', 'Một chút thôi ạ, nhưng không sao đâu bà.', '你真乖。奶奶不知道，對不起喔。', 'Cháu ngoan quá. Bà không biết, xin lỗi cháu nhé.'),
  ('歌很好聽，只是有一點大聲。', 'Hát hay lắm ạ, chỉ là hơi to một chút.', '好聽喔？那奶奶教你唱！', 'Hay à? Thế bà dạy cháu hát!'), None])
V('zc9', 'B2', ('唉呀！牆壁這麼薄，我是不是害你好幾天沒睡好？你怎麼都不吭聲呢！', 'Ôi chao! Tường mỏng thế này, có phải bà làm cháu mấy ngày ngủ không ngon không? Sao cháu chẳng nói gì cả!'), [
  ('老實說有受到一點影響，不過一定有兩全其美的辦法。', 'Nói thật là có ảnh hưởng một chút, nhưng nhất định có cách vẹn cả đôi đường ạ.', '兩全其美……好，奶奶聽你的。', 'Vẹn cả đôi đường… được, bà nghe cháu.'),
  ('我不想讓您為難，因為我聽得出來，那些歌對您很重要。', 'Cháu không muốn làm bà khó xử, vì cháu nghe ra được những bài hát đó rất quan trọng với bà.', '你這孩子……說得奶奶眼睛都濕了。', 'Con bé này… nói làm mắt bà ướt cả rồi.'),
  ('哪有，是我自己愛熬夜。', 'Đâu có ạ, tại cháu thích thức khuya thôi.', '別騙奶奶，你十點就關燈了，我都看得到。', 'Đừng lừa bà, mười giờ cháu đã tắt đèn rồi, bà nhìn thấy hết.', 'Nói dối cho vui lòng thì vấn đề vẫn còn. Nói thật nhẹ nhàng: 老實說有一點影響.')])
V('zc10', 'A2', ('奶奶，我有兩個耳機，這個送您！阿梅，好不好？', 'Bà ơi, cháu có hai cái tai nghe, cái này tặng bà! Mai ơi, được không?'), [
  ('太好了！我教奶奶用。', 'Tuyệt quá! Mình dạy bà dùng.', '好！我們一起教！', 'Được! Mình cùng dạy!'),
  ('好，可是先帶奶奶去看醫生吧。', 'Được, nhưng đưa bà đi khám trước đã.', '對耶！看耳朵比較重要！', 'Ừ nhỉ! Khám tai quan trọng hơn!'), None])
V('zc10', 'B2', ('我想到了！我有一副多出來的無線耳機，音量再大也不會吵到別人。奶奶，要不要試試看？', 'Cháu nghĩ ra rồi! Cháu có một cái tai nghe không dây thừa, mở to tới mấy cũng không ồn ai. Bà ơi, bà thử không?'), [
  ('這個點子真棒！操作的部分，就包在我身上。', 'Ý này hay quá! Phần sử dụng cứ để mình lo.', '太有默契了吧！那充電就交給我！', 'Ăn ý quá đi! Thế sạc pin cứ giao cho mình!'),
  ('謝謝你！不過為了長遠著想，還是先帶奶奶做聽力檢查吧。', 'Cảm ơn bạn! Nhưng tính đường dài thì vẫn nên đưa bà đi kiểm tra thính lực trước.', '還是你想得周到！星期二我休假，一起去！', 'Vẫn là bạn nghĩ chu đáo! Thứ Ba mình được nghỉ, đi cùng nhau nhé!'),
  ('耳機太貴重了，你還是自己留著賣錢吧。', 'Tai nghe quý quá, bạn cứ giữ lại mà bán lấy tiền.', '蛤？我是要送奶奶耶，不是要做生意！', 'Hả? Mình định tặng bà mà, có phải buôn bán đâu!', 'Nói vậy làm hỏng lòng tốt của A Khải. Khen và nhận phần việc: 包在我身上.')])
V('zcA', 'A2', ('我聽到了！這是爺爺最喜歡的歌！', 'Bà nghe thấy rồi! Đây là bài hát ông thích nhất!'))
V('zcA', 'B2', ('唉呀，連他以前跟著哼的那一段，我都聽得清清楚楚！', 'Ôi chao, tới cả đoạn ngày xưa ông ấy hay ngân nga theo, bà cũng nghe rõ mồn một!'))
V('zcB', 'A2', ('我現在聽得到了！你的聲音好好聽喔！', 'Giờ bà nghe được rồi! Giọng cháu hay quá!'))
V('zcB', 'B2', ('戴上助聽器，整個世界都回來了！……原來下雨的聲音，還是跟以前一樣好聽。', 'Đeo máy trợ thính vào, cả thế giới quay trở lại! …Hóa ra tiếng mưa vẫn hay như ngày xưa.'))
# ---------------------------------------------------------------- 4. Hai tháng tiền cọc
V('zd1', 'A2', ('喂，我是羅先生。有什麼事？', 'A lô, tôi là La đây. Có việc gì?'), [
  ('羅先生好，下個月底我要搬家。', 'Chào ông La, cuối tháng sau tôi chuyển nhà.', '下個月底。好，知道了。', 'Cuối tháng sau. Được, tôi biết rồi.'),
  ('我要去高雄工作，所以不住這裡了。', 'Tôi sẽ xuống Cao Hùng làm việc, nên không ở đây nữa.', '高雄？……好。工作重要。', 'Cao Hùng? …Được. Công việc quan trọng.'), None])
V('zd1', 'B2', ('我是羅先生。這個月的房租收到了。還有別的事？', 'La đây. Tiền thuê tháng này tôi nhận rồi. Còn việc gì khác?'), [
  ('我想依照合約提前一個月通知您，我下個月底退租。', 'Theo hợp đồng, tôi muốn báo trước cho ông một tháng, cuối tháng sau tôi trả phòng.', '照合約來。好，我記下日期。', 'Theo hợp đồng mà làm. Được, tôi ghi lại ngày.'),
  ('公司把我調到高雄，租約期滿以後，恐怕沒辦法續租了。', 'Công ty điều tôi xuống Cao Hùng, sau khi hết hạn hợp đồng e là không thuê tiếp được nữa.', '高雄？……可惜。你是準時付房租的人。', 'Cao Hùng? …Tiếc đấy. Cô là người trả tiền thuê đúng hạn.'),
  ('我今晚就走，鑰匙放在門口的鞋子裡。', 'Tối nay tôi đi luôn, chìa khóa để trong chiếc giày trước cửa.', '合約寫了一個月前通知。鞋子？不行。', 'Hợp đồng ghi báo trước một tháng. Giày? Không được.', 'Phải báo trước một tháng và bàn giao chìa khóa trực tiếp, nếu không dễ mất cọc.')])
V('zd2', 'A2', ('好。你搬走那天，我去看房子。', 'Được. Hôm cô dọn đi, tôi tới xem nhà.'), [
  ('好，我會先打掃房間。', 'Vâng, tôi sẽ quét dọn phòng trước.', '嗯。星期六早上十點見。', 'Ừm. Mười giờ sáng thứ Bảy gặp.'),
  ('那天可以給我押金嗎？', 'Hôm đó đưa lại tiền cọc cho tôi được không ạ?', '先看房子，再說。', 'Xem nhà trước, rồi nói.'), None])
V('zd2', 'B2', ('退租當天，我會到場點交。該修的、該清的，你先處理好。', 'Hôm trả phòng tôi sẽ có mặt để bàn giao. Cái gì cần sửa, cần dọn thì cô xử lý trước.'), [
  ('沒問題，我會恢復成搬進來時的樣子。', 'Không vấn đề gì ạ, tôi sẽ trả lại nguyên trạng như lúc dọn vào.', '嗯。星期六早上十點，準時。', 'Ừm. Mười giờ sáng thứ Bảy, đúng giờ.'),
  ('點交完成以後，押金大約多久會退還？', 'Bàn giao xong thì khoảng bao lâu tiền cọc được trả lại ạ?', '沒有問題就退。有問題，再說。', 'Không có vấn đề thì trả. Có vấn đề thì tính sau.'),
  ('點交？我那天不想點餐。', 'Bàn giao? Hôm đó tôi không muốn gọi món.', '點交。不是點餐。是檢查房子、還鑰匙。', 'Bàn giao. Không phải gọi món. Là kiểm tra nhà, trả chìa khóa.', '點交 là kiểm tra và bàn giao nhà, 點餐 là gọi món.')])
V('zd3', 'A2', ('這裡黑黑的，是你弄的吧？要扣你一個月押金。', 'Chỗ này đen đen, là cô làm phải không? Phải trừ cô một tháng tiền cọc.'), [
  ('您看照片，我搬來那天就有了。', 'Ông xem ảnh đi ạ, hôm tôi dọn tới đã có rồi.', '……這張照片，是我叫你拍的。', '…Tấm ảnh này là tôi bảo cô chụp.'),
  ('您看合約，這裡寫了，以前就有。', 'Ông xem hợp đồng đi ạ, chỗ này ghi rồi, trước đây đã có.', '……是我的名字。沒錯。', '…Là tên của tôi. Không sai.'),
  ('不是我弄的，小葉也知道。', 'Không phải tôi làm, Tiểu Diệp cũng biết ạ.', '小葉？她只會說房間很亮。', 'Tiểu Diệp? Cô ấy chỉ biết nói phòng rất sáng.'), None])
V('zd3', 'B2', ('地板不錯。但是牆角發黑成這樣，我得重新粉刷，這筆費用要從押金扣一個月。', 'Sàn nhà được. Nhưng góc tường đen thế này, tôi phải sơn lại, khoản này phải trừ một tháng tiền cọc.'), [
  ('這是入住當天拍的照片，上面有日期，水漬早就存在了。', 'Đây là ảnh chụp đúng ngày dọn vào, có ngày tháng trên đó, vết nước đã có từ trước rồi ạ.', '……日期沒錯。照片還是我叫你拍的。', '…Ngày tháng không sai. Ảnh còn là tôi bảo cô chụp.'),
  ('請您翻到合約最後一頁，當初已經註明了這塊水漬。', 'Mời ông lật tới trang cuối hợp đồng, lúc đầu đã ghi chú vết nước này rồi ạ.', '……日期、簽名，都有。是我簽的。', '…Ngày tháng, chữ ký đều có. Là tôi ký.'),
  ('這是舊的漏水痕跡，當初帶看的小葉可以證明。', 'Đây là dấu vết thấm nước cũ, Tiểu Diệp dẫn tôi xem nhà hồi đó có thể làm chứng ạ.', '小葉？牆破個洞，她都會說通風很好。', 'Tiểu Diệp? Tường thủng một lỗ cô ấy cũng bảo là thoáng khí.'),
  ('既然您這麼說，那就扣吧，我不想吵架。', 'Ông đã nói vậy thì trừ đi, tôi không muốn cãi nhau.', '哦？你不說明一下？那我真的扣了。', 'Ồ? Cô không giải thích gì à? Thế tôi trừ thật đấy.', 'Giữ hòa khí không có nghĩa là chịu thiệt. Đưa bằng chứng một cách bình tĩnh.')])
V('zd4', 'A2', ('好，不是你弄的。可是油漆要錢，誰付？', 'Được, không phải cô làm. Nhưng sơn thì tốn tiền, ai trả?'), [
  ('房子漏水，應該是房東付錢。', 'Nhà bị thấm nước thì chủ nhà nên trả tiền ạ.', '……我想一想。', '…Để tôi nghĩ đã.'),
  ('您說過，房子沒壞，就全部還我。', 'Ông từng nói, nhà không hỏng thì trả tôi hết.', '……我說過？……我想一想。', '…Tôi nói thế à? …Để tôi nghĩ đã.'),
  ('我每天都打掃，房子很乾淨，請您想一想。', 'Ngày nào tôi cũng quét dọn, nhà rất sạch, xin ông nghĩ lại ạ.', '是很乾淨。……我想一想。', 'Sạch thật. …Để tôi nghĩ.'), None])
V('zd4', 'B2', ('就算不是你造成的，這面牆總得重做。你住了一年，分攤一點也合情合理吧？', 'Cho dù không phải cô gây ra, bức tường này vẫn phải làm lại. Cô ở một năm, chia sẻ một chút cũng hợp tình hợp lý chứ?'), [
  ('房屋漏水屬於結構問題，修繕的責任在房東。', 'Nhà thấm nước thuộc về vấn đề kết cấu, trách nhiệm sửa chữa là của chủ nhà ạ.', '……你讓我考慮一下。', '…Để tôi cân nhắc đã.'),
  ('您當初親口答應過，只要房子沒壞，一塊錢都不會少。', 'Hồi đầu chính miệng ông đã hứa, chỉ cần nhà không hỏng thì một đồng cũng không thiếu.', '……我說話算話。但是，讓我想一想。', '…Tôi nói là giữ lời. Nhưng để tôi nghĩ đã.'),
  ('正常居住留下的痕跡，不應該從押金裡扣，請您再斟酌。', 'Dấu vết do ở bình thường để lại không nên trừ vào tiền cọc, xin ông cân nhắc lại ạ.', '斟酌。……好，我斟酌。', 'Cân nhắc. …Được, tôi cân nhắc.'),
  ('合情合理的話，那您為什麼不自己住？', 'Nếu hợp tình hợp lý thì sao ông không tự ở?', '……這兩件事有關係嗎？', '…Hai chuyện này có liên quan không?', 'Vặn lại kiểu này lạc đề. Nói rõ trách nhiệm thuộc về ai: 修繕的責任在房東.')])
V('zd5', 'A2', ('哎唷，羅先生還沒還你錢喔？他真的很小氣啦！', 'Ối dào, ông La vẫn chưa trả tiền cháu à? Ông ấy keo thật đấy!'), [
  ('對，我已經等五天了。', 'Vâng, cháu đợi năm ngày rồi ạ.', '五天！你要傳訊息給他！', 'Năm ngày! Cháu phải nhắn tin cho ông ấy!'),
  ('阿姨，他不還錢，怎麼辦？', 'Cô ơi, ông ấy không trả tiền thì làm sao ạ?', '區公所可以幫忙，不用錢的啦！先傳訊息給他！', 'Văn phòng quận giúp được, không mất tiền đâu! Nhắn tin cho ông ấy trước đã!'),
  ('沒關係，我不要錢了。', 'Không sao ạ, cháu không cần tiền nữa.', '哎唷，那是你的錢耶！', 'Ối dào, đó là tiền của cháu mà!')])
V('zd5', 'B2', ('哎唷，都這麼多天了，押金還卡在他手上？那個羅先生喔，一毛不拔是出了名的啦！', 'Ối dào, bao nhiêu ngày rồi mà cọc vẫn kẹt trong tay ông ấy? Cái ông La đó à, vắt cổ chày ra nước có tiếng rồi!'), [
  ('他一直用「再想想」來拖延，都五天了，我有點不安。', 'Ông ấy cứ lấy câu "nghĩ thêm đã" để trì hoãn, năm ngày rồi, cháu hơi bất an ạ.', '不能讓他這樣拖啦！寫訊息，訂一個期限！', 'Không để ông ấy câu giờ thế được! Viết tin nhắn, đặt một thời hạn!'),
  ('萬一他堅持不退，我有什麼管道可以處理？', 'Lỡ ông ấy nhất quyết không trả, cháu có kênh nào để giải quyết không ạ?', '區公所的調解委員會啊，免費的啦！不過，先禮後兵！', 'Ủy ban hòa giải ở văn phòng quận ấy, miễn phí! Nhưng mà lễ phép trước, mạnh tay sau!'),
  ('也許他比我更需要這筆錢吧。', 'Có lẽ ông ấy cần khoản tiền này hơn cháu.', '哎唷，他有三間房子，你有幾間啦？', 'Ối dào, ông ấy có ba căn nhà, cháu có mấy căn nào?', 'Nhường nhịn đúng chỗ là tốt, nhưng tiền cọc là quyền của người thuê.')])
V('zd6', 'A2', ('你要寫什麼？念給阿姨聽。', 'Cháu định viết gì? Đọc cô nghe.'), [
  ('「羅先生您好，請您這個月底以前把押金還給我。謝謝。」', '"Chào ông La, xin ông trả tiền cọc cho tôi trước cuối tháng này. Cảm ơn ông."', '很好，很有禮貌！傳出去！', 'Tốt lắm, rất lễ phép! Gửi đi!'),
  ('「羅先生，您不還押金，我就去區公所。」', '"Ông La, nếu ông không trả cọc thì tôi sẽ ra văn phòng quận."', '哎唷，很厲害喔！他會緊張啦！', 'Ối dào, ghê đấy! Ông ấy sẽ lo cho xem!'),
  ('「你不還錢，我就打你！」', '"Ông không trả tiền thì tôi đánh ông!"', '不行不行！不可以說這種話啦！', 'Không được không được! Không được nói kiểu đó!')])
V('zd6', 'B2', ('寫訊息要不卑不亢，讓他挑不出毛病！你打算怎麼寫？念給阿姨聽聽。', 'Nhắn tin phải không nhún mà cũng không gắt, để ông ấy không bắt bẻ được! Cháu định viết thế nào? Đọc cô nghe xem.'), [
  ('「羅先生您好，本人已於上週六完成點交，敬請於月底前退還押金兩個月。」', '"Chào ông La, tôi đã hoàn tất bàn giao vào thứ Bảy tuần trước, kính mong ông hoàn trả hai tháng tiền cọc trước cuối tháng."', '哇，像公家機關寫的一樣！漂亮！', 'Ôi, như cơ quan nhà nước viết ấy! Đẹp!'),
  ('「羅先生，若月底前仍未收到押金，我將向區公所申請調解。」', '"Ông La, nếu trước cuối tháng vẫn chưa nhận được tiền cọc, tôi sẽ nộp đơn xin hòa giải ở văn phòng quận."', '哎唷，軟中帶硬！他看了一定坐不住啦！', 'Ối dào, mềm mà có cứng! Ông ấy đọc xong là ngồi không yên!'),
  ('「再不還錢，我就讓整條街都知道您是什麼樣的人！」', '"Còn không trả tiền, tôi sẽ cho cả con phố biết ông là người thế nào!"', '哎唷，這樣就變成你理虧了啦！', 'Ối dào, thế này thì thành ra cháu đuối lý mất!', 'Dọa bêu xấu người khác khiến bạn từ có lý thành đuối lý. Chỉ nêu sự việc và thời hạn.')])
V('zd7', 'A2', ('我看到了。不要去區公所，太麻煩。', 'Tôi thấy rồi. Đừng ra văn phòng quận, phiền lắm.'), [
  ('好，那我們見面說，可以嗎？', 'Vâng, vậy mình gặp nhau nói được không ạ?', '可以。星期六下午兩點，月河咖啡。', 'Được. Hai giờ chiều thứ Bảy, cà phê Nguyệt Hà.'),
  ('可是，有人幫忙，比較公平。', 'Nhưng có người giúp thì công bằng hơn ạ.', '……好吧。那就去。', '…Thôi được. Vậy thì đi.'),
  ('區公所不遠，走路就到了。', 'Văn phòng quận không xa, đi bộ là tới.', '我不是說路。我是說這件事。', 'Tôi không nói đường đi. Tôi nói chuyện này.', '麻煩 ở đây là phiền phức về thủ tục, không phải đường xa.')])
V('zd7', 'B2', ('訊息收到了。為了這點錢鬧到調解委員會，未免小題大作。', 'Tôi nhận tin rồi. Vì chút tiền này mà làm tới ủy ban hòa giải thì e là chuyện bé xé ra to.'), [
  ('我也希望能私下解決，不如我們當面把話說清楚。', 'Tôi cũng mong giải quyết riêng được, hay là mình gặp mặt nói cho rõ ạ.', '可以。星期六下午兩點，月河咖啡，我請。', 'Được. Hai giờ chiều thứ Bảy, cà phê Nguyệt Hà, tôi mời.'),
  ('由第三方來協調，對您對我都是一種保障。', 'Có bên thứ ba dàn xếp thì với ông hay với tôi đều là một sự bảo đảm.', '……保障。說得過去。那就去。', '…Bảo đảm. Nghe cũng được. Vậy thì đi.'),
  ('小題目也要認真寫，老師說的。', 'Đề nhỏ cũng phải làm nghiêm túc, cô giáo bảo thế.', '……我說的不是考試。', '…Tôi không nói chuyện thi cử.', '小題大作 là chuyện bé xé ra to, không liên quan tới đề thi.')])
V('zd8', 'A2', ('油漆要三千塊。你付一半，我付一半，好嗎？', 'Sơn hết ba nghìn. Cô trả một nửa, tôi trả một nửa, được không?'), [
  ('好，可是請今天就給我錢，也請寫下來。', 'Được ạ, nhưng xin đưa tiền cho tôi ngay hôm nay, và viết ra giấy.', '好。你很清楚。', 'Được. Cô rất rõ ràng.'),
  ('對不起，不是我弄的，我不想付。', 'Xin lỗi ông, không phải tôi làm, tôi không muốn trả ạ.', '……', '…'), None])
V('zd8', 'B2', ('我請人估過價，粉刷三千塊。各退一步，一人負擔一半，你能接受嗎？', 'Tôi nhờ người báo giá rồi, sơn lại ba nghìn. Mỗi bên lùi một bước, mỗi người chịu một nửa, cô chấp nhận được không?'), [
  ('為了早點結束，我可以接受，但請立字據，並且當場轉帳。', 'Để xong sớm thì tôi chấp nhận, nhưng xin lập giấy tờ và chuyển khoản tại chỗ ạ.', '好。跟你打交道，不用說第二遍。', 'Được. Làm việc với cô không phải nói tới lần thứ hai.'),
  ('我很感謝您的誠意，但原則上，不是我造成的，我不該負擔。', 'Tôi rất cảm ơn thiện chí của ông, nhưng về nguyên tắc, không phải tôi gây ra thì tôi không nên chịu ạ.', '……原則。', '…Nguyên tắc.'),
  ('各退一步？那我先退到門口。', 'Mỗi bên lùi một bước? Vậy tôi lùi ra cửa trước.', '……我是說讓步。坐下。', '…Tôi nói nhượng bộ. Ngồi xuống.', '各退一步 là mỗi bên nhường một chút để thỏa thuận.')])
V('zd9', 'A2', ('請坐。房客先說，房東等一下再說。', 'Mời ngồi. Người thuê nói trước, chủ nhà lát nữa nói.'), [
  ('我搬來的時候，牆上就黑黑的了。', 'Lúc tôi dọn tới, tường đã đen đen rồi ạ.', '好，我看到紀錄了。', 'Được, tôi thấy bản ghi rồi.'),
  ('房子沒有壞，請他還我兩個月的押金。', 'Nhà không hỏng, xin ông ấy trả tôi hai tháng tiền cọc.', '好，我知道你的意思了。', 'Được, tôi hiểu ý cô rồi.'), None])
V('zd9', 'B2', ('調解的目的是取得共識，不是分輸贏。請房客先陳述事情的經過。', 'Mục đích của hòa giải là đạt được đồng thuận, không phải phân thắng thua. Mời người thuê trình bày diễn biến sự việc trước.'), [
  ('入住時牆角已有水漬，我當天就留下了紀錄，請您過目。', 'Lúc vào ở góc tường đã có vết nước, tôi lưu lại ngay hôm đó, mời bà xem qua ạ.', '時間和內容都很明確，謝謝。', 'Thời gian và nội dung đều rất rõ ràng, cảm ơn cô.'),
  ('我按時付租，房屋也沒有人為損壞，因此請求全額退還押金。', 'Tôi trả tiền thuê đúng hạn, căn nhà cũng không bị ai làm hỏng, vì vậy tôi đề nghị hoàn trả toàn bộ tiền cọc.', '訴求很清楚。羅先生，請先聽她說完。', 'Yêu cầu rất rõ. Ông La, xin nghe cô ấy nói hết đã.'),
  ('反正我一定要贏，他一定要輸。', 'Dù sao thì tôi phải thắng, ông ấy phải thua.', '剛才說過了，這裡不分輸贏。', 'Vừa nói rồi, ở đây không phân thắng thua.', 'Hòa giải cần 共識 (đồng thuận). Trình bày sự việc và yêu cầu, đừng nói chuyện thắng thua.')])
V('zd10', 'A2', ('房東說，修房子很貴。你覺得怎麼做比較好？', 'Chủ nhà nói sửa nhà rất đắt. Cô thấy làm thế nào thì tốt hơn?'), [
  ('那是房東的事，請他把錢都還給我。', 'Đó là việc của chủ nhà, xin ông ấy trả hết tiền cho tôi ạ.', '你說得對。羅先生，您覺得呢？', 'Cô nói đúng. Ông La, ông thấy sao?'),
  ('請他修好房子，我可以找朋友來住。', 'Xin ông ấy sửa nhà cho tốt, tôi có thể tìm bạn tới ở.', '這個辦法很好，兩位都高興。', 'Cách này hay, cả hai đều vui.'),
  ('我覺得這裡很冷。', 'Tôi thấy ở đây lạnh quá.', '……我把冷氣關小一點。那，修房子的事呢？', '…Để tôi giảm điều hòa. Thế còn chuyện sửa nhà?', 'Người ta hỏi cách giải quyết chuyện sửa nhà. Hãy đưa ra ý kiến của bạn.')])
V('zd10', 'B2', ('房東也有他的難處，整面牆的防水工程所費不貲。你是否有折衷的方案？', 'Chủ nhà cũng có cái khó của ông ấy, làm chống thấm cả bức tường tốn không ít. Cô có phương án dung hòa nào không?'), [
  ('我能體諒，但責任歸屬很清楚，押金還是應該全額退還。', 'Tôi thông cảm được, nhưng trách nhiệm thuộc về ai đã rất rõ, tiền cọc vẫn nên được hoàn trả toàn bộ ạ.', '於法於理都說得通。羅先生，您的看法是？', 'Xét luật hay xét lý đều thông. Ông La, quan điểm của ông thế nào?'),
  ('如果他願意徹底修好，我可以推薦可靠的朋友接著租，他就不怕空屋了。', 'Nếu ông ấy chịu sửa triệt để, tôi có thể giới thiệu người bạn đáng tin thuê tiếp, ông ấy khỏi lo nhà bỏ trống.', '各取所需，這正是調解最理想的結果。', 'Ai cũng được điều mình cần, đây chính là kết quả lý tưởng nhất của hòa giải.'),
  ('防水的話，我建議他穿雨衣。', 'Nói chống thấm thì tôi đề nghị ông ấy mặc áo mưa.', '……是牆壁要防水，不是羅先生。', '…Là bức tường cần chống thấm, không phải ông La.', '防水工程 là thi công chống thấm cho nhà. Câu đáp cần bàn về chi phí và trách nhiệm.')])
V('zdA', 'A2', ('錢給你了，你看一下。高雄很熱，多喝水。', 'Tiền đưa cô rồi, cô xem đi. Cao Hùng nóng lắm, uống nhiều nước vào.'))
V('zdA', 'B2', ('轉過去了，請核對金額。……到了高雄，租房子也要記得拍照。', 'Chuyển rồi, mời cô đối chiếu số tiền. …Xuống Cao Hùng, thuê nhà cũng nhớ chụp ảnh đấy.'))
V('zdB', 'A2', ('兩個月的錢都給你了。……吳奶奶是我媽媽。謝謝你幫她。', 'Tiền hai tháng đưa cô hết rồi. …Bà Ngô là mẹ tôi. Cảm ơn cháu đã giúp bà.'))
V('zdB', 'B2', ('押金全額退還，一塊不少。……吳奶奶是我母親。這一年，承蒙你照顧了。', 'Tiền cọc hoàn trả toàn bộ, không thiếu một đồng. …Bà Ngô là mẹ tôi. Một năm qua, nhờ cháu chăm sóc bà.'))
V('zdC', 'A2', ('下星期我會修房子。你的朋友會煮綠豆湯嗎？我媽媽很喜歡。', 'Tuần sau tôi sửa nhà. Bạn của cháu biết nấu chè đậu xanh không? Mẹ tôi thích lắm.'))
V('zdC', 'B2', ('防水我下星期就動工。至於你那位朋友……不必多會煮飯，肯陪我媽說說話就好。', 'Chống thấm thì tuần sau tôi khởi công. Còn người bạn của cháu… không cần nấu ăn giỏi, chịu trò chuyện với mẹ tôi là được.'))
