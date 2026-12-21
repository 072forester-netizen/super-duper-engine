# Hàm dùng chung cho dữ liệu Giao tiếp (tools/build_talk.py đọc). S() ghi một cảnh, T() một lượt.
SITS = []

def S(id, th, lv, pl, zh, vi, who, ctx, turns):
    SITS.append(dict(id=id, th=th, lv=lv, pl=pl, zh=zh, vi=vi, who=who, ctx=ctx, turns=turns))

def T(n, o, x, tip):
    return dict(n=n, o=o, x=x, tip=tip)
