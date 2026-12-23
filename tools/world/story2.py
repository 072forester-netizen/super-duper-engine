"""Chương 2 của du học sinh và nhân viên quán, chương 1 của nhân viên văn phòng. Được story.py nạp (L, O, N, CH, VOC có sẵn)."""
import re
def T(who, pl, z, v, g, o, **k): return N('quan', who, 'calm', z, v, g, o, pl=pl, **k)
def E(who, pl, z, v, *end): return N('quan', who, 'calm', z, v, pl=pl, end=list(end))

LOP, CONG, DT, TRO, QUAN = 'Lớp tiếng Hoa', 'Cổng trường', 'Gọi điện tới Đài Nam', 'Nhà trọ', 'Quán Nguyệt Hà'
CH['an2'] = dict(start='p1', nodes=dict(
 p1=T('xiang', LOP, '欸，你是新同學嗎？還有十分鐘才上課，這個位子沒有人坐喔！', 'Ê, bạn là học viên mới à? Còn mười phút nữa mới vào học, chỗ này chưa có ai ngồi đâu!', 'Chào lại và xin ngồi.', [
   O('ok', '對，我叫明安。我可以坐這裡嗎？', 'Đúng rồi, mình tên Minh An. Mình ngồi đây được không?', 'p2', r=('當然OK！我叫宇翔，是這個班的助教。', 'Tất nhiên OK! Mình là Vũ Tường, trợ giảng lớp này.')),
   O('off', '沒有人坐，為什麼？', 'Sao lại không có ai ngồi?', r=('呃，因為……大家還沒來啊。', 'Ờ, vì… mọi người chưa tới mà.'), why='Bạn ấy đang mời khéo: chỗ này trống, bạn ngồi đi. Đáp lại bằng 我可以坐這裡嗎？ là đúng ý.'),
   O('bad', '我不是位子。', 'Mình không phải cái ghế.', r=('哈哈哈，你好好笑！我是問你要不要坐啦！', 'Ha ha ha, bạn hài ghê! Mình hỏi bạn có muốn ngồi không mà!'), why='位子 là chỗ ngồi. Câu của bạn ấy hỏi 你是新同學嗎, nên đáp 對 hoặc 不是.')],
   nar='Bốn ngày sau đêm mưa. Hôm nay là buổi học đầu tiên của Minh An.', nat=('對啊，我叫明安，這邊可以坐嗎？', '這邊 và 對啊 nghe gần gũi, hay dùng giữa bạn học.')),
 p2=T('wang', LOP, '來，明安同學，請你先自我介紹一下。', 'Nào, em Minh An, em giới thiệu bản thân trước nhé.', 'Giới thiệu trước lớp.', [
   O('ok', '大家好，我叫明安，從越南來的，請大家多多指教。', 'Chào mọi người, mình là Minh An, đến từ Việt Nam, mong mọi người giúp đỡ.', 'p3'),
   O('off', '我叫明安。我完了。', 'Mình là Minh An. Mình xong đời rồi.', r=('同學們注意喔，「我完了」是「糟糕了」的意思。說「謝謝大家」就好。', 'Các em chú ý nhé, "wǒ wán le" nghĩa là "tôi tiêu rồi". Nói "cảm ơn mọi người" là được.'), why='Muốn báo đã nói xong, dùng 我說完了 hoặc 謝謝大家. 我完了 là "tôi tiêu rồi".'),
   O('bad', '好，我介紹老師。', 'Vâng, em xin giới thiệu cô giáo.', r=('再聽一次：不是介紹老師，是介紹你自己。', 'Nghe lại lần nữa nhé: không phải giới thiệu cô, mà là giới thiệu bản thân em.'), why='自我介紹 = tự giới thiệu mình. 介紹 + người khác là giới thiệu người đó.')],
   pre=[('wang', '各位同學，早安！九點了，我們開始上課。我是王老師。', 'Chào buổi sáng các em! Chín giờ rồi, chúng ta bắt đầu nhé. Cô là cô Vương.'), ('wang', '來，我們今天有一位新同學。', 'Nào, hôm nay lớp mình có một bạn mới.')], nat=('大家好，我是明安，越南人，請多指教。', 'Giới thiệu nhanh thì 我是 + tên + nơi đến là đủ.')),
 p3=T('wang', LOP, '很好。那老師想問你，你為什麼想學中文呢？', 'Rất tốt. Vậy cô muốn hỏi em, vì sao em muốn học tiếng Trung?', 'Nói lý do của bạn.', [
   O('ok', '因為我想在台灣工作，所以要把中文學好。', 'Vì em muốn làm việc ở Đài Loan nên phải học tiếng Trung cho tốt.', 'p4', r=('很好，很實際的目標！那我們要多練習面試的對話。', 'Rất tốt, mục tiêu rất thực tế! Vậy mình phải luyện thêm hội thoại phỏng vấn.'), set='muctieu'),
   O('ok', '因為我對台灣的文化很有興趣。', 'Vì em rất hứng thú với văn hóa Đài Loan.', 'p4', r=('非常好！下個月，老師會帶大家去看廟會。', 'Rất hay! Tháng sau cô sẽ dẫn cả lớp đi xem lễ hội đền.')),
   O('bad', '因為我對中文有意思。', 'Vì em có ý với tiếng Trung.', r=('注意喔，「對他有意思」是喜歡那個人的意思！', 'Chú ý nhé, "có ý với ai" là thích người đó đấy!'), why='Hứng thú với điều gì: 對……有興趣. Còn 對 + người + 有意思 là phải lòng người ta.')],
   nat=('我想在台灣找工作，所以想把中文學好。', 'Khi nói, người Đài Loan hay bỏ 因為 và chỉ giữ 所以.')),
 p4=T('xiang', CONG, '欸，十二點多了，我好餓！你中文超強的耶，要不要一起吃午飯？', 'Ê, hơn mười hai giờ rồi, mình đói quá! Tiếng Trung của bạn đỉnh ghê, đi ăn trưa cùng không?', 'Đáp lời khen và lời mời.', [
   O('ok', '沒有啦，還差得遠。好啊，一起去！', 'Đâu có, còn kém xa. Được chứ, cùng đi!', 'p5', r=('走走走！學校旁邊的自助餐又便宜又好吃，超讚！', 'Đi đi đi! Quán cơm tự chọn cạnh trường vừa rẻ vừa ngon, tuyệt lắm!')),
   O('ok', '謝謝！可是我今天有事，改天好嗎？', 'Cảm ơn! Nhưng hôm nay mình bận, hôm khác nhé?', 'p5', r=('OK啊，改天再約！', 'OK, hôm khác hẹn lại!')),
   O('off', '我知道，我說得很好。', 'Mình biết, mình nói giỏi mà.', r=('呃……你也太有自信了吧。', 'Ờ… bạn tự tin quá đi mất.'), why='Được khen, người Đài Loan thường đáp khiêm tốn: 沒有啦, 還差得遠, hoặc đơn giản là 謝謝.')],
   nat=('沒有啦，還好而已。走啊，我也餓了。', '還好而已 (cũng thường thôi) là cách nhận lời khen rất hay gặp.')),
 p5=T('xiang', CONG, '欸，這本筆記本也太舊了吧！是你的嗎？', 'Ê, cuốn sổ này cũ quá trời! Của bạn à?', 'Kể ngắn gọn chuyện cuốn sổ.', [
   O('ok', '不是，是以前的房客留下來的。我想找到她。', 'Không, của người thuê trọ trước để lại. Mình muốn tìm cô ấy.', 'p6', r=('哇塞，也太像電影了吧！我幫你！', 'Trời ơi, y như phim luôn! Để mình giúp bạn!')),
   O('off', '不要問，這是祕密。', 'Đừng hỏi, đây là bí mật.', 'p6', r=('喔，OK……需要幫忙再跟我說啊。', 'Ồ, OK… cần giúp thì nói mình nhé.'), why='不要問 rất gắt. Chưa muốn kể thì nói 不好意思，現在不太方便說.'),
   O('bad', '這本書很好看。', 'Cuốn sách này hay lắm.', r=('這是書喔？我覺得比較像日記耶。', 'Đây là sách hả? Mình thấy giống nhật ký hơn.'), why='書 là sách in để đọc, 筆記本 là sổ ghi chép, 日記 là nhật ký.')],
   alt=('eA', '欸，你手機裡這張照片，是誰的筆記本啊？', 'Ê, tấm ảnh trong điện thoại bạn là cuốn sổ của ai thế?'), nat=('不是，之前的房客留的，我想還給她。', '之前的 và 留的 ngắn hơn 以前的……留下來的.')),
 p6=T('xiang', CONG, '欸欸，你看！這一頁寫著「台南，孔廟旁邊的書店」！', 'Ê ê, nhìn này! Trang này ghi "Đài Nam, hiệu sách cạnh Khổng Miếu"!', 'Bàn xem nên làm gì.', [
   O('ok', '你可以幫我查一下那家書店的電話嗎？', 'Bạn tra giúp mình số điện thoại hiệu sách đó được không?', 'p7', r=('等我一下，我查查看……有了！你要自己打嗎？', 'Chờ mình chút, để mình tra… có rồi! Bạn tự gọi nhé?')),
   O('ok', '你覺得我應該怎麼做？', 'Bạn thấy mình nên làm gì?', 'p7', r=('欸，等等！先打電話問問看，不要直接跑去啦。', 'Ê, khoan! Gọi điện hỏi thử trước, đừng chạy thẳng tới đó.')),
   O('bad', '我現在就坐計程車去台南。', 'Mình bắt taxi đi Đài Nam ngay bây giờ.', r=('從台北坐計程車？太貴了吧！坐高鐵比較快啦。', 'Đi taxi từ Đài Bắc á? Đắt quá trời! Đi tàu cao tốc nhanh hơn.'), why='Câu đúng ngữ pháp, nhưng Đài Bắc cách Đài Nam khoảng 300 km. Đi xa dùng 高鐵 hoặc 火車.')],
   nat=('你幫我查一下電話好不好？', '……好不好 ở cuối câu là cách nhờ bạn bè thân mật.')),
 p7=T('shu', DT, '南門書店您好，很高興為您服務。', 'Hiệu sách Nam Môn xin nghe, rất hân hạnh được phục vụ quý khách.', 'Mở đầu cuộc gọi, xin gặp Tiểu Liên.', [
   O('ok', '喂，您好，請問何小蓮小姐在嗎？', 'A lô, xin chào, cho hỏi cô Hà Tiểu Liên có ở đó không ạ?', 'p8'),
   O('off', '你是誰？', 'Ai đấy?', r=('您好，這裡是書店。請問您要找哪一位呢？', 'Xin chào quý khách, đây là hiệu sách. Xin hỏi quý khách cần gặp ai ạ?'), why='Bạn là người gọi, nên chào và nói mình tìm ai: 請問……在嗎？'),
   O('bad', '何小蓮，我要你。', 'Hà Tiểu Liên, tôi muốn em.', r=('不好意思，您可能打錯電話了喔。', 'Xin lỗi, có lẽ quý khách gọi nhầm số rồi ạ.'), why='我要你 là "tôi muốn em". Xin gặp ai qua điện thoại: 我想找…… hoặc 請問……在嗎？')],
   nar='Bạn hít một hơi rồi bấm số.', nat=('您好，我想找何小蓮小姐。', '我想找 + người là cách nói phổ biến khi gọi tới cửa hàng, công ty.')),
 p8=T('shu', DT, '不好意思，她今天休假，明天早上十點才上班。請問您哪裡找呢？', 'Xin lỗi quý khách, hôm nay cô ấy nghỉ, mười giờ sáng mai mới đi làm. Xin hỏi ai gọi đấy ạ?', 'Cho biết bạn là ai.', [
   O('ok', '我叫明安，從台北打來的。可以請她回電話給我嗎？', 'Tôi tên Minh An, gọi từ Đài Bắc. Nhờ cô ấy gọi lại cho tôi được không ạ?', 'p9'),
   O('off', '我在台北找。', 'Tôi tìm ở Đài Bắc.', r=('不好意思，我的意思是，請問您是哪一位呢？', 'Xin lỗi, ý tôi là, xin hỏi quý khách là ai ạ?'), why='Trên điện thoại, 您哪裡找 nghĩa là "ai / công ty nào gọi đấy ạ", không hỏi bạn đang tìm ở đâu.'),
   O('bad', '她去哪裡玩？跟誰去？', 'Cô ấy đi chơi đâu? Đi với ai?', r=('非常抱歉，這個我們不方便說喔。', 'Vô cùng xin lỗi, chuyện này chúng tôi không tiện nói ạ.'), why='Hỏi chuyện riêng của người lạ là bất lịch sự. 不方便說 là lời từ chối khéo.')],
   nat=('我姓阮，台北打來的，可以麻煩她回電嗎？', 'Qua điện thoại thường xưng họ (我姓……). 回電 là cách nói gọn của 回電話.')),
 p9=T('shu', DT, '好的，沒問題。請問您需要留話嗎？', 'Vâng, không vấn đề gì ạ. Quý khách có cần để lại lời nhắn không?', 'Để lại lời nhắn.', [
   O('ok', '請告訴她，我找到了她的筆記本。謝謝您。', 'Nhờ nói với cô ấy là tôi tìm thấy cuốn sổ của cô ấy. Cảm ơn ạ.', 'p10', r=('筆記本，是嗎？好的，我一定幫您告訴她。', 'Cuốn sổ, đúng không ạ? Vâng, tôi nhất định sẽ nói lại giúp quý khách.'), set='nhan'),
   O('ok', '不用了，我晚一點再打。謝謝您。', 'Thôi ạ, lát nữa tôi gọi lại. Cảm ơn ạ.', 'p10', r=('好的，我會跟她說您來過電話。謝謝您。', 'Vâng, tôi sẽ báo là quý khách có gọi tới. Cảm ơn quý khách.')),
   O('bad', '好，我留下來。', 'Vâng, tôi ở lại.', r=('不好意思，您不用留下來，留話就可以了。', 'Xin lỗi, quý khách không cần ở lại, để lại lời nhắn là được ạ.'), why='留話 là để lại lời nhắn. 留下來 là ở lại.')],
   nat=('麻煩跟她說，我撿到她的筆記本，謝謝。', '麻煩 + động từ là cách nhờ lịch sự ngắn nhất.')),
 p10=T('lin', TRO, '明安啊，七點二十五分了！垃圾車快來了，你的垃圾拿下去了沒？', 'Minh An ơi, bảy giờ hai mươi lăm rồi! Xe rác sắp tới, cháu mang rác xuống chưa?', 'Trả lời cô Lâm.', [
   O('ok', '糟糕，我忘了！車子幾點來？', 'Chết, cháu quên mất! Mấy giờ xe tới ạ?', 'p11', r=('七點半啦！剩幾分鐘而已，快快快！', 'Bảy rưỡi! Còn có mấy phút thôi, nhanh nhanh nhanh!')),
   O('off', '明天再丟就好了。', 'Mai vứt cũng được mà.', r=('哎唷，明天星期三，不收垃圾啦。', 'Ối dào, mai thứ Tư, có thu rác đâu.'), why='Câu đúng, nhưng ở Đài Bắc thứ Tư và Chủ nhật không thu rác, để lại sẽ hôi.'),
   O('bad', '垃圾車要載我去哪裡？', 'Xe rác chở cháu đi đâu ạ?', r=('哎唷，是載垃圾，不是載你啦！', 'Ối dào, chở rác chứ có chở cháu đâu!'), why='拿下去了沒 = đã mang xuống chưa. Đáp 拿了 hoặc 還沒.')],
   nar='Buổi tối. Ngoài phố vang lên bản nhạc quen thuộc của xe rác.', nat=('啊，我忘了！幾點來啊？', 'Đang vội thì câu càng ngắn càng tự nhiên.')),
 p11=T('lin', TRO, '阿姨跟你說喔，台北要用專用垃圾袋，回收要分開丟，知道嗎？', 'Cô bảo này, ở Đài Bắc phải dùng túi rác chuyên dụng, đồ tái chế vứt riêng, biết chưa?', 'Hỏi hoặc xác nhận.', [
   O('ok', '專用垃圾袋要去哪裡買？', 'Túi rác chuyên dụng mua ở đâu ạ?', 'p12', r=('便利商店就有啦。來，今天阿姨先給你一個。', 'Cửa hàng tiện lợi có bán đấy. Đây, hôm nay cô cho cháu một cái trước.')),
   O('ok', '好，我知道了，瓶子和紙我會分開。', 'Vâng, cháu biết rồi, chai lọ và giấy cháu sẽ để riêng.', 'p12', r=('哎唷，很好很好！比以前的房客還認真。', 'Ối dào, tốt lắm, tốt lắm! Còn chịu khó hơn người thuê trước.')),
   O('bad', '全部一起丟比較快。', 'Vứt chung hết cho nhanh ạ.', r=('不行不行！會被罰錢的啦！', 'Không được, không được! Bị phạt tiền đấy!'), why='回收要分開 là phải tách đồ tái chế. 被罰錢 = bị phạt tiền.')],
   nat=('專用垃圾袋哪裡有賣？', '哪裡有賣 (ở đâu có bán) rất hay dùng khi hỏi mua đồ.')),
 p12=T('lian', 'Điện thoại', '喂？……對不起，這麼晚打給你。我是何小蓮。是你……找我嗎？', 'A lô?… Xin lỗi, muộn thế này còn gọi cho em. Chị là Hà Tiểu Liên. Là em… tìm chị à?', 'Bạn chỉ có một cơ hội để nói. Chọn điều muốn nói trước.', [
   O('ok', '有一位老先生，每個星期五都在咖啡館等您。', 'Có một ông cụ, thứ Sáu nào cũng ngồi ở quán cà phê chờ chị.', 'eE', rel=3),
   O('ok', '您方便的話，我想去台南跟您見面。', 'Nếu chị tiện, em muốn xuống Đài Nam gặp chị.', 'eF', rel=2),
   O('off', '您為什麼五年都不回來？', 'Sao năm năm chị không về?', r=('……對不起。這件事，我不想在電話裡說。', '…Xin lỗi. Chuyện này, chị không muốn nói qua điện thoại.'), why='Hỏi thẳng như trách móc khiến người ta khép lại. Hãy nói điều bạn biết, để chị ấy tự quyết định.', rel=-1)],
   nar='Gần nửa đêm, điện thoại rung. Một số lạ, mã vùng Đài Nam.', alt=('nhan', '喂？……對不起，這麼晚打給你。同事說，你找到了……我的筆記本？', 'A lô?… Xin lỗi, muộn thế này còn gọi cho em. Đồng nghiệp nói, em tìm thấy… cuốn sổ của chị?'),
   nat=('有位老先生每個星期五都在等您。', '有位…… là cách nói gọn của 有一位…….')),
 eE=E('lian', 'Điện thoại', '……他還在等？我以為……爸爸早就不想見我了。', '…Ông ấy vẫn chờ à? Chị cứ tưởng… bố đã không muốn gặp chị từ lâu rồi.', 'Hóa ra là hai cha con', 'Đầu dây bên kia im lặng, rồi có tiếng khóc rất nhỏ. Ngày xưa hai cha con cãi nhau, ai cũng nghĩ người kia còn giận.'),
 eF=E('lian', 'Điện thoại', '……好。星期六下午三點，我在書店……等你。', '…Được. Ba giờ chiều thứ Bảy, chị ở hiệu sách… chờ em.', 'Một cuộc hẹn ở Đài Nam', 'Bạn ghi giờ hẹn vào lòng bàn tay. Chị ấy cúp máy rất nhanh, như sợ mình sẽ đổi ý.')))

