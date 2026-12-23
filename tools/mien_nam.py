"""Đổi nghĩa tiếng Việt sang giọng miền Nam khi ghi dữ liệu trò chơi (ForesterX chọn 2026-12-23).

Kho dùng chung với web học (data/*.json) đã sửa sang giọng miền Nam ở web học v5.18.0; bước đổi này giữ lại để nội dung mới lỡ
còn từ miền Bắc vẫn được đổi lúc ghi ra games/data. Dùng trong build_drill.py và build_games.py.
"""
import re

MIEN_NAM = {
    'bẩn (dơ)': 'dơ',
    'bẩn; rất bẩn': 'dơ; rất dơ',
    'bẩn; thô bẩn': 'dơ; thô tục',
    'bố, ba': 'ba, cha',
    'cha (bố)': 'cha, ba',
    'bác (anh của bố)': 'bác (anh của ba)',
    'chú (em của bố)': 'chú (em của ba)',
    'chuối (quả chuối)': 'trái chuối',
    'nho (quả nho)': 'trái nho',
    'táo (quả táo)': 'trái táo',
    'bóng, quả bóng': 'trái bóng, trái banh',
    'chụp ảnh': 'chụp hình',
    'máy ảnh': 'máy chụp hình',
    'ảnh (tấm ảnh chụp)': 'hình (tấm hình chụp)',
    'ga trải giường; vỏ chăn có lót': 'ra giường; áo mền',
    'lợn, heo': 'heo',
    'muộn, tối': 'trễ, tối',
    'đến muộn': 'tới trễ',
    'mũ (cái nón)': 'nón',
    'to, lớn': 'lớn',
    'to, thô': 'to, thô',
    'lớn (to)': 'lớn',
    'heo (con lợn)': 'heo',
    'cái nón, mũ': 'cái nón',
    'thô (to, thô ráp)': 'thô (to, thô ráp)',
    'cốc, ly (lượng từ)': 'ly (lượng từ)',
    'cái cốc, ly': 'cái ly',
    'xoài (quả xoài)': 'trái xoài',
    'hỏng bét, tệ': 'tệ, hư hết',
    'rách, vỡ, hỏng': 'rách, bể, hư',
    'giẫm lên; đạp': 'đạp lên',
    'đá; giẫm': 'đá; đạp',
    'xấu, hỏng': 'xấu, hư',
    'ô che mưa': 'dù che mưa',
    'ô, dù': 'dù',
    'ô tô': 'xe hơi',
    'đắt (giá cao)': 'mắc (giá cao)',
}


def nam(s):
    def c(a,b):
        nonlocal s
        def f(m):
            r=m.expand(b) if '\\' in b else b
            return r[:1].upper()+r[1:] if m[0][:1].isupper() else r
        s=re.sub(a,f,s,flags=re.I)
    c(r'\bto tiếng\b','lớn tiếng'); 
    s=re.sub(r'(?i)(mắt[^.,;=|"“]{0,12}) to\b',r'\1 @TO',s)
    s=re.sub(r'\b(?<!nhỏ )(?<!phóng )(?<!Phóng )(?<!xé ra )(?<!mở )(?<!tai )to\b(?! lớn| nhỏ| khỏe| và rõ| rõ| tát| gan| con| tướng)','lớn',s); s=re.sub(r'\bTo\b(?! lớn| nhỏ)','Lớn',s); s=s.replace('@TO','to')
    c(r'(?<!điện )(?<!nhiếp )(?<!hình )(?<!màn )(?<!ảo )(?<!ám )(?<!máy )\bảnh\b(?! hưởng| đế| hậu)','hình')
    c(r'\bthi đỗ\b','thi đậu'); c(r'\bđỗ (?=đại học|trường|kỳ|cao|tocfl|bằng|vào)','đậu '); c(r'\bđỗ xe\b','đậu xe')
    c(r'(?<!bán )\bđắt\b(?! khách| đỏ| hàng| giá)','mắc')
    c(r'(?<!công )(?<!tuyên )(?<!phân )(?<!khủng )(?<!bãi )(?<!ban )\bbố\b(?! trí| thí| cục| cáo| láo)','ba')
    c(r'(?<!chia )(?<!ngã )\brẽ\b(?= phải| trái| ở| vào)','quẹo')
    c(r'\bnhé\b','nha'); c(r'\bnhỉ\b','ha'); c(r'\bđấy\b','đó'); c(r'\bnghìn\b','ngàn')
    c(r'(?<!phiền )(?<!sớm )(?<!sớm hay )\bmuộn\b(?! màng| phiền)','trễ')
    c(r'\b(mang|cầm|che|quên|cây|chiếc|mượn|mua|cái) ô\b(?! tô)',r'\1 dù'); c(r'\b(xe )?ô tô\b','xe hơi'); c(r'\bmáy ảnh\b','máy chụp hình'); c(r'\bba mẹ đẻ\b','ba mẹ ruột')
    c(r'(?<!phá )(?<!hư )\bhỏng\b','hư'); c(r'\bthảo nào\b','hèn chi'); c(r'(?<!dơ )(?<!bụi )\bbẩn\b(?! thỉu)','dơ')
    c(r'\b(làm|dễ|đánh|bị) vỡ\b',r'\1 bể'); c(r'\bngày kia\b','ngày mốt'); c(r'(?<!bế )\bbế\b(?= con| đứa| em| bé| cháu)','bồng')
    c(r'\bđánh bóng\b(?= rồi| rổ| với|\.|,)','chơi bóng'); 
    c(r'(?<!nhỏ )\bnhặt\b(?! nhạnh)','lượm'); c(r'(?<!mệnh )(?<!số )\bmũ\b(?! bảo hiểm| trùm)','nón'); c(r'\bmũ bảo hiểm\b','nón bảo hiểm')
    c(r'(?<!ngũ )(?<!cốc, )\bcốc\b(?!, cốc)','ly'); c(r'\b(cái|chiếc|đắp) chăn\b',r'\1 mền'); c(r'\bthìa\b','muỗng'); c(r'(?<!bánh xe; )\bđĩa\b(?! cứng| quang| compact| CD| hát| nhạc)','dĩa'); c(r'\blợn\b','heo'); c(r'\bgiẫm\b(?! đạp)','đạp'); c(r'\btử tế\b','đàng hoàng')
    c(r'\btàu hỏa\b','xe lửa'); c(r'\bđiều hòa\b(?= không khí)','máy lạnh'); c(r'(?<!kết )\bquả (?=(?:táo|cam|chuối|xoài|dưa|bóng|dứa|bí|lê|đào)\b)','trái ')
    return s


def nghia(s):
    """Nghĩa một từ: tra bảng trước, rồi đổi từng chữ và bỏ nghĩa bị lặp ("cốc, ly" → "ly")."""
    if s in MIEN_NAM: return MIEN_NAM[s]
    n = nam(s)
    if n == s: return s
    out = []
    for nhom in n.split('; '):
        g = []
        for x in nhom.split(', '):
            if x not in g: g.append(x)
        g = ', '.join(g)
        if g not in out: out.append(g)
    return '; '.join(out)


def doi(x):
    """Đổi mọi trường 'vi' trong dữ liệu."""
    if isinstance(x, dict): return {k: nghia(v) if k == 'vi' and isinstance(v, str) else doi(v) for k, v in x.items()}
    if isinstance(x, list): return [doi(v) for v in x]
    return x
