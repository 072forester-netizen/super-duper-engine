"""Câu thoại theo cấp cho mạch "Đời sống ở Đài Loan". Câu gốc trong story4.py là cấp B1; ở đây chỉ ghi câu khác đi ở A2 và B2.
V(nút, cấp, (câu người kia, nghĩa) hoặc None, [mỗi câu đáp theo đúng thứ tự gốc: None = giữ nguyên, hoặc (câu, nghĩa, lời đáp lại, nghĩa[, giải thích])])
Thứ tự, nút kế, cờ và điểm quý mến giữ theo câu gốc nên đổi cấp giữa chừng vẫn chơi tiếp được."""
# ---------------------------------------------------------------- Khám bệnh
V('k1', 'A2', ('九點了！你的臉很紅，不舒服嗎？', 'Chín giờ rồi! Mặt cháu đỏ quá, khó chịu à?'), [
  ('我頭痛。', 'Cháu đau đầu.', '哎唷，你感冒了！', 'Ối dào, cháu bị cảm rồi!'),
  ('我很不舒服，也很累。', 'Cháu khó chịu lắm, cũng rất mệt.', '哎唷，你發燒了！', 'Ối dào, cháu sốt rồi!'), None])
V('k1', 'B2', ('哎唷，都日上三竿了還賴床？臉紅成這樣，該不會是發燒了吧？', 'Ối dào, mặt trời lên tới ngọn sào rồi còn nằm ườn? Mặt đỏ thế này, chẳng lẽ sốt rồi?'), [
  ('昨晚就覺得頭重腳輕，今天連吞口水都會痛。', 'Tối qua cháu đã thấy đầu nặng chân nhẹ, hôm nay nuốt nước bọt cũng đau.', '哎唷，這八成是重感冒，拖不得啦！', 'Ối dào, chắc tám phần là cảm nặng, để lâu không được đâu!'),
  ('全身痠痛，一點力氣都使不上來。', 'Cả người đau ê ẩm, chẳng dùng được chút sức nào.', '發燒還硬撐！阿姨去拿體溫計！', 'Sốt mà còn cố! Cô đi lấy nhiệt kế!'),
  ('沒事啦，我只是有點頭大。', 'Không sao đâu ạ, cháu chỉ hơi nhức đầu vì rắc rối thôi.', '頭大？你在煩惱什麼？阿姨是問你的身體啦！', 'Nhức đầu? Cháu lo chuyện gì? Cô hỏi sức khỏe của cháu cơ!', '頭大 nghĩa là đau đầu vì chuyện rắc rối. Tả triệu chứng phải nói 頭痛, 頭暈 hoặc 頭重腳輕.')])
V('k2', 'A2', ('你要去看醫生。阿姨跟你去，好不好？', 'Cháu phải đi khám. Cô đi với cháu nhé?'), [
  ('謝謝阿姨，我可以自己去。', 'Cảm ơn cô, cháu tự đi được.', '好，要穿外套喔！', 'Được, nhớ mặc áo khoác nhé!'),
  ('好，謝謝阿姨！', 'Vâng, cảm ơn cô!', '走，我們一起去！', 'Đi, mình cùng đi!'), 
  ('我不要看醫生，醫生不好看。', 'Cháu không muốn ngắm bác sĩ, bác sĩ không đẹp.', '哎唷，醫生好不好看，沒關係啦！', 'Ối dào, bác sĩ đẹp hay không có sao đâu!')])
V('k2', 'B2', ('三十八度半！再拖下去會變成肺炎啦。巷口那家診所口碑很好，要不要阿姨陪你跑一趟？', 'Ba mươi tám độ rưỡi! Để nữa là thành viêm phổi đấy. Phòng khám đầu hẻm có tiếng tốt, có cần cô đi cùng một chuyến không?'), [
  ('不好意思讓您跑一趟，我自己去就行了，有狀況再打給您。', 'Cháu ngại để cô phải đi, cháu tự đi được ạ, có gì cháu gọi cô.', '好啦，那看完一定要跟阿姨報平安喔！', 'Thôi được, khám xong nhất định phải báo cho cô yên tâm nhé!'),
  ('那就麻煩您了，我擔心那些醫學名詞我聽不懂。', 'Vậy phiền cô ạ, cháu lo không hiểu mấy từ y học.', '放心，阿姨幫你聽，不懂的一起問！', 'Yên tâm, cô nghe giúp, chỗ nào không hiểu thì cùng hỏi!'),
  ('不必了，這不關您的事。', 'Khỏi cần, đây không phải việc của cô.', '哎唷……阿姨是關心你耶。', 'Ối dào… cô lo cho cháu mà.', 'Câu đúng ngữ pháp nhưng gạt phắt lòng tốt. Từ chối khéo: 不好意思讓您跑一趟，我自己去就行了.')])
V('k3', 'A2', ('您好，第一次來嗎？', 'Chào bạn, lần đầu tới à?'), [
  ('對，我第一次來。我感冒了。', 'Vâng, tôi tới lần đầu. Tôi bị cảm.', '好，請寫名字和電話。', 'Vâng, mời bạn viết tên và số điện thoại.'),
  ('對。要給您什麼？', 'Vâng. Cần đưa gì cho chị ạ?', '請給我您的居留證。', 'Cho tôi xin thẻ cư trú của bạn.'),
  ('不對，我是一個人來。', 'Không, tôi tới một mình.', '呵呵，我是問：您以前來過嗎？', 'Hì hì, tôi hỏi là: trước đây bạn từng tới chưa?', '第一次 là lần đầu tiên, không phải "một người". Đáp 對，第一次 hoặc 不是，我來過.')])
V('k3', 'B2', ('您好，請問是初診還是複診？有事先預約嗎？', 'Chào bạn, bạn khám lần đầu hay tái khám? Có hẹn trước không ạ?'), [
  ('初診，沒有預約，請問現在還掛得到號嗎？', 'Lần đầu, tôi không hẹn trước, giờ còn đăng ký được không ạ?', '可以的，不過前面還有七位，麻煩先填初診單。', 'Được ạ, nhưng phía trước còn bảy người, phiền bạn điền tờ khám lần đầu.'),
  ('是初診，請問除了證件，還需要準備什麼？', 'Khám lần đầu, ngoài giấy tờ ra còn cần chuẩn bị gì ạ?', '有在服用的藥，也請一併告訴我們。', 'Thuốc bạn đang dùng, cũng xin báo luôn cho chúng tôi.'),
  ('我是複診，今天第一次來。', 'Tôi tái khám, hôm nay tới lần đầu.', '不好意思，第一次來的話，就是初診喔。', 'Xin lỗi, tới lần đầu thì là khám lần đầu ạ.', '初診 là khám lần đầu, 複診 là khám lại. Hai vế trong câu này trái nhau.')])
V('k4', 'A2', ('您有健保卡嗎？', 'Bạn có thẻ bảo hiểm không?'), [
  ('沒有。我可以付錢嗎？', 'Không có. Tôi trả tiền được không?', '可以，六百塊。請坐，等一下。', 'Được, sáu trăm đồng. Mời ngồi đợi một chút.'),
  ('我沒有。要多少錢？', 'Tôi không có. Bao nhiêu tiền ạ?', '六百塊。請坐，等一下。', 'Sáu trăm đồng. Mời ngồi đợi một chút.'), None])
V('k4', 'B2', ('請問健保有加保了嗎？沒有的話，今天就要以自費計算。', 'Bạn đã tham gia bảo hiểm chưa? Nếu chưa thì hôm nay phải tính theo diện tự trả.'), [
  ('我來台灣還不到六個月，還沒有資格加保，只能自費。', 'Tôi tới Đài Loan chưa đầy sáu tháng, chưa đủ điều kiện tham gia, đành tự trả.', '了解，那掛號費加診察費，大約六百塊。', 'Vâng, vậy phí đăng ký cộng phí khám khoảng sáu trăm đồng.'),
  ('還沒有。自費的話，收據可以拿去申請學校的保險嗎？', 'Chưa ạ. Nếu tự trả thì hóa đơn có dùng để xin bảo hiểm của trường được không?', '可以喔，我另外開一張診斷證明給您。', 'Được ạ, tôi làm thêm giấy chứng nhận chẩn đoán cho bạn.'),
  ('自費就是免費，對不對？太好了！', 'Tự phí là miễn phí đúng không? Tốt quá!', '呃，剛好相反，自費是要自己付錢的喔。', 'Ờ, ngược lại ạ, tự phí là phải tự trả tiền.', '自費 là tự trả tiền, 免費 mới là miễn phí. Khác một chữ mà nghĩa trái ngược.')])
