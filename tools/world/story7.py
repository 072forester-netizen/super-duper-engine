"""Mười cốt truyện mới, mỗi vai một chương (người dùng yêu cầu 2026-12-22). Lời thoại viết ở story7a.txt và story7b.txt, cả ba bộ câu nằm cạnh nhau.
Được story.py nạp sau story6.py. Cách viết tệp .txt:
@nút người | nơi | việc cần làm | loại>nút kế của từng câu đáp (ok>nb2, ok>nb3+2 là cộng 2 thiện cảm, off, bad)
@nút người | nơi | tên kết | lời kết        nút kết, không có câu đáp
~ lời dẫn        ^ thứ giờ:phút (giờ ảo)        * câu người Đài Loan hay nói | ghi chú (cho câu đáp đầu tiên)
1, 2, 3 câu của người kia: bộ vừa (B1), dễ (A2), khó (B2). Dưới mỗi câu, mỗi dòng - là một câu đáp: câu | nghĩa | lời đáp lại | nghĩa | vì sao lệch
= cờ | câu | nghĩa: câu nói thay khi đã có cờ (thường là tên nút kết của chương trước); đã có ở một bộ thì phải có ở cả ba
% chương tiền-tố-nút | tên | mức | lệch: mở chương mới; lệch -1 (band A), 0 (band B), 1 (band C) là độ khó so với ba bộ thường
+ từ | nghĩa: từ trong chương        ! mẫu | giải thích | ví dụ | nghĩa: ngữ pháp trong chương; từ và ví dụ phải có trong lời thoại"""
import os, re
GRAM, UP = {}, {}
MA = dict(na='tien', nb='cham', nc='xuong', nd='bep', ne='thuy', nf='dan', ng='tra', nh='sach', ni='phim', nj='banh')
LV7 = []   # (nút, cấp, câu, câu đáp): story.py gọi V sau khi dựng xong mọi nút
def doc(tep):
    ds = []
    for s in open(os.path.join(HERE, tep), encoding='utf-8'):
        s = s.rstrip('\n')
        if not s or s[0] == '#': continue
        k, c = s[0], [x.strip() for x in s[1:].split('|')]
        if k == '@':
            i, w = c[0].split(); x = dict(i=i, who=w, pl=c[1], h=c[2:], nar=None, at=None, nat=None, b={}, alt={}); ds.append(x)
        elif k == '%': c0 = c[0].split(); MA[c0[1]] = c0[0]; W['chs'][c0[0]] = [c[1], c[2]]; VOC[c0[0]] = []; GRAM[c0[0]] = []; UP[c0[0]] = int(c[3]); chg = c0[0]
        elif k == '+': VOC[chg].append(tuple(c))
        elif k == '!': assert len(c) == 4, s; GRAM[chg].append(c)
        elif k == '=': x['alt'][b] = c
        elif k == '~': x['nar'] = c[0]
        elif k == '^':
            x['at'] = c[0]
            assert c[0].split()[0] in '1234567', ('^ chỉ nhận thứ 1..7', c[0])
        elif k == '*': x['nat'] = tuple(c)
        elif k in '123': x['b'][k] = (c[0], c[1], []); b = k
        elif k == '-': assert len(c) in (4, 5), s; x['b'][b][2].append(c)
        else: raise ValueError(s)
    return ds
def dung(tep):
    for x in doc(tep):
        i, (z, v, o) = x['i'], x['b']['1']; k = re.match('[a-z]+', i)[0]
        c = CH.setdefault(MA[k], dict(start=i, nodes={})); assert set(x['b']) == set('123') and i not in c['nodes'], i
        if not o: n = E(x['who'], x['pl'], z, v, *x['h'])
        else:
            ds = x['h'][1].split(); assert len(ds) == len(o) == len(x['b']['2'][2]) == len(x['b']['3'][2]), i
            r = []
            for d, q in zip(ds, o):
                t, _, go = d.partition('>'); go, _, rel = go.partition('+'); assert (t == 'ok') == (len(q) == 4), (i, q[0])
                r.append(O(t, q[0], q[1], go or None, r=(q[2], q[3]), why=q[4] if len(q) > 4 else None, rel=int(rel) if rel else None))
            n = T(x['who'], x['pl'], z, v, x['h'][0], r, nar=x['nar'], nat=x['nat'])
        if x['nar'] and not o: n['nar'] = x['nar']
        if x['alt']: a = x['alt']; assert set(a) == set('123') and len({q[0] for q in a.values()}) == 1, i; n['alt'] = dict(need=a['1'][0], l=L(*a['1'][1:]))
        if x['at']: d, h, m = re.split('[ :]', x['at']); n['at'] = [int(d), int(h) * 60 + int(m)]
        c['nodes'][i] = n
        for b, lv in (('2', 'A2'), ('3', 'B2')): z, v, o = x['b'][b]; LV7.append((i, lv, (z, v), [tuple(q) for q in o], tuple(x['alt'][b][1:]) if x['alt'] else None))