SANG = TRUA = CHIEU = TOI = QUAN
CH['hai2'] = dict(start='q1', nodes=dict(
 q1=T('zhou', SANG, '九點半。十點開門。小晴請假，你一個人，可以嗎？', 'Chín rưỡi. Mười giờ mở cửa. Tiểu Tình xin nghỉ, một mình cháu, được không?', 'Trả lời ông chủ.', [
   O('ok', '可以，忙不過來的時候我再叫您。', 'Được ạ, lúc nào làm không xuể cháu sẽ gọi chú.', 'q2', r=('好。有問題就說。', 'Được. Có gì thì nói.')),
   O('ok', '老實說，我有一點緊張。', 'Thật ra cháu hơi run ạ.', 'q2', r=('緊張很正常。我在後面。', 'Run là bình thường. Có chú ở phía sau.')),
   O('bad', '不可以，我也要請假。', 'Không được, cháu cũng xin nghỉ.', r=('來一個星期就要請假？', 'Mới vào một tuần đã xin nghỉ?'), why='請假 là xin nghỉ. Xin nghỉ sát giờ làm mà không có lý do sẽ làm ông chủ mất lòng tin.', rel=-1)],
   nar='Một tuần sau đêm mưa. Cuối tuần, quán chưa mở cửa đã có người đứng đợi.', nat=('應該可以，忙不過來再叫您。', '應該可以 (chắc là được) nghe vừa phải, không quá tự tin.')),
 q2=T('ke', TRUA, '冰拿鐵一杯，半糖少冰，外帶。快一點喔，我十二點要開會！', 'Một latte đá, nửa đường ít đá, mang đi. Nhanh lên nhé, mười hai giờ tôi phải họp!', 'Nhắc lại đơn cho chắc.', [
   O('ok', '一杯冰拿鐵，半糖少冰，外帶，對嗎？', 'Một latte đá, nửa đường ít đá, mang đi, đúng không ạ?', 'q3', r=('對對對，快一點。', 'Đúng đúng đúng, nhanh lên.')),
   O('off', '好的，一杯熱拿鐵，內用。', 'Vâng, một latte nóng, uống tại quán.', r=('不是！冰的！外帶！', 'Không! Đồ lạnh! Mang đi!'), why='冰 là lạnh, 外帶 là mang đi, 內用 là uống tại quán. Nhắc lại từng ý để khỏi nhầm.'),
   O('bad', '半糖是半顆糖嗎？', 'Nửa đường là nửa viên đường ạ?', r=('就是糖放一半啦！快點快點。', 'Là cho nửa lượng đường thôi! Nhanh nhanh.'), why='Mức đường ở Đài Loan: 正常糖, 少糖, 半糖, 微糖, 無糖. Mức đá: 正常冰, 少冰, 微冰, 去冰.')],
   nar='Gần trưa, hàng người kéo ra tới cửa. Một chị khách nhìn đồng hồ liên tục.', nat=('冰拿鐵一杯，半糖少冰，外帶齁？', '齁 ở cuối câu là cách xác nhận rất Đài Loan, dùng khi nói, không viết trang trọng.')),
 q3=T('ke', TRUA, '多少錢？可以刷卡嗎？', 'Bao nhiêu? Quẹt thẻ được không?', 'Quán chỉ nhận tiền mặt hoặc trả qua điện thoại.', [
   O('ok', '不好意思，不能刷卡，但是可以用手機付款。', 'Xin lỗi, quán không quẹt thẻ được, nhưng trả bằng điện thoại thì được ạ.', 'q4', r=('好，手機付。快。', 'Được, trả bằng điện thoại. Nhanh nào.')),
   O('off', '不可以。', 'Không được.', r=('那我要怎麼付？快說啊。', 'Thế tôi trả kiểu gì? Nói nhanh lên.'), why='Từ chối cụt lủn làm khách khó xử. Nói 不好意思 rồi đưa ra cách khác.'),
   O('bad', '您的卡片很漂亮。', 'Thẻ của chị đẹp quá.', r=('謝謝，可是我是問，能不能刷卡？', 'Cảm ơn, nhưng tôi hỏi là quẹt thẻ được không?'), why='刷卡 là quẹt thẻ để trả tiền.')],
   nat=('不好意思，我們只收現金跟行動支付。', '只收 (chỉ nhận) và 行動支付 (thanh toán di động) là câu bạn sẽ thấy dán ở nhiều quán.')),
 q4=T('ke', TRUA, '都十二點多了！我等了二十分鐘！我的拿鐵呢？', 'Hơn mười hai giờ rồi đấy! Tôi đợi hai mươi phút rồi! Latte của tôi đâu?', 'Khách đang giận. Xử lý.', [
   O('ok', '真的很抱歉，讓您久等了，我馬上幫您做。', 'Thật sự xin lỗi vì để chị đợi lâu, em làm ngay cho chị ạ.', 'q5'),
   O('off', '今天客人很多，沒辦法。', 'Hôm nay đông khách, chịu thôi ạ.', r=('忙？那我就要一直等嗎？', 'Bận? Thế tôi phải đợi mãi à?'), why='沒辦法 nghe như phủi trách nhiệm. Xin lỗi trước, nói lý do sau, rồi nói bạn sẽ làm gì.', rel=-1),
   O('bad', '沒關係，您慢慢等。', 'Không sao, chị cứ từ từ đợi.', r=('慢慢等？！我還要慢慢等？！', 'Từ từ đợi?! Tôi còn phải từ từ đợi nữa á?!'), why='慢慢 + động từ là mời ai cứ thong thả (慢慢吃). Với người đang đợi lâu thì thành trêu tức.', rel=-1)],
   nat=('不好意思讓您久等，馬上好！', '馬上好 (xong ngay) là câu cửa miệng ở quán đồ uống.')),
 q5=T('ke', TRUA, '算了算了，我開會已經遲到了！可以退錢嗎？', 'Thôi thôi, tôi muộn họp rồi! Trả lại tiền được không?', 'Giữ khách hay trả tiền?', [
   O('ok', '可以，錢退給您。這杯算我們請您的，已經好了。', 'Được ạ, em gửi lại tiền. Cốc này quán mời chị, làm xong rồi ạ.', 'q6', r=('……好啦，你們態度真好。我下次再來。', '…Thôi được, thái độ của các bạn tốt thật. Lần sau tôi lại tới.'), rel=3, set='khach'),
   O('ok', '可以，請稍等，我現在幫您退。', 'Được ạ, chị chờ chút, em trả lại ngay.', 'q6', r=('好，謝了。', 'Được, cảm ơn.')),
   O('bad', '不行，已經收錢了。', 'Không được, đã thu tiền rồi.', r=('什麼？叫你們老闆出來！', 'Cái gì? Gọi ông chủ ra đây!'), why='Lỗi do quán làm chậm mà từ chối thẳng thì khách càng giận. 退錢 là trả lại tiền.', rel=-2)],
   nat=('可以喔，這杯也請您喝，真的不好意思。', '請您喝 = mời anh chị uống, quán trả.')),
 q6=T('chen', CHIEU, '您好，敝姓陳，這是我的名片。請問老闆在嗎？', 'Xin chào, tôi họ Trần, đây là danh thiếp của tôi. Xin hỏi ông chủ có ở đây không?', 'Tiếp người lạ mặc vest.', [
   O('ok', '您好，請問您有跟老闆約嗎？', 'Chào ông, ông có hẹn trước với ông chủ không ạ?', 'q7', r=('沒有約。不過，他認識我。', 'Không hẹn trước. Tuy nhiên, ông ấy biết tôi.')),
   O('ok', '您請坐，我去跟老闆說一聲。', 'Mời ông ngồi, cháu vào báo ông chủ một tiếng.', 'q7', r=('謝謝，那我在這裡等他。', 'Cảm ơn, vậy tôi đợi ông ấy ở đây.')),
   O('bad', '我不姓陳。', 'Cháu không phải họ Trần.', r=('姓陳的是我。請問老闆在嗎？', 'Người họ Trần là tôi. Xin hỏi ông chủ có ở đây không?'), why='我姓陳 là ông ấy tự giới thiệu. Khi nhận danh thiếp, nên nhận bằng hai tay và chào 陳先生，您好.')],
   nar='Qua giờ đông khách. Một người mặc vest đặt danh thiếp lên quầy: công ty xây dựng Thần Quang.', nat=('陳先生您好，請問有約嗎？', 'Nhắc lại họ của khách ngay là phép lịch sự.')),
 q7=T('zhou', CHIEU, '他的公司想買這棟房子。去跟他說，我不在。', 'Công ty ông ta muốn mua tòa nhà này. Ra bảo ông ta, chú không có ở đây.', 'Ông chủ nhờ nói dối. Bạn xử lý sao?', [
   O('ok', '老闆，我覺得直接跟他說比較好。', 'Chú ơi, cháu thấy nói thẳng với ông ấy thì hơn.', 'q8', r=('……你說得對。躲也沒用。', '…Cháu nói đúng. Trốn cũng vô ích.'), rel=2, set='thang'),
   O('ok', '我跟他說您現在不方便，請他留話，好嗎？', 'Cháu nói là chú đang không tiện, nhờ ông ấy để lại lời nhắn, được không ạ?', 'q8', r=('嗯。這樣說比較好。', 'Ừ. Nói thế hay hơn.')),
   O('bad', '陳先生，老闆說他不在！', 'Ông Trần ơi, ông chủ bảo là ông ấy không có ở đây!', r=('你這樣說，他就知道我在了。', 'Cháu nói thế, ông ta biết chú ở đây rồi.'), why='"Ông chủ nói ông ấy không có đây" tự lộ ra là ông có ở đây. Cách khéo: 老闆現在不方便.', rel=-1)],
   nar='Bạn vào bếp báo. Ông Chu thở dài, hạ giọng.', nat=('要不要直接跟他講清楚？', '要不要 + động từ là cách góp ý nhẹ, hợp khi nói với cấp trên.')),
 q8=T('chen', CHIEU, '請轉告老闆，月底以前必須決定，不然房租會漲。', 'Nhờ chuyển lời với ông chủ, bắt buộc phải quyết định trước cuối tháng, nếu không tiền thuê sẽ tăng.', 'Xác nhận lời nhắn.', [
   O('ok', '好，月底以前決定，不然房租會漲，對嗎？', 'Vâng, quyết định trước cuối tháng, nếu không tiền thuê sẽ tăng, đúng không ạ?', 'q9', r=('沒錯。麻煩你了。', 'Chính xác. Phiền cậu.')),
   O('off', '好，月底房租會漲。', 'Vâng, cuối tháng tiền thuê sẽ tăng.', r=('不一定。沒有決定，才會漲。請聽清楚。', 'Không hẳn. Không quyết định thì mới tăng. Xin nghe cho rõ.'), why='不然 = nếu không thì. Bỏ mất điều kiện là đổi hẳn nghĩa lời nhắn.'),
   O('bad', '好，我來決定。', 'Vâng, để cháu quyết định.', r=('決定的不是你。請你轉告老闆。', 'Người quyết định không phải cậu. Nhờ cậu chuyển lời.'), why='轉告 = chuyển lời cho người khác.')],
   nat=('好，我會轉告他，月底以前給您答覆。', '答覆 (hồi đáp) là từ hay dùng trong công việc.')),
 q9=T('zhou', TOI, '這家店，十五年了。沒有了它，何爺爺星期五要去哪裡？', 'Quán này, mười lăm năm rồi. Không còn nó, thứ Sáu ông Hà biết đi đâu?', 'An ủi và nghĩ cách.', [
   O('ok', '很多客人都喜歡這裡，我們可以請他們幫忙。', 'Nhiều khách thích nơi này lắm, mình có thể nhờ họ giúp.', 'q10', r=('客人？……我沒想過。', 'Khách à?… Chú chưa nghĩ tới.'), rel=2, set='ykien'),
   O('ok', '別擔心，一定還有別的辦法。', 'Chú đừng lo, chắc chắn còn cách khác.', 'q10', r=('……希望是這樣。', '…Mong là vậy.')),
   O('off', '您可以開一家新的。', 'Chú mở quán mới cũng được mà.', r=('這不只是一家店。是大家的回憶。', 'Đây không chỉ là một quán. Là kỷ niệm của mọi người.'), why='Khi ai đang buồn, đưa giải pháp nhanh quá nghe thiếu đồng cảm. Mở lời bằng 我了解 hoặc 別擔心 trước.')],
   nar='Quán đóng cửa. Ông Chu lau đi lau lại một chiếc tách đã sạch.', nat=('別擔心啦，我們一起想辦法。', '一起想辦法 (cùng nghĩ cách) cho thấy bạn đứng cùng phía.')),
 q10=T('qing', 'Tin nhắn', '欸欸，聽說陳先生又來了？我朋友阿寶在他們公司上班耶！', 'Này này, nghe nói ông Trần lại tới à? Bạn mình là A Bảo làm ở công ty đó đấy!', 'Tận dụng tin này.', [
   O('ok', '真的？你可以幫我們約他出來聊聊嗎？', 'Thật à? Bạn hẹn cậu ấy ra nói chuyện giúp bọn mình được không?', 'q11', r=('可以啊！他人超好的！', 'Được chứ! Cậu ấy siêu tốt luôn!')),
   O('ok', '他知道這家店的事嗎？', 'Cậu ấy có biết chuyện quán này không?', 'q11', r=('知道啊！他前幾天還來過耶。', 'Biết chứ! Mấy hôm trước cậu ấy còn ghé mà.')),
   O('bad', '阿寶多少錢？', 'A Bảo bao nhiêu tiền?', r=('哈哈哈，他是人，不是東西啦！', 'Ha ha ha, cậu ấy là người, có phải đồ vật đâu!'), why='阿 + tên là cách gọi thân mật tên người: A Bảo, A Hải.')],
   nat=('真假？可以幫我們約他嗎？', '真假？(thật hay đùa?) là tiếng lóng người trẻ Đài Loan rất hay nhắn.')),
 q11=T('zhou', TOI, '快十點了。今天，辛苦了。第一步，你覺得要做什麼？', 'Gần mười giờ rồi. Hôm nay, vất vả rồi. Bước đầu tiên, cháu nghĩ nên làm gì?', 'Quyết định của bạn.', [
   O('ok', '我來寫一封信給客人，貼在門口。', 'Để cháu viết một lá thư cho khách, dán ở cửa.', 'eG', rel=3),
   O('ok', '先跟房東談談看，了解他的想法。', 'Nói chuyện thử với chủ nhà trước, tìm hiểu ý ông ấy.', 'eH', rel=2),
   O('off', '第一步是回家睡覺。', 'Bước đầu tiên là về nhà ngủ ạ.', r=('……也對。睡覺以前，再想一想。', '…Cũng đúng. Trước khi ngủ, nghĩ thêm chút đi.'), why='Đùa thì được, nhưng ông chủ đang hỏi thật. Trả lời bằng 先…… (trước hết…) để nêu một việc cụ thể.')],
   nat=('我寫封信貼在門口好了。', '好了 ở cuối câu là chốt một đề nghị.')),
 eG=E('zhou', TOI, '「請留下我們的咖啡館」……嗯。寫得好。', '"Xin hãy giữ lại quán cà phê của chúng tôi"… Ừ. Viết hay.', 'Lá thư trước cửa', 'Sáng hôm sau, dưới lá thư đã có mười hai chữ ký. Chữ ký đầu tiên viết run run: 何 (Hà).'),
 eH=E('zhou', TOI, '好。明天我打電話給房東。你陪我去。', 'Được. Mai chú gọi cho chủ nhà. Cháu đi cùng chú.', 'Một cuộc gọi khó', 'Ông Chu tìm trong ngăn kéo tờ hợp đồng cũ. Người đứng tên chủ nhà mang một họ bạn từng nghe: 林 (Lâm).')))