V('k5', 'A2', ('請坐。你怎麼了？', 'Mời ngồi. Bạn bị sao?'), [
  ('我昨天開始頭痛。', 'Tôi đau đầu từ hôm qua.', '昨天開始。好，我看一下。', 'Từ hôm qua. Được, để tôi xem.'),
  ('我發燒兩天了。', 'Tôi sốt hai ngày rồi.', '兩天。好，我看一下。', 'Hai ngày. Được, để tôi xem.'),
  ('我都不好。', 'Tôi cái gì cũng không tốt.', '都不好？哪裡痛？', 'Gì cũng không tốt? Đau ở đâu?', 'Nói với bác sĩ cần chỗ đau và thời gian: 我昨天開始頭痛.')])
V('k5', 'B2', ('請坐。說說看你的症狀，什麼時候開始的？有沒有越來越嚴重？', 'Mời ngồi. Kể triệu chứng xem, bắt đầu từ khi nào? Có nặng dần lên không?'), [
  ('昨晚先是喉嚨痛，半夜開始發燒，今天早上頭痛得更厲害。', 'Tối qua thoạt đầu đau họng, nửa đêm bắt đầu sốt, sáng nay đau đầu dữ hơn.', '先喉嚨痛，後發燒。說得很清楚。嘴巴張開。', 'Đau họng trước, sốt sau. Kể rất rõ. Há miệng ra.'),
  ('咳了兩天，吃了成藥也不見好轉，晚上還咳到睡不著。', 'Tôi ho hai ngày, uống thuốc mua sẵn không thấy đỡ, đêm còn ho tới mất ngủ.', '咳到睡不著。成藥先停掉，我聽一下。', 'Ho tới mất ngủ. Ngừng thuốc mua sẵn đã, để tôi nghe phổi.'),
  ('我上網查過，應該是絕症，您直接開藥吧。', 'Tôi tra mạng rồi, chắc là bệnh nan y, bác sĩ cứ kê thuốc đi.', '診斷是我的工作。你先告訴我症狀。', 'Chẩn đoán là việc của tôi. Bạn cho tôi biết triệu chứng trước.', 'Bác sĩ hỏi 症狀 (triệu chứng). Hãy kể theo thứ tự thời gian: 先……，後來……，現在…….')])
V('k6', 'A2', ('你感冒了，沒關係。有沒有不能吃的藥？', 'Bạn bị cảm, không sao. Có thuốc nào không uống được không?'), [
  ('沒有，都可以吃。', 'Không ạ, thuốc nào cũng uống được.', '好。多喝水，多睡覺。', 'Tốt. Uống nhiều nước, ngủ nhiều vào.'),
  ('對不起，請您再說一次。', 'Xin lỗi, bác sĩ nói lại một lần được không ạ?', '有的人吃藥會不舒服。你會嗎？不會？好。', 'Có người uống thuốc bị khó chịu. Bạn có bị không? Không à? Được.'),
  ('我不能吃藥，藥不好吃。', 'Tôi không uống thuốc được, thuốc không ngon.', '藥都不好吃。我是問：吃了會不舒服嗎？', 'Thuốc nào chẳng dở. Tôi hỏi là: uống vào có khó chịu không?', '不能吃的藥 là thuốc uống vào sẽ có hại cho bạn, không phải thuốc dở.')])
V('k6', 'B2', ('一般感冒，沒有併發症。有沒有藥物過敏史，或是正在服用其他藥物？', 'Cảm thông thường, không có biến chứng. Có tiền sử dị ứng thuốc, hay đang dùng thuốc khác không?'), [
  ('沒有過敏史，目前也沒有服用其他藥物。', 'Tôi không có tiền sử dị ứng, hiện cũng không dùng thuốc nào khác.', '好。三天的藥，症狀沒有改善就回診。', 'Tốt. Thuốc ba ngày, nếu triệu chứng không đỡ thì tái khám.'),
  ('不好意思，「併發症」我不太懂，可以請您解釋一下嗎？', 'Xin lỗi, từ "biến chứng" tôi chưa hiểu lắm, bác sĩ giải thích giúp được không ạ?', '就是一個病引起另一個病。你沒有，放心。', 'Là bệnh này gây ra bệnh khác. Bạn không có, yên tâm.'),
  ('我的病史很長，我從小就喜歡歷史。', 'Bệnh sử của tôi dài lắm, từ nhỏ tôi đã thích lịch sử.', '我問的是過敏史，不是歷史。', 'Tôi hỏi tiền sử dị ứng, không phải lịch sử.', '過敏史, 病史 là tiền sử dị ứng, tiền sử bệnh. Chữ 史 ở đây không phải môn lịch sử.')])
V('k7', 'A2', ('這是您的藥。吃飯以後吃，睡覺以前也要吃。', 'Đây là thuốc của bạn. Uống sau khi ăn cơm, trước khi ngủ cũng phải uống.'), [
  ('吃飯以後吃，睡覺以前也吃，對嗎？', 'Uống sau khi ăn, trước khi ngủ cũng uống, đúng không ạ?', '對，一天四次。', 'Đúng, một ngày bốn lần.'),
  ('一天要吃幾次？', 'Một ngày uống mấy lần ạ?', '四次。吃了藥，不要騎車喔。', 'Bốn lần. Uống thuốc rồi đừng chạy xe nhé.'),
  ('吃飯以前吃，對嗎？', 'Uống trước khi ăn, đúng không ạ?', '不對喔，是吃飯以後。', 'Không đúng, là sau khi ăn.', '以後 là sau, 以前 là trước.')])
V('k7', 'B2', ('這包是退燒藥，超過三十八度半才需要吃；其他的，三餐飯後加睡前服用。', 'Gói này là thuốc hạ sốt, trên ba mươi tám độ rưỡi mới cần uống; còn lại uống sau ba bữa và trước khi ngủ.'), [
  ('所以退燒藥視情況吃，其他的要按時吃完，對嗎？', 'Vậy thuốc hạ sốt uống tùy lúc, còn lại phải uống đúng giờ cho hết, đúng không ạ?', '沒錯，您說得比單子上寫的還清楚。', 'Đúng rồi, bạn nói còn rõ hơn tờ hướng dẫn.'),
  ('請問兩次退燒藥之間，至少要隔幾個小時？', 'Cho hỏi giữa hai lần uống thuốc hạ sốt phải cách ít nhất mấy tiếng?', '至少四到六個小時，請不要自己加量喔。', 'Ít nhất bốn tới sáu tiếng, xin đừng tự tăng liều nhé.'),
  ('只要發燒，就把所有的藥一次吃完，對嗎？', 'Hễ sốt là uống hết tất cả thuốc một lần, đúng không ạ?', '千萬不可以！請照單子上的時間吃。', 'Tuyệt đối không được! Xin uống theo giờ ghi trên tờ.', '超過……才需要…… là "chỉ khi vượt quá… mới cần…", và chỉ nói về gói hạ sốt.')])
V('k8', 'A2', ('你今天沒有來上課，怎麼了？', 'Hôm nay bạn không đi học, sao thế?'), [
  ('我感冒了，請你告訴老師。', 'Mình bị cảm, nhờ bạn báo cô giáo.', '好！你好好休息！', 'Được! Bạn nghỉ ngơi cho khỏe nhé!'),
  ('我生病了，可是看過醫生了。', 'Mình ốm, nhưng khám bác sĩ rồi.', '晚上我去看你！', 'Tối mình qua thăm bạn!'), None])
V('k8', 'B2', ('欸，你怎麼人間蒸發了？老師點名點到你，全班安靜三秒耶！', 'Ê, sao bạn bốc hơi khỏi nhân gian vậy? Cô điểm danh tới bạn, cả lớp im phăng phắc ba giây luôn!'), [
  ('我發燒在家躺平，麻煩幫我跟老師說一聲，診斷證明我再補。', 'Mình sốt nằm bẹp ở nhà, nhờ bạn nói với cô một tiếng, giấy khám mình nộp bù sau.', '收到！筆記包在我身上，你安心躺！', 'Đã rõ! Bài ghi cứ để mình lo, bạn yên tâm nằm!'),
  ('本來想硬撐去上課，結果被房東阿姨押去看醫生了。', 'Vốn định cố đi học, ai ngờ bị cô chủ nhà áp giải đi khám.', '哈哈，房東阿姨最強！晚上帶粥去救你！', 'Ha ha, cô chủ nhà đỉnh nhất! Tối mang cháo tới cứu bạn!'),
  ('我又不是故意的，你點什麼名？', 'Mình có cố ý đâu, bạn điểm danh cái gì?', '蛤？點名的是老師，我是在關心你耶！', 'Hả? Người điểm danh là cô giáo, mình đang lo cho bạn mà!', 'Người 點名 (điểm danh) là cô giáo. Bạn mình trêu để hỏi thăm, đáp gắt là hiểu lầm giọng đùa.')])