dung('story7a.txt'); dung('story7b.txt')

P('mi', '米店長', 'Mǐ diàn zhǎng', 'chị Mễ, cửa hàng trưởng', '米', 'g', 'f', [1.1, 1.1], 'Dặn việc theo thứ tự: 第一, 第二, 第三. Không bao giờ quên khoản nào.')
P('fang', '方先生', 'Fāng xiān shēng', 'ông Phương, khách ca đêm', '方', 'o', 'm', [.8, .8], 'Ngà ngà say, hay lặp chữ: 我沒醉, 沒醉. Tỉnh ra thì rất hiền.')
P('dou', '豆豆', 'Dòu Dòu', 'bé Đậu, bảy tuổi', '豆', 'y', '', [1.5, 1.0], 'Trẻ con, câu nào cũng 為什麼, 然後呢.')
P('cui', '崔奶奶', 'Cuī nǎi nǎi', 'bà Thôi, tám mươi hai tuổi', '崔', 'v', 'f', [.92, .84], 'Bướng, hay gạt đi: 不吃, 不去, 誰說的. Miệng cứng lòng mềm.')
P('cuix', '崔先生', 'Cuī xiān shēng', 'anh Thôi, con trai bà', '崔', 'b', 'm', [.96, 1.2], 'Nhắn tin vội, toàn số liệu: 血壓多少, 幾點, 開會中.')
P('hong', '洪組長', 'Hóng zǔ zhǎng', 'tổ trưởng Hồng', '洪', 'r', 'm', [.84, 1.24], 'Nói lớn vì xưởng ồn, toàn mệnh lệnh: 動作快, 聽到沒有.')
P('qiu', '秋姐', 'Qiū jiě', 'chị Thu, thợ lâu năm', '秋', 'o', 'f', [.94, .9], 'Từ tốn, hay ví von: 機器跟人一樣, 慢慢來比較快.')
P('ji', '檢查員', 'jiǎn chá yuán', 'thanh tra an toàn', '檢', 'g', 'f', [1.0, 1.0], 'Hỏi từng mục, chỉ tin điều có ghi lại: 有紀錄嗎, 下一項.')
P('lv', '呂師傅', 'Lǚ shī fu', 'thầy Lữ, đầu bếp', '呂', 'r', 'm', [.74, .86], 'Dạy bằng câu hỏi: 你聞, 你說呢, 少了什麼.')
P('min', '小敏', 'Xiǎo Mǐn', 'Tiểu Mẫn, phục vụ', '敏', 'g', 'f', [1.28, 1.3], 'Hô món nhanh như máy: 三號桌, 五號桌, 來了來了.')
P('gu', '顧先生', 'Gù xiān shēng', 'ông Cố, nhà phê bình ẩm thực', '顧', 'v', 'm', [.9, .9], 'Tả món ăn như làm thơ: 這碗湯像……, 有意思.')
P('bai', '白醫師', 'Bái yī shī', 'bác sĩ Bạch, thú y', '白', 'g', 'f', [1.06, .96], 'Dịu dàng với thú, cộc lốc với người: 乖, 不怕喔. 你, 過來.')
P('du', '杜先生', 'Dù xiān shēng', 'anh Đỗ, thợ khuân vác', '杜', 'o', 'm', [.72, 1.0], 'Lớn con mà mau nước mắt: 嗚, 我的寶貝, 我沒有哭.')
P('jian', '簡太太', 'Jiǎn tài tai', 'bà Giản', '簡', 'v', 'f', [1.02, .9], 'Kiểu cách: 我們家的, 這還用說嗎, 麻煩你了.')
W['roles'] += [
 dict(id='tien', g='m', zh='超商店員 · 小武', vi='Nhân viên cửa hàng tiện lợi', ds='Vũ trực ca đêm một mình, với một gói hàng bảy ngày không ai nhận.', chs=['tien']),
 dict(id='cham', g='f', zh='看護 · 阿蘭', vi='Người chăm sóc người già', ds='Lan chăm một cụ bà không chịu ăn, không chịu uống thuốc.', chs=['cham']),
 dict(id='xuong', g='m', zh='作業員 · 阿強', vi='Công nhân nhà máy', ds='Cường nghe thấy tiếng lạ trong máy, đúng ngày phải giao hàng gấp.', chs=['xuong']),
 dict(id='bep', g='m', zh='學徒 · 阿福', vi='Phụ bếp quán mì', ds='Phúc mới rửa chén ba tháng thì thầy bị phỏng tay, và nhà phê bình bước vào.', chs=['bep']),
 dict(id='thuy', g='f', zh='動物醫院助理 · 小春', vi='Trợ lý bệnh viện thú y', ds='Xuân có một con mèo và hai người chủ.', chs=['thuy']),
 dict(id='dan', g='f', zh='導遊 · 阿玉', vi='Hướng dẫn viên du lịch', ds='Ngọc dẫn đoàn lên Cửu Phần: đi hai mươi người, đếm lại còn mười chín.', chs=['dan']),
 dict(id='tra', g='m', zh='茶園工人 · 阿山', vi='Người hái trà trên núi', ds='Sơn phải chọn: hái ngay trong sương, hay chờ thêm một ngày.', chs=['tra']),
 dict(id='sach', g='f', zh='圖書館志工 · 小雪', vi='Tình nguyện viên thư viện', ds='Tuyết nhận một cuốn sách trả trễ ba mươi năm, bên trong có một lá thư.', chs=['sach']),
 dict(id='phim', g='m', zh='臨時演員 · 阿龍', vi='Diễn viên quần chúng', ds='Long được thuê để đi ngang ống kính, rồi bỗng có một câu thoại.', chs=['phim']),
 dict(id='banh', g='f', zh='攤販 · 阿月', vi='Chủ xe bánh mì Việt', ds='Nguyệt đẩy xe bánh mì ra chợ, ngay cạnh sạp bánh hành nổi tiếng nhất phố.', chs=['banh'])]