VP, SMS = 'Công ty Thần Quang', 'Tin nhắn'
CH['bao'] = dict(start='b1', nodes=dict(
 b1=T('jie', VP, '嘿，你就是新來的阿寶吧？我是小傑，坐你隔壁，以後請多多照顧啦！', 'Hê, cậu là A Bảo mới vào hả? Mình là Tiểu Kiệt, ngồi cạnh cậu, sau này nhờ cậu chiếu cố nhé!', 'Chào đồng nghiệp mới.', [
   O('ok', '你好，我是阿寶，請多多指教！', 'Chào cậu, mình là A Bảo, mong cậu chỉ giúp nhiều!', 'b2', r=('安啦安啦，有問題就問我！', 'Yên tâm, yên tâm, có gì cứ hỏi mình!')),
   O('off', '對，你要教我。', 'Đúng, cậu phải dạy mình.', r=('哈哈，好啊，不過先讓我喝杯咖啡，不然我會睡著。', 'Ha ha, được thôi, nhưng để mình uống cốc cà phê đã, không thì ngủ gật mất.'), why='你要教我 nghe như ra lệnh. Câu quen thuộc khi mới vào làm là 請多多指教.'),
   O('bad', '隔壁是誰？', 'Bên cạnh là ai?', r=('拜託，隔壁就是我啊！', 'Trời ạ, bên cạnh chính là mình đây!'), why='坐你隔壁 = ngồi ngay cạnh cậu. 隔壁 là bên cạnh, sát vách.')],
   nar='Bạn là A Bảo (阿寶), hôm nay bắt đầu đi làm ở một công ty xây dựng tại Đài Bắc.', nat=('你好你好，我是阿寶，再麻煩你了！', '再麻煩你了 là câu nhờ cậy trước, rất thường nghe ở công sở.')),
 b2=T('jie', VP, '跟你說個祕密：九點半要開會，只剩十分鐘了，陳經理最討厭人家遲到！', 'Nói cậu nghe một bí mật: chín rưỡi họp, còn có mười phút thôi, trưởng phòng Trần ghét nhất ai đến muộn!', 'Chuẩn bị cho cuộc họp.', [
   O('ok', '謝謝提醒！會議室在幾樓？', 'Cảm ơn cậu nhắc! Phòng họp ở tầng mấy?', 'b3', r=('五樓！跟我走，不會迷路啦。', 'Tầng năm! Đi theo mình, không lạc đâu.')),
   O('ok', '我需要準備什麼嗎？', 'Mình có cần chuẩn bị gì không?', 'b3', r=('帶筆電就好。第一次嘛，先聽就對了。', 'Mang laptop là được. Lần đầu mà, cứ nghe là chuẩn rồi.')),
   O('bad', '我也討厭陳經理。', 'Mình cũng ghét trưởng phòng Trần.', r=('噓！你完蛋了，他在你後面！', 'Suỵt! Cậu xong rồi, ông ấy đứng sau cậu kìa!'), why='Câu gốc: ông Trần ghét người đến muộn (人家 = người ta), không phải mọi người ghét ông Trần.', rel=-1)],
   nat=('謝啦！會議室在哪？', '謝啦 và 在哪 dùng với đồng nghiệp ngang hàng.')),
 b3=T('chen', VP, '阿寶，你對這個計畫有什麼看法？請說重點。', 'A Bảo, cậu có ý kiến gì về dự án này? Nói vào trọng tâm.', 'Bị hỏi bất ngờ. Trả lời khéo.', [
   O('ok', '我想先去現場看看，跟附近的居民聊一聊。', 'Tôi muốn đến tận nơi xem trước, nói chuyện với dân quanh đó.', 'b4', r=('很好。那麼，這件事由你負責。', 'Tốt lắm. Vậy thì việc này do cậu phụ trách.'), rel=2, set='hientruong'),
   O('ok', '我剛來，還不太了解，可以先看資料嗎？', 'Tôi mới vào, chưa nắm rõ, cho tôi xem tài liệu trước được không ạ?', 'b4', r=('可以，小傑會寄給你。看完以後，請去現場走一趟。', 'Được, Tiểu Kiệt sẽ gửi cho cậu. Xem xong, hãy tới tận nơi một chuyến.')),
   O('off', '我沒有看法。', 'Tôi không có ý kiến gì.', 'b4', r=('下次開會以前，請先準備。時間很重要。', 'Lần sau trước khi họp, hãy chuẩn bị trước. Thời gian rất quan trọng.'), why='沒有看法 nghe như không quan tâm. Mới vào thì nói 我還不太了解，想先看看資料.')],
   pre=[('chen', '各位早。九點半了，準時開始。今天的重點，是月河街的計畫。', 'Chào các vị. Chín rưỡi rồi, bắt đầu đúng giờ. Trọng tâm hôm nay là dự án phố Nguyệt Hà.'), ('chen', '公司的目標是拆掉舊房子，蓋一棟新大樓。', 'Mục tiêu của công ty là phá nhà cũ, xây một tòa nhà mới.')], nat=('我可以先去現場了解一下狀況嗎？', '了解一下狀況 (nắm tình hình) là cụm công sở rất hay dùng.')),
 b4=T('chen', VP, '請你寫一份報告，星期五以前交給我。', 'Cậu hãy viết một bản báo cáo, nộp cho tôi trước thứ Sáu.', 'Nhận việc, chốt thời hạn.', [
   O('ok', '好的，我星期四下班以前寄給您。', 'Vâng, tôi sẽ gửi trước khi tan làm thứ Năm.', 'b5', r=('很好。準時，是最基本的要求。', 'Tốt. Đúng hẹn là yêu cầu cơ bản nhất.'), rel=2),
   O('off', '我盡量。', 'Tôi sẽ cố.', r=('「盡量」是什麼時候？請給我確定的時間。', '"Cố" là khi nào? Hãy cho tôi thời gian chắc chắn.'), why='我盡量 (tôi cố) nghe không chắc chắn. Với cấp trên nên nói rõ ngày giờ.'),
   O('bad', '好，我星期五開始寫。', 'Vâng, thứ Sáu tôi bắt đầu viết.', r=('我說的是，星期五以前必須交。', 'Ý tôi là, bắt buộc phải nộp trước thứ Sáu.'), why='星期五以前 = trước thứ Sáu, tức là hạn chót chứ không phải ngày bắt đầu.', rel=-1)],
   nat=('沒問題，星期四下班前給您。', '下班前 ngắn gọn hơn 下班以前.')),
 b5=T('jie', SMS, '救命，還有二十分鐘才中午，我快餓死了！要一起訂便當嗎？排骨還是雞腿？', 'Cứu với, còn hai mươi phút nữa mới đến trưa mà mình sắp chết đói rồi! Đặt cơm hộp chung không? Sườn hay đùi gà?', 'Đặt cơm trưa.', [
   O('ok', '我要雞腿的，多少錢？', 'Mình lấy đùi gà, bao nhiêu tiền?', 'b6', r=('一百二，我先幫你付。別跑喔！', 'Một trăm hai, mình trả giúp trước. Đừng có chạy nhé!')),
   O('ok', '有素食的嗎？我吃素。', 'Có đồ chay không? Mình ăn chay.', 'b6', r=('安啦，有素的，我幫你訂！', 'Yên tâm, có đồ chay, mình đặt cho cậu!')),
   O('bad', '我要還是。', 'Mình lấy "hay là".', r=('拜託，「還是」不能吃啦！', 'Trời ạ, "hay là" có ăn được đâu!'), why='A 還是 B: phải chọn A hoặc B.')],
   nat=('雞腿好了，等等給你錢。', '好了 = "chọn cái này đi". 等等 = lát nữa.')),
 b6=T('qing', QUAN, '歡迎光臨～！咦，阿寶？哇，好久不見耶！你怎麼會來這裡？', 'Chào mừng quý khách! Ơ, A Bảo? Oa, lâu lắm không gặp! Sao cậu lại tới đây?', 'Gặp lại bạn cũ. Nói thật hay không?', [
   O('ok', '好久不見！老實說，我是為了工作來的。', 'Lâu rồi không gặp! Nói thật, mình tới vì công việc.', 'b7', r=('喔……是月河街的計畫喔？……謝謝你跟我說實話。', 'Ồ… là dự án phố Nguyệt Hà à?… Cảm ơn cậu đã nói thật.'), rel=2, set='thatlong'),
   O('off', '我只是路過。', 'Mình chỉ đi ngang qua thôi.', 'b7', r=('真的嗎？可是你手上拿著這條街的地圖耶。', 'Thật không? Nhưng tay cậu đang cầm bản đồ con phố này kìa.'), why='路過 là đi ngang qua. Câu đúng, nhưng lời nói dối bị lộ ngay, và Tiểu Tình bớt tin bạn.'),
   O('bad', '我不見了。', 'Mình bị mất tích.', r=('蛤？你不是在這裡嗎？', 'Hả? Cậu đang ở đây còn gì?'), why='好久不見 là "lâu rồi không gặp". Còn 我不見了 là "tôi biến mất rồi".')],
   nar='Bạn tới phố Nguyệt Hà. Quán cà phê nhỏ nằm ngay giữa khu đất trong bản đồ.', nat=('好久不見！其實我是來工作的。', '其實 (thật ra) nhẹ nhàng hơn 老實說.')),
 b7=T('zhou', QUAN, '那家公司的人？不用說了。不賣。', 'Người công ty đó? Khỏi nói. Không bán.', 'Ông chủ đang gay gắt.', [
   O('ok', '我不是來勸您的，我想先聽聽您的想法。', 'Cháu không tới để thuyết phục, cháu muốn nghe suy nghĩ của chú trước.', 'b8', r=('……坐。喝什麼？', '…Ngồi. Uống gì?'), rel=3),
   O('off', '可是我們給的價錢很高。', 'Nhưng bên cháu trả giá rất cao.', r=('你以為，什麼都能用錢買？', 'Cậu tưởng cái gì cũng mua được bằng tiền?'), why='Người ta vừa từ chối mà nói ngay chuyện tiền sẽ làm căng thêm. Lắng nghe trước: 我想聽聽您的想法.', rel=-1),
   O('bad', '我也不賣。', 'Cháu cũng không bán.', r=('你有什麼可以賣？', 'Cậu có gì để bán?'), why='Ông nói 我不賣 (tôi không bán quán). 賣 (mài, bán) và 買 (mǎi, mua) rất dễ nhầm.')],
   nar='Ông chủ quán nhìn tấm thẻ nhân viên trên áo bạn.', nat=('我今天只是想聽聽您怎麼想。', '只是想 (chỉ muốn) làm người nghe bớt đề phòng.')),
 b8=T('zhou', QUAN, '有位老先生，五年來，每個星期五都在這裡等女兒。店拆了，他女兒去哪裡找他？', 'Có một ông cụ, năm năm nay, thứ Sáu nào cũng ngồi đây chờ con gái. Quán bị phá, con gái tìm ông ở đâu?', 'Đáp lại câu chuyện.', [
   O('ok', '我可以把這件事寫進報告裡嗎？', 'Cháu viết chuyện này vào báo cáo được không ạ?', 'b9', r=('可以。不要寫他的名字。', 'Được. Đừng ghi tên ông ấy.'), rel=2, set='ghi'),
   O('ok', '謝謝您告訴我，我們公司都不知道這件事。', 'Cảm ơn chú đã kể, công ty cháu không ai biết chuyện này.', 'b9', r=('現在，你知道了。', 'Giờ thì cậu biết rồi.')),
   O('bad', '他可以換一家咖啡館等。', 'Ông ấy đổi quán khác chờ cũng được mà.', r=('他女兒只知道這一家。', 'Con gái ông ấy chỉ biết mỗi quán này.'), why='換一家 = đổi quán khác. Câu đúng nhưng vô tâm, và bỏ lỡ ý chính của câu chuyện.', rel=-2)],
   nat=('這件事我可以寫在報告裡嗎？', 'Đưa điều đang nói (這件事) lên đầu câu là trật tự rất tự nhiên.')),
 b9=T('jie', 'Điện thoại', '嘿，都五點了，怎麼樣？老闆答應了嗎？經理一直問，我快瘋了！', 'Hê, năm giờ rồi, sao rồi? Ông chủ đồng ý chưa? Trưởng phòng hỏi suốt, mình sắp điên rồi!', 'Báo cáo tình hình cho đồng nghiệp.', [
   O('ok', '還沒，事情比我們想的複雜。', 'Chưa, chuyện phức tạp hơn mình nghĩ.', 'b10', r=('這樣喔……好啦，你先回來再說。', 'Vậy hả… thôi được, cậu về đã rồi nói.')),
   O('off', '應該答應了吧。', 'Chắc là đồng ý rồi.', r=('拜託，「應該」？我要跟經理說耶，到底有沒有？', 'Trời ạ, "chắc là"? Mình phải báo trưởng phòng đấy, rốt cuộc có hay không?'), why='Chuyện công việc mà đoán mò dễ gây rắc rối. Nói đúng tình trạng: 還沒 hoặc 他還在考慮.'),
   O('bad', '他答應請我喝咖啡。', 'Ông ấy đồng ý mời mình cà phê.', r=('拜託，我是問買房子的事啦！', 'Trời ạ, mình hỏi chuyện mua nhà mà!'), why='答應 = đồng ý, nhận lời. Tiểu Kiệt hỏi về việc bán quán.')],
   nat=('還沒耶，比想像中複雜。', '比想像中 + tính từ (hơn mình tưởng) dùng được trong rất nhiều chuyện.')),
 b10=T('chen', VP, '四點整，你很準時。報告我看完了。你為什麼建議留下咖啡館？請說明理由。', 'Đúng bốn giờ, cậu rất đúng giờ. Báo cáo tôi xem xong rồi. Vì sao cậu đề nghị giữ quán cà phê? Hãy nêu lý do.', 'Bảo vệ ý kiến của bạn.', [
   O('ok', '與其拆掉，不如把咖啡館放進新大樓裡。', 'Thay vì phá đi, chi bằng đưa quán cà phê vào trong tòa nhà mới.', 'b11', r=('……這個想法，我是第一次聽到。請繼續說。', '…Ý này, tôi mới nghe lần đầu. Mời nói tiếp.'), rel=2, set='yhay'),
   O('ok', '因為它對居民很重要，拆掉會影響公司的形象。', 'Vì nó rất quan trọng với người dân, phá đi sẽ ảnh hưởng hình ảnh công ty.', 'b11', r=('嗯，形象的確非常重要。', 'Ừm, hình ảnh đúng là vô cùng quan trọng.')),
   O('off', '因為他們的咖啡很好喝。', 'Vì cà phê ở đó rất ngon.', r=('好喝不是理由。請說重點。', 'Ngon không phải lý do. Nói vào trọng tâm.'), why='Ý kiến cá nhân chưa đủ thuyết phục cấp trên. Nêu ảnh hưởng: 對……很重要, 會影響…….')],
   nar='Bạn gửi báo cáo đúng hẹn. Chiều thứ Sáu, trưởng phòng gọi bạn vào.', nat=('與其拆掉，不如留下來，對公司也有好處。', '與其 A，不如 B là mẫu câu B2, rất được việc khi đề xuất.')),
 b11=T('chen', VP, '你知道嗎？上面的人看了，可能會不高興。', 'Cậu có biết không? Cấp trên xem xong có thể sẽ không vui.', 'Quyết định của bạn.', [
   O('ok', '我知道，但是我願意負責。', 'Tôi biết, nhưng tôi sẵn sàng chịu trách nhiệm.', 'eI', rel=3),
   O('ok', '那我準備兩個方案，讓他們選。', 'Vậy tôi chuẩn bị hai phương án để họ chọn.', 'eJ', rel=2),
   O('bad', '上面的人是住在樓上嗎？', 'Người ở trên là sống ở tầng trên ạ?', r=('……我指的是總經理。', '…Người tôi nói tới là tổng giám đốc.'), why='上面的人 trong công ty là cấp trên, không phải người ở tầng trên.')],
   nat=('我知道，有問題我負責。', '有問題我負責: có gì tôi chịu. Ngắn và chắc.')),
 eI=E('chen', VP, '很好。下個月的會議，由你上台報告。', 'Rất tốt. Cuộc họp tháng sau, cậu sẽ lên trình bày.', 'Người dám đứng ra', 'Trưởng phòng Trần cất bản báo cáo vào ngăn kéo, không phải thùng rác. Ông cũng từng uống cà phê ở phố Nguyệt Hà, hồi còn trẻ.'),
 eJ=E('chen', VP, '兩個方案……可以。星期一以前交給我。', 'Hai phương án… được. Nộp cho tôi trước thứ Hai.', 'Con đường ở giữa', 'Tối đó bạn vẽ lại bản đồ. Giữa tòa nhà mới, bạn chừa một ô nhỏ có cửa sổ nhìn ra phố.')))