V('fA', 'A2', ('明安，好好休息。功課不急。', 'Minh An, nghỉ ngơi cho tốt nhé. Bài tập không vội.'))
V('fA', 'B2', ('明安同學，病好了再來，請不要勉強自己。落後的進度，老師會幫你補上。', 'Em Minh An, khỏi hẳn rồi hãy đi học, đừng gắng quá. Bài bị chậm cô sẽ giúp em bù.'))
V('fB', 'A2', ('粥來了！我買一碗，阿姨也煮了一碗！', 'Cháo tới đây! Mình mua một bát, cô cũng nấu một bát!'))
V('fB', 'B2', ('欸，粥來了！結果阿姨早就煮了一大鍋，我根本是多此一舉嘛！', 'Ê, cháo tới đây! Ai dè cô đã nấu cả nồi to từ lâu, mình đúng là làm chuyện thừa!'))
# ---------------------------------------------------------------- Ngân hàng
V('l1', 'A2', ('您好，您要做什麼？', 'Chào bạn, bạn cần làm gì?'), [
  ('我想開戶。', 'Tôi muốn mở tài khoản.', '好，請到二樓。', 'Vâng, mời lên tầng hai.'),
  ('我是學生，我想開戶。', 'Tôi là sinh viên, tôi muốn mở tài khoản.', '來，我幫你。在二樓喔。', 'Lại đây, tôi giúp. Ở tầng hai nhé.'), None])
V('l1', 'B2', ('您好，請問今天要辦理什麼業務？櫃檯業務請先抽號碼牌喔。', 'Chào bạn, hôm nay bạn cần làm thủ tục gì? Việc ở quầy xin lấy số trước nhé.'), [
  ('我想開立一個台幣帳戶，請問是在這一層辦理嗎？', 'Tôi muốn mở một tài khoản Đài tệ, làm ở tầng này phải không ạ?', '開戶在二樓喔，前面還有五位，可能要等半小時。', 'Mở tài khoản ở tầng hai nhé, trước còn năm người, chắc phải chờ nửa tiếng.'),
  ('我是外籍學生，第一次開戶，不太清楚流程。', 'Tôi là sinh viên nước ngoài, lần đầu mở tài khoản, chưa rõ quy trình.', '別擔心喔，我先幫您確認證件有沒有帶齊。', 'Đừng lo nhé, để tôi xem giúp giấy tờ mang đủ chưa.'),
  ('我想辦理業務員，請問要抽幾號？', 'Tôi muốn làm thủ tục nhân viên kinh doanh, lấy số mấy ạ?', '您是要應徵，還是要開戶喔？', 'Bạn muốn xin việc hay mở tài khoản?', '業務 là công việc, nghiệp vụ; 業務員 là nhân viên kinh doanh. Nói 我想辦理開戶.')])
V('l2', 'A2', ('您好。請給我居留證和護照。', 'Chào quý khách. Cho tôi xin thẻ cư trú và hộ chiếu.'), [
  ('在這裡。要寫名字嗎？', 'Đây ạ. Có cần viết tên không?', '要，請在這裡寫名字。', 'Có, mời viết tên ở đây.'),
  ('好，這是我的居留證和護照。', 'Vâng, đây là thẻ cư trú và hộ chiếu của tôi.', '謝謝，請等一下。', 'Cảm ơn, xin chờ một chút.'),
  ('對不起，我不要給你。', 'Xin lỗi, tôi không muốn đưa cho chị.', '我看一下，馬上還給您。', 'Tôi xem một chút rồi trả ngay.', '請給我…… ở quầy là lời yêu cầu bình thường: họ xem giấy tờ rồi trả lại.')])
V('l2', 'B2', ('您好，六十八號。除了居留證和護照，也麻煩您提供在學證明。', 'Chào quý khách số sáu mươi tám. Ngoài thẻ cư trú và hộ chiếu, phiền quý khách cung cấp cả giấy xác nhận sinh viên.'), [
  ('都帶了。另外，如果沒有印章，可以用簽名代替嗎？', 'Tôi mang đủ rồi. Ngoài ra, nếu không có con dấu thì ký tên thay được không?', '可以的，不過以後臨櫃辦理，都要用同一種簽名。', 'Được ạ, nhưng sau này làm ở quầy đều phải dùng cùng một chữ ký.'),
  ('在學證明我只有電子檔，請問可以接受嗎？', 'Giấy xác nhận tôi chỉ có bản điện tử, có được chấp nhận không ạ?', '可以，麻煩寄到這個信箱，我幫您列印。', 'Được, phiền quý khách gửi vào địa chỉ thư này, tôi in giúp.'),
  ('我可以證明，我在學中文。', 'Tôi chứng minh được là tôi đang học tiếng Trung.', '呵呵，我說的是學校開的「在學證明」文件。', 'Hì hì, ý tôi là giấy "xác nhận đang học" do trường cấp.', '在學證明 là tên một loại giấy tờ do trường cấp, không phải lời nói để chứng minh.')])
V('l3', 'A2', ('請問您為什麼要開戶？', 'Xin hỏi vì sao quý khách muốn mở tài khoản?'), [
  ('學校會給我錢。', 'Trường sẽ gửi tiền cho tôi.', '好的，是獎學金。', 'Vâng, là học bổng.'),
  ('我要付房租。', 'Tôi cần trả tiền nhà.', '好的。請寫您的地址。', 'Vâng. Mời quý khách viết địa chỉ.'),
  ('因為今天銀行有開。', 'Vì hôm nay ngân hàng mở cửa.', '呃……我是問，您要用這個帳戶做什麼？', 'Ờ… tôi hỏi là quý khách dùng tài khoản này làm gì?', 'Câu hỏi là dùng tài khoản để làm gì. Đáp 我要付房租 hoặc 學校會給我錢.')])
V('l3', 'B2', ('依照規定，我需要了解您開戶的用途，以及資金的主要來源。', 'Theo quy định, tôi cần biết mục đích mở tài khoản và nguồn tiền chính của quý khách.'), [
  ('主要用來領取獎學金，每個月由學校直接匯入。', 'Chủ yếu để nhận học bổng, mỗi tháng trường chuyển thẳng vào.', '了解，那資金來源我幫您填「獎學金」。', 'Tôi hiểu, vậy nguồn tiền tôi ghi giúp là "học bổng".'),
  ('用來繳房租和日常開銷，資金來自家人的匯款。', 'Để đóng tiền nhà và chi tiêu hằng ngày, tiền do gia đình chuyển.', '了解。提醒您，國外匯款會另外收手續費。', 'Tôi hiểu. Xin nhắc, chuyển tiền từ nước ngoài có thu thêm phí.'),
  ('這是我的隱私，您沒有權利過問。', 'Đây là riêng tư của tôi, chị không có quyền hỏi.', '不好意思，這是法規要求，每位客戶都要填寫。', 'Xin lỗi, đây là yêu cầu của pháp luật, khách nào cũng phải điền.', 'Ngân hàng hỏi 用途 và 資金來源 vì luật chống rửa tiền, không phải tò mò. Trả lời ngắn gọn là đủ.')])
V('l4', 'A2', ('您要提款卡嗎？可以用卡拿錢。', 'Quý khách có cần thẻ rút tiền không? Có thể dùng thẻ để lấy tiền.'), [
  ('要，謝謝。用卡要付錢嗎？', 'Có, cảm ơn. Dùng thẻ có mất tiền không?', '在我們銀行不用。', 'Ở ngân hàng chúng tôi thì không.'),
  ('好，我要一張卡。', 'Vâng, tôi lấy một thẻ.', '好的，請您想六個數字。', 'Vâng, mời quý khách nghĩ sáu chữ số.'),
  ('我要一張生日卡。', 'Tôi muốn một tấm thiệp sinh nhật.', '呵呵，我們這裡沒有生日卡。', 'Hì hì, chỗ chúng tôi không có thiệp sinh nhật.', '卡 có thể là thẻ hoặc thiệp. 提款卡 là thẻ rút tiền, 生日卡 là thiệp sinh nhật.')])
V('l4', 'B2', ('請問提款卡要不要一併開通轉帳功能？預設是關閉的。', 'Quý khách có muốn mở luôn chức năng chuyển khoản của thẻ không? Mặc định là tắt.'), [
  ('麻煩幫我開通。請問每天轉帳有上限嗎？', 'Phiền chị mở giúp. Mỗi ngày chuyển khoản có hạn mức không ạ?', '有的，每天最高三萬，也可以自己調低，比較安全。', 'Có ạ, mỗi ngày tối đa ba vạn, cũng có thể tự hạ xuống cho an toàn.'),
  ('暫時不用，等有需要的時候，我再過來申請。', 'Tạm thời chưa cần, khi nào cần tôi tới đăng ký sau.', '好的，屆時請攜帶證件和提款卡，臨櫃辦理。', 'Vâng, khi đó xin mang giấy tờ và thẻ tới quầy làm.'),
  ('好，那就請您幫我轉學。', 'Vâng, vậy nhờ chị giúp tôi chuyển trường.', '不好意思，我們只能幫您轉帳喔。', 'Xin lỗi, chúng tôi chỉ giúp chuyển khoản được thôi ạ.', '轉帳 là chuyển khoản, 轉學 là chuyển trường. Cùng chữ 轉 nhưng khác hẳn việc.')])
