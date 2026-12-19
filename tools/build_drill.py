#!/usr/bin/env python3
"""Sinh games/data/drill.json cho hai trò:
  量 Lượng từ  — danh từ rơi xuống, chạm đúng lượng từ.
  填 Điền ngữ pháp — câu có chỗ trống, chọn từ đúng.
  反 Trái nghĩa / đồng nghĩa — cho một từ, chọn từ trái nghĩa hoặc đồng nghĩa (v4.9.0).

    python3 -I tools/build_drill.py

Dữ liệu do Claude soạn. Pinyin + nghĩa danh từ lấy từ data/tbcl.json + tbcl_vi.json (cấp TOCFL).
Câu điền: bảng FILL dưới đây (mỗi câu chỉ MỘT đáp án đúng; nhiễu phải sai rõ) + câu điền liên từ
có sẵn trong data/conjunctions.json (2 lựa chọn).
"""
import json
import random
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
D = ROOT / "data"

# lượng từ: (chữ, pinyin, dùng cho, danh từ cách nhau bằng dấu cách)
LIANG = [
    ('個', 'gè', 'chung: người, việc, chỗ', '人 朋友 學生 問題 地方 國家 辦法 機會 小時 禮拜 星期'),
    ('本', 'běn', 'sách, vở', '書 雜誌 字典 小說 課本'),
    ('張', 'zhāng', 'vật phẳng', '紙 桌子 床 照片 票 地圖 卡片 椅子'),
    ('件', 'jiàn', 'áo, việc', '衣服 外套 事 襯衫 毛衣 行李 事情'),
    ('條', 'tiáo', 'vật dài mảnh', '魚 褲子 路 河 裙子 新聞 毛巾 領帶 街 狗'),
    ('隻', 'zhī', 'con vật; một chiếc', '貓 鳥 雞 老虎 熊 狗 手 腳 鴨子 兔子'),
    ('輛', 'liàng', 'xe', '車 汽車 腳踏車 機車 公車 計程車'),
    ('杯', 'bēi', 'cốc, ly', '茶 咖啡 水 酒 果汁 牛奶 珍珠奶茶 啤酒'),
    ('瓶', 'píng', 'chai', '水 酒 啤酒 果汁 牛奶 可樂'),
    ('雙', 'shuāng', 'đôi', '鞋子 筷子 襪子 手 鞋 眼睛'),
    ('支', 'zhī', 'vật dài cầm tay', '筆 手機 鉛筆 原子筆 牙刷 雨傘'),
    ('把', 'bǎ', 'vật có tay cầm', '雨傘 刀 椅子 鑰匙 剪刀 傘'),
    ('間', 'jiān', 'phòng, gian', '房間 教室 廁所 店 公司 餐廳 屋子 咖啡廳'),
    ('家', 'jiā', 'cửa hàng, công ty', '公司 餐廳 店 銀行 醫院 商店 飯店 咖啡廳'),
    ('棟', 'dòng', 'tòa nhà', '房子 大樓'),
    ('位', 'wèi', 'người (lịch sự)', '老師 先生 客人 小姐 醫生 太太'),
    ('碗', 'wǎn', 'bát', '飯 湯 麵 牛肉麵'),
    ('塊', 'kuài', 'miếng, cục', '蛋糕 肉 錢 麵包 石頭 手錶'),
    ('頂', 'dǐng', 'mũ, nón', '帽子'),
    ('封', 'fēng', 'thư', '信'),
    ('首', 'shǒu', 'bài hát, bài thơ', '歌 詩'),
    ('部', 'bù', 'phim, máy', '電影 手機 電視劇'),
    ('台', 'tái', 'máy móc', '電腦 電視 冰箱 洗衣機 冷氣 相機 機器'),
    ('份', 'fèn', 'phần, bản', '報紙 工作 禮物 早餐 午餐 資料'),
    ('場', 'chǎng', 'trận, buổi', '比賽 電影 雨 考試 演唱會 球賽'),
    ('顆', 'kē', 'hạt, viên tròn nhỏ', '星星 心 蛋 糖 牙 蘋果 球'),
    ('朵', 'duǒ', 'bông, đóa', '花 雲'),
    ('座', 'zuò', 'núi, cầu, thành', '山 橋 城市'),
    ('架', 'jià', 'máy bay', '飛機'),
    ('盒', 'hé', 'hộp', '便當 餅乾 巧克力'),
    ('道', 'dào', 'món ăn, câu hỏi', '菜 題 門'),
    ('門', 'mén', 'môn học', '課 語言'),
    ('節', 'jié', 'tiết học', '課'),
    ('套', 'tào', 'bộ', '衣服 西裝 書'),
]
# danh từ đi được với lượng từ khác nữa (khẩu ngữ Đài Loan): thêm vào để không bao giờ thành nhiễu
ALSO = {
    '台': '手機 車 汽車 機車 腳踏車 公車 計程車', '部': '電腦 電視 相機 小說', '隻': '魚', '片': '雲',
    '間': '房子 醫院 銀行 商店 飯店', '座': '大樓', '條': '橋', '塊': '巧克力 糖', '顆': '巧克力 石頭',
    '支': '手錶 傘', '張': '報紙', '杯': '可樂', '把': '牙刷',
}
EXTRA = {'卡片': ('kǎpiàn', 'tấm thiệp, thẻ', 2), '領帶': ('lǐngdài', 'cà vạt', 3), '熊': ('xióng', 'con gấu', 3),
         '珍珠奶茶': ('zhēnzhū nǎichá', 'trà sữa trân châu', 2), '原子筆': ('yuánzǐbǐ', 'bút bi', 2), '咖啡廳': ('kāfēitīng', 'quán cà phê', 2),
         '牛肉麵': ('niúròumiàn', 'mì bò', 1), '手錶': ('shǒubiǎo', 'đồng hồ đeo tay', 2), '詩': ('shī', 'bài thơ', 3),
         '相機': ('xiàngjī', 'máy ảnh', 2), '演唱會': ('yǎnchànghuì', 'buổi hòa nhạc', 3)}
