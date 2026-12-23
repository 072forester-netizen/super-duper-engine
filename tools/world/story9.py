"""Chương sau của sáu truyện dài (trinh thám, xuyên không, khởi nghiệp, tình cảm, sinh tồn, tòa soạn). Được story.py nạp sau story8.py.
Lời thoại ở story9a.txt (chương 2), story9b.txt và story9c.txt (chương 3), story9d.txt và story9e.txt (chương 4), story9f.txt và story9g.txt (chương 5, kết); cách viết: xem đầu story7.py. them(vai, chương) nối chương vào cuối vai."""
def them(id, chs): next(r for r in W['roles'] if r['id'] == id)['chs'].extend(chs.split())
dung('story9a.txt'); dung('story9b.txt'); dung('story9c.txt'); dung('story9d.txt'); dung('story9e.txt'); dung('story9f.txt'); dung('story9g.txt')
P('qin', '秦先生', 'Qín xiān shēng', 'ông Tần, người có con thỏ thứ hai', '秦', 'v', 'm', [.8, .84], 'Điềm đạm, úp mở, tìm người suốt hai mươi năm.')
P('yushi', '老玉匠', 'lǎo yù jiàng', 'người thợ ngọc già', '匠', 'o', 'm', [.7, .88], 'Gắt gỏng, nói tới cha thì dịu hẳn.')
P('paimai', '拍賣員', 'pāi mài yuán', 'nhân viên nhà đấu giá', '拍', 'b', 'f', [1.04, .98], 'Lịch sự lạnh lùng, hé lộ đúng nửa câu.')
P('linjing', '林警官', 'Lín jǐng guān', 'ba của Tú Cầm, cảnh sát Lâm', '警', 'g', 'm', [.76, .94], 'Nghiêm khắc, hỏi như thẩm vấn, thương con mà không biết nói.')
P('xuemei', '七年級學生', 'qī nián jí xué shēng', 'em học sinh trường bên cạnh', '七', 'y', 'f', [1.32, 1.18], 'Tò mò, thật thà, mê thứ lạ nhất trong quán.')
P('dianzhang', '對面店長', 'duì miàn diàn zhǎng', 'quản lý quán đối diện', '店', 'b', 'm', [.96, .92], 'Mệt mỏi, tử tế, còn giữ một giấc mơ cũ.')
P('qiaoma', '阿晴媽媽', 'Ā Qíng mā ma', 'mẹ của anh ấy', '媽', 'r', 'f', [.94, 1.14], 'Nói liền một hơi, gắp thức ăn không ngừng tay.')
P('lieren', '老獵人', 'lǎo liè rén', 'người thợ săn Bunun', '獵', 'g', 'm', [.72, .84], 'Ít lời, hài hước khô, coi núi là phòng khách.')
P('xiaozhang', '小學校長', 'xiǎo xué xiào zhǎng', 'thầy hiệu trưởng', '校', 'b', 'm', [.84, .86], 'Nhỏ nhẹ, tự trách, che chở học trò.')
P('laoban2', '工廠老闆', 'gōng chǎng lǎo bǎn', 'ông chủ hai nhà máy', '富', 'o', 'm', [.74, .92], 'Quen ra giá cho mọi thứ, trừ một con sông.')
them('trinh', 'trinh2'); them('xuyen', 'xuyen2'); them('mo', 'mo2'); them('yeu', 'yeu2'); them('nui', 'nui2'); them('toa', 'toa2')
W['facts'] += [['ta1', 'qin', 'Có con thỏ ngọc thứ hai, bà nội để lại.'], ['ta5', 'bing', 'Giữ con thỏ thứ ba, và mười hai năm không dám gõ cửa.'], ['tb2', 'linjing', 'Vợ mất sớm, mấy bài con hát là của vợ.'], ['tb3', 'xiubiao', 'Tháng nào cũng sửa đồng hồ cho người đã quên mình.'], ['tc5', 'dianzhang', 'Từng định mở quán tên "Đợi một chút".'], ['td4', 'qiao', 'Trúng tuyển ở Cao Hùng.'], ['td3', 'qiao', 'Luôn che dù nghiêng về phía người khác.'], ['te2', 'lieren', 'Người Bunun, coi núi là phòng khách nhà mình.'], ['te5', 'guan', 'Năm nào cũng quay lại nơi mất Tiểu Lâm.'], ['tf2', 'xiaozhang', 'Đã viết mười lăm lá thư cầu cứu.'], ['tf5', 'laoban2', 'Học phí ngày nhỏ là một rổ cá dưới sông.']]

