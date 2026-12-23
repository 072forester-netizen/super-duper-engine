"""Mạch "Đời sống ở Đài Loan": Minh An đi khám bệnh, ra ngân hàng, đi chợ đêm, phỏng vấn. Được story.py nạp sau story3.py."""
TRO, PK, NH, CHO, PHO, SMS, DT, VP = 'Nhà trọ', 'Phòng khám', 'Ngân hàng', 'Chợ đêm', 'Phố Nguyệt Hà', 'Tin nhắn', 'Điện thoại', 'Công ty Thần Quang'

# ---------------------------------------------------------------- 1. Khám bệnh
CH['song1'] = dict(start='k1', nodes=dict(
 k1=T('lin', TRO, '哎唷，都九點了，你怎麼還在睡？臉這麼紅，是不是發燒了啊？', 'Ối dào, chín giờ rồi, sao cháu còn ngủ? Mặt đỏ thế kia, có phải sốt rồi không?', 'Nói cho cô biết bạn thấy thế nào.', [
   OK('我頭很痛，喉嚨也不舒服。', 'Cháu đau đầu lắm, họng cũng khó chịu.', 'k2', ('哎唷，一定是感冒了啦！', 'Ối dào, chắc chắn là cảm rồi!'), rel=2),
   OK('好像有一點發燒，全身沒有力氣。', 'Hình như cháu hơi sốt, cả người không có sức.', 'k2', ('發燒還不說！阿姨去拿體溫計！', 'Sốt mà không nói! Cô đi lấy nhiệt kế!')),
   BAD('我的頭很大。', 'Đầu cháu to lắm.', ('哎唷，頭大？是頭痛吧？', 'Ối dào, đầu to? Là đau đầu chứ?'), '頭很大 là đầu to, hoặc bóng gió "nhức đầu vì chuyện rắc rối". Đau đầu là 頭痛.')],
   nar='Sáng thứ Hai. Bạn tỉnh dậy và thấy trần nhà đang quay.', nat=('頭好痛，喉嚨也怪怪的。', '怪怪的: thấy "sao sao ấy", cách tả cơ thể khó chịu rất hay dùng.')),
 k2=T('lin', TRO, '三十八度半！要去看醫生啦。巷口那家診所很不錯，要不要阿姨陪你去？', 'Ba mươi tám độ rưỡi! Phải đi khám thôi. Phòng khám đầu hẻm tốt lắm, có cần cô đi cùng không?', 'Nhận lời hoặc từ chối khéo.', [
   OK('謝謝阿姨，我可以自己去，您不用擔心。', 'Cảm ơn cô, cháu tự đi được, cô đừng lo ạ.', 'k3', ('那外套穿好，看完打電話給阿姨喔！', 'Thế mặc áo khoác vào, khám xong gọi cho cô nhé!')),
   OK('那就麻煩阿姨了，我怕聽不懂醫生說的話。', 'Vậy phiền cô ạ, cháu sợ nghe không hiểu bác sĩ nói.', 'k3', ('走走走！不懂就問，醫生人很好啦！', 'Đi đi đi! Không hiểu thì hỏi, bác sĩ tốt lắm!'), rel=2),
   BAD('我不要看醫生，醫生不好看。', 'Cháu không muốn ngắm bác sĩ, bác sĩ không đẹp.', ('哎唷，不是叫你看他帥不帥啦！', 'Ối dào, có bảo cháu xem ông ấy đẹp trai không đâu!'), '看醫生 là đi khám bệnh, không phải ngắm bác sĩ.')]),
 k3=T('hu', PK, '您好，掛號嗎？第一次來？', 'Chào bạn, đăng ký khám à? Lần đầu tới phải không?', 'Đăng ký ở quầy.', [
   OK('對，第一次來，我想看感冒。', 'Vâng, lần đầu ạ, tôi muốn khám cảm.', 'k4', ('好，這張初診單麻煩填一下。', 'Vâng, phiền bạn điền tờ khám lần đầu này.')),
   OK('對，請問需要什麼證件？', 'Vâng, cho hỏi cần giấy tờ gì ạ?', 'k4', ('健保卡，或是居留證、護照都可以。', 'Thẻ bảo hiểm y tế, hoặc thẻ cư trú, hộ chiếu đều được.')),
   BAD('我沒有掛，我站著。', 'Tôi có treo đâu, tôi đang đứng.', ('呵呵，「掛號」就是登記看醫生的意思。', 'Hì hì, "quải hiệu" nghĩa là đăng ký khám bệnh ấy.'), '掛 là treo, nhưng 掛號 là đăng ký khám hoặc gửi thư bảo đảm.')],
   nat=('對，初診，看感冒。', '初診: khám lần đầu. Nói vậy là quầy hiểu ngay.')),
 k4=T('hu', PK, '有帶健保卡嗎？', 'Bạn có mang thẻ bảo hiểm không?', 'Bạn mới tới Đài Loan, chưa có bảo hiểm.', [
   OK('我還沒有健保，可以自費嗎？', 'Tôi chưa có bảo hiểm, tự trả tiền được không ạ?', 'k5', ('可以，自費大概六百塊，先給您這張號碼牌。', 'Được, tự trả khoảng sáu trăm đồng, bạn cầm số thứ tự này nhé.'), set='tuphi'),
   OK('沒有，我剛來台灣，請問大概要多少錢？', 'Không ạ, tôi mới tới Đài Loan, cho hỏi khoảng bao nhiêu tiền?', 'k5', ('大概六百塊，含藥。您先坐，叫到號碼再進去。', 'Khoảng sáu trăm, gồm cả thuốc. Bạn ngồi đợi, gọi tới số thì vào.')),
   BAD('有，我有很多卡片。', 'Có, tôi có nhiều thiệp lắm.', ('不是喔，是健康保險的那張卡。', 'Không phải, là tấm thẻ bảo hiểm sức khỏe cơ.'), '健保卡 là thẻ bảo hiểm y tế. 卡片 nói chung là thẻ hoặc tấm thiệp.')]),
 k5=T('yi', PK, '請坐。哪裡不舒服？多久了？', 'Mời ngồi. Khó chịu ở đâu? Bao lâu rồi?', 'Trả lời cả hai câu hỏi.', [
   OK('頭痛、喉嚨痛，從昨天晚上開始的。', 'Đau đầu, đau họng, bắt đầu từ tối qua ạ.', 'k6', ('昨天晚上。好，嘴巴張開，啊——', 'Tối qua. Được, há miệng ra, a…')),
   OK('發燒，還有一直咳嗽，大概兩天了。', 'Sốt, lại ho suốt, khoảng hai ngày rồi ạ.', 'k6', ('兩天。有痰嗎？好，我聽一下。', 'Hai ngày. Có đờm không? Được, để tôi nghe phổi.')),
   OFF('全部都不舒服。', 'Chỗ nào cũng khó chịu.', ('全部？一個一個說，先說最不舒服的。', 'Tất cả? Nói từng cái một, cái khó chịu nhất trước.'), 'Bác sĩ cần chỗ đau và thời gian: 喉嚨痛, 從昨天開始. Nói chung chung thì khó chẩn đoán.')],
   nat=('昨晚開始頭痛，喉嚨也痛。', '昨晚 là cách nói gọn của 昨天晚上.')),
 k6=T('yi', PK, '是感冒，不嚴重。對什麼藥過敏嗎？', 'Cảm thôi, không nặng. Có dị ứng thuốc gì không?', 'Trả lời về dị ứng.', [
   OK('沒有，我對藥不過敏。', 'Không ạ, tôi không dị ứng thuốc.', 'k7', ('好。開三天的藥，多喝水，多休息。', 'Tốt. Tôi kê thuốc ba ngày, uống nhiều nước, nghỉ nhiều vào.')),
   OK('不好意思，「過敏」是什麼意思？', 'Xin lỗi, "quá mẫn" nghĩa là gì ạ?', 'k7', ('就是吃了會癢、會喘。沒有？好，那開三天的藥。', 'Là ăn vào thì ngứa, khó thở. Không có? Được, vậy tôi kê thuốc ba ngày.'), rel=2),
   BAD('有，我對藥很有興趣。', 'Có, tôi rất hứng thú với thuốc.', ('興趣？我問的是過敏。這很重要，想清楚。', 'Hứng thú? Tôi hỏi dị ứng. Quan trọng đấy, nghĩ cho kỹ.'), '對……過敏 là dị ứng với. Không hiểu từ y tế thì phải hỏi lại, đừng đoán.')]),
 k7=T('hu', PK, '這是您的藥，三餐飯後吃，睡前再吃一包。這樣清楚嗎？', 'Đây là thuốc của bạn, uống sau ba bữa ăn, trước khi ngủ uống thêm một gói. Rõ chưa ạ?', 'Nhắc lại để chắc chắn.', [
   OK('一天四次，三餐飯後跟睡前，對嗎？', 'Một ngày bốn lần, sau ba bữa và trước khi ngủ, đúng không ạ?', 'k8', ('對，完全正確。', 'Đúng, hoàn toàn chính xác.'), rel=2),
   OK('請問吃了藥會想睡覺嗎？', 'Cho hỏi uống thuốc có buồn ngủ không ạ?', 'k8', ('會喔，所以吃藥以後不要騎車。', 'Có đấy, nên uống thuốc xong đừng chạy xe.')),
   BAD('一天三包，吃飯以前吃，對嗎？', 'Một ngày ba gói, uống trước bữa ăn, đúng không ạ?', ('不對喔，是飯後，而且睡前還有一包。', 'Không đúng, là sau bữa ăn, với lại trước khi ngủ còn một gói.'), '飯後 là sau bữa ăn, 飯前 là trước bữa ăn. Tính cả 睡前 là bốn gói.')],
   nat=('所以是三餐飯後加睡前，一天四包？', '所以是……？ là cách nhắc lại để xác nhận rất tự nhiên.')),
 k8=T('xiang', SMS, '欸，你今天怎麼沒來上課？還好嗎？', 'Ê, sao hôm nay bạn không đi học? Ổn không đấy?', 'Báo cho bạn học.', [
   OK('我感冒了，可以幫我跟老師請假嗎？', 'Mình bị cảm, xin phép cô giúp mình được không?', 'fA', ('沒問題！筆記我也幫你抄，超完整的！', 'Không vấn đề gì! Mình chép bài cho bạn luôn, siêu đầy đủ!'), rel=2),
   OK('發燒了，不過看過醫生，好多了。', 'Mình bị sốt, nhưng khám rồi, đỡ nhiều rồi.', 'fB', ('太好了！晚上帶粥去看你！', 'Tốt quá! Tối mình mang cháo qua thăm!')),
   BAD('老師生病了，所以我沒去。', 'Cô giáo ốm nên mình không đi.', ('蛤？老師今天在啊，還問你去哪裡了耶。', 'Hả? Hôm nay cô có mà, còn hỏi bạn đi đâu đấy.'), 'Câu này nói người ốm là cô giáo. Phải là 我生病了，所以沒去.')],
   nat=('我感冒了，幫我請個假，拜託！', '請個假: thêm 個 cho nhẹ câu, thân mật.')),
 fA=E('wang', SMS, '明安同學，請好好休息。功課不急，身體最重要。', 'Em Minh An, em nghỉ ngơi cho tốt nhé. Bài tập không vội, sức khỏe quan trọng nhất.', 'Một ngày nghỉ có phép', 'Bên dưới tin nhắn của cô là 23 cái nhãn dán của cả lớp. Bạn nhận ra mình không còn là "học viên mới" nữa.'),
 fB=E('xiang', TRO, '欸，粥來了！阿姨煮的比我買的還多，也太誇張了吧！', 'Ê, cháo tới đây! Cô nấu còn nhiều hơn mình mua, quá trời luôn!', 'Hai tô cháo', 'Trên bàn có hai tô cháo, một của cô Lâm, một của Vũ Tường. Hai người tranh nhau xem bạn ăn tô nào trước.')))