# danh từ mà 個 cũng nói được trong khẩu ngữ: không hỏi những từ này với đáp án khác mà lại để 個 làm nhiễu (個 không bao giờ làm nhiễu)

# câu điền: (cấp, mã ngữ pháp, câu có ＿, đáp án, nhiễu, nghĩa tiếng Việt)
FILL = [
    ('A1', 'g46', '我昨天＿去學校。', '沒', '不 很 嗎', 'Hôm qua tôi không đi học.'),
    ('A1', 'g46', '他明天＿來，他要上班。', '不', '沒 很 了', 'Mai anh ấy không đến, anh ấy phải đi làm.'),
    ('A1', 'g27', '你是台灣人＿？', '嗎', '得 地 過', 'Bạn là người Đài Loan à?'),
    ('A1', 'g30', '我很好，你＿？', '呢', '嗎 吧 了', 'Tôi khỏe, còn bạn?'),
    ('A1', 'g37', '我們一起去看電影＿！', '吧', '嗎 呢 的', 'Chúng ta cùng đi xem phim đi!'),
    ('A1', 'g04', '我要＿杯咖啡。', '兩', '二 雙 對', 'Tôi muốn hai ly cà phê.'),
    ('A1', 'g04', '今天是十＿月二十號。', '二', '兩 雙 對', 'Hôm nay là ngày 20 tháng 12.'),
    ('A1', 'g33', '我們＿是學生。', '都', '很 太 再', 'Chúng tôi đều là sinh viên.'),
    ('A1', 'g33', '我喜歡喝茶，他＿喜歡喝茶。', '也', '再 呢 對', 'Tôi thích uống trà, anh ấy cũng thích.'),
    ('A1', 'g34', '這家店的麵＿好吃。', '很', '在 對 去', 'Mì của quán này rất ngon.'),
    ('A1', 'g38', '這件衣服太貴＿！', '了', '的 過 嗎', 'Cái áo này đắt quá!'),
    ('A1', 'g32', '我爸爸＿銀行工作。', '在', '是 有 對', 'Bố tôi làm việc ở ngân hàng.'),
    ('A1', 'g31', '桌子上＿一本書。', '有', '在 會 到', 'Trên bàn có một quyển sách.'),
    ('A1', 'g39', '別吵，弟弟正＿睡覺。', '在', '了 過 會', 'Đừng ồn, em trai đang ngủ.'),
    ('A1', 'g43', '我＿媽媽打電話。', '給', '對 在 把', 'Tôi gọi điện cho mẹ.'),
    ('A1', 'g44', '我想＿你一起去夜市。', '跟', '給 對 把', 'Tôi muốn cùng bạn đi chợ đêm.'),
    ('A1', 'g36', '我＿說一點中文。', '會', '是 對 很', 'Tôi biết nói một chút tiếng Trung.'),
    ('A1', 'g36', '這裡＿不可以抽菸？', '可', '會 能 要', 'Ở đây có được hút thuốc không?'),
    ('A1', 'g42', '你等＿，我馬上來。', '一下', '一點 一次 一些', 'Bạn đợi chút, tôi đến ngay.'),
    ('A1', 'g01', '這是我昨天買＿外套。', '的', '得 地 了', 'Đây là áo khoác tôi mua hôm qua.'),
    ('A1', 'g29', '你要喝＿？', '什麼', '怎麼 哪 幾', 'Bạn muốn uống gì?'),
    ('A1', 'g29', '你家有＿個人？', '幾', '什麼 哪 怎麼', 'Nhà bạn có mấy người?'),
    ('A1', 'g41', '＿本書是你的嗎？', '這', '這裡 這樣 這麼', 'Quyển sách này là của bạn à?'),
    ('A2', 'g03', '我已經吃＿飯了。', '過', '著 在 的', 'Tôi đã ăn cơm rồi.'),
    ('A2', 'g25', '你去＿日本嗎？', '過', '著 在 得', 'Bạn từng đi Nhật chưa?'),
    ('A2', 'g09', '他中文說＿很好。', '得', '的 地 了', 'Anh ấy nói tiếng Trung rất giỏi.'),
    ('A2', 'g09', '你跑＿太快了！', '得', '的 地 著', 'Bạn chạy nhanh quá!'),
    ('A2', 'g07', '今天＿昨天冷。', '比', '跟 對 從', 'Hôm nay lạnh hơn hôm qua.'),
    ('A2', 'g07', '這件比那件貴＿。', '一點', '一下 很 太', 'Cái này đắt hơn cái kia một chút.'),
    ('A2', 'g59', '今天＿冷，你多穿一點。', '有一點', '一點 一下 比較一點', 'Hôm nay hơi lạnh, bạn mặc thêm áo.'),
    ('A2', 'g11', '這部電影很好看，我想＿看一次。', '再', '又 還是 才', 'Phim này hay, tôi muốn xem lại lần nữa.'),
    ('A2', 'g11', '他昨天遲到，今天＿遲到了。', '又', '再 才 還是', 'Hôm qua anh ấy đến muộn, hôm nay lại muộn nữa.'),
    ('A2', 'g12', '你是怎麼來＿？', '的', '得 了 地', 'Bạn đến bằng cách nào vậy?'),
    ('A2', 'g05', '＿學中文，他來台灣。', '為了', '所以 對於 關於', 'Để học tiếng Trung, anh ấy đến Đài Loan.'),
    ('A2', 'g47', '快點，電影快要開始＿！', '了', '的 過 著', 'Nhanh lên, phim sắp bắt đầu rồi!'),
    ('A2', 'g48', '我＿到了，你在哪裡？', '已經', '正在 還沒 從來', 'Tôi đến rồi, bạn ở đâu?'),
    ('A2', 'g49', '我的手機跟你的＿。', '一樣', '一起 一些 一下', 'Điện thoại của tôi giống của bạn.'),
    ('A2', 'g50', '台中沒有台北＿熱鬧。', '那麼', '比較 非常 最', 'Đài Trung không náo nhiệt bằng Đài Bắc.'),
    ('A2', 'g54', '＿台北到高雄要多久？', '從', '離 對 跟', 'Từ Đài Bắc đến Cao Hùng mất bao lâu?'),
    ('A2', 'g55', '我家＿學校很近。', '離', '從 到 對', 'Nhà tôi gần trường.'),
    ('A2', 'g56', '老師＿我們很好。', '對', '離 從 把', 'Thầy giáo đối xử với chúng tôi rất tốt.'),
    ('A2', 'g57', '我吃飯的＿，不喜歡看手機。', '時候', '以前 小時 一下', 'Khi ăn cơm tôi không thích xem điện thoại.'),
    ('A2', 'g60', '你感冒了，＿多喝水。', '應該', '可能 好像 從來', 'Bạn bị cảm, nên uống nhiều nước.'),
    ('A2', 'g62', '外面＿要下雨了。', '好像', '一樣 一點 最', 'Bên ngoài hình như sắp mưa.'),
    ('A2', 'g63', '這道菜一點＿不辣。', '也', '很 太 還', 'Món này chẳng cay chút nào.'),
    ('A2', 'g65', '媽媽＿我去買菜。', '叫', '把 被 給', 'Mẹ bảo tôi đi mua thức ăn.'),
    ('A2', 'g67', '你＿高？', '多', '幾 什麼 怎麼樣', 'Bạn cao bao nhiêu?'),
    ('A2', 'g68', '這三家店，這家＿便宜。', '最', '比 跟 得', 'Trong ba quán này, quán này rẻ nhất.'),
    ('A2', 'g14', '雖然很累，＿我很開心。', '但是', '所以 而且 因為', 'Tuy mệt nhưng tôi rất vui.'),
    ('A2', 'g21', '這本書我看＿了，給你。', '完', '過來 起來 下去', 'Quyển sách này tôi đọc xong rồi, cho bạn.'),
    ('A2', 'g51', '你在樓下嗎？我馬上下＿。', '去', '起 過 開', 'Bạn ở dưới lầu à? Tôi xuống ngay.'),
    ('B1', 'g06', '請你＿門關上。', '把', '被 對 從', 'Bạn đóng cửa lại giúp.'),
    ('B1', 'g20', '我的腳踏車＿偷了。', '被', '把 對 讓了', 'Xe đạp của tôi bị trộm rồi.'),
    ('B1', 'g10', '他十點才起床，我六點＿起床了。', '就', '才 再 又', 'Anh ấy 10 giờ mới dậy, tôi 6 giờ đã dậy rồi.'),
    ('B1', 'g10', '會議九點開始，他十點＿來。', '才', '就 再 又', 'Họp bắt đầu 9 giờ, 10 giờ anh ấy mới đến.'),
    ('B1', 'g15', '他不但會說中文，＿會說日文。', '而且', '但是 所以 因為', 'Anh ấy không những nói được tiếng Trung mà còn nói được tiếng Nhật.'),
    ('B1', 'g16', '我一到家＿睡著了。', '就', '才 再 都', 'Vừa về đến nhà là tôi ngủ ngay.'),
    ('B1', 'g17', '天氣越來＿冷了。', '越', '更 最 很', 'Trời ngày càng lạnh.'),
    ('B1', 'g18', '＿咖啡以外，我也喜歡喝茶。', '除了', '因為 雖然 只要', 'Ngoài cà phê ra, tôi cũng thích uống trà.'),
    ('B1', 'g19', '這個問題連小孩＿知道。', '都', '就 才 再', 'Câu hỏi này đến trẻ con cũng biết.'),
    ('B1', 'g22', '太遠了，我看不＿。', '清楚', '清清楚楚 很清楚 得清楚', 'Xa quá, tôi nhìn không rõ.'),
    ('B1', 'g23', '只要你努力，＿一定會成功。', '就', '才 都 再', 'Chỉ cần bạn cố gắng là nhất định sẽ thành công.'),
    ('B1', 'g23', '只有多練習，＿能說得好。', '才', '就 都 再', 'Chỉ có luyện nhiều mới nói giỏi được.'),
    ('B1', 'g24', '門開＿，請進。', '著', '過 完 起', 'Cửa đang mở, mời vào.'),
    ('B1', 'g70', '這個蛋糕看＿很好吃。', '起來', '下去 出來 過來', 'Cái bánh này trông có vẻ ngon.'),
    ('B1', 'g75', '不要停，繼續說＿。', '下去', '起來 出來 過去', 'Đừng dừng, nói tiếp đi.'),
    ('B1', 'g76', '我聽＿了，是你的聲音。', '出來', '起來 下去 過去', 'Tôi nghe ra rồi, là giọng của bạn.'),
    ('B1', 'g77', '對我＿，學漢字最難。', '來說', '說來 而言說 看來說', 'Đối với tôi, học chữ Hán khó nhất.'),
    ('B1', 'g79', '我差一點＿遲到了。', '就', '才 都 再', 'Tôi suýt nữa thì muộn.'),
    ('B1', 'g80', '週末他不是在家，＿是在圖書館。', '就', '才 再 被', 'Cuối tuần anh ấy không ở nhà thì ở thư viện.'),
    ('B1', 'g84', '這家店的菜又便宜＿好吃。', '又', '也 再 還是', 'Món ăn quán này vừa rẻ vừa ngon.'),
    ('B1', 'g86', '我好不＿才找到這家店。', '容易', '簡單 方便 可以', 'Mãi tôi mới tìm được quán này.'),
    ('B1', 'g89', '我＿到台灣三天，還不太習慣。', '剛', '剛才 曾經 正在', 'Tôi mới đến Đài Loan ba hôm, chưa quen lắm.'),
    ('B1', 'g90', '再忙＿要吃早餐。', '也', '就 才 被', 'Dù bận mấy cũng phải ăn sáng.'),
    ('B1', 'g92', '末班車走了，我＿坐計程車回家。', '只好', '除了 雖然 隨著', 'Chuyến cuối đi rồi, tôi đành đi taxi.'),
    ('B1', 'g73', '你不是去過台南＿？', '嗎', '的 地 得', 'Chẳng phải bạn từng đi Đài Nam rồi sao?'),
    ('B1', 'g74', '我太累了，什麼＿不想吃。', '都', '就 才 很', 'Tôi mệt quá, chẳng muốn ăn gì cả.'),
    ('B1', 'g118', '我一個人＿不認識。', '也', '就 才 很', 'Tôi không quen một ai cả.'),
    ('B2', 'g93', '難道你不知道＿？', '嗎', '的 吧 地', 'Lẽ nào bạn không biết?'),
    ('B2', 'g94', '＿科技的發展，生活越來越方便。', '隨著', '關於 對於 至於', 'Cùng với sự phát triển của công nghệ, cuộc sống ngày càng tiện.'),
    ('B2', 'g95', '＿年輕，多去旅行吧。', '趁', '隨著 關於 由', 'Nhân lúc còn trẻ, đi du lịch nhiều vào.'),
    ('B2', 'g96', '大人都看不懂，＿是小孩？', '何況', '至於 而且 由於', 'Người lớn còn không hiểu, huống hồ trẻ con?'),
    ('B2', 'g98', '這件事非你去＿可。', '不', '沒 別 也', 'Việc này nhất định phải là bạn đi.'),
    ('B2', 'g99', '下大雨，比賽不得＿取消。', '不', '沒 也 就', 'Mưa to, trận đấu buộc phải hủy.'),
    ('B2', 'g101', '＿這個問題，我們明天再討論。', '關於', '隨著 趁 由', 'Về vấn đề này, mai chúng ta bàn tiếp.'),
    ('B2', 'g102', '這個消息＿大家很驚訝。', '令', '被 把 由', 'Tin này khiến mọi người rất ngạc nhiên.'),
    ('B2', 'g103', '我負責訂票，＿住的地方，你來找。', '至於', '關於了 隨著 由於是', 'Tôi lo đặt vé, còn chỗ ở thì bạn tìm.'),
    ('B2', 'g104', '這件事＿王經理負責。', '由', '被 把 令', 'Việc này do giám đốc Vương phụ trách.'),
    ('B2', 'g106', '他從來＿遲到過。', '沒', '不是 別 非', 'Anh ấy chưa bao giờ đến muộn.'),
    ('B2', 'g107', '大家都去了，他＿沒去。', '卻', '才 再 被', 'Mọi người đều đi, anh ấy lại không đi.'),
    ('B2', 'g109', '我之所以學中文，＿因為喜歡台灣。', '是', '被 把 對', 'Sở dĩ tôi học tiếng Trung là vì thích Đài Loan.'),
    ('B2', 'g110', '天氣預報說會下雨，＿下雨了。', '果然', '竟然 居然 突然間', 'Dự báo nói sẽ mưa, quả nhiên mưa thật.'),
    ('B2', 'g111', '吃過一次以後，我再＿不吃了。', '也', '就 才 都', 'Ăn một lần rồi, tôi không bao giờ ăn nữa.'),
    ('B2', 'g112', '這裡的風景美＿了！', '極', '很 非常 太多', 'Phong cảnh ở đây đẹp tuyệt!'),
    ('B2', 'g113', '他每天＿運動一個小時。', '都', '被 把 對', 'Ngày nào anh ấy cũng tập thể dục một tiếng.'),
    ('B2', 'g114', '這就是我＿知道的事情。', '所', '被 把 由', 'Đây chính là những gì tôi biết.'),
    ('B2', 'g116', '他動不動＿生氣。', '就', '才 都 再', 'Anh ấy hơi một tí là nổi giận.'),
    ('B2', 'g117', '跟去年＿，今年的遊客多了很多。', '相比', '一樣 一起 比較', 'So với năm ngoái, năm nay khách du lịch nhiều hơn hẳn.'),
]