V('l5', 'A2', ('請不要告訴別人您的密碼。', 'Xin đừng nói cho người khác biết mật khẩu của quý khách.'), [
  ('朋友也不可以嗎？', 'Bạn bè cũng không được ạ?', '不可以。有人會騙您的錢。', 'Không được. Có người sẽ lừa tiền của quý khách.'),
  ('好，我知道了。', 'Vâng, tôi biết rồi.', '有問題，請打一六五。', 'Có vấn đề thì xin gọi 165.'), None])
V('l5', 'B2', ('最後提醒您，近來詐騙集團常收購學生帳戶，千萬不要出借或販賣，以免觸法。', 'Cuối cùng xin nhắc, gần đây các nhóm lừa đảo hay thu mua tài khoản của sinh viên, tuyệt đối đừng cho mượn hay bán, kẻo phạm pháp.'), [
  ('如果只是借同學收一次款，也算違法嗎？', 'Nếu chỉ cho bạn học mượn để nhận tiền một lần thì có tính là phạm pháp không?', '只要被拿去洗錢，您就可能變成共犯，不要冒險。', 'Chỉ cần bị dùng để rửa tiền là quý khách có thể thành đồng phạm, đừng mạo hiểm.'),
  ('謝謝提醒，遇到可疑的情況，我會先打一六五查證。', 'Cảm ơn chị nhắc, gặp chuyện khả nghi tôi sẽ gọi 165 xác minh trước.', '沒錯，寧可多問一句，也不要急著匯款。', 'Đúng vậy, thà hỏi thêm một câu, còn hơn vội chuyển tiền.'),
  ('請問一個帳戶可以賣多少錢？', 'Cho hỏi một tài khoản bán được bao nhiêu tiền?', '請您千萬不要！賣帳戶是犯法的。', 'Xin quý khách tuyệt đối đừng! Bán tài khoản là phạm pháp.', '千萬不要出借或販賣 là lời cấm: bán tài khoản ngân hàng là phạm pháp.')])
V('l6', 'A2', ('您好，這裡是銀行。您的錢有問題，請快去提款機！', 'Xin chào, đây là ngân hàng. Tiền của quý khách có vấn đề, mau ra máy rút tiền!'), [
  ('銀行不會叫我去提款機。', 'Ngân hàng sẽ không bảo tôi ra máy rút tiền.', '呃……等一下，不要掛電話！', 'Ờ… khoan, đừng cúp máy!'),
  ('你是哪一家銀行？我打電話去問。', 'Anh là ngân hàng nào? Tôi gọi điện hỏi.', '不要問！快一點，錢會不見！', 'Đừng hỏi! Nhanh lên, mất tiền bây giờ!'),
  ('好，我現在去。', 'Vâng, tôi đi bây giờ.', '很好，請告訴我您的密碼。', 'Tốt lắm, xin cho tôi biết mật khẩu.'),
  ('我沒有錢，你要給我嗎？', 'Tôi không có tiền, anh định cho tôi à?', '不是！您快去提款機！', 'Không! Quý khách mau ra máy rút tiền!')])
V('l6', 'B2', ('您好，這裡是銀行風控中心。您的帳戶涉及一宗洗錢案，為了保護您的資產，請立即到提款機解除設定。', 'Xin chào, đây là trung tâm kiểm soát rủi ro ngân hàng. Tài khoản của quý khách liên quan tới một vụ rửa tiền, để bảo vệ tài sản, xin ra ngay máy rút tiền gỡ thiết lập.'), [
  ('提款機只能提款和轉帳，根本沒有「解除設定」這種功能。', 'Máy rút tiền chỉ rút và chuyển khoản được, làm gì có chức năng "gỡ thiết lập".', '呃……這、這是新的系統，您先別掛斷——', 'Ờ… đây, đây là hệ thống mới, xin đừng cúp…'),
  ('請告訴我您的員工編號，我會親自向分行查證。', 'Xin cho tôi mã nhân viên của anh, tôi sẽ đích thân xác minh với chi nhánh.', '查證就來不及了！再拖下去，您的存款會全部凍結！', 'Xác minh là không kịp nữa! Chần chừ thêm, tiền gửi của quý khách sẽ bị đóng băng hết!'),
  ('怎麼會這樣？請教我怎麼操作，我馬上配合。', 'Sao lại thế được? Xin chỉ tôi thao tác, tôi phối hợp ngay.', '很好，請不要告訴任何人，先唸出您的卡號。', 'Tốt lắm, xin đừng nói với ai, đọc số thẻ của quý khách trước.', 'Bị dọa, bị giục, bị bảo giấu mọi người: đủ ba dấu hiệu lừa đảo. Cúp máy và gọi 165.'),
  ('洗錢？我的錢很乾淨，不用洗。', 'Rửa tiền? Tiền của tôi sạch lắm, không cần rửa.', '請您嚴肅一點！現在馬上去提款機！', 'Xin quý khách nghiêm túc! Ra máy rút tiền ngay!', '洗錢 là rửa tiền (tội phạm). Đùa thì kẻ gian vẫn bám theo, tốt nhất là đòi xác minh hoặc cúp máy.')])
V('l7', 'A2', ('誰打電話來？你還好嗎？', 'Ai gọi thế? Cháu ổn không?'), [
  ('他要騙我的錢！', 'Hắn định lừa tiền của cháu!', '哎唷，他們上次也騙阿姨！', 'Ối dào, lần trước chúng cũng lừa cô!'),
  ('他說我的錢有問題，我覺得很奇怪。', 'Hắn nói tiền của cháu có vấn đề, cháu thấy lạ lắm.', '對，很奇怪！我們打一六五！', 'Đúng, lạ lắm! Mình gọi 165 đi!'),
  ('我很好，謝謝，您呢？', 'Cháu khỏe, cảm ơn, còn cô?', '哎唷，你的臉都白了，還說很好！', 'Ối dào, mặt trắng bệch ra rồi còn bảo khỏe!', 'Cô đang lo thật chứ không chào xã giao. Hãy kể chuyện vừa xảy ra.')])
V('l7', 'B2', ('剛剛是誰打來的？看你臉色發白，手還在抖，發生什麼事了？', 'Vừa rồi ai gọi? Nhìn mặt cháu trắng bệch, tay còn run, có chuyện gì thế?'), [
  ('是詐騙集團，連我的名字都知道，差一點就上當了。', 'Là bọn lừa đảo, đến tên cháu chúng cũng biết, suýt nữa thì mắc bẫy.', '哎唷，現在的騙子真的很會演！上次還說我兒子被綁架，我哪來的兒子啦！', 'Ối dào, bọn lừa giờ diễn giỏi thật! Lần trước còn bảo con trai cô bị bắt cóc, cô đào đâu ra con trai!'),
  ('對方說我涉嫌洗錢，可是語氣很急，我越聽越覺得不對勁。', 'Bên kia nói cháu dính vào rửa tiền, nhưng giọng rất giục giã, cháu càng nghe càng thấy không ổn.', '不對勁就對了！走，我們現在就去檢舉，免得別人受害。', 'Thấy không ổn là đúng rồi! Đi, mình tố giác ngay, kẻo người khác bị hại.'),
  ('沒什麼，反正我的錢也不多，被騙就算了。', 'Không có gì, đằng nào tiền cháu cũng chẳng nhiều, bị lừa thì thôi.', '哎唷，怎麼可以這樣說！他們還會拿你的帳戶去騙別人耶！', 'Ối dào, sao lại nói thế! Chúng còn lấy tài khoản của cháu đi lừa người khác đấy!', '算了 là "thôi bỏ đi", hợp với chuyện nhỏ. Bị lừa thì phải báo, vì tài khoản có thể bị dùng để hại người khác.')])