# ---------------------------------------------------------------- 2. Ngân hàng
CH['song2'] = dict(start='l1', nodes=dict(
 l1=T('guard2', NH, '您好，請問要辦什麼？先抽號碼牌喔。', 'Chào bạn, bạn cần làm gì? Lấy số thứ tự trước nhé.', 'Nói việc bạn cần làm.', [
   OK('我想開戶，請問要抽哪一個？', 'Tôi muốn mở tài khoản, lấy số nào ạ?', 'l2', ('開戶按這個，在二樓，前面還有五個人。', 'Mở tài khoản bấm nút này, ở tầng hai, phía trước còn năm người.')),
   OK('我是留學生，第一次來開戶。', 'Tôi là du học sinh, lần đầu tới mở tài khoản.', 'l2', ('來來來，我幫你按，二樓喔。', 'Lại đây, tôi bấm giúp, tầng hai nhé.'), rel=2),
   BAD('我要打開窗戶。', 'Tôi muốn mở cửa sổ.', ('窗戶？冷氣開著呢，不能開喔。', 'Cửa sổ? Đang bật điều hòa, không mở được đâu.'), '開戶 là mở tài khoản. 開窗戶 mới là mở cửa sổ.')],
   nar='Thứ Tư. Bạn cần tài khoản để nhận học bổng.', nat=('您好，我要開戶。', '我要…… ở quầy dịch vụ là bình thường, không hề cộc.')),
 l2=T('hang', NH, '您好，六十八號。請給我您的居留證和護照。', 'Chào quý khách số sáu mươi tám. Xin cho tôi thẻ cư trú và hộ chiếu.', 'Đưa giấy tờ.', [
   OK('在這裡。請問需要印章嗎？', 'Đây ạ. Có cần con dấu không ạ?', 'l3', ('有印章最好，沒有的話，簽名也可以。', 'Có con dấu thì tốt nhất, không có thì ký tên cũng được.'), rel=2),
   OK('這是居留證，護照我也帶了。', 'Đây là thẻ cư trú, hộ chiếu tôi cũng mang.', 'l3', ('好的，我影印一下，馬上還給您。', 'Vâng, tôi photo một chút rồi trả lại ngay.')),
   BAD('護照不能給您，我要回國。', 'Hộ chiếu không đưa cho chị được, tôi còn phải về nước.', ('您放心，只是看一下，會馬上還給您。', 'Quý khách yên tâm, chỉ xem một chút rồi trả ngay.'), '請給我看 trong thủ tục là "cho tôi xem", họ sẽ trả lại ngay.')]),
 l3=T('hang', NH, '請問您開戶的目的是什麼？', 'Xin hỏi quý khách mở tài khoản để làm gì?', 'Nêu mục đích.', [
   OK('學校要把獎學金匯給我。', 'Trường sẽ chuyển học bổng cho tôi.', 'l4', ('好的，那我幫您勾「學費與生活費」。', 'Vâng, vậy tôi đánh dấu mục "học phí và sinh hoạt phí".')),
   OK('我想存錢，也要付房租。', 'Tôi muốn gửi tiền, và trả tiền thuê nhà.', 'l4', ('了解。這裡請填地址，還有電話號碼。', 'Tôi hiểu. Chỗ này xin điền địa chỉ và số điện thoại.')),
   BAD('因為我很有錢。', 'Vì tôi giàu lắm.', ('呃……請問，是哪一方面的用途呢？', 'Ờ… xin hỏi, dùng vào việc gì ạ?'), '目的 là mục đích. Hãy nói bạn sẽ dùng tài khoản để làm gì.')],
   nat=('主要是領獎學金跟付房租。', '主要是……跟……: "chủ yếu là… và…", gọn và rõ.')),
 l4=T('hang', NH, '請問要不要辦提款卡？也可以開通網路銀行。', 'Quý khách có làm thẻ rút tiền không? Cũng có thể mở ngân hàng trực tuyến.', 'Chọn dịch vụ.', [
   OK('都要，謝謝。提款要手續費嗎？', 'Lấy cả hai, cảm ơn. Rút tiền có mất phí không ạ?', 'l5', ('本行不用，在別家銀行提款，一次五塊。', 'Rút ở ngân hàng chúng tôi thì không, rút ở ngân hàng khác mỗi lần năm đồng.'), rel=2),
   OK('先辦提款卡就好，網路銀行以後再說。', 'Làm thẻ rút tiền trước thôi, ngân hàng trực tuyến để sau.', 'l5', ('好的，那密碼請您自己設定，六位數。', 'Vâng, mật khẩu mời quý khách tự đặt, sáu chữ số.')),
   BAD('不要，我會自己提，不重。', 'Không cần, tôi tự xách được, không nặng.', ('呵呵，提款是領錢，不是提東西。', 'Hì hì, "đề khoản" là rút tiền, không phải xách đồ.'), '提 là xách, nhưng 提款 là rút tiền.')]),
 l5=T('hang', NH, '提醒您，密碼不要告訴別人，帳戶也不能借給別人喔。', 'Xin nhắc quý khách, đừng cho ai biết mật khẩu, cũng không được cho người khác mượn tài khoản.', 'Hỏi lại cho rõ.', [
   OK('為什麼不能借給別人？', 'Sao lại không cho mượn được ạ?', 'l6', ('因為可能被拿去詐騙，您也會有法律責任。', 'Vì có thể bị dùng để lừa đảo, quý khách cũng phải chịu trách nhiệm pháp lý.'), set='lua', rel=2),
   OK('我知道了，我會小心。', 'Tôi hiểu rồi, tôi sẽ cẩn thận.', 'l6', ('有問題可以打一六五，是反詐騙專線。', 'Có vấn đề thì gọi 165, đường dây chống lừa đảo.')),
   BAD('好，我的密碼是一二三四五六。', 'Vâng, mật khẩu của tôi là 123456.', ('請不要說出來！而且，這個太簡單了！', 'Xin đừng nói ra! Mà mật khẩu này dễ quá!'), 'Không đọc mật khẩu cho bất kỳ ai, kể cả nhân viên ngân hàng.')]),
 l6=T('lua', DT, '您好，這裡是銀行客服。您的帳戶有問題，請馬上去提款機操作。', 'Xin chào, đây là chăm sóc khách hàng ngân hàng. Tài khoản của quý khách có vấn đề, hãy ra ngay máy rút tiền thao tác.', 'Cuộc gọi này lạ lắm. Bạn trả lời sao?', [
   O('ok', '真正的銀行不會叫我去操作提款機。', 'Ngân hàng thật sẽ không bảo tôi ra thao tác máy rút tiền.', 'l7', r=('呃……小姐、先生，您誤會了，請先不要掛——', 'Ờ… thưa anh chị, anh chị hiểu lầm rồi, xin đừng cúp…'), need='lua', by='Nhờ bạn đã hỏi kỹ ở ngân hàng', rel=0),
   OK('請問是哪一家分行？我自己打回去問。', 'Xin hỏi là chi nhánh nào? Tôi sẽ tự gọi lại hỏi.', 'l7', ('不用打回來！現在馬上去，不然錢會不見！', 'Không cần gọi lại! Đi ngay bây giờ, không thì mất tiền!'), rel=0),
   OFF('好，我馬上去，要按什麼？', 'Vâng, tôi đi ngay, phải bấm gì ạ?', ('很好，先告訴我您的密碼。', 'Tốt lắm, trước hết cho tôi biết mật khẩu.'), 'Đây là kịch bản lừa đảo rất phổ biến. Bị giục ra máy rút tiền thì cúp máy và gọi 165.'),
   BAD('你們銀行有問題，我沒有問題。', 'Ngân hàng các anh có vấn đề, tôi không có vấn đề.', ('對對對，所以請您快去提款機！', 'Đúng đúng đúng, nên mời anh chị ra máy rút tiền nhanh lên!'), 'Đùa cũng không đuổi được kẻ gian. Hỏi chi nhánh, tự gọi lại, hoặc cúp máy.')],
   nar='Hai ngày sau, một số lạ gọi tới.', nat=('我自己打去銀行確認，再見。', 'Ngắn, lịch sự, rồi cúp máy. 確認 là xác nhận.')),
 l7=T('lin', TRO, '剛剛誰打來的啊？你臉色怎麼那麼難看？', 'Vừa nãy ai gọi thế? Sao sắc mặt cháu khó coi vậy?', 'Kể lại cho cô nghe.', [
   OK('是詐騙電話，叫我去操作提款機。', 'Là điện thoại lừa đảo, bảo cháu ra thao tác máy rút tiền.', 'fC', ('哎唷，又是他們！上次說阿姨的兒子被抓了，阿姨根本沒有兒子！', 'Ối dào, lại bọn đó! Lần trước nó bảo con trai cô bị bắt, cô làm gì có con trai!'), rel=2),
   OK('有人說我的帳戶有問題，我覺得怪怪的。', 'Có người nói tài khoản cháu có vấn đề, cháu thấy sao sao ấy.', 'fD', ('怪就對了！來，阿姨陪你打一六五。', 'Thấy lạ là đúng rồi! Nào, cô gọi 165 cùng cháu.'), rel=2),
   BAD('我的臉本來就這樣。', 'Mặt cháu vốn thế mà.', ('哎唷，阿姨是問你怎麼了啦！', 'Ối dào, cô hỏi cháu bị làm sao ấy!'), '臉色難看 là trông nhợt nhạt, lo lắng, không phải chê xấu.')]),
 fC=E('lin', TRO, '你很聰明，沒被騙！晚上阿姨煮麵給你吃啦！', 'Cháu thông minh lắm, không bị lừa! Tối cô nấu mì cho cháu ăn!', 'Cúp máy đúng lúc', 'Bạn chặn số đó, rồi viết "165" lên giấy dán tường. Cô Lâm bảo chụp lại gửi cho cả phố.'),
 fD=E('lin', TRO, '喂，一六五嗎？我們要檢舉！對，現在！……來，你自己說。', 'A lô, 165 à? Chúng tôi muốn tố giác! Đúng, ngay bây giờ!… Nào, cháu tự nói đi.', 'Cuộc gọi tới 165', 'Bạn kể lại toàn bộ bằng tiếng Trung, từng câu một. Người ở đầu dây bên kia nói: "您說得很清楚。" (Anh nói rất rõ ràng.)')))

