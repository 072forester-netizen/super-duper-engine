"""Sáu truyện theo chủ đề hay gặp trong đề TOCFL, trải từ band A tới band C (người dùng yêu cầu 2026-12-23). Lời thoại: story8a.txt (band A), story8b.txt (band B), story8c.txt (band C); cách viết ở đầu story7.py.
Chủ đề đối chiếu với 20 nhóm trong TOCFL_design.pdf và hai đề mẫu Band B của tocfl.edu.tw; tình huống và câu chữ đều tự viết."""
def vai(id, g, band, zh, vi, ds, chs): W['roles'].append(dict(id=id, g=g, band=band, zh=zh, vi=vi, ds=ds, chs=chs.split()))
dung('story8a.txt')
P('shou', '售票員', 'shòu piào yuán', 'cô bán vé', '票', 'b', 'f', [1.1, 1.1], 'Nhanh mà rõ: con số nào cũng nhắc lại một lần.')
P('bian', '便當伯', 'Biàn dāng bó', 'bác bán cơm hộp', '便', 'o', 'm', [.8, 1.2], 'Rao to, câu ngắn: 熱的喔! 快跑!')
P('jia', '賈奶奶', 'Jiǎ nǎi nǎi', 'bà Giả, khách trên tàu', '賈', 'v', 'f', [.9, .84], 'Hay kêu 唉唷, gọi ai cũng là 你這孩子.')
P('lieche', '列車長', 'liè chē zhǎng', 'người soát vé', '列', 'g', 'm', [1.0, 1.0], 'Lễ phép, chậm rãi: 沒問題, 慢慢找.')
P('lan2', '阿浪哥', 'Ā Làng gē', 'anh Lãng, chủ nhà trọ', '浪', 'b', 'm', [.86, .82], 'Lười biếng dễ thương, việc gì cũng 慢慢來, 沒關係.')
P('du2', '小荳', 'Xiǎo Dòu', 'Tiểu Đậu, học sinh Hoa Liên', '荳', 'y', 'f', [1.3, 1.2], 'Hay kêu 耶, nói thẳng, cười to.')
P('zhou', '周小姐', 'Zhōu xiǎo jiě', 'chị Chu, bán quần áo', '周', 'r', 'f', [1.24, 1.16], 'Gọi khách là 親愛的, câu nào cũng khen.')
P('mama', '小玲媽媽', 'Xiǎo Líng mā ma', 'mẹ của Linh', '媽', 'o', 'f', [.98, .92], 'Miệng trách, mắt cười: 又亂花錢.')
P('bao2', '保全', 'bǎo quán', 'chú bảo vệ', '保', 'g', 'm', [.84, .96], 'Câu nào cũng kèm giờ giấc: 已經八點半了.')
P('pai', '耳機哥', 'Ěr jī gē', 'anh đeo tai nghe', '耳', 'b', 'm', [1.04, 1.1], 'Mở miệng là 蛤? Đãng trí nhưng dễ thương.')
P('jin2', '靳小姐', 'Jìn xiǎo jiě', 'cô Cận, quầy dịch vụ', '靳', 'v', 'f', [1.0, .98], 'Đúng quy định từng chữ, thỉnh thoảng mới lộ ra một chút mềm lòng.')
vai('tau', 'm', 'A', '背包客 · 阿明', 'Người đi du lịch bụi', 'Minh lần đầu một mình đi tàu về miền đông, và chỗ của Minh đã có người ngồi.', 'tau1 tau2')
vai('qua', 'f', 'A', '打工族 · 小玲', 'Cô gái đi mua quà', 'Linh có hai nghìn đồng, một người mẹ không bao giờ nói mình thích gì, và bảy ngày để đổi hàng.', 'qua1 qua2')
W['facts'] += [['qa5', 'jia', 'Tháng nào cũng đi thăm em gái, ba mươi năm rồi.'], ['qb1', 'lan2', 'Con chó của anh tên là 沒關係.'], ['qb4', 'du2', 'Trông sạp giúp mẹ, sợ nhất môn Toán.'], ['qcA', 'mama', 'Cất tấm thiệp ở chỗ không ai được đụng tới.'], ['qdB', 'pai', 'Từng định chen hàng, giờ thì không.'], ['qd4', 'jin2', 'Mẹ cô cũng tiếc không dám dùng phiếu quà tặng.']]