V('fC', 'A2', ('你很聰明！晚上阿姨煮麵給你吃！', 'Cháu thông minh lắm! Tối cô nấu mì cho cháu ăn!'))
V('fC', 'B2', ('臨危不亂，不錯喔！晚上阿姨煮麵給你壓壓驚啦！', 'Gặp nguy mà không loạn, khá lắm! Tối cô nấu mì cho cháu hoàn hồn!'))
V('fD', 'A2', ('喂，一六五嗎？有人要騙我們！來，你說。', 'A lô, 165 à? Có người muốn lừa chúng tôi! Nào, cháu nói đi.'))
V('fD', 'B2', ('喂，一六五嗎？我們要檢舉一通詐騙電話！……來，經過你最清楚，你從頭說。', 'A lô, 165 à? Chúng tôi muốn tố giác một cuộc gọi lừa đảo!… Nào, cháu rõ đầu đuôi nhất, kể từ đầu đi.'))
# ---------------------------------------------------------------- Chợ đêm
V('m1', 'A2', ('這裡就是夜市！你想吃什麼？', 'Đây là chợ đêm! Bạn muốn ăn gì?'), [
  ('你喜歡吃什麼？我也想吃。', 'Bạn thích ăn gì? Mình cũng muốn ăn.', '臭豆腐！很臭，可是很好吃！', 'Đậu phụ thối! Thối lắm, nhưng ngon lắm!'),
  ('我不能吃辣的。', 'Mình không ăn cay được.', '沒關係，有不辣的！', 'Không sao, có món không cay!'),
  ('我想吃夜市。', 'Mình muốn ăn chợ đêm.', '哈哈，夜市太大了，你吃不完！', 'Ha ha, chợ đêm to quá, bạn ăn không hết đâu!', '夜市 là nơi chốn. Phải nói món: 我想吃臭豆腐, hoặc 我想逛夜市.')])
V('m1', 'B2', ('欸，第一次逛夜市齁？跟著我就對了，保證你扶著牆走出去！', 'Ê, lần đầu dạo chợ đêm chứ gì? Cứ theo mình là đúng, đảm bảo bạn phải vịn tường mà đi ra!'), [
  ('那就交給你了！有沒有觀光客不知道的隱藏版美食？', 'Vậy giao cho bạn đấy! Có món ngon ẩn giấu nào khách du lịch không biết không?', '內行！前面那攤臭豆腐，在地人才知道，超讚！', 'Sành đấy! Sạp đậu phụ thối phía trước, dân ở đây mới biết, siêu ngon!'),
  ('我腸胃比較敏感，太油太辣的恐怕吃不消。', 'Bụng dạ mình hơi nhạy cảm, đồ dầu quá cay quá e là chịu không nổi.', '沒問題，每一攤都可以調整辣度啦！', 'Không vấn đề gì, sạp nào cũng chỉnh độ cay được mà!'),
  ('為什麼要扶牆？牆壞了嗎？', 'Sao phải vịn tường? Tường hỏng à?', '哈哈哈，是吃太飽，站不直啦！', 'Ha ha ha, là no quá đứng không thẳng ấy!', '扶著牆走出去 là nói quá: ăn no tới mức phải vịn tường mới đi được.')])
V('m2', 'A2', ('來喔！臭豆腐！要幾份？要辣的嗎？', 'Lại đây! Đậu phụ thối! Mấy phần? Có cay không?'), [
  ('一份，一點點辣，謝謝。', 'Một phần, cay một chút, cảm ơn.', '好！馬上來！', 'Được! Có ngay!'),
  ('兩份，不要辣，謝謝。', 'Hai phần, không cay, cảm ơn.', '兩份，不要辣！好！', 'Hai phần, không cay! Được!'),
  ('我要一個人。', 'Tôi muốn một người.', '一個人？這裡只有豆腐喔！', 'Một người? Ở đây chỉ có đậu phụ thôi!', 'Gọi món dùng 份 (phần): 我要一份. 一個人 là một người.')])
V('m2', 'B2', ('來喔來喔！現炸臭豆腐，外酥內嫩！帥哥美女，內用還是外帶？辣度怎麼調？', 'Lại đây lại đây! Đậu phụ thối chiên tại chỗ, ngoài giòn trong mềm! Anh chị ăn tại đây hay mang đi? Độ cay thế nào?'), [
  ('內用，一份小辣，醬汁多一點，泡菜另外放，謝謝。', 'Ăn tại đây, một phần cay ít, nhiều nước sốt, dưa chua để riêng, cảm ơn.', '厲害喔，點得比在地人還專業！泡菜給你加好加滿！', 'Giỏi đấy, gọi còn chuyên nghiệp hơn dân ở đây! Dưa chua cho đầy luôn!'),
  ('兩份外帶，都不要辣，醬料分開裝，謝謝。', 'Hai phần mang đi, đều không cay, sốt để riêng, cảm ơn.', '沒問題！分開裝才不會軟掉，懂吃喔！', 'Không vấn đề gì! Để riêng mới không bị mềm, biết ăn đấy!'),
  ('內用就好，我不太會用。', 'Ăn tại đây thôi, tôi không biết dùng lắm.', '用什麼？內用就是在這裡吃啦！', 'Dùng gì? "Nội dụng" là ăn ở đây ấy mà!', '內用 là ăn tại chỗ, 外帶 là mang đi. Chữ 用 ở đây là "dùng bữa".')])
V('m3', 'A2', ('好吃嗎？', 'Ngon không?'), [
  ('很臭，可是很好吃！', 'Thối lắm, nhưng ngon lắm!', '對吧！我就說！', 'Đúng chưa! Mình bảo mà!'),
  ('很熱，也很香，我喜歡！', 'Nóng, lại thơm nữa, mình thích!', '太好了！再吃一個！', 'Tuyệt quá! Ăn thêm miếng nữa đi!'),
  ('不好看。', 'Không đẹp.', '欸，是用吃的，不是用看的耶！', 'Ê, để ăn chứ có phải để ngắm đâu!', '好看 là đẹp, 好吃 là ngon. Người ta hỏi vị thì dùng 好吃.')])
V('m3', 'B2', ('怎麼樣？有沒有打破你對「臭」的偏見？', 'Sao nào? Có phá được định kiến của bạn về chữ "thối" không?'), [
  ('聞的時候想逃跑，咬下去卻停不下來！', 'Lúc ngửi thì muốn bỏ chạy, cắn vào rồi lại không dừng được!', '這句可以拿去當廣告詞了吧！', 'Câu này đem làm lời quảng cáo được đấy!'),
  ('外皮酥脆，裡面卻吸滿了醬汁，層次很豐富。', 'Vỏ thì giòn rụm mà bên trong ngấm đầy nước sốt, vị rất nhiều tầng.', '哇，美食評論家上身了耶！', 'Oa, nhà phê bình ẩm thực nhập rồi!'),
  ('坦白說，我覺得你們的味覺有問題。', 'Nói thẳng, mình thấy vị giác của các bạn có vấn đề.', '欸，這樣講太傷人了吧！', 'Ê, nói vậy tổn thương quá đấy!', 'Không thích thì nói về mình: 我可能還不太習慣這個味道, đừng chê vị giác của người khác.')])
V('m4', 'A2', ('看一下喔！這個包包八百塊！', 'Xem đi nào! Cái túi này tám trăm đồng!'), [
  ('我買兩個，可以便宜一點嗎？', 'Tôi mua hai cái, rẻ hơn chút được không?', '好啦，兩個一千四！', 'Thôi được, hai cái một nghìn tư!'),
  ('太貴了，六百可以嗎？', 'Đắt quá, sáu trăm được không?', '六百不行，七百好了！', 'Sáu trăm không được, bảy trăm nhé!'),
  ('八百？我只要一個。', 'Tám trăm? Tôi chỉ cần một cái.', '一個就是八百塊啊！', 'Một cái là tám trăm mà!', '八百塊 là giá tiền, không phải số lượng. Muốn bớt thì hỏi 可以便宜一點嗎？')])
V('m4', 'B2', ('小姐先生好眼光！這款是今年最流行的，原價一千二，今天特價八百，錯過就沒有了啦！', 'Anh chị tinh mắt quá! Mẫu này mốt nhất năm nay, giá gốc nghìn hai, hôm nay còn tám trăm, bỏ lỡ là hết đấy!'), [
  ('我是真的喜歡，買兩個的話，您能不能再讓一點？', 'Tôi thích thật, nếu mua hai cái, chị bớt thêm chút được không?', '看你這麼有誠意，兩個一千四，不要跟別人說喔！', 'Thấy bạn thành tâm vậy, hai cái một nghìn tư, đừng nói với ai nhé!'),
  ('隔壁攤差不多的才賣六百，您再考慮一下吧？', 'Sạp bên cạnh cái na ná chỉ bán sáu trăm, chị cân nhắc lại nhé?', '哎，一分錢一分貨啦！不然七百，當作交個朋友！', 'Ôi, tiền nào của nấy mà! Thôi thì bảy trăm, coi như kết bạn!'),
  ('特價？那是不是特別貴的意思？', '"Đặc giá"? Có phải nghĩa là đặc biệt đắt không?', '哪有！特價是比較便宜啦！', 'Đâu có! Đặc giá là rẻ hơn chứ!', '特價 là giá khuyến mãi, rẻ hơn 原價 (giá gốc).')])