VOC['an2'] = [('同學', 'bạn học'), ('介紹', 'giới thiệu'), ('興趣', 'sự hứng thú, sở thích'), ('留話', 'để lại lời nhắn'), ('休假', 'nghỉ phép'), ('垃圾', 'rác'), ('分開', 'tách riêng'), ('見面', 'gặp mặt')]
VOC['hai2'] = [('請假', 'xin nghỉ'), ('刷卡', 'quẹt thẻ'), ('抱歉', 'xin lỗi, lấy làm tiếc'), ('態度', 'thái độ'), ('名片', 'danh thiếp'), ('轉告', 'chuyển lời'), ('不然', 'nếu không thì'), ('回憶', 'kỷ niệm')]
VOC['bao'] = [('隔壁', 'bên cạnh, sát vách'), ('提醒', 'nhắc nhở'), ('看法', 'ý kiến, cách nhìn'), ('報告', 'báo cáo'), ('居民', 'cư dân'), ('答應', 'đồng ý, nhận lời'), ('複雜', 'phức tạp'), ('負責', 'chịu trách nhiệm')]

PLACE = dict(hem='Trước nhà trọ', phong='Phòng 302', quan='Quán Nguyệt Hà')
# giờ ảo: nút bắt đầu lúc mấy giờ (1 = thứ Hai … 7 = Chủ nhật). Nút không ghi thì đồng hồ chạy tiếp, mỗi câu mình nhắn là một phút.
AT = {'an': dict(s1='5 20:00', s6='5 20:15', s8='5 20:30', s10='5 20:38', s12='5 20:46'),
 'hai': dict(w1='5 18:05', w4='5 18:30', w6='5 20:30', w8='5 20:40', w9='5 20:56'),
 'an2': dict(p1='2 8:50', p2='2 9:00', p4='2 12:10', p7='2 15:00', p10='2 19:25', p12='2 23:40'),
 'hai2': dict(q1='6 9:30', q2='6 11:45', q4='6 12:08', q6='6 14:20', q9='6 21:30', q10='6 21:40', q11='6 21:52'),
 'bao': dict(b1='1 9:00', b2='1 9:20', b3='1 9:30', b4='1 10:15', b5='1 11:40', b6='3 15:00', b7='3 15:10', b8='3 15:30', b9='3 17:00', b10='5 16:00', b11='5 16:20')}