W['chs'].update(tien=['Gói hàng ngày thứ bảy', 'A2–B1'], cham=['Bài hát trong radio', 'A2–B1'], xuong=['Tiếng lạ trong máy', 'B1'], bep=['Tô mì của người học việc', 'B1'], thuy=['Một con mèo, hai cái tên', 'A2–B1'],
 dan=['Người thứ hai mươi', 'B1'], tra=['Trước khi sương tan', 'B1–B2'], sach=['Trả trễ ba mươi năm', 'B1–B2'], phim=['Người đi ngang ống kính', 'B1'], banh=['Ổ bánh mì đầu tiên', 'A2–B1'])
P('tu', '阿土哥', 'Ā Tǔ gē', 'anh Thổ, tài xế xe buýt', '土', 'o', 'm', [.8, .84], 'Thong thả, hay nói 免緊張啦, 有夠……. Thuộc mọi khúc cua.')
P('mei', '美美', 'Měi Měi', 'chị Mỹ Mỹ, khách mê chụp hình', '美', 'r', 'f', [1.36, 1.24], 'Lặp tiếng gọi: 導遊導遊, 再一張, 等一下. Cảnh nào cũng phải có mình.')
P('ge', '葛伯伯', 'Gé bó bo', 'bác Cát, khách đội nón rơm', '葛', 'y', 'm', [.8, .8], 'Đang nói thì trôi về ngày xưa: 你知道嗎, 六十年前.')
P('xu', '許小茶', 'Xǔ Xiǎo Chá', 'Tiểu Trà, cháu gái cụ Hứa', '茶', 'g', 'f', [1.3, 1.26], 'Kiểu phát trực tiếp: 各位觀眾, 家人們, 愛心按起來. Tắt máy thì nói nhỏ.')
P('xua', '許阿公', 'Xǔ ā gōng', 'cụ Hứa, chủ vườn trà', '許', 'b', 'm', [.7, .76], 'Câu ngắn, ví von với trời đất: 山說今晚, 穩也是一種味道.')
P('jin', '金老闆', 'Jīn lǎo bǎn', 'ông chủ Kim, thương lái trà', '金', 'y', 'm', [.92, 1.06], 'Mặc cả như kết thân: 老實講啦, 這樣好了, 交個朋友.')
P('wenx', '溫小姐', 'Wēn xiǎo jiě', 'cô Ôn, thủ thư', '溫', 'v', 'f', [1.0, .8], 'Thì thầm, mở đầu bằng 噓……, nói xong hay để lửng.')
P('qi', '小齊', 'Xiǎo Qí', 'Tiểu Tề, học sinh cấp ba', '齊', 'b', 'm', [1.14, 1.18], 'Tiếng lóng học trò: 傻眼, 我真的會謝, 神救援.')
P('tang', '唐先生', 'Táng xiān shēng', 'ông Đường, người trả sách', '唐', 'o', 'm', [.78, .8], 'Lịch sự kiểu xưa: 冒昧打擾了, 內人, 應該的.')
P('bu', '小布', 'Xiǎo Bù', 'Tiểu Bố, trợ lý trường quay', '布', 'g', 'm', [1.1, 1.3], 'Nói như qua bộ đàm: 呼叫, 收到請回答, 收到收到.')
P('mo', '莫導演', 'Mò dǎo yǎn', 'đạo diễn Mạc', '莫', 'r', 'm', [.86, 1.16], 'Hô lớn: 卡！再一次！ Khen thì chỉ nói nhỏ.')
P('xia', '夏雨', 'Xià Yǔ', 'Hạ Vũ, diễn viên nổi tiếng', '夏', 'v', 'f', [1.04, .92], 'Lạnh, câu ngắn để giữ khoảng cách. Thân rồi thì hay tự giễu.')
P('shen', '阿水嬸', 'Ā Shuǐ shěn', 'thím Thủy, sạp bánh hành', '水', 'b', 'f', [.94, 1.04], 'Hay nói mát: 唷, 哼, 我沒有別的意思. Miệng cứng, tay thì cho thêm trứng.')
P('ju', '小橘', 'Xiǎo Jú', 'Tiểu Quất, khách đầu tiên', '橘', 'o', 'f', [1.4, 1.22], 'Dân mạng: 超讚, 好吃到哭, 格局好大. Thấy gì cũng chụp.')
P('ding', '丁先生', 'Dīng xiān shēng', 'chú Đinh, quản lý chợ', '丁', 'y', 'm', [.86, .88], 'Câu nào cũng thở dài: 唉, 不是我愛唸. Nghiêm mà mềm lòng.')