V('m5', 'A2', ('等一下！我的錢包不見了！', 'Khoan! Ví của mình mất rồi!'), [
  ('你剛剛在哪裡用錢？', 'Vừa nãy bạn trả tiền ở đâu?', '臭豆腐那裡！', 'Chỗ đậu phụ thối!'),
  ('不要怕，我們回去找。', 'Đừng sợ, mình quay lại tìm.', '好，我們快走！', 'Được, mình đi mau!'),
  ('太好了！', 'Tốt quá!', '蛤？哪裡好了！裡面有我的錢耶！', 'Hả? Tốt chỗ nào! Trong đó có tiền của mình đấy!', '不見了 là mất rồi, tin xấu. Đáp 你剛剛在哪裡用過？ hoặc 我們去找.')])
V('m5', 'B2', ('欸，等等……完蛋了，我的錢包好像掉了！證件跟提款卡全在裡面耶！', 'Ê, khoan… toi rồi, hình như mình rơi ví! Giấy tờ với thẻ rút tiền ở trong đó hết!'), [
  ('先深呼吸，把剛才走過的路線從頭回想一遍。', 'Hít thở sâu đã, nhớ lại từ đầu những chỗ mình vừa đi qua.', '剛才……買包包之前，臭豆腐！錢是我付的！', 'Vừa nãy… trước lúc xem túi, đậu phụ thối! Mình là người trả tiền!'),
  ('你先掛失提款卡，我陪你沿路問回去。', 'Bạn báo khóa thẻ trước đi, mình cùng bạn hỏi ngược lại dọc đường.', '對，先掛失！好險有你在，走！', 'Đúng, khóa thẻ trước! May mà có bạn, đi!'),
  ('誰叫你這麼不小心，自己想辦法吧。', 'Ai bảo bạn bất cẩn thế, tự lo đi.', '……我都急死了，你還講風涼話。', '…Mình cuống muốn chết, bạn còn nói mát.', '誰叫你…… là câu trách "ai bảo…". Lúc bạn đang cuống, hãy giúp trước, góp ý sau.')])
V('m6', 'A2', ('你們又來了？還要吃嗎？', 'Lại tới à? Còn muốn ăn nữa không?'), [
  ('請問，您有沒有看到錢包？黑色的。', 'Cho hỏi, anh có thấy cái ví không? Màu đen.', '黑色的？裡面有什麼？', 'Màu đen? Bên trong có gì?'),
  ('我朋友的錢包不見了。', 'Ví của bạn tôi mất rồi.', '喔，我有看到！裡面有什麼？', 'Ồ, tôi có thấy! Bên trong có gì?'),
  ('我們要買錢包。', 'Chúng tôi muốn mua ví.', '錢包？這裡只有臭豆腐喔！', 'Ví? Ở đây chỉ có đậu phụ thối!', 'Bạn đang tìm ví bị mất: 有沒有看到……？, không phải mua ví.')])
V('m6', 'B2', ('哎呀，又是你們！怎麼跑得滿頭大汗？臭豆腐吃上癮了喔？', 'Ái chà, lại là các bạn! Sao chạy mồ hôi đầm đìa vậy? Nghiện đậu phụ thối rồi à?'), [
  ('不好意思，請問剛才有沒有人撿到一個黑色的錢包？', 'Xin lỗi, cho hỏi vừa nãy có ai nhặt được một cái ví màu đen không ạ?', '有喔，在我這裡。不過我得先核對一下，免得給錯人。', 'Có, tôi đang giữ. Nhưng tôi phải đối chiếu đã, kẻo đưa nhầm người.'),
  ('我朋友可能把錢包忘在您的桌上了，想跟您確認一下。', 'Có lẽ bạn tôi để quên ví trên bàn của anh, muốn hỏi lại anh cho chắc.', '原來是你朋友的！我收起來了，先說說看長什麼樣子？', 'Hóa ra của bạn cậu! Tôi cất rồi, tả thử xem trông thế nào?'),
  ('少裝傻，錢包一定是你拿走的！', 'Đừng giả ngốc, ví chắc chắn anh lấy!', '喂！我特地幫你們收好，還被當小偷？', 'Này! Tôi cất cẩn thận hộ, còn bị coi là kẻ trộm?', '少裝傻 rất nặng lời. Chưa có chứng cứ thì hỏi 請問有沒有人撿到……？')])
V('m7', 'A2', ('裡面有什麼？', 'Bên trong có gì?'), [
  ('有學生證，上面的名字是宇翔。', 'Có thẻ sinh viên, tên trên đó là Vũ Tường.', '對！還給你們！', 'Đúng! Trả các bạn này!'),
  ('有五百塊和一張照片。', 'Có năm trăm đồng và một tấm ảnh.', '對！照片很好笑！', 'Đúng! Tấm ảnh buồn cười lắm!'),
  ('有臭豆腐。', 'Có đậu phụ thối.', '哈哈，錢包裡面怎麼會有臭豆腐！', 'Ha ha, trong ví sao lại có đậu phụ thối được!', '裡面 ở đây là bên trong cái ví. Hãy tả giấy tờ, tiền hoặc ảnh.')])
V('m7', 'B2', ('為了確認是本人的，麻煩描述一下裡面的東西，越詳細越好。', 'Để chắc là của chính chủ, phiền tả những thứ bên trong, càng chi tiết càng tốt.'), [
  ('夾層裡有一張學生證，還有一張貼了貼紙的悠遊卡，都是宇翔的名字。', 'Trong ngăn có một thẻ sinh viên, và một thẻ EasyCard dán nhãn, đều tên Vũ Tường.', '連貼紙都說對了！來，物歸原主，下次小心啦！', 'Đến nhãn dán cũng nói đúng! Đây, của về chủ cũ, lần sau cẩn thận nhé!'),
  ('現金大概五百多，另外還有一張他小時候的大頭照。', 'Tiền mặt khoảng hơn năm trăm, ngoài ra còn tấm ảnh thẻ hồi nhỏ của bạn ấy.', '哈哈，就是那張照片，我笑了十分鐘！拿去吧！', 'Ha ha, chính tấm ảnh đó, tôi cười mười phút luôn! Cầm lấy đi!'),
  ('這個不方便透露，反正快還給我就對了。', 'Cái này không tiện tiết lộ, nói chung trả nhanh cho tôi là được.', '那我也不方便還喔，萬一給錯人怎麼辦？', 'Thế thì tôi cũng không tiện trả, lỡ đưa nhầm người thì sao?', 'Ông chủ hỏi để trả đúng người. Muốn nhận lại đồ rơi thì phải tả được đồ bên trong.')])
V('fE', 'A2', ('謝謝你！走，我請你喝珍珠奶茶！', 'Cảm ơn bạn! Đi, mình mời bạn uống trà sữa trân châu!'))
V('fE', 'B2', ('欸，你剛剛超可靠的！要不是有你，我今天就慘了。走，珍奶我請，不准跟我搶！', 'Ê, lúc nãy bạn siêu đáng tin! Không có bạn là hôm nay mình thảm rồi. Đi, trà sữa mình bao, cấm giành!'))
V('fF', 'A2', ('這個送你們吃！下次再來喔！', 'Cái này tặng các bạn ăn! Lần sau lại tới nhé!'))
V('fF', 'B2', ('相逢就是有緣，這份臭豆腐算我的！以後來夜市，報我的名字就對了！', 'Gặp nhau là có duyên, phần đậu phụ này tính cho tôi! Sau này tới chợ đêm, cứ xưng tên tôi ra!'))
# ---------------------------------------------------------------- Phỏng vấn
V('n1', 'A2', ('嘿，你來面試嗎？不要緊張！', 'Hê, bạn tới phỏng vấn à? Đừng căng thẳng!'), [
  ('謝謝，我是明安。我十點面試。', 'Cảm ơn, mình là Minh An. Mình phỏng vấn lúc mười giờ.', '好，請跟我來！', 'Được, mời đi theo mình!'),
  ('謝謝，經理人好嗎？', 'Cảm ơn, trưởng phòng có hiền không?', '他很好，可是不喜歡人家遲到！', 'Ông ấy tốt lắm, nhưng không thích người ta đi muộn!'),
  ('我不是面試，我是明安。', 'Mình không phải là phỏng vấn, mình là Minh An.', '哈哈，我知道你不是面試，你是「來」面試！', 'Ha ha, mình biết bạn không phải là buổi phỏng vấn, bạn "tới" phỏng vấn!', 'Hỏi 你來面試嗎 thì đáp 對，我來面試. 是 + danh từ nói bạn là ai.')])
