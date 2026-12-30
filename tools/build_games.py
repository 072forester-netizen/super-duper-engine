"""Sinh dữ liệu cho trang trò chơi (games/data/games.json) từ data/tbcl.json, tbcl_vi.json, grammar.json.
Chạy lại mỗi khi sửa các file đó:

    python3 -I tools/build_games.py

- tones: từ TOCFL tách theo âm tiết, mỗi chữ một thanh (1–4, 5 = thanh nhẹ).
- sentences: câu ví dụ ngữ pháp, cắt thành mảnh theo pinyin (mỗi từ pinyin = một mảnh).
"""
import json
import re
import unicodedata
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from grammar_c import C_SENTS, GT_C  # noqa: E402
from mien_nam import doi, nghia  # noqa: E402  (nghĩa hiện ra theo giọng miền Nam)

ROOT = Path(__file__).resolve().parent.parent
D = ROOT / "data"

INITIALS = ["zh", "ch", "sh", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "r", "z", "c", "s", "y", "w", ""]
FINALS = ["a", "o", "e", "ai", "ei", "ao", "ou", "an", "en", "ang", "eng", "ong", "er", "i", "ia", "ie", "iao", "iu", "ian", "in", "iang", "ing",
          "iong", "u", "ua", "uo", "uai", "ui", "uan", "un", "uang", "ueng", "v", "ve", "van", "vn", "ue", "uan", "io", "r"]
SYL = {i + f for i in INITIALS for f in FINALS}
SYL |= {"yi", "ya", "yo", "ye", "yao", "you", "yan", "yin", "yang", "ying", "yong", "wu", "wa", "wo", "wai", "wei", "wan", "wen", "wang", "weng",
        "yu", "yue", "yuan", "yun", "m", "n", "ng", "hm", "hng"}
TONE = {"̄": 1, "́": 2, "̌": 3, "̀": 4}


def norm_syl(s):
    """Bỏ dấu thanh → (chữ không dấu, thanh)."""
    tone = 5
    out = []
    for ch in unicodedata.normalize("NFD", s.lower()):
        if ch in TONE:
            tone = TONE[ch]
        elif ch == "̈":
            out[-1] = "v"
        else:
            out.append(ch)
    return "".join(out), tone


def split_word(w):
    """Tách một từ pinyin (vd. 'chéngjī') thành âm tiết, trả về list thanh, hoặc None nếu không tách được."""
    w = w.replace("'", "").replace("’", "").replace("-", "")
    nfd = unicodedata.normalize("NFD", w.lower())
    # ghép lại thành từng chữ cái gốc kèm dấu
    letters = []
    for ch in nfd:
        if unicodedata.combining(ch) and letters:
            letters[-1] += ch
        else:
            letters.append(ch)
    base = [norm_syl(x)[0] for x in letters]
    n = len(letters)
    memo = {}

    def go(i):
        if i == n:
            return []
        if i in memo:
            return memo[i]
        res = None
        for j in range(min(n, i + 6), i, -1):
            if "".join(base[i:j]) in SYL:
                rest = go(j)
                if rest is not None:
                    tone = 5
                    for x in letters[i:j]:
                        t = norm_syl(x)[1]
                        if t != 5:
                            tone = t
                    # a/e/o đứng đầu không phải âm tiết riêng nếu chữ trước có thể nối → để backtracking lo
                    res = [tone] + rest
                    break
        memo[i] = res
        return res

    return go(0)


HAN = re.compile(r"[㐀-鿿]")


