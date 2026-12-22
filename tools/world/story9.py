"""Chương sau của sáu truyện dài (trinh thám, xuyên không, khởi nghiệp, tình cảm, sinh tồn, tòa soạn). Được story.py nạp sau story8.py.
Lời thoại ở story9a.txt (chương 2); cách viết: xem đầu story7.py. them(vai, chương) nối chương vào cuối vai."""
def them(id, chs): next(r for r in W['roles'] if r['id'] == id)['chs'].extend(chs.split())
dung('story9a.txt')
P('qin', '秦先生', 'Qín xiān shēng', 'ông Tần, người có con thỏ thứ hai', '秦', 'v', 'm', [.8, .84], 'Điềm đạm, úp mở, tìm người suốt hai mươi năm.')
P('yushi', '老玉匠', 'lǎo yù jiàng', 'người thợ ngọc già', '匠', 'o', 'm', [.7, .88], 'Gắt gỏng, nói tới cha thì dịu hẳn.')
P('paimai', '拍賣員', 'pāi mài yuán', 'nhân viên nhà đấu giá', '拍', 'b', 'f', [1.04, .98], 'Lịch sự lạnh lùng, hé lộ đúng nửa câu.')
P('linjing', '林警官', 'Lín jǐng guān', 'bố của Tú Cầm, cảnh sát Lâm', '警', 'g', 'm', [.76, .94], 'Nghiêm khắc, hỏi như thẩm vấn, thương con mà không biết nói.')
P('xuemei', '七年級學生', 'qī nián jí xué shēng', 'em học sinh trường bên cạnh', '七', 'y', 'f', [1.32, 1.18], 'Tò mò, thật thà, mê thứ lạ nhất trong quán.')
P('dianzhang', '對面店長', 'duì miàn diàn zhǎng', 'quản lý quán đối diện', '店', 'b', 'm', [.96, .92], 'Mệt mỏi, tử tế, còn giữ một giấc mơ cũ.')
P('qiaoma', '阿晴媽媽', 'Ā Qíng mā ma', 'mẹ của anh ấy', '媽', 'r', 'f', [.94, 1.14], 'Nói liền một hơi, gắp thức ăn không ngừng tay.')
P('lieren', '老獵人', 'lǎo liè rén', 'người thợ săn Bunun', '獵', 'g', 'm', [.72, .84], 'Ít lời, hài hước khô, coi núi là phòng khách.')
P('xiaozhang', '小學校長', 'xiǎo xué xiào zhǎng', 'thầy hiệu trưởng', '校', 'b', 'm', [.84, .86], 'Nhỏ nhẹ, tự trách, che chở học trò.')
P('laoban2', '工廠老闆', 'gōng chǎng lǎo bǎn', 'ông chủ hai nhà máy', '富', 'o', 'm', [.74, .92], 'Quen ra giá cho mọi thứ, trừ một con sông.')
them('trinh', 'trinh2'); them('xuyen', 'xuyen2'); them('mo', 'mo2'); them('yeu', 'yeu2'); them('nui', 'nui2'); them('toa', 'toa2')
W['facts'] += [['ta1', 'qin', 'Có con thỏ ngọc thứ hai, bà nội để lại.'], ['ta5', 'bing', 'Giữ con thỏ thứ ba, và mười hai năm không dám gõ cửa.'], ['tb2', 'linjing', 'Vợ mất sớm, mấy bài con hát là của vợ.'], ['tb3', 'xiubiao', 'Tháng nào cũng sửa đồng hồ cho người đã quên mình.'], ['tc5', 'dianzhang', 'Từng định mở quán tên "Đợi một chút".'], ['td4', 'qiao', 'Trúng tuyển ở Cao Hùng.'], ['td3', 'qiao', 'Luôn che ô nghiêng về phía người khác.'], ['te2', 'lieren', 'Người Bunun, coi núi là phòng khách nhà mình.'], ['te5', 'guan', 'Năm nào cũng quay lại nơi mất Tiểu Lâm.'], ['tf2', 'xiaozhang', 'Đã viết mười lăm lá thư cầu cứu.'], ['tf5', 'laoban2', 'Học phí ngày nhỏ là một rổ cá dưới sông.']]