P('apo', '隔壁阿婆', 'gé bì ā pó', 'bà cụ hàng xóm ở Hoa Liên', '婆', 'y', 'f', [.9, .92], 'Oang oang, hay 唉唷, giữ bí mật năm mươi năm.')
P('luyin', '錄音師', 'lù yīn shī', 'kỹ sư thu âm', '錄', 'v', 'm', [.86, .88], 'Buồn ngủ, ít khen, nghe là biết.')
P('jingli', '區經理', 'qū jīng lǐ', 'giám đốc khu vực của chuỗi', '經', 'b', 'm', [1.0, 1.14], 'Bóng bẩy, việc gì cũng quy ra con số.')
P('linma', '林媽媽', 'Lín mā ma', 'mẹ của Tiểu Lâm', '林', 'v', 'f', [.88, .82], 'Chậm rãi, thẳng lưng, nói về con như nó vừa ra khỏi nhà.')
P('shezhang', '社長', 'shè zhǎng', 'chủ báo', '社', 'o', 'm', [.72, .82], 'Mệt mỏi, thẳng thắn, không xin nương tay.')
them('trinh', 'trinh3'); them('xuyen', 'xuyen3'); them('mo', 'mo3'); them('yeu', 'yeu3'); them('nui', 'nui3'); them('toa', 'toa3')
W['facts'] += [['tg3', 'qin', 'Muốn làm anh họ hơn làm người buôn đồ cổ.'], ['tg4', 'zhao', 'Ba mươi năm nghe vợ nói mơ mà không dám kể.'], ['th3', 'linjing', 'Hai mươi năm mới dám trả lại một tấm danh thiếp.'], ['th5', 'xiubiao', 'Nhớ cho phần của hai người.'], ['ti2', 'ouyang', 'Thua vì gồng một mình, không phải vì giá.'], ['ti4', 'dianzhang', 'Nghỉ việc vì không chịu chụp ghế trống.'], ['tj2', 'qiaoma', 'Sợ nhất nghe hai chữ "không sao".'], ['tj5', 'qiao', 'Che hai cây dù giữa trời nắng để bạn dễ tìm.'], ['tk2', 'linma', 'Hai mươi năm đứng ở phía bên kia cánh cửa.'], ['tk4', 'guan', 'Câu cuối của Tiểu Lâm là về những ngôi sao.'], ['tl4', 'shezhang', 'Lập tờ báo vì cha mất trong một hầm mỏ không ai đưa tin.']]