for c in AT:
    for i, t in AT[c].items():
        d, h, m = re.split('[ :]', t); CH[c]['nodes'][i]['at'] = [int(d), int(h) * 60 + int(m)]
# giọng điệu: g = giọng nam hay nữ khi máy có nhiều giọng, tone = [độ cao, tốc độ], say = cách nói (hiện trong sổ tay)
SAY = dict(lin=('f', [.95, 1.0], 'Hay than 哎唷, cuối câu có 啦, tự xưng 阿姨. Càm ràm nhưng ấm áp.'), qing=('f', [1.5, 1.08], 'Vui và nhanh: 哇, 超……的, 耶, 喔.'), zhou=('m', [.5, .9], 'Câu cụt, không thêm 啦 hay 喔. Nói ít, nghĩ nhiều.'),
 he=('m', [.72, .68], 'Chậm, hay ngừng giữa câu. Gọi 年輕人啊, 孩子, tự xưng 爺爺.'), an=('', [1.2, .88], 'Rụt rè, lịch sự: 那個……, 不好意思, 請問.'), xiang=('m', [.98, 1.1], 'Kiểu sinh viên: 欸, 超強, 也太……了吧, OK.'),
 wang=('f', [1.15, .84], 'Kiểu lớp học: 來, 很好, 注意喔. Nói rõ từng ý.'), shu=('f', [1.32, .98], 'Kiểu tổng đài, rất khách sáo: 您, 請問……呢, 為您服務.'), lian=('f', [.88, .74], 'Nhỏ, ngập ngừng, hay bỏ lửng ……'),
 ke=('f', [1.1, 1.22], 'Gấp gáp, bỏ bớt chữ, lặp lại: 快點快點, 算了算了.'), chen=('m', [.6, .96], 'Trang trọng, kiểu công văn: 請, 必須, 重點, 由你負責.'), jie=('m', [.86, 1.16], 'Hay đùa, nói quá: 拜託, 安啦, 救命, 我快瘋了.'))