def build_tones():
    tb = json.loads((D / "tbcl.json").read_text(encoding="utf-8"))
    vi = json.loads((D / "tbcl_vi.json").read_text(encoding="utf-8"))["meanings"]
    out, skip = [], 0
    for seq, hz, py, lv, star in tb["words"]:
        hz = re.sub(r"\d", "", hz.split("／")[0]).strip()
        py = py.split("/")[0].strip()
        if not hz or not all(HAN.match(c) for c in hz) or len(hz) > 4:
            skip += 1
            continue
        tones = []
        for part in re.split(r"[\s'’]+", py):  # dấu ' ngăn âm: nǚ'ér → nǚ, ér
            t = split_word(part)
            if t is None:
                tones = None
                break
            tones += t
        if not tones or len(tones) != len(hz):
            skip += 1
            continue
        m = vi.get(str(seq), "")
        if lv >= 5:  # nghĩa cấp 5–7 (phần lớn CVDICT) có thể dài: giữ 2 nghĩa đầu, ≤ 40 ký tự
            m = "; ".join(m.split("; ")[:2])
            m = m if len(m) <= 40 else m[:39].rsplit(" ", 1)[0] + "…"
        out.append([hz, py, "".join(map(str, tones)), lv, m])
    return out, skip


# Câu có nhiều cách xếp đúng (v5.2.1, người dùng 2026-12-19: trò soạn câu cẩu thả): trạng ngữ thời gian đứng trước
# hoặc sau chủ ngữ, liệt kê đổi thứ tự, mệnh đề phụ đổi chỗ chủ ngữ… Mỗi cách viết ở đây cũng được tính là đúng.
# Build kiểm tra mỗi cách là hoán vị đúng các mảnh của câu gốc.
ALT = {
    "我買了蘋果、香蕉和葡萄。": ["我買了蘋果、葡萄和香蕉。", "我買了香蕉、蘋果和葡萄。", "我買了香蕉、葡萄和蘋果。", "我買了葡萄、蘋果和香蕉。", "我買了葡萄、香蕉和蘋果。"],
    "他會說中文、英文和越南話。": ["他會說中文、越南話和英文。", "他會說英文、中文和越南話。", "他會說英文、越南話和中文。", "他會說越南話、中文和英文。", "他會說越南話、英文和中文。"],
    "我昨天買了一本書。": ["昨天我買了一本書。"],
    "我以前常常去那裡。": ["以前我常常去那裡。"],
    "為了省錢，他每天自己做飯。": ["為了省錢，每天他自己做飯。", "為了省錢，他自己每天做飯。"],
    "他每天晚上在圖書館看書。": ["每天晚上他在圖書館看書。"],
    "他昨天又遲到了。": ["昨天他又遲到了。"],
    "我晚上吃了一條炸魚。": ["晚上我吃了一條炸魚。"],
    "除了中文以外，我還會說英文。": ["我除了中文以外，還會說英文。"],
    "這個字連老師也不認識。": ["連老師也不認識這個字。"],
    "只要每天練習，你就會進步。": ["你只要每天練習，就會進步。"],
    "我今天不太舒服。": ["今天我不太舒服。"],
    "我們星期六下午三點見。": ["星期六下午三點我們見。"],
    "我晚上給你打電話。": ["晚上我給你打電話。"],
    "他每天騎機車去上班。": ["每天他騎機車去上班。"],
    "我昨天沒去上課。": ["昨天我沒去上課。"],
    "我下個月就要回國了。": ["下個月我就要回國了。"],
    "這本書我看了三遍。": ["我看了這本書三遍。", "我看了三遍這本書。"],
    "我小的時候住在鄉下。": ["小的時候我住在鄉下。"],
    "睡覺以前，我會看一點書。": ["我睡覺以前，會看一點書。"],
    "畢業以後，你想做什麼？": ["你畢業以後，想做什麼？"],
    "我明天得早起。": ["明天我得早起。"],
    "週末我哪裡都不想去。": ["我週末哪裡都不想去。"],
    "我又累又餓。": ["我又餓又累。"],
    "我喜歡打球、游泳什麼的。": ["我喜歡游泳、打球什麼的。"],
    "超市裡有水果、蔬菜、肉等等。": ["超市裡有水果、肉、蔬菜等等。", "超市裡有蔬菜、水果、肉等等。", "超市裡有蔬菜、肉、水果等等。", "超市裡有肉、水果、蔬菜等等。", "超市裡有肉、蔬菜、水果等等。"],
    "同學們有的在看書，有的在聊天。": ["同學們有的在聊天，有的在看書。"],
    "我想趁放假去旅行。": ["趁放假我想去旅行。"],
    "中文我都說不好，何況台語？": ["我中文都說不好，何況台語？"],
    "這個電影我非看不可。": ["我非看這個電影不可。"],
    "關於這個問題，我們明天再討論。": ["關於這個問題，明天我們再討論。"],
    "他天天都去運動。": ["天天他都去運動。"],
    "我今天早上七點在學校上課。": ["今天早上七點我在學校上課。", "今天早上我七點在學校上課。"],
    "這家餐廳雖然不大，可是菜很好吃。": ["雖然這家餐廳不大，可是菜很好吃。"],
    "在朋友的幫助下，我找到了房子。": ["我在朋友的幫助下，找到了房子。"],
    "跟去年相比，今年的遊客多了很多。": ["今年的遊客跟去年相比，多了很多。"],
    "與城市相比，鄉下的生活比較安靜。": ["鄉下的生活與城市相比，比較安靜。"],
    "這件衣服再便宜我也不買。": ["這件衣服我再便宜也不買。"],
    "基於安全考量，這條路暫時封閉。": ["這條路基於安全考量，暫時封閉。"],
    "對於這個決定，大家都很滿意。": ["大家對於這個決定，都很滿意。"],
    "縱使大家都反對，他也不會改變主意。": ["他縱使大家都反對，也不會改變主意。"],
    "即便困難再多，我們也要完成。": ["我們即便困難再多，也要完成。"],
    "對我來說，聽力比閱讀難。": ["聽力對我來說，比閱讀難。"],
    "對學生來說，這個價錢有點貴。": ["這個價錢對學生來說，有點貴。"],
    "對學生而言，興趣最重要。": ["興趣對學生而言，最重要。"],
    "畢業以後，我們再也沒見過面。": ["我們畢業以後，再也沒見過面。"],
    "隨著年齡增長，他的想法也改變了。": ["他的想法隨著年齡增長，也改變了。"],
    "除了星期天以外，我每天都要上課。": ["我除了星期天以外，每天都要上課。"],
}