VOC['tien'] = [('補貨', 'xếp thêm hàng lên kệ'), ('包裹', 'gói hàng'), ('退回去', 'trả lại nơi gửi'), ('醉', 'say rượu'), ('丟臉', 'xấu hổ, mất mặt'), ('來得及', 'còn kịp'), ('撐得住', 'trụ được, chịu được'), ('地址', 'địa chỉ')]
VOC['cham'] = [('照顧', 'chăm sóc'), ('血壓', 'huyết áp'), ('飯後', 'sau bữa ăn'), ('頭暈', 'chóng mặt'), ('固執', 'bướng bỉnh, cố chấp'), ('收音機', 'radio'), ('捨不得', 'không nỡ'), ('走了', 'đã đi; đã qua đời')]
VOC['xuong'] = [('機器', 'máy móc'), ('出貨', 'xuất hàng'), ('螺絲', 'ốc vít'), ('鬆', 'lỏng'), ('危險', 'nguy hiểm'), ('負責', 'chịu trách nhiệm'), ('紀錄', 'ghi chép, biên bản'), ('訂單', 'đơn hàng')]
VOC['bep'] = [('師傅', 'thầy, thợ cả'), ('學徒', 'người học việc'), ('湯', 'canh, nước dùng'), ('淡', 'nhạt'), ('燙', 'nóng bỏng'), ('招牌麵', 'mì đặc trưng của quán'), ('點菜', 'gọi món'), ('祕密', 'bí mật')]
VOC['thuy'] = [('晶片', 'con chip'), ('體重', 'cân nặng'), ('主人', 'chủ (của thú cưng)'), ('特徵', 'đặc điểm'), ('登記', 'đăng ký, ghi sổ'), ('擔心', 'lo lắng'), ('安慰', 'an ủi'), ('準時', 'đúng giờ')]
VOC['dan'] = [('導遊', 'hướng dẫn viên'), ('集合', 'tập trung'), ('號碼', 'con số, số thứ tự'), ('霧', 'sương mù'), ('線索', 'manh mối'), ('願望', 'điều ước'), ('行程', 'lịch trình'), ('算了', 'thôi, bỏ đi')]
VOC['tra'] = [('採茶', 'hái trà'), ('嫩', 'non, mềm'), ('結霜', 'đọng sương muối'), ('香氣', 'hương thơm'), ('後悔', 'hối hận'), ('守', 'canh giữ, gìn giữ'), ('規矩', 'lệ, quy củ'), ('直播', 'phát trực tiếp')]
VOC['sach'] = [('還書', 'trả sách'), ('借', 'mượn, cho mượn'), ('過期', 'quá hạn'), ('罰錢', 'phạt tiền'), ('讀者', 'độc giả, người đọc'), ('結局', 'kết thúc, đoạn kết'), ('勇氣', 'can đảm'), ('預約', 'đặt trước')]
VOC['phim'] = [('導演', 'đạo diễn'), ('鏡頭', 'ống kính'), ('演戲', 'diễn kịch, đóng phim'), ('台詞', 'lời thoại'), ('緊張', 'căng thẳng, hồi hộp'), ('簽名', 'ký tên'), ('冷漠', 'lạnh lùng, thờ ơ'), ('收到', 'đã nhận; đã rõ')]
VOC['banh'] = [('麵包', 'bánh mì'), ('蔥油餅', 'bánh hành'), ('排隊', 'xếp hàng'), ('隔壁', 'bên cạnh'), ('擋到', 'chắn, cản đường'), ('合作', 'hợp tác'), ('味道', 'mùi vị'), ('客人', 'khách')]