# --- 反: cặp trái nghĩa / đồng nghĩa (Claude soạn; mỗi từ chỉ có MỘT đáp án trong cặp của nó) ---
FAN = """大 小|多 少|高 矮|長 短|胖 瘦|快 慢|早 晚|新 舊|好 壞|對 錯|冷 熱|遠 近|貴 便宜|難 容易|忙 閒|
前 後|左 右|上 下|進 出|來 去|開 關|買 賣|哭 笑|男 女|輕 重|深 淺|乾淨 髒|安靜 熱鬧|高興 難過|真 假|
黑 白|寬 窄|厚 薄|硬 軟|甜 苦|成功 失敗|開始 結束|喜歡 討厭|記得 忘記|贏 輸|增加 減少|簡單 複雜|
安全 危險|舒服 難受|方便 麻煩|聰明 笨|認真 馬虎|樂觀 悲觀|進步 退步|優點 缺點|好處 壞處|借 還|
問 答|推 拉|站 坐|飽 餓|窮 有錢|美 醜|南 北|東 西|夏天 冬天|春天 秋天|起床 睡覺|上班 下班|
上課 下課|白天 晚上|內 外|同意 反對|準時 遲到|熟悉 陌生|普通 特別|正確 錯誤|開心 傷心|老 年輕|
入口 出口|出發 到達|接受 拒絕|勇敢 膽小|主動 被動|乾 濕|熱情 冷淡|整齊 亂|生 死|
早上 晚上|以前 以後|最好 最差|大人 小孩|老師 學生|客人 主人|天堂 地獄|勝利 失敗|健康 生病"""
JIN = """高興 快樂|漂亮 美麗|幫忙 幫助|知道 曉得|馬上 立刻|突然 忽然|常常 經常|一起 一塊兒|非常 十分|
辦法 方法|原因 理由|準備 預備|覺得 認為|生氣 憤怒|簡單 容易|旅行 旅遊|舒服 舒適|爸爸 父親|
媽媽 母親|醫生 大夫|每天 天天|剛才 剛剛|也許 可能|必須 一定|希望 盼望|改變 變化|有名 著名|
優秀 出色|溫暖 暖和|寂寞 孤單|偶爾 有時候|終於 最後|本來 原來|仍然 還是|竟然 居然|互相 彼此|
參加 加入|選擇 挑選|解釋 說明|討論 商量|害怕 怕|朋友 友人|房間 屋子|衣服 服裝|告訴 通知|
看見 看到|開始 起初|特別 尤其|立刻 趕快|大概 差不多|美 好看|錢 金錢|拿手 擅長|快 迅速|
發生 出現|保護 愛護|故鄉 老家|東西 物品|樣子 外表|詳細 仔細|安靜 寧靜|國家 祖國|個性 性格"""
FAN_EXTRA = {'曉得': ('xiǎode', 'biết', 3), '一塊兒': ('yíkuàir', 'cùng nhau', 2), '預備': ('yùbèi', 'chuẩn bị', 4),
             '友人': ('yǒurén', 'bạn bè (văn viết)', 4), '起初': ('qǐchū', 'ban đầu', 4), '物品': ('wùpǐn', 'đồ vật', 4),
             '天堂': ('tiāntáng', 'thiên đường', 4), '地獄': ('dìyù', 'địa ngục', 4), '最差': ('zuìchà', 'tệ nhất', 3),
             '膽小': ('dǎnxiǎo', 'nhát gan', 3), '馬虎': ('mǎhu', 'cẩu thả', 3), '難受': ('nánshòu', 'khó chịu', 3),
             '寧靜': ('níngjìng', 'yên tĩnh, thanh bình', 4), '金錢': ('jīnqián', 'tiền bạc', 4), '擅長': ('shàncháng', 'giỏi về', 4),
             '憤怒': ('fènnù', 'phẫn nộ', 4), '盼望': ('pànwàng', 'mong mỏi', 4), '著名': ('zhùmíng', 'nổi tiếng', 3),
             '閒': ('xián', 'rảnh rỗi', 2), '窄': ('zhǎi', 'hẹp', 3), '薄': ('báo', 'mỏng', 3), '悲觀': ('bēiguān', 'bi quan', 4),
             '陌生': ('mòshēng', 'lạ lẫm', 4), '被動': ('bèidòng', 'bị động', 4), '濕': ('shī', 'ướt', 3), '冷淡': ('lěngdàn', 'lạnh nhạt', 4),
             '整齊': ('zhěngqí', 'ngăn nắp', 3), '舒適': ('shūshì', 'dễ chịu, tiện nghi', 4), '大夫': ('dàifu', 'bác sĩ', 3),
             '每天': ('měitiān', 'mỗi ngày', 1), '天天': ('tiāntiān', 'ngày ngày', 2), '優秀': ('yōuxiù', 'xuất sắc', 3),
             '出色': ('chūsè', 'nổi bật, xuất sắc', 4), '寂寞': ('jímò', 'cô đơn', 4), '孤單': ('gūdān', 'lẻ loi', 4),
             '彼此': ('bǐcǐ', 'lẫn nhau', 4), '挑選': ('tiāoxuǎn', 'chọn lựa', 4), '好看': ('hǎokàn', 'đẹp, hay', 1),
             '愛護': ('àihù', 'yêu quý bảo vệ', 4), '老家': ('lǎojiā', 'quê nhà', 3), '祖國': ('zǔguó', 'tổ quốc', 4)}