PUNCT = "，。？！、：；「」『』…—,.?!:;\"“”（）() "


def build_sentences():
    gr = json.loads((D / "grammar.json").read_text(encoding="utf-8"))
    out, skip = [], 0
    # v5.14.0: thêm câu cấp C (C1–C2+) soạn riêng trong grammar_c.py, cùng cách cắt mảnh
    srcs = [(g, ex) for g in gr["points"] for ex in g.get("examples", [])]
    for lv, gid, zh, py, vi in C_SENTS:
        srcs.append(({"id": gid, "level": lv, "pattern": GT_C[gid][1].split(": ", 1)[1], "title_vi": GT_C[gid][1]}, {"zh": zh, "pinyin": py, "vi": vi}))
    for g, ex in srcs:
        if True:
            zh, py = ex["zh"], ex["pinyin"]
            core = "".join(c for c in zh if c not in PUNCT)
            if "「" in zh:  # lời dẫn trực tiếp: dấu ngoặc làm mảnh ghép rối, bỏ khỏi trò
                skip += 1
                continue
            if not all(HAN.match(c) for c in core):
                skip += 1
                continue
            words = [w.strip(PUNCT) for w in py.split()]
            words = [w for w in words if w]
            counts = []
            for w in words:
                t = split_word(w)
                if t is None:
                    counts = None
                    break
                counts.append(len(t))
            if not counts or sum(counts) != len(core):
                skip += 1
                continue
            # v4.1.2: dấu câu (，、。？！…) cũng là một mảnh để ghép (người dùng yêu cầu); pinyin của dấu để trống
            words_t, i = [], 0
            for w, c in zip(words, counts):
                words_t.append([core[i:i + c], w])
                i += c
            if not 3 <= len(words_t) <= 10:
                skip += 1
                continue
            tiles, k, pos = [], 0, 0
            for ch in zh:
                if ch in PUNCT:
                    if ch.strip():
                        tiles.append([ch, ""])
                    continue
                if pos == 0:
                    tiles.append(words_t[k])
                pos += 1
                if pos == len(words_t[k][0]):
                    k, pos = k + 1, 0
            if zh[-1] not in "。？！":
                tiles.append(["。", ""])
            end = ""
            alt = ALT.get(zh, [])
            for a in alt:
                assert sorted(a.replace("。", "")) == sorted(zh.replace("。", "")), (zh, a)
            item = {"g": g["id"], "lv": g.get("level", ""), "pat": g.get("pattern", ""), "t": g["title_vi"], "zh": zh,
                        "tiles": tiles, "end": end, "vi": ex.get("vi", "")}
            if alt:
                item["alt"] = alt
            out.append(item)
    # kho thêm (2.44.0): tools/xep_cau/*.txt, mảnh và pinyin viết sẵn
    pts = {g["id"]: (g.get("level", ""), g.get("pattern", ""), g["title_vi"]) for g in gr["points"]}
    pts.update({k: (lv, t.split(": ", 1)[1], t) for k, (lv, t) in GT_C.items()})
    had = {x["zh"] for x in out}
    for f in ("a1-b2.txt", "c.txt"):
        for ln in (ROOT / "tools/xep_cau" / f).read_text(encoding="utf-8").splitlines():
            if not ln.strip() or ln.startswith("//"):
                continue
            if ln[0] == "#":
                gid, *new = ln[2:].split("|")
                if new:
                    assert gid not in pts, gid
                    pts[gid] = (new[0], new[1].split(": ", 1)[1], new[1])
                continue
            seg, py, vi, *alt = ln.split("|")
            seg, py = seg.split(), iter(py.split())
            tiles = [[w, "" if w in PUNCT else next(py)] for w in seg]
            zh = "".join(seg)
            assert next(py, None) is None and zh not in had and 3 <= sum(1 for t in tiles if t[1]) <= 10, zh
            assert all(t[0] in PUNCT or len(split_word(t[1]) or []) == len(t[0]) for t in tiles), (zh, tiles)
            had.add(zh)
            lv, pat, t = pts[gid]
            item = {"g": gid, "lv": lv, "pat": pat, "t": t, "zh": zh, "tiles": tiles, "end": "", "vi": vi}
            if alt:
                item["alt"] = alt[0].split(";")
                assert all(sorted(a) == sorted(zh) and a != zh for a in item["alt"]), zh
            out.append(item)
    used = {x["zh"] for x in out}
    assert not set(ALT) - used, set(ALT) - used
    return out, skip


if __name__ == "__main__":
    tones, s1 = build_tones()
    sents, s2 = build_sentences()
    o = ROOT / "games" / "data" / "games.json"
    o.write_text(json.dumps({"note": "Tự sinh bởi tools/build_games.py — đừng sửa tay.", "tones": [t[:4] + [nghia(t[4])] for t in tones if t[3] <= 4], "sentences": doi(sents)},
                            ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    # từ cấp 5–7 (C1–C2+, v5.4.0) để file riêng, trang chỉ tải khi người chơi chọn cấp cao
    oc = ROOT / "games" / "data" / "words-c.json"
    oc.write_text(json.dumps({"note": "Tự sinh bởi tools/build_games.py — từ TBCL cấp 5–7.", "tones": [t[:4] + [nghia(t[4])] for t in tones if t[3] >= 5]},
                             ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"tones {len(tones)} (bỏ {s1}) · sentences {len(sents)} (bỏ {s2}) → {o} {o.stat().st_size} bytes · {oc.name} {oc.stat().st_size} bytes")