# ---------------------------------------------------------------- 3. Chợ đêm
CH['song3'] = dict(start='m1', nodes=dict(
 m1=T('xiang', CHO, '欸，第一次來夜市喔？今天我帶路，保證你吃到走不動！', 'Ê, lần đầu đi chợ đêm hả? Hôm nay mình dẫn đường, đảm bảo bạn ăn tới đi không nổi!', 'Bạn muốn bắt đầu từ đâu?', [
   OK('太好了！你最推薦哪一攤？', 'Hay quá! Sạp nào bạn thấy đáng ăn nhất?', 'm2', ('當然是前面那攤臭豆腐啊！超臭，超讚！', 'Đương nhiên là sạp đậu phụ thối phía trước! Siêu thối, siêu ngon!')),
   OK('我不太能吃辣，有不辣的嗎？', 'Mình không ăn cay được lắm, có món nào không cay không?', 'm2', ('有啊，跟老闆說「不要辣」就好。', 'Có chứ, bảo chủ sạp "đừng cho cay" là được.'), set='cay'),
   BAD('我走不動，你背我。', 'Mình đi không nổi, cõng mình đi.', ('哈哈，還沒開始吃耶！', 'Ha ha, đã bắt đầu ăn đâu!'), '吃到走不動 là ăn no tới mức đi không nổi, nói quá cho vui.')],
   nar='Tối thứ Bảy. Đèn, khói, và tiếng rao trộn vào nhau.', nat=('好耶！你最推哪一攤？', '推 là cách người trẻ nói tắt của 推薦.')),
 m2=T('tan', CHO, '來喔來喔！臭豆腐！帥哥美女，要幾份？要不要辣？', 'Lại đây lại đây! Đậu phụ thối! Anh đẹp trai chị xinh gái, mấy phần? Có cay không?', 'Gọi món.', [
   OK('一份，小辣就好，泡菜多一點，謝謝。', 'Một phần, cay ít thôi, cho nhiều dưa chua, cảm ơn.', 'm3', ('內行喔！泡菜給你加好加滿！', 'Sành ăn ghê! Dưa chua cho đầy luôn!'), rel=2),
   OK('兩份，都不要辣，謝謝。', 'Hai phần, đều không cay, cảm ơn.', 'm3', ('兩份不辣！馬上好！', 'Hai phần không cay! Xong ngay!')),
   BAD('你的豆腐壞掉了，好臭。', 'Đậu phụ của anh hỏng rồi, thối quá.', ('哈哈哈！不臭的，我還不敢賣給你咧！', 'Ha ha ha! Không thối tôi còn chẳng dám bán ấy!'), '臭豆腐 càng thối càng ngon. Chê "hỏng" thì hơi oan cho người bán.')],
   nat=('一份小辣，泡菜多一點！', 'Ở chợ đêm, gọi món càng ngắn càng tốt.')),
 m3=T('xiang', CHO, '怎麼樣？敢吃嗎？味道如何？', 'Sao rồi? Dám ăn không? Vị thế nào?', 'Tả món ăn.', [
   OK('聞起來很臭，可是吃起來很香！', 'Ngửi thì thối, nhưng ăn thì rất thơm!', 'm4', ('對吧對吧！你是台灣人了啦！', 'Đúng chưa đúng chưa! Bạn thành người Đài Loan rồi!'), rel=2),
   OK('外面脆脆的，裡面軟軟的，好吃！', 'Bên ngoài giòn giòn, bên trong mềm mềm, ngon!', 'm4', ('你可以去當美食主播了吧！', 'Bạn đi làm người dẫn chương trình ẩm thực được đấy!'), rel=2),
   OFF('還可以，沒有我媽媽做的好。', 'Cũng được, không ngon bằng mẹ mình làm.', ('哇，你媽媽會做臭豆腐喔？', 'Oa, mẹ bạn biết làm đậu phụ thối hả?'), 'Người ta háo hức mời, hãy khen một điểm trước rồi hẵng so sánh.')],
   nat=('聞起來臭，吃起來超香！', 'Cặp 聞起來……，吃起來…… là mẫu tả món ăn rất hay.')),
 m4=T('tan2', CHO, '小姐先生看一下喔！這個包包八百，很便宜啦！', 'Anh chị xem đi nào! Cái túi này tám trăm, rẻ lắm!', 'Trả giá cho khéo.', [
   OK('買兩個的話，可以算便宜一點嗎？', 'Nếu mua hai cái thì tính rẻ hơn chút được không?', 'm5', ('兩個喔……好啦，一千四，不能再少了！', 'Hai cái à… thôi được, một nghìn tư, không bớt nữa đâu!'), rel=2),
   OK('有一點貴，六百可以嗎？', 'Hơi đắt, sáu trăm được không?', 'm5', ('六百？我會賠錢啦！七百，交個朋友！', 'Sáu trăm? Tôi lỗ mất! Bảy trăm, coi như kết bạn!')),
   BAD('太貴了，你騙人！', 'Đắt quá, chị lừa người ta!', ('喂喂，不買沒關係，不要亂說話喔！', 'Này này, không mua không sao, đừng nói bậy nhé!'), 'Trả giá mà nói 騙人 (lừa đảo) là gây sự. Dùng 可以算便宜一點嗎？')],
   nat=('老闆，算便宜一點啦！', '算便宜一點啦: nài giá thân thiện, thường kèm nụ cười.')),
 m5=T('xiang', CHO, '欸，等等……我的錢包呢？剛剛還在啊！', 'Ê, khoan… ví mình đâu? Vừa nãy còn mà!', 'Giúp bạn ấy.', [
   OK('你先別慌，想想看最後在哪裡用過。', 'Bạn đừng cuống, thử nhớ xem lần cuối dùng ở đâu.', 'm6', ('最後……臭豆腐！我在那裡付錢的！', 'Lần cuối… đậu phụ thối! Mình trả tiền ở đó!'), rel=2),
   OK('我們走回去，一攤一攤問。', 'Mình quay lại, hỏi từng sạp một.', 'm6', ('好，走！拜託不要被人拿走啊！', 'Được, đi! Mong là đừng bị ai lấy mất!')),
   BAD('那今天你請客。', 'Vậy hôm nay bạn bao nhé.', ('我沒有錢包，怎麼請啦！', 'Mình có ví đâu mà bao!'), '請客 là đãi. Người vừa mất ví thì không đãi được, và cũng không vui nổi.')]),
 m6=T('tan', CHO, '又來了？臭豆腐吃不夠喔？', 'Lại tới à? Ăn đậu phụ thối chưa đã hả?', 'Hỏi về chiếc ví.', [
   OK('請問您有沒有看到一個黑色的錢包？', 'Cho hỏi anh có thấy một cái ví màu đen không ạ?', 'm7', ('黑色的？裡面有什麼？你說說看。', 'Màu đen? Bên trong có gì? Nói thử xem.')),
   OK('我朋友的錢包不見了，可能掉在這裡。', 'Ví của bạn tôi mất rồi, có thể rơi ở đây.', 'm7', ('喔，有啊！不過我要先問，裡面有什麼？', 'Ồ, có! Nhưng tôi phải hỏi trước, bên trong có gì?')),
   BAD('你偷了我們的錢包嗎？', 'Anh trộm ví của bọn tôi à?', ('喂！我好心幫你收著，你說我偷？', 'Này! Tôi tốt bụng giữ hộ, bạn lại bảo tôi trộm?'), 'Chưa rõ thì đừng buộc tội. Hỏi trung tính: 有沒有看到……？')],
   nat=('老闆，有沒有撿到黑色的錢包？', '撿到 là nhặt được, từ khóa khi đi tìm đồ rơi.')),
 m7=T('tan', CHO, '裡面有什麼證件？說對了，就還你們。', 'Bên trong có giấy tờ gì? Nói đúng thì trả các bạn.', 'Tả những thứ trong ví.', [
   OK('有學生證，還有一張悠遊卡，名字是宇翔。', 'Có thẻ sinh viên, và một thẻ EasyCard, tên là Vũ Tường.', 'fE', ('答對了！下次小心一點，錢包比臭豆腐重要啦！', 'Đúng rồi! Lần sau cẩn thận nhé, ví quan trọng hơn đậu phụ thối đấy!'), rel=2),
   OK('有大概五百塊，跟一張他的照片。', 'Có khoảng năm trăm đồng, và một tấm ảnh của bạn ấy.', 'fF', ('哈哈，那張照片很好笑！來，拿去！', 'Ha ha, tấm ảnh đó buồn cười lắm! Đây, cầm lấy!'), rel=2),
   BAD('有一個人。', 'Có một người.', ('一個人？錢包裡面住人喔？', 'Một người? Trong ví có người ở hả?'), '證件 là giấy tờ tùy thân: 身分證, 學生證, 居留證.')]),
 fE=E('xiang', CHO, '欸，你剛剛超冷靜的！走，珍珠奶茶，我請客！', 'Ê, lúc nãy bạn siêu bình tĩnh luôn! Đi, trà sữa trân châu, mình bao!', 'Ví về, bạn ở lại', 'Hai người ngồi bên lề đường uống trà sữa. Vũ Tường nói: lần đầu có người ngoài lớp học dẫn mình đi tìm đồ bằng tiếng Trung.'),
 fF=E('tan', CHO, '這份臭豆腐送你們！有緣啦，下次再來！', 'Phần đậu phụ này tặng các bạn! Có duyên mà, lần sau lại tới!', 'Phần đậu phụ có duyên', 'Từ hôm đó, mỗi lần bạn đi ngang, ông chủ sạp đều gọi to: "小辣，泡菜多一點！" (Cay ít, nhiều dưa chua!) Cả dãy sạp quay lại nhìn.')))