words = json.loads((D / 'tbcl.json').read_text(encoding='utf-8'))['words']
_tv = json.loads((D / 'tbcl_vi.json').read_text(encoding='utf-8'))
vi, CV = _tv['meanings'], set(_tv.get('cvdict', []))
W7 = {}
for seq, hz, py, lv, star in words:
    # 'A／B' + 'a / b' là hai cách viết; '筆1' = từ đồng âm thứ 1
    hs, ps = hz.split('／'), py.split(' / ')
    for i, h in enumerate(hs):
        h = h.rstrip('0123456789')
        y = ps[i] if i < len(ps) else ps[0]
        if h not in W7 or lv < W7[h]['lv']:
            W7[h] = {'py': y, 'lv': lv, 'vi': vi.get(str(seq), ''), 'cv': str(seq) in CV}
# W = cấp 1–4 (lượng từ, điền, cặp đã duyệt); W7 = cả 7 cấp (từ v5.4.0) chỉ dùng cho cặp 反 tự sinh cấp 5–7
W = {h: dict(x) for h, x in W7.items() if x['lv'] <= 4}

for h, (py, v, lv) in EXTRA.items():
    W.setdefault(h, {'py': py, 'lv': lv, 'vi': v})
for h, (py, v, lv) in FAN_EXTRA.items():
    W.setdefault(h, {'py': py, 'lv': lv, 'vi': v})