V('n1', 'B2', ('嘿，你就是十點那位吧？深呼吸！經理看起來像在生氣，其實他只是天生長那樣，救命！', 'Hê, bạn là người hẹn mười giờ phải không? Hít thở sâu! Trưởng phòng trông như đang giận, thật ra mặt ông ấy trời sinh thế, cứu với!'), [
  ('謝謝你，被你這麼一說，我反而放鬆多了。我是明安。', 'Cảm ơn bạn, nghe bạn nói vậy mình lại thấy nhẹ người hơn nhiều. Mình là Minh An.', '任務完成！這邊請，那張椅子會搖，千萬別坐！', 'Hoàn thành nhiệm vụ! Mời lối này, cái ghế kia lung lay, đừng có ngồi!'),
  ('謝謝，方便透露一下，經理最在意的是什麼嗎？', 'Cảm ơn, có tiện hé lộ xem trưởng phòng để ý điều gì nhất không?', '兩個字，重點！講話別繞圈子，還有，數字要準！', 'Hai chữ: trọng tâm! Đừng nói vòng vo, và số liệu phải chuẩn!'),
  ('既然經理在生氣，那我改天再來好了。', 'Trưởng phòng đã đang giận thì hôm khác mình tới vậy.', '不不不！我是說他沒有生氣啦！', 'Không không không! Ý mình là ông ấy không giận mà!', '看起來像……，其實…… là "trông như…, thật ra…". Ý chính nằm sau 其實: ông ấy không giận.')])
V('n2', 'A2', ('請坐。請介紹一下你自己。', 'Mời ngồi. Mời bạn giới thiệu bản thân.'), [
  ('我是明安，我是越南人。我會說中文和英文。', 'Tôi là Minh An, người Việt Nam. Tôi nói được tiếng Trung và tiếng Anh.', '很好。你會三種語言。', 'Tốt. Bạn biết ba thứ tiếng.'),
  ('我住在月河街，我認識很多店的老闆。', 'Tôi sống ở phố Nguyệt Hà, tôi quen nhiều chủ quán.', '是嗎？這很重要。', 'Thế à? Điều này quan trọng đấy.'),
  ('您好，您是誰？', 'Xin chào, ông là ai?', '……我是陳經理。請介紹你自己。', '…Tôi là trưởng phòng Trần. Mời giới thiệu bản thân bạn.', '介紹你自己 là giới thiệu về chính bạn: tên, từ đâu tới, biết làm gì.')],
  alt=('請坐。我好像見過你。請介紹一下你自己。', 'Mời ngồi. Hình như tôi từng gặp bạn. Mời bạn giới thiệu bản thân.'))
V('n2', 'B2', ('請坐。履歷我看過了，請你用一分鐘說明，你跟其他應徵者有什麼不同。', 'Mời ngồi. Hồ sơ tôi xem rồi, mời bạn trong một phút nói rõ bạn khác các ứng viên khác ở chỗ nào.'), [
  ('除了中、越、英三語能力，我還長期協助同學跟店家溝通。', 'Ngoài khả năng ba thứ tiếng Trung, Việt, Anh, tôi còn thường xuyên giúp bạn học trao đổi với cửa hàng.', '語言是工具，溝通才是能力。請繼續。', 'Ngôn ngữ là công cụ, trao đổi mới là năng lực. Mời tiếp tục.'),
  ('我自己就是月河街的住戶，店家願意跟我說真心話。', 'Bản thân tôi là cư dân phố Nguyệt Hà, các chủ tiệm sẵn lòng nói thật với tôi.', '居民的信任，花錢也買不到。這一點，很關鍵。', 'Lòng tin của cư dân có tiền cũng không mua được. Điểm này rất then chốt.'),
  ('其他應徵者我不認識，應該都比我差吧。', 'Các ứng viên khác tôi không quen, chắc đều kém tôi thôi.', '……請談你自己，不要評論別人。', '…Xin nói về bạn, đừng nhận xét người khác.', 'So sánh khi phỏng vấn là nêu điểm mạnh của mình, không hạ thấp người khác.')],
  alt=('請坐。……月河之夜那天，我見過你。履歷我看了，請用一分鐘說明，你跟其他應徵者有什麼不同。', 'Mời ngồi. …Hôm Đêm Nguyệt Hà tôi đã gặp bạn. Hồ sơ tôi xem rồi, mời bạn trong một phút nói rõ bạn khác các ứng viên khác ở chỗ nào.'))
V('n3', 'A2', ('你為什麼想來這裡工作？', 'Vì sao bạn muốn làm việc ở đây?'), [
  ('因為我想幫月河街的人。', 'Vì tôi muốn giúp người ở phố Nguyệt Hà.', '這個想法很好。', 'Ý nghĩ này rất tốt.'),
  ('因為我想多說中文，也想學新的東西。', 'Vì tôi muốn nói tiếng Trung nhiều hơn, cũng muốn học điều mới.', '好。你做過什麼？', 'Được. Bạn từng làm gì rồi?'),
  ('因為我沒有錢了。', 'Vì tôi hết tiền rồi.', '……還有別的原因嗎？', '…Còn lý do nào khác không?', 'Lý do tiền là thật nhưng nên để sau. Trước hết nói bạn muốn giúp gì, học gì.')])
V('n3', 'B2', ('以你的條件，應該有更輕鬆的選擇。為什麼偏偏選這份工作？', 'Với điều kiện của bạn, chắc có lựa chọn nhàn hơn. Sao lại chọn đúng công việc này?'), [
  ('因為這條街有些聲音沒有人聽見，我想當那座橋。', 'Vì con phố này có những tiếng nói không ai nghe thấy, tôi muốn làm cây cầu ấy.', '……「那座橋」。說得好，希望你也做得到。', '…"Cây cầu ấy". Nói hay lắm, mong bạn cũng làm được.'),
  ('比起輕鬆，我更在意能不能把所學真正用在工作上。', 'So với nhàn hạ, tôi để tâm hơn tới việc có thật sự dùng được điều đã học vào công việc không.', '態度很務實。那麼，談談你的經驗。', 'Thái độ rất thực tế. Vậy nói về kinh nghiệm của bạn.'),
  ('因為更輕鬆的工作，都沒有錄取我。', 'Vì mấy việc nhàn hơn đều không nhận tôi.', '你很誠實。但是，這不是理由。', 'Bạn thật thà đấy. Nhưng đó không phải lý do.', 'Thật thà quá mức khiến công việc này thành phương án thừa. Hãy nói điều khiến bạn chọn nó.')])
V('n4', 'A2', ('你幫過別人嗎？請說一件事。', 'Bạn từng giúp ai chưa? Hãy kể một chuyện.'), [
  ('我幫何先生找到他的女兒。', 'Tôi đã giúp ông Hà tìm được con gái.', '……原來是你。', '…Hóa ra là bạn.'),
  ('朋友的錢包不見了，我陪他去找，找到了。', 'Bạn tôi mất ví, tôi đi tìm cùng bạn ấy, tìm được rồi.', '很好。你很有耐心。', 'Tốt. Bạn rất kiên nhẫn.'),
  ('有人打電話騙我，我沒有給他錢。', 'Có người gọi điện lừa tôi, tôi không đưa tiền cho hắn.', '很好。你很小心。', 'Tốt. Bạn rất cẩn thận.'),
  ('請您幫我。', 'Xin ông giúp tôi.', '我是問，你幫過誰？', 'Tôi hỏi là bạn từng giúp ai?', '幫過 là "đã từng giúp". Kể một chuyện đã xảy ra: 我幫朋友找到錢包.')])
V('n4', 'B2', ('請舉一個具體的例子，說明你在壓力之下如何處理問題，結果如何。', 'Hãy nêu một ví dụ cụ thể, cho thấy bạn xử lý vấn đề dưới áp lực thế nào, và kết quả ra sao.'), [
  ('我憑一本沒有署名的筆記本，一步一步查證，最後讓一對父女重逢。', 'Từ một cuốn sổ không ký tên, tôi xác minh từng bước, cuối cùng giúp hai cha con đoàn tụ.', '……何先生的事，整條街都在說。原來是你。', '…Chuyện của ông Hà cả phố đều kể. Hóa ra là bạn.'),
  ('朋友弄丟錢包時很慌，我先請他掛失，再沿路詢問，半小時就找回來了。', 'Khi bạn tôi mất ví rất cuống, tôi bảo bạn khóa thẻ trước, rồi hỏi dọc đường, nửa tiếng là tìm lại được.', '先止損，再找原因。順序是對的。', 'Chặn thiệt hại trước, rồi tìm nguyên nhân. Thứ tự đúng.'),
  ('我接到假冒銀行的電話，對方不斷施壓，我堅持先查證，因此沒有損失。', 'Tôi nhận cuộc gọi giả danh ngân hàng, bên kia liên tục gây áp lực, tôi kiên quyết xác minh trước nên không mất gì.', '壓力越大，越要查證。很好。', 'Áp lực càng lớn càng phải xác minh. Rất tốt.'),
  ('我壓力大的時候，通常會先睡一覺再說。', 'Lúc áp lực lớn, tôi thường ngủ một giấc rồi tính.', '……那問題呢？問題也睡著了嗎？', '…Thế còn vấn đề? Vấn đề cũng ngủ luôn à?', 'Câu này hỏi cách xử lý và kết quả. Kể theo thứ tự: tình huống, bạn làm gì, kết quả.')])