# ---------------------------------------------------------------- 4. Phỏng vấn
CH['song4'] = dict(start='n1', nodes=dict(
 n1=T('jie', VP, '嘿，你是來面試的吧？別緊張，經理今天心情不錯，他早上笑了一下！', 'Hê, bạn tới phỏng vấn phải không? Đừng căng thẳng, trưởng phòng hôm nay tâm trạng tốt, sáng nay ông ấy cười một cái!', 'Chào và hỏi thêm.', [
   OK('謝謝，我是明安，約了十點面試。', 'Cảm ơn, mình là Minh An, hẹn phỏng vấn lúc mười giờ.', 'n2', ('收到！這邊請，椅子不要坐那張，會搖！', 'Đã rõ! Mời đi lối này, đừng ngồi cái ghế đó, nó lung lay đấy!')),
   OK('謝謝，請問有什麼要注意的嗎？', 'Cảm ơn, có gì mình cần lưu ý không?', 'n2', ('有！說重點，還有，千萬不要遲到。你沒遲到，過關！', 'Có! Nói vào trọng tâm, và tuyệt đối đừng tới muộn. Bạn không muộn, qua ải!'), rel=2),
   BAD('我是來面的，牛肉麵。', 'Mình tới ăn mì, mì bò.', ('哈哈哈，救命，你比我還餓！', 'Ha ha ha, cứu với, bạn còn đói hơn cả mình!'), '面試 là phỏng vấn (面 là mặt, gặp mặt). 麵 trong 牛肉麵 là mì, chữ khác.')],
   nar='Kế hoạch giữ phố Nguyệt Hà cần một người làm thêm, biết nhiều thứ tiếng. Bạn nộp đơn.', nat=('你好，我十點面試，我叫明安。', 'Tới nơi thì nói giờ hẹn và tên, vậy là đủ.')),
 n2=T('chen', VP, '請坐。先請你用一分鐘介紹自己，請說重點。', 'Mời ngồi. Trước hết mời bạn giới thiệu bản thân trong một phút, nói vào trọng tâm.', 'Tự giới thiệu khi phỏng vấn.', [
   OK('我是明安，從越南來，會說越南文、中文和英文。', 'Tôi là Minh An, đến từ Việt Nam, nói được tiếng Việt, tiếng Trung và tiếng Anh.', 'n3', ('三種語言。很好，請繼續。', 'Ba ngôn ngữ. Tốt, mời tiếp tục.')),
   OK('我住在月河街，對這條街的人和故事都很熟。', 'Tôi sống ở phố Nguyệt Hà, rất quen người và chuyện của con phố này.', 'n3', ('你住在那裡？……這一點，履歷上沒有寫。', 'Bạn sống ở đó?… Điểm này trong hồ sơ không ghi.'), rel=2),
   BAD('我喜歡睡覺，也喜歡吃臭豆腐。', 'Tôi thích ngủ, cũng thích ăn đậu phụ thối.', ('……請說跟工作有關的事。', '…Xin nói những gì liên quan tới công việc.'), 'Giới thiệu khi phỏng vấn: tên, năng lực, điều liên quan tới công việc. Sở thích để sau.')],
   alt=('v7', '請坐。……我好像在月河之夜見過你。請你用一分鐘介紹自己。', 'Mời ngồi. …Hình như tôi từng gặp bạn ở Đêm Nguyệt Hà. Mời bạn giới thiệu bản thân trong một phút.'), nat=('我叫明安，越南人，中文、英文都可以溝通。', '都可以溝通: "đều giao tiếp được", vừa tự tin vừa khiêm tốn.')),
 n3=T('chen', VP, '你為什麼想做這份工作？', 'Vì sao bạn muốn làm công việc này?', 'Nêu lý do thuyết phục.', [
   OK('因為我想幫不會說中文的居民表達意見。', 'Vì tôi muốn giúp những người dân không nói được tiếng Trung bày tỏ ý kiến.', 'n4', ('這條街，確實有很多外國店家。想得很周到。', 'Con phố này đúng là có nhiều cửa hàng của người nước ngoài. Suy nghĩ chu đáo.'), rel=3),
   OK('這份工作可以用到我的語言能力，也能學習溝通。', 'Công việc này dùng được khả năng ngôn ngữ của tôi, và giúp tôi học cách trao đổi.', 'n4', ('合理。那麼，談談你的經驗。', 'Hợp lý. Vậy nói về kinh nghiệm của bạn.')),
   OFF('因為薪水很高。', 'Vì lương cao.', ('薪水的部分，最後會談。還有別的理由嗎？', 'Phần lương cuối buổi sẽ bàn. Còn lý do nào khác không?'), 'Lương là lý do thật, nhưng nên hỏi ở cuối. Trước hết nêu điều bạn đóng góp được.')]),
 n4=T('chen', VP, '請舉一個例子，說明你怎麼解決問題。', 'Hãy nêu một ví dụ, cho thấy bạn giải quyết vấn đề thế nào.', 'Kể một chuyện có thật của bạn.', [
   O('ok', '我找到一本舊筆記本，後來幫主人跟家人見了面。', 'Tôi tìm thấy một cuốn sổ cũ, rồi giúp chủ nhân của nó gặp lại người nhà.', 'n5', r=('……是何先生的那件事？原來是你。', '…Là chuyện của ông Hà? Hóa ra là bạn.'), need='t7', by='Nhờ bạn đã đưa Tiểu Liên về gặp bố', rel=3),
   OK('有一次朋友掉了錢包，我陪他一攤一攤問，最後找到了。', 'Có lần bạn tôi rơi ví, tôi cùng bạn hỏi từng sạp, cuối cùng tìm được.', 'n5', ('有耐心，也不慌張。可以。', 'Kiên nhẫn, lại không hoảng. Được.'), rel=2),
   OK('我接過詐騙電話，我先確認，沒有被騙。', 'Tôi từng nhận điện thoại lừa đảo, tôi xác minh trước nên không bị lừa.', 'n5', ('先確認，再行動。很好的習慣。', 'Xác minh trước, hành động sau. Thói quen rất tốt.')),
   BAD('我沒有問題，我很健康。', 'Tôi không có vấn đề gì, tôi khỏe lắm.', ('我問的是工作上的能力，不是身體。', 'Tôi hỏi năng lực làm việc, không phải sức khỏe.'), '解決問題 là giải quyết vấn đề. Trả lời theo thứ tự: chuyện gì, bạn làm gì, kết quả.')]),
 n5=T('chen', VP, '你的缺點是什麼？', 'Nhược điểm của bạn là gì?', 'Trả lời khôn khéo mà thật.', [
   OK('我的中文還不夠好，所以我每天都練習。', 'Tiếng Trung của tôi chưa đủ tốt, nên ngày nào tôi cũng luyện.', 'n6', ('你剛剛說的每一句，我都聽得懂。', 'Từng câu bạn vừa nói, tôi đều nghe hiểu.'), rel=2),
   OK('我有時候太急，現在會先寫下來再做。', 'Đôi khi tôi hơi vội, giờ tôi viết ra trước rồi mới làm.', 'n6', ('知道問題，也有方法。很好。', 'Biết vấn đề, lại có cách. Rất tốt.')),
   OFF('我沒有缺點。', 'Tôi không có nhược điểm.', ('每個人都有。請再想一想。', 'Ai cũng có. Xin nghĩ lại.'), 'Nói không có nhược điểm nghe thiếu thật. Nêu một điểm nhỏ và cách bạn đang sửa.')],
   nat=('我比較急，不過我會先列清單再動手。', '列清單: lập danh sách. 動手: bắt tay vào làm.')),
 n6=T('chen', VP, '時薪兩百二，每星期最多二十個小時。你有什麼問題要問嗎？', 'Lương hai trăm hai một giờ, mỗi tuần tối đa hai mươi tiếng. Bạn có câu hỏi gì không?', 'Hỏi một câu hay ở cuối buổi.', [
   OK('請問我需要先申請工作證嗎？', 'Cho hỏi tôi có cần xin giấy phép lao động trước không ạ?', 'n7', ('當然。留學生要有工作證才能打工，公司會協助你。', 'Đương nhiên. Du học sinh phải có giấy phép mới được làm thêm, công ty sẽ hỗ trợ bạn.'), rel=2),
   OK('請問第一個月的工作內容是什麼？', 'Cho hỏi công việc tháng đầu tiên gồm những gì ạ?', 'n7', ('拜訪店家，記錄意見，每星期交一份報告。', 'Đi thăm các cửa hàng, ghi lại ý kiến, mỗi tuần nộp một báo cáo.'), rel=2),
   BAD('沒有問題，再見！', 'Không có câu hỏi, tạm biệt!', ('等一下。面試還沒結束。', 'Khoan. Buổi phỏng vấn chưa kết thúc.'), 'Khi được hỏi "có câu hỏi gì không", hãy hỏi một câu về công việc để tỏ ra quan tâm.')]),
 n7=T('chen', VP, '今天就到這裡。結果，星期五以前通知你。', 'Hôm nay tới đây thôi. Kết quả sẽ báo cho bạn trước thứ Sáu.', 'Chào ra về.', [
   OK('謝謝您給我這個機會，我等您的好消息。', 'Cảm ơn ông đã cho tôi cơ hội này, tôi chờ tin tốt của ông.', 'fG', ('嗯。路上小心。', 'Ừm. Đi đường cẩn thận.'), rel=2),
   OK('謝謝經理，不管結果怎麼樣，我都學到很多。', 'Cảm ơn trưởng phòng, dù kết quả thế nào tôi cũng học được nhiều.', 'fH', ('……這句話，我記住了。', '…Câu này tôi nhớ rồi.'), rel=2),
   BAD('如果不要我，您會後悔。', 'Nếu không nhận tôi, ông sẽ hối hận.', ('我做決定，不靠威脅。', 'Tôi quyết định không dựa vào lời đe dọa.'), 'Câu này nghe như đe dọa. Kết thúc bằng 謝謝您給我這個機會.')],
   nat=('謝謝您今天的時間，期待您的通知。', '期待您的通知: câu kết phỏng vấn trang trọng và rất chuẩn.')),
 fG=E('chen', DT, '恭喜。下星期一，早上九點，請準時。', 'Chúc mừng. Thứ Hai tuần sau, chín giờ sáng, xin đúng giờ.', 'Cuộc gọi sớm hơn hẹn', 'Ông gọi ngay chiều thứ Tư, sớm hai ngày. Tiểu Kiệt kể lại: hôm đó ông Trần cười lần thứ hai.'),
 fH=E('jie', SMS, '嘿，偷偷告訴你，你上了！不要說是我說的，不然我會沒命！', 'Hê, nói nhỏ cho bạn biết, bạn đậu rồi! Đừng bảo là mình nói nhé, không là mình mất mạng!', 'Tin mật từ tầng năm', 'Hai phút sau, ông Trần gửi thư báo chính thức. Dòng cuối ghi: "請轉告小傑，我知道了。" (Nhờ nhắn Tiểu Kiệt là tôi biết rồi.)')))