# nghĩa còn thiếu trong tbcl_vi.json (từ có nhiều cách viết)
FAN_VI = dict(x.split('=') for x in '出發=khởi hành|原因=nguyên nhân|參加=tham gia|反對=phản đối|同意=đồng ý|壞=xấu, hỏng|差不多=gần như, xấp xỉ|拒絕=từ chối|本來=vốn dĩ|減少=giảm bớt|準備=chuẩn bị|準時=đúng giờ|熱鬧=náo nhiệt|理由=lý do|發生=xảy ra|突然=đột nhiên|終於=cuối cùng thì|討論=thảo luận|說明=giải thích, thuyết minh|贏=thắng|輸=thua|進步=tiến bộ|錯誤=sai lầm|麻煩=phiền phức|機會=cơ hội|地圖=bản đồ|行李=hành lý|新聞=tin tức|餐廳=nhà hàng|禮物=quà tặng|資料=tài liệu|比賽=cuộc thi đấu'.split('|'))
for h, v in FAN_VI.items():
    if h in W:  # nghĩa Claude viết thắng nghĩa CVDICT
        W[h]['vi'] = v; W[h]['cv'] = False
W7.update(W)  # từ bổ sung + nghĩa sửa ở trên áp cho cả kho 7 cấp
# --- 反 ---
fan, fmiss = [], []
for kind, txt in (('t', FAN), ('g', JIN)):
    for pr in txt.replace('\n', '').split('|'):
        a, b = pr.split()
        if a not in W or b not in W:
            fmiss += [x for x in (a, b) if x not in W]; continue
        fan.append({'k': kind, 'a': a, 'b': b, 'lv': min(max(W[a]['lv'], W[b]['lv']), 7)})