P('waipo', '外婆', 'wài pó', 'bà ngoại Tú Cầm, sáu mươi sáu tuổi', '婆', 'r', 'f', [.92, .86], 'Vừa bóc đậu vừa kể, hay tự cười mình.')
P('xiubiao2', '老修錶師傅', 'lǎo xiū biǎo shī fu', 'người thợ đồng hồ, bốn mươi sáu năm sau', '錶', 'g', 'm', [.68, .76], 'Trách yêu, đếm thời gian chính xác tới từng ngày.')
P('xiaoyuma', '小宇媽媽', 'Xiǎo Yǔ mā ma', 'mẹ của Tiểu Vũ', '媽', 'o', 'f', [1.0, .96], 'Hỏi thẳng, để ý từng thay đổi nhỏ của con.')
P('luyin2', '唱片行老闆', 'chàng piàn háng lǎo bǎn', 'cô chủ tiệm đĩa cũ', '唱', 'v', 'f', [.98, .88], 'Buồn ngủ như ba, giữ lời hứa rất chặt.')
P('weisheng', '衛生局人員', 'wèi shēng jú rén yuán', 'nhân viên Sở Y tế', '衛', 'g', 'f', [.96, 1.0], 'Khô khan, tin giấy hơn tin lời, công bằng.')
P('xiama', '小夏媽媽', 'Xiǎo Xià mā ma', 'mẹ của Tiểu Hạ', '夏', 'y', 'f', [1.02, 1.16], 'Hỏi ba câu một lúc, vừa nói vừa phơi quần áo.')
P('shenqing', '國家公園人員', 'guó jiā gōng yuán rén yuán', 'nhân viên vườn quốc gia', '園', 'g', 'f', [1.0, .92], 'Đúng quy định từng chữ, tốt bụng ở ô ghi chú.')
P('gongren2', '工廠工人', 'gōng chǎng gōng rén', 'người công nhân có con học trường làng', '工', 'b', 'm', [.8, .9], 'Cộc lốc, mệt, giấu một bí mật trong túi áo.')
them('trinh', 'trinh4'); them('xuyen', 'xuyen4'); them('mo', 'mo4'); them('yeu', 'yeu4'); them('nui', 'nui4'); them('toa', 'toa4')
W['facts'] += [['tm2', 'yushi', 'Bốn mươi năm hận một cái tủ, nhưng năm nào cũng thay vải che.'], ['tm3', 'paimai', 'Từng ghi lùi ngày ba hôm để cứu một cái tủ.'], ['tn1', 'waipo', 'Có một khuôn mặt nghĩ thế nào cũng không nhớ ra.'], ['tn2', 'xiubiao2', 'Chờ bốn mươi sáu năm, không dám đi du lịch.'], ['to2', 'weisheng', 'Nghĩ rằng quán để tâm là quán hỏi chỗ nào làm tốt hơn.'], ['to3', 'aman', 'Sợ hơn khi bạn không nói rằng bạn cũng sợ.'], ['tp2', 'xiama', 'Không cần con "tốt lắm", chỉ cần biết có ai ở bên con.'], ['tp3', 'wenmao', 'Hồi trẻ từng bỏ lỡ cơ hội sang Nhật vì sợ.'], ['tq3', 'linma', 'Để ý thấy đầu gối anh Quan đau.'], ['tr3', 'gongren2', 'Chính tay nối cái ống xả.'], ['tr5', 'laojizhe', 'Con số viết sai làm một gia đình mất nhà.']]

P('lan2x', '三樓小妹妹', 'sān lóu xiǎo mèi mei', 'cô bé hàng xóm tầng ba', '妹', 'y', 'f', [1.45, 1.02], 'Thật thà, hỏi những câu người lớn quên hỏi.')
P('xinren', '新人記者', 'xīn rén jì zhě', 'phóng viên mới vào nghề', '新', 'g', 'm', [1.12, 1.18], 'Lắp bắp, hăng hái, việc gì cũng ghi vào sổ.')
them('trinh', 'trinh5'); them('xuyen', 'xuyen5'); them('mo', 'mo5'); them('yeu', 'yeu5'); them('nui', 'nui5'); them('toa', 'toa5')
W['facts'] += [['ts3', 'zhao', 'Luyện bốn mươi phút trước khi tặng vợ chiếc nhẫn.'], ['ts4', 'apo', 'Tin rằng thỏ ngọc cũng phải được ngắm trăng.'], ['tt3', 'xiubiao2', 'Vừa học được cách nói chuyện với bà ấy của hiện tại.'], ['tu2', 'dianzhang', 'Muốn mở quán để nói với mẹ: con tới rồi.'], ['tu3', 'jingli', 'Đã đóng mười chín quán, lần nào cũng đi lấy chìa khóa một mình.'], ['tv3', 'qiaoma', 'Được cầu hôn trong một đêm bão, bằng câu "em ăn no chưa".'], ['tw4', 'guan', 'Lần đầu tiên tự quyết định quay đầu.'], ['tx4', 'laojizhe', 'Giữ lại cả hai mươi bảy bài viết sai.']]
