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
        for part in py.split():
            t = split_word(part)
            if t is None:
                tones = None
                break
            tones += t
        if not tones or len(tones) != len(hz):
            skip += 1
            continue
        out.append([hz, py, "".join(map(str, tones)), lv, vi.get(str(seq), "")])
    return out, skip


PUNCT = "，。？！、：；「」『』…—,.?!:;\"“”（）() "


def build_sentences():
    gr = json.loads((D / "grammar.json").read_text(encoding="utf-8"))
    out, skip = [], 0
    for g in gr["points"]:
        for ex in g.get("examples", []):
            zh, py = ex["zh"], ex["pinyin"]
            core = "".join(c for c in zh if c not in PUNCT)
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
            if not 3 <= len(words_t) <= 8:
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
            out.append({"g": g["id"], "lv": g.get("level", ""), "pat": g.get("pattern", ""), "t": g["title_vi"], "zh": zh,
                        "tiles": tiles, "end": end, "vi": ex.get("vi", "")})
    return out, skip


if __name__ == "__main__":
    tones, s1 = build_tones()
    sents, s2 = build_sentences()
    o = ROOT / "games" / "data" / "games.json"
    o.write_text(json.dumps({"note": "Tự sinh bởi tools/build_games.py — đừng sửa tay.", "tones": tones, "sentences": sents},
                            ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"tones {len(tones)} (bỏ {s1}) · sentences {len(sents)} (bỏ {s2}) → {o} {o.stat().st_size} bytes")