# --- 反 tự sinh (v5.4.0, người dùng 2026-12-19: "tự động soạn đề trong bộ từ vựng") ---
# Ba bộ dò chạy trên toàn bộ từ TOCFL (W), rồi bỏ các cặp trong AUTO_DENY (Claude đã đọc từng cặp, cặp sai nghĩa / lệch loại từ
# / chỉ khác cách viết bị chặn). Từ vựng TOCFL thêm từ mới → chạy lại là có cặp mới; cặp mới cần xem lại trước khi phát hành.
#  1. Đổi chữ trái nghĩa trong từ ghép: 上午 → 下午, 室內 → 室外 (bảng ANT_CH), từ mới phải có trong TOCFL.
#  2. Đổi từ trái nghĩa trong nghĩa tiếng Việt: "lối vào" ↔ "lối ra" (bảng ANT_VI), chỉ từ 2 chữ trở lên.
#  3. Đồng nghĩa: hai–ba từ có chung một nghĩa tiếng Việt (bỏ lượng từ, bỏ cặp chứa nhau như 猴/猴子).
ANT_CH = ('大小 多少 長短 高低 快慢 早晚 新舊 好壞 冷熱 遠近 前後 左右 上下 進出 出入 來去 開關 買賣 男女 輕重 深淺 真假 黑白 '
          '寬窄 厚薄 硬軟 甜苦 南北 東西 內外 生死 有沒 加減 增減 正反 老少 先後 勝敗 成敗 得失 強弱 明暗 難易 美醜 哭笑 借還 '
          '問答 推拉 晴陰 窮富 冬夏 春秋 早遲 動靜 胖瘦 飽餓 乾濕 始終 冷熱').split()
ANT_VI = ('tăng giảm|mở đóng|vào ra|trước sau|lên xuống|trên dưới|trong ngoài|sáng tối|nhiều ít|lớn nhỏ|to nhỏ|dài ngắn|cao thấp|'
          'nhanh chậm|sớm muộn|mới cũ|tốt xấu|đúng sai|nóng lạnh|xa gần|đắt rẻ|khó dễ|bận rảnh|nặng nhẹ|sâu nông|thật giả|đen trắng|'
          'rộng hẹp|dày mỏng|cứng mềm|ngọt đắng|thắng thua|thích ghét|nhớ quên|vui buồn|giàu nghèo|đẹp xấu|sống chết|mua bán|'
          'khóc cười|đứng ngồi|no đói|khô ướt|sạch bẩn|nhập xuất|trái phải|đông tây|nam bắc|mạnh yếu|nam nữ|già trẻ|đầu cuối').split('|')
AUTO_ANT1 = ('低 高|粗 細|亮 暗|強 弱|死 活|恨 愛|外 裡|先 後|涼 熱|提高 降低|結婚 離婚|出生 死亡|鬆 緊|安靜 吵|有趣 無聊|容易 困難|'
             '教 學|生 熟|大方 小氣|努力 懶|快樂 痛苦|和平 戰爭|整體 部分|高興 生氣|接 送')  # Claude soạn, đã dò có trong TOCFL