VOC['song1'] = [('感冒', 'cảm'), ('發燒', 'sốt'), ('喉嚨', 'cổ họng'), ('咳嗽', 'ho'), ('掛號', 'đăng ký khám'), ('過敏', 'dị ứng'), ('藥', 'thuốc'), ('請假', 'xin nghỉ')]
VOC['song2'] = [('開戶', 'mở tài khoản'), ('證件', 'giấy tờ tùy thân'), ('印章', 'con dấu'), ('目的', 'mục đích'), ('提款', 'rút tiền'), ('密碼', 'mật khẩu'), ('詐騙', 'lừa đảo'), ('確認', 'xác nhận')]
VOC['song3'] = [('夜市', 'chợ đêm'), ('辣', 'cay'), ('推薦', 'gợi ý, giới thiệu'), ('聞', 'ngửi'), ('脆', 'giòn'), ('軟', 'mềm'), ('便宜', 'rẻ'), ('錢包', 'ví tiền')]
VOC['song4'] = [('面試', 'phỏng vấn'), ('履歷', 'hồ sơ xin việc'), ('經驗', 'kinh nghiệm'), ('薪水', 'lương'), ('解決', 'giải quyết'), ('缺點', 'nhược điểm'), ('申請', 'xin, nộp đơn'), ('機會', 'cơ hội')]