V('n5', 'A2', ('你有什麼地方做得不好？', 'Bạn có điểm nào làm chưa tốt?'), [
  ('我的中文不太好，可是我每天都學。', 'Tiếng Trung của tôi chưa tốt lắm, nhưng ngày nào tôi cũng học.', '我都聽得懂。很好。', 'Tôi đều nghe hiểu. Rất tốt.'),
  ('我做事太快，現在我會慢一點。', 'Tôi làm việc nhanh quá, giờ tôi làm chậm lại một chút.', '知道問題，很好。', 'Biết vấn đề là tốt.'),
  ('沒有，我什麼都很好。', 'Không có, cái gì tôi cũng giỏi.', '每個人都有。請再想一想。', 'Ai cũng có. Xin nghĩ lại.')])
V('n5', 'B2', ('如果我去問你的同學，他們會說你最大的缺點是什麼？', 'Nếu tôi đi hỏi bạn học của bạn, họ sẽ nói nhược điểm lớn nhất của bạn là gì?'), [
  ('他們大概會說我愛鑽牛角尖，所以我現在會替自己設定期限。', 'Chắc họ sẽ nói tôi hay đâm đầu vào chi tiết, nên giờ tôi tự đặt hạn chót cho mình.', '有自覺，也有對策。這比沒有缺點更難得。', 'Tự biết mình, lại có cách đối phó. Điều này quý hơn là không có nhược điểm.'),
  ('他們會說我不太會拒絕別人，我正在學著先排好優先順序。', 'Họ sẽ nói tôi không giỏi từ chối, tôi đang học cách xếp thứ tự ưu tiên trước.', '在這裡，你會有很多機會練習拒絕。', 'Ở đây, bạn sẽ có nhiều dịp luyện từ chối.'),
  ('他們會說我太完美了，讓大家壓力很大。', 'Họ sẽ nói tôi hoàn hảo quá, khiến mọi người áp lực.', '……這個答案，我這星期聽過三次了。', '…Câu trả lời này, tuần này tôi nghe ba lần rồi.', 'Khoe trá hình thì người phỏng vấn nhận ra ngay. Nêu điểm yếu thật và cách bạn đang sửa.')])
V('n6', 'A2', ('一個小時兩百二十塊。你有問題嗎？', 'Một giờ hai trăm hai mươi đồng. Bạn có câu hỏi không?'), [
  ('我是學生，我可以工作嗎？', 'Tôi là sinh viên, tôi có được làm việc không ạ?', '可以，不過你要先有工作證。', 'Được, nhưng bạn phải có giấy phép lao động trước.'),
  ('我每天要做什麼？', 'Mỗi ngày tôi phải làm gì ạ?', '去店裡，聽老闆們說話，再寫下來。', 'Tới các cửa tiệm, nghe các chủ tiệm nói, rồi ghi lại.'),
  ('兩百二十個小時？太多了！', 'Hai trăm hai mươi tiếng? Nhiều quá!', '不是。一個小時，兩百二十塊錢。', 'Không phải. Một giờ, hai trăm hai mươi đồng.', '塊 là đơn vị tiền. 一個小時兩百二十塊 là tiền công mỗi giờ.')])
V('n6', 'B2', ('時薪兩百二，依規定每週不得超過二十小時，試用期一個月。你有什麼想進一步了解的？', 'Lương giờ hai trăm hai, theo quy định mỗi tuần không quá hai mươi tiếng, thử việc một tháng. Bạn muốn tìm hiểu thêm điều gì?'), [
  ('請問工作許可由我自行申請，還是由公司協助辦理？', 'Cho hỏi giấy phép lao động do tôi tự xin hay công ty hỗ trợ làm ạ?', '由你透過學校申請，公司會提供所需文件。許可下來之前，不能上班。', 'Bạn xin qua trường, công ty sẽ cấp giấy tờ cần thiết. Chưa có giấy phép thì chưa được đi làm.'),
  ('請問試用期的表現，會依照哪些標準來評估？', 'Cho hỏi trong thời gian thử việc sẽ đánh giá theo những tiêu chuẩn nào ạ?', '準時、紀錄準確，還有，店家願不願意再見到你。', 'Đúng giờ, ghi chép chính xác, và chủ tiệm có muốn gặp lại bạn không.'),
  ('二十個小時不夠，我可以偷偷多做一點嗎？', 'Hai mươi tiếng không đủ, tôi lén làm thêm được không?', '不行。違反規定，你跟公司都會受罰。', 'Không được. Vi phạm quy định thì cả bạn lẫn công ty đều bị phạt.', '不得超過 là "không được vượt quá", quy định cho du học sinh trong kỳ học. Đừng đề nghị làm chui.')])
V('n7', 'A2', ('好，今天到這裡。星期五以前，我會打電話給你。', 'Được, hôm nay tới đây. Trước thứ Sáu tôi sẽ gọi cho bạn.'), [
  ('謝謝您，我等您的電話。', 'Cảm ơn ông, tôi chờ điện thoại của ông.', '好。路上小心。', 'Ừ. Đi đường cẩn thận.'),
  ('謝謝您，今天我學到很多。', 'Cảm ơn ông, hôm nay tôi học được nhiều.', '……很好。再見。', '…Tốt lắm. Tạm biệt.'),
  ('好，星期五我會打電話給您。', 'Vâng, thứ Sáu tôi sẽ gọi cho ông.', '不用。是我打給你。', 'Không cần. Là tôi gọi cho bạn.', '我會打電話給你: người nói gọi cho bạn. Bạn chỉ cần đáp 我等您的電話.')])
V('n7', 'B2', ('今天先談到這裡。最晚星期五會有結果，不論錄取與否，都會通知你。', 'Hôm nay tạm bàn tới đây. Muộn nhất thứ Sáu có kết quả, dù nhận hay không đều sẽ báo cho bạn.'), [
  ('感謝您撥冗面試，若需要補充任何資料，請隨時與我聯絡。', 'Cảm ơn ông dành thời gian phỏng vấn, nếu cần bổ sung tài liệu gì xin cứ liên lạc với tôi.', '嗯。你很有禮貌，也很清楚。路上小心。', 'Ừm. Bạn lễ phép, lại rõ ràng. Đi đường cẩn thận.'),
  ('謝謝經理，今天的問題讓我重新認識了自己，不管結果如何，都很值得。', 'Cảm ơn trưởng phòng, câu hỏi hôm nay khiến tôi hiểu lại chính mình, dù kết quả thế nào cũng rất đáng.', '……很少有人這樣說。我記住了。', '…Ít ai nói như vậy. Tôi nhớ rồi.'),
  ('不論錄取與否？那就是一定會錄取囉？', 'Dù nhận hay không? Vậy là chắc chắn nhận rồi chứ gì?', '不是。是兩種結果都會通知你。', 'Không. Là kết quả nào cũng sẽ báo cho bạn.', '不論……與否 là "dù có… hay không". 錄取 là được nhận.')])
V('fG', 'A2', ('你好，我是陳經理。你可以來上班了。星期一早上九點，不要遲到。', 'Chào bạn, tôi là trưởng phòng Trần. Bạn có thể đi làm rồi. Thứ Hai chín giờ sáng, đừng tới muộn.'))
V('fG', 'B2', ('恭喜，經過討論，我們決定錄取你。工作許可的文件已經寄出，核准之後，第一個星期一早上九點報到，請準時。', 'Chúc mừng, sau khi bàn bạc, chúng tôi quyết định nhận bạn. Giấy tờ xin phép lao động đã gửi đi, sau khi được duyệt, chín giờ sáng thứ Hai đầu tiên tới nhận việc, xin đúng giờ.'))
V('fH', 'A2', ('嘿，你可以來上班了！不要說是我說的！', 'Hê, bạn được nhận rồi! Đừng bảo là mình nói nhé!'))
V('fH', 'B2', ('嘿，內部消息：你錄取了！拜託裝作不知道，不然下一個要找工作的人就是我，救命！', 'Hê, tin nội bộ: bạn đậu rồi! Làm ơn giả vờ không biết, không thì người phải đi tìm việc tiếp theo là mình, cứu với!'))