AUTO_DENY = set(x for x in """大學 小學|兄弟 弟弟|開心 關心|兒子 女子|新年 老年|母親 父親|伯母 伯父|祖母 祖父|當地 當天|上午 晚上|
外頭 裡面|前面 背後|早飯 晚餐|早餐 晚飯|早點 晚餐|早點 晚飯|忘記 想|將近 遠|接近 遠|遠 靠近|結束 開動|輕便 重|開放 關門|
女子 男性|女性 男子|良好 醜|之前 以後|有一點 有點|開動 開始|部分 部門|早飯 早點|早餐 早點|女兒 女生|兒子 男生|其他 剩下|
可以 可能|可以 能夠|可能 能夠|表哥 表妹|一同 一塊|一塊 一起|感到 感覺|感覺 覺得|仔細 小心|商店 門市|窗口 窗子|窗口 窗戶|
旅行 觀光|旅遊 觀光|郵件 電郵|筆記 記錄|口音 聲音|將近 接近|將近 靠近|最近 附近|完全 根本|影像 畫面|單子 帳單|冰淇淋 奶油|
大概 左右|一帶 區域|一帶 地區|其他 另外|持續 連續|擔心 著急|回頭 待會|最初 當初|入口 進口|教室 課堂|購物 購買|人們 大家|
一旁 一邊|一下 一會|一下子 一會|休息 休閒|另外 還有|日子 日期|明星 星星|快速 趕緊|趕緊 迅速|屋子 房子|這樣 這麼|那樣 那麼|
受到 得到|聊天 說話|聊天 講話|國外 外國|來回 來往|大名 貴姓|電扇 風扇|管理 經理|後來 接著|出生 產生|思考 想法|差一點 差點|
創新 創造|健康 身體|下課 放學|從事 追求|自在 舒服|自在 輕鬆|舒服 輕鬆|常常 往往|往往 通常|偶爾 偶而|年代 時代|化妝 打扮|
交換 溝通|成年 成熟|成年 成長|成熟 成長|度過 經過|文件 材料|比較 相當|一切 所有|全部 所有|個子 身材|不得了 十分|不得了 非常|
沒有用 沒用|急忙 趕緊|不好意思 對不起|不好意思 抱歉|先生 阿公|上學 上課|上學 念書|上課 念書|經過 通過|經過 過去|通過 過去|
公路 馬路|得到 達到|中間 當中|作文 文章|旁邊 身邊|自己 自我|用功 認真|慢跑 跑步|丈夫 先生|先生 老公|看得起 重視|
感到 感覺|必要 必需|教學 教書|一樣 同樣|同樣 相同|乒乓球 桌球|文件 資料|材料 資料|新聞 消息|舒適 難受""".replace('\n', '').split('|'))
AUTO_DENY = {tuple(sorted(x.split())) for x in AUTO_DENY}
# cặp cấp 5–7 (và cặp mới do nghĩa CVDICT) Claude đã đọc và chặn: tools/fan_deny.txt
AUTO_DENY |= {tuple(sorted(x.split())) for x in (ROOT / 'tools' / 'fan_deny.txt').read_text(encoding='utf-8').splitlines()
              if x.strip() and not x.startswith('#')}
def _segs(v):
    return [re.sub(r'\(.*?\)', '', x).strip().lower() for x in re.split(r'[;,/]', v)]
have = {tuple(sorted((f['a'], f['b']))) for f in fan}
auto = {}
_M = {}
for pr in ANT_CH:
    _M.setdefault(pr[0], set()).add(pr[1]); _M.setdefault(pr[1], set()).add(pr[0])
_V = {}
for pr in ANT_VI:
    a, b = pr.split(' ', 1) if pr.count(' ') == 1 else pr.split(' ')
    _V.setdefault(a, set()).add(b); _V.setdefault(b, set()).add(a)


def gen(WS, strict):
    """Dò cặp trên kho WS. strict (cấp 5–7, nghĩa phần lớn từ CVDICT nhiều nghĩa): chỉ so NGHĨA ĐẦU TIÊN của mỗi từ,
    và ít nhất một từ trong cặp thuộc cấp 5–7 (cặp toàn cấp 1–4 đã do lượt không strict lo); cặp đồng nghĩa phải có
    chung ít nhất một chữ (寂寞/孤寂) để bớt cặp chỉ trùng nghĩa dịch."""
    def ok(h):
        return h in WS and WS[h]['vi'] and 'lượng từ' not in WS[h]['vi'] and 'LT:' not in WS[h]['vi']
    def add(kind, a, b):
        k = tuple(sorted((a, b)))
        if a == b or k in have or k in AUTO_DENY or k in auto or not (ok(a) and ok(b)):
            return
        if strict and max(WS[a]['lv'], WS[b]['lv']) <= 4:
            return
        auto[k] = kind
    if not strict:
        for pr in AUTO_ANT1.split('|'):
            add('t', *pr.split())
    for w in sorted(WS):
        if len(w) < 2: continue
        for i, c in enumerate(w):
            for d in sorted(_M.get(c, ())):
                add('t', w, w[:i] + d + w[i + 1:])
    G = {}
    for h in sorted(WS):
        if not ok(h): continue
        sg = _segs(WS[h]['vi'])
        for x in (sg[:1] if strict or WS[h].get('cv') else sg):  # nghĩa CVDICT: chỉ nghĩa đầu
            if x: G.setdefault(x, set()).add(h)
    for sg, hs in sorted(G.items()):
        for a, bs in _V.items():
            rx = r'(^| )' + re.escape(a) + r'($| )'
            if not re.search(rx, sg): continue
            for b in sorted(bs):
                s2 = re.sub(rx, r'\g<1>' + b + r'\g<2>', sg, count=1)
                for x in sorted(hs):
                    for y in sorted(G.get(s2, ())):
                        if len(x) > 1 and len(y) > 1: add('t', x, y)
    for sg, hs in sorted(G.items()):
        hs = sorted(h for h in hs if len(h) > 1)
        if len(sg) > 2 and 2 <= len(hs) <= 3:
            for i in range(len(hs)):
                for j in range(i + 1, len(hs)):
                    a, b = hs[i], hs[j]
                    if a not in b and b not in a and (not (strict or WS[a].get('cv') or WS[b].get('cv')) or set(a) & set(b)): add('g', a, b)