AT4 = {'song1': dict(k1='1 9:00', k3='1 9:40', k5='1 10:05', k7='1 10:20', k8='1 12:15', fB='1 18:40'),
 'song2': dict(l1='3 13:30', l2='3 13:55', l6='5 16:10', l7='5 16:20'),
 'song3': dict(m1='6 19:00', m4='6 19:40', m5='6 20:05', m6='6 20:15'),
 'song4': dict(n1='2 9:50', n2='2 10:00', fG='3 15:30', fH='3 15:30')}
for c in AT4:
    for i, t in AT4[c].items():
        d, h, m = re.split('[ :]', t); CH[c]['nodes'][i]['at'] = [int(d), int(h) * 60 + int(m)]

P('hu', '護理師', 'hù lǐ shī', 'y tá phòng khám', '護', 'g', 'f', [1.18, .94], 'Nhẹ nhàng, hay hỏi lại: 這樣清楚嗎？ 麻煩填一下.')
P('yi', '醫師', 'yī shī', 'bác sĩ', '醫', 'b', 'm', [.74, .98], 'Hỏi nhanh, nhắc lại từng chữ của bệnh nhân rồi mới kết luận.')
P('guard2', '保全', 'bǎo quán', 'bảo vệ ngân hàng', '保', 'y', 'm', [.84, .9], 'Đứng cửa chỉ đường, câu nào cũng có 喔.')
P('hang', '行員', 'háng yuán', 'nhân viên ngân hàng', '行', 'v', 'f', [1.05, .9], 'Chuẩn mực, theo thủ tục: 請問, 提醒您, 了解.')
P('lua', '不明來電', 'bù míng lái diàn', 'số lạ', '？', 'r', 'm', [.9, 1.18], 'Giả giọng tổng đài, luôn giục 馬上, 不然錢會不見.')
P('tan', '臭豆腐老闆', 'chòu dòu fǔ lǎo bǎn', 'chủ sạp đậu phụ thối', '臭', 'o', 'm', [.7, 1.12], 'Rao to, vui tính: 來喔來喔, 加好加滿, 有緣啦.')
P('tan2', '包包攤老闆娘', 'bāo bāo tān lǎo bǎn niáng', 'chủ sạp túi', '包', 'r', 'f', [1.0, 1.14], 'Dẻo miệng: 很便宜啦, 交個朋友, 不能再少了.')
W['roles'].append(dict(id='song', zh='生活篇 · 明安', vi='Đời sống ở Đài Loan', ds='Minh An tự lo mọi việc: đi khám, ra ngân hàng, đi chợ đêm, xin việc.', chs=['song1', 'song2', 'song3', 'song4']))
W['chs'].update(song1=['Ba mươi tám độ rưỡi', 'A2–B1'], song2=['Mở tài khoản', 'B1'], song3=['Chợ đêm và chiếc ví', 'A2–B1'], song4=['Phỏng vấn', 'B1–B2'])
W['facts'] += [['k2', 'lin', 'Có nhiệt kế sẵn cho cả khu trọ.'], ['l7', 'lin', 'Từng bị gọi báo "con trai bị bắt", dù cô không có con trai.'], ['k8', 'xiang', 'Chép bài hộ khi bạn ốm.'], ['m5', 'xiang', 'Hay để quên ví.'],
 ['k3', 'hu', 'Người chỉ bạn cách đăng ký khám.'], ['k5', 'yi', 'Khám ở phòng khám đầu hẻm.'], ['l1', 'guard2', 'Bấm số thứ tự giúp người mới tới.'], ['l5', 'hang', 'Dặn bạn gọi 165 khi nghi bị lừa.'], ['l6', 'lua', 'Kẻ lừa đảo. Đừng bao giờ làm theo.'],
 ['m2', 'tan', 'Nhớ khẩu vị từng khách.'], ['m6', 'tan', 'Nhặt được ví thì giữ lại chờ người mất.'], ['m4', 'tan2', 'Giá đầu tiên không bao giờ là giá cuối.'], ['n1', 'jie', 'Đếm số lần trưởng phòng cười.'], ['n6', 'chen', 'Nhắc du học sinh phải có giấy phép mới được làm thêm.'], ['fG', 'chen', 'Báo tin tốt sớm hơn lời hẹn.']]