WORLD = dict(
 place=PLACE,
 people={k: dict(zh=z, py=p, vi=v, ch=c, col=col, g=SAY[k][0], tone=SAY[k][1], say=SAY[k][2]) for k, z, p, v, c, col in [
  ('lin', '林阿姨', 'Lín ā yí', 'cô Lâm, chủ nhà trọ', '林', 'r'), ('qing', '小晴', 'Xiǎo Qíng', 'Tiểu Tình, nhân viên quán', '晴', 'g'), ('zhou', '周老闆', 'Zhōu lǎo bǎn', 'ông Chu, chủ quán cà phê', '周', 'b'),
  ('he', '何爺爺', 'Hé yé ye', 'ông Hà, khách quen', '何', 'y'), ('an', '明安', 'Míng Ān', 'Minh An, du học sinh', '安', 'o'), ('xiang', '宇翔', 'Yǔ Xiáng', 'Vũ Tường, trợ giảng', '翔', 'b'), ('wang', '王老師', 'Wáng lǎo shī', 'cô Vương, giáo viên', '王', 'v'),
  ('shu', '書店店員', 'shū diàn diàn yuán', 'nhân viên hiệu sách', '書', 'g'), ('lian', '何小蓮', 'Hé Xiǎo Lián', 'Hà Tiểu Liên', '蓮', 'v'), ('ke', '客人', 'kè rén', 'chị khách vội', '客', 'o'), ('chen', '陳經理', 'Chén jīng lǐ', 'trưởng phòng Trần', '陳', 'v'), ('jie', '小傑', 'Xiǎo Jié', 'Tiểu Kiệt, đồng nghiệp', '傑', 'g')]},
 roles=[dict(id='an', zh='留學生 · 明安', vi='Du học sinh', ds='Minh An, vừa tới Đài Bắc học tiếng Hoa.', chs=['an', 'an2']), dict(id='hai', zh='店員 · 阿海', vi='Nhân viên quán cà phê', ds='A Hải, mới xin được việc ở quán Nguyệt Hà.', chs=['hai', 'hai2']), dict(id='bao', zh='上班族 · 阿寶', vi='Nhân viên văn phòng', ds='A Bảo, nhân viên mới của công ty muốn mua cả con phố.', chs=['bao'])],
 chs=dict(an=['Đêm mưa', 'A2'], an2=['Cuộc gọi tới Đài Nam', 'A2–B1'], hai=['Ngày đầu đi làm', 'A2'], hai2=['Ngày thứ Bảy đông khách', 'B1'], bao=['Bản báo cáo đầu tiên', 'B1–B2']),
 # sổ tay: [điều kiện (cờ hoặc nút đã qua), nhân vật, điều biết được]
 facts=[['s5', 'lin', 'Lo cho người thuê trọ như con cháu. Không thích ai ồn ào sau 11 giờ.'], ['s7', 'lin', 'Từng cho một cô gái họ Hà thuê phòng 302, năm năm trước.'], ['eH', 'lin', 'Hợp đồng thuê quán cà phê đứng tên một người họ Lâm.'],
  ['s6', 'lian', 'Để lại cuốn sổ: "Tối thứ Sáu, tôi chờ ở quán cà phê Nguyệt Hà."'], ['ho', 'lian', 'Nói sẽ vào miền Nam rồi bặt tin.'], ['p6', 'lian', 'Làm ở hiệu sách cạnh Khổng Miếu, Đài Nam.'], ['eE', 'lian', 'Là con gái ông Hà. Tưởng bố không muốn gặp mình nữa.'], ['eF', 'lian', 'Hẹn gặp Minh An lúc ba giờ chiều thứ Bảy.'],
  ['s11', 'he', 'Thứ Sáu nào cũng ngồi bên cửa sổ chờ một người.'], ['w5', 'he', 'Uống Americano nóng, luôn xin thêm một tách không.'], ['w5b', 'he', 'Uống Americano nóng, luôn xin thêm một tách không.'], ['cho', 'he', 'Tách không để dành cho người ông chờ, đã năm năm.'], ['b8', 'he', 'Người ông chờ là con gái.'], ['eD', 'he', 'Để lại một địa chỉ ở Đài Nam dưới đáy tách.'],
  ['w1', 'zhou', 'Khó tính chuyện giờ giấc.'], ['q9', 'zhou', 'Mở quán mười lăm năm, coi quán là kỷ niệm của cả phố.'], ['w3', 'qing', 'Chỉ việc rất tận tình cho người mới.'], ['b6', 'qing', 'Quen A Bảo từ trước.'],
  ['q6', 'chen', 'Công ty Thần Quang muốn mua tòa nhà của quán.'], ['b4', 'chen', 'Coi trọng người đúng hẹn.'], ['eI', 'chen', 'Hồi trẻ từng là khách của quán Nguyệt Hà.'], ['p1', 'xiang', 'Trợ giảng, nhiệt tình, thích chuyện như phim.'], ['p10', 'lin', 'Nhớ lịch xe rác của cả phố.'], ['b2', 'jie', 'Ngồi cạnh A Bảo, hay nhắc trước mọi việc.'], ['khach', 'ke', 'Vội nhưng biết điều. Hứa sẽ quay lại quán.']])