for line in (ROOT / 'tools' / 'fan_ok.txt').read_text(encoding='utf-8').splitlines():
    if line.strip() and not line.startswith('#'):
        kd, a, b = line.split()
        k = tuple(sorted((a, b)))
        if k not in have and a in W7 and b in W7:
            auto[k] = kd
gen(W, False)
gen(W7, True)
for (a, b), kind in sorted(auto.items()):
    fan.append({'k': kind, 'a': a, 'b': b, 'lv': min(max(W7[a]['lv'], W7[b]['lv']), 7), 'auto': 1})
nauto = len(auto)
fw = sorted({x for f in fan for x in (f['a'], f['b'])})
fwords = {h: {'py': W7[h]['py'], 'vi': W7[h]['vi'], 'lv': W7[h]['lv']} for h in fw}
# --- 量 ---
valid = {}
for m, *_rest in LIANG:
    for n in _rest[2].split():
        valid.setdefault(n, []).append(m)
main = {n: list(ms) for n, ms in valid.items()}
for m, ns in ALSO.items():
    for n in ns.split():
        if n in valid and m not in valid[n]:
            valid[n].append(m)  # chỉ để loại khỏi nhiễu; câu hỏi vẫn hỏi theo bảng LIANG
nouns, miss = [], []
for n, ms in valid.items():
    if n not in W:
        miss.append(n); continue
    nouns.append({'hz': n, 'py': W[n]['py'], 'vi': W[n]['vi'], 'lv': min(W[n]['lv'], 4), 'a': main[n], 'ok': ms})
cls = [{'m': m, 'py': py, 'vi': v} for m, py, v, _ in LIANG]
cls_lv = {}
for x in nouns:
    for m in x['a']:
        cls_lv[m] = min(cls_lv.get(m, 9), x['lv'])
for c in cls:
    c['lv'] = cls_lv.get(c['m'], 4)

# --- 填 ---
gp = {p['id']: p for p in json.loads((D / 'grammar.json').read_text(encoding='utf-8'))['points']}
fill = []
for lv, gid, zh, ans, dis, v in FILL:
    assert zh.count('＿') == 1, zh
    assert gid in gp, gid
    d = dis.split()
    assert ans not in d, zh
    fill.append({'lv': lv, 'g': gid, 'zh': zh, 'a': ans, 'd': d, 'vi': v})
cj = json.loads((D / 'conjunctions.json').read_text(encoding='utf-8'))
# Cặp chỉ có một lựa chọn (如果…就): lấy 3 cặp khác cùng dạng làm đáp án nhiễu,
# bỏ cặp có chung một vế (只要…就 / 如果…就 đều đúng) và các cặp dễ lẫn nghĩa.
CONFUSE = [{'以免', '否則'}, {'可是', '雖然…但是'}, {'不管…都', '儘管…還是'}, {'如果…就', '只有…才'}, {'只要…就', '只有…才'},
           {'既然…就', '即使…也'}, {'既然…就', '由於…因此'}, {'既然…就', '因為…所以'}, {'因為…所以', '由於…因此'}, {'與其…不如', '寧可…也不'}]
def _parts(x):
    return set(re.split('[…/ ]+', x)) - {''}
def conj_dis(ans, zh):
    multi = '…' in ans
    pool = sorted({x.strip() for p in cj['pairs'] for x in ([p['pair']] if '…' in p['pair'] else p['pair'].split('/'))})
    pool = [x for x in pool if ('…' in x) == multi and x != ans and not (_parts(x) & _parts(ans))
            and not any({x, ans} <= c for c in CONFUSE)]
    rnd = random.Random(zh)
    return rnd.sample(pool, min(3, len(pool)))
nc = 0
for p in cj['pairs']:
    for f in p.get('fill', []):
        opts = p.get('options') or [x.strip() for x in p['pair'].split('/')]
        if f['answer'] not in opts or '___' not in f['zh']:
            continue
        d = [o for o in opts if o != f['answer']]
        if not d:
            d = conj_dis(f['answer'], f['zh'])
        fill.append({'lv': p.get('level', 'B1'), 'c': p['item_id'], 'zh': re.sub(r'\s*___\s*', '＿', f['zh']), 'a': f['answer'],
                     'd': d, 'vi': f['vi'], 't': p['pair']})
        nc += 1
gt = {g: {'t': gp[g]['title_vi'], 'lv': gp[g]['level']} for g in {f['g'] for f in fill if 'g' in f}}

out = {'liang': {'cls': cls, 'nouns': nouns}, 'fill': fill, 'gt': gt, 'fan': {'pairs': fan, 'w': fwords}}
dst = ROOT / 'games/data/drill.json'
dst.write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(f'drill.json {dst.stat().st_size} byte · {len(cls)} lượng từ, {len(nouns)} danh từ (không có trong TOCFL: {" ".join(miss) or "-"})'
      f' · {len(fill)} câu điền ({nc} câu liên từ)'
      f' · {sum(f["k"] == "t" for f in fan)} cặp trái nghĩa, {sum(f["k"] == "g" for f in fan)} cặp đồng nghĩa, {nauto} cặp tự sinh (thiếu: {" ".join(fmiss) or "-"})')