W['facts'] += [['na5', 'fang', 'Ngày trước năm nào cũng quên sinh nhật con gái.'], ['naA', 'fang', 'Con gái hẹn ông đi bộ ngày Chủ nhật.'], ['naB', 'mi', 'Làm cửa hàng trưởng mười năm.'], ['na2', 'dou', 'Mẹ làm y tá ở bệnh viện đối diện.'],
 ['nb5', 'cui', 'Giữ chiếc radio của chồng mười năm không dám bật.'], ['nb6', 'cui', 'Quen chồng ở bờ biển, từng biết nhảy.'], ['nbB', 'cuix', 'Lần đầu xin nghỉ một ngày để ở với mẹ.'],
 ['nc2', 'qiu', 'Hai mươi năm trước từng nghe thấy tiếng máy ấy.'], ['ncA', 'hong', 'Dán giấy: ai cũng được bấm nút dừng.'], ['nc6', 'ji', 'Đã kiểm tra ba mươi nhà máy.'],
 ['nd6', 'lv', 'Giữ một hũ sốt bí mật ba mươi năm.'], ['ndB', 'lv', 'Treo thêm một tấm bảng: 阿福麵 (Mì A Phúc).'], ['nd5', 'gu', 'Viết chuyên mục ẩm thực hai mươi năm.'], ['nd3', 'min', 'Nhớ rõ từng bài phê bình của ông Cố.'],
 ['ne2', 'du', 'Không bao giờ khóc, chỉ có bụi và phấn hoa.'], ['ne6', 'jian', 'Vẫn quen dọn hai cái chén.'], ['ne4', 'bai', 'Biết dỗ mèo, không biết an ủi người.'],
 ['nf4', 'ge', 'Ba ông từng đào vàng ở Cửu Phần.'], ['nfA', 'mei', 'Có một ngày không chụp tấm nào cho mình.'], ['nf1', 'tu', 'Lái đường núi ba mươi năm.'],
 ['ng2', 'xua', 'Nghe núi, không nghe dự báo thời tiết.'], ['ng5', 'xu', 'Phát trực tiếp vì sợ không ai nhớ ngọn núi này.'], ['ng4', 'jin', 'Ngửi một cái là biết trà hái vội.'],
 ['nh1', 'wenx', 'Nói "suỵt" ở thư viện hai mươi năm.'], ['nh3', 'tang', 'Năm nào cũng thay bìa bọc cho cuốn sách mượn.'], ['nhB', 'qi', 'Đọc tới trang 117 thì về nhà ôm mẹ.'],
 ['ni5', 'xia', 'Lâu rồi không ăn cơm cùng mọi người.'], ['niA', 'mo', 'Hỏi tên bạn, không hỏi con số.'], ['ni1', 'bu', 'Nói gì cũng như qua bộ đàm.'],
 ['nj1', 'shen', 'Bán bánh hành hai mươi năm.'], ['nj3', 'ding', 'Hay thở dài, nhưng chưa phạt ai ngày đầu tiên.'], ['nj2', 'ju', 'Vị khách đầu tiên của xe bánh mì.']]
