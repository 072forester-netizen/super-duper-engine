#!/usr/bin/env python3
"""Kho bài học về lỗi cho skill fix-and-learn.

Chỉ dùng thư viện chuẩn của Python. Các lệnh:

  normalize   Chuẩn hóa thông báo lỗi thành "signature" để so khớp.
  find        Tìm bài học khớp với một thông báo lỗi.
  new         Tạo file bài học mới từ mẫu.
  record      Ghi kết quả áp dụng một bài học (thành công / thất bại).
  resolve     Chuyển bài học "chưa giải quyết" (new --unresolved) thành đã giải quyết.
  promote     Nâng bài học đủ ngưỡng thành quy tắc phòng ngừa trong rules.md.
  list        Liệt kê bài học.
  stats       Đo hiệu quả (tỉ lệ khớp, lỗi lặp lại chưa có bài học) từ log.jsonl.

Kho mặc định: <gốc git của thư mục hiện tại>/.fix-and-learn/
Đổi bằng --store hoặc biến môi trường FIX_LEARN_STORE.
Kho chung cho mọi dự án: ~/.fix-and-learn/ (đổi bằng FIX_LEARN_GLOBAL, "off" để tắt).
`find`, `record`, `promote`, `list` dùng cả hai kho; `new --global` ghi vào kho chung.
"""
from __future__ import annotations

import argparse
import datetime as _dt
import json
import os
import re
import subprocess
import sys
from pathlib import Path

PROMOTE_MIN_SEEN = 3
PROMOTE_MIN_CONFIDENCE = 0.8
MATCH_THRESHOLD = 0.3
CATEGORIES = ("build", "test", "dependency", "type", "runtime", "config", "env", "tool", "logic", "process")

# --------------------------------------------------------------------------- store


def store_dir(arg: str | None, cwd: str | None = None) -> Path:
    if arg:
        return Path(arg)
    env = os.environ.get("FIX_LEARN_STORE")
    if env:
        return Path(env)
    try:
        root = subprocess.run(
            ["git", "rev-parse", "--show-toplevel"],
            capture_output=True, text=True, check=True, cwd=cwd or None,
        ).stdout.strip()
        base = Path(root)
    except (subprocess.CalledProcessError, FileNotFoundError, NotADirectoryError):
        base = Path(cwd) if cwd else Path.cwd()
    return base / ".fix-and-learn"


def lessons_dir(store: Path) -> Path:
    return store / "lessons"


def unresolved_dir(store: Path) -> Path:
    """Bài học chưa giải quyết: chỉ trên máy này (gitignore), chuyển sang lessons/ khi `resolve`."""
    return store / "unresolved"


def global_store() -> Path | None:
    """Kho chung cho mọi dự án (lỗi môi trường/công cụ). FIX_LEARN_GLOBAL=off để tắt."""
    env = os.environ.get("FIX_LEARN_GLOBAL")
    if env is not None:
        return None if env.strip().lower() in ("", "off", "0", "none", "false") else Path(env)
    return Path.home() / ".fix-and-learn"


def stores(store: Path) -> list[tuple[Path, str]]:
    """Các kho cần tra: kho dự án trước, rồi kho chung (nếu khác kho dự án)."""
    out = [(store, "project")]
    g = global_store()
    if g is not None and g.resolve() != store.resolve():
        out.append((g, "global"))
    return out


# Tệp tạm, không commit: output lỗi gần nhất và dấu "có lỗi chưa ghi bài học" của hook.
IGNORED = ("last-error.txt", ".pending.json", "log.jsonl", "unresolved/")
LOG_MAX_BYTES = 512_000
LOG_KEEP_LINES = 2000


def log_event(store: Path, event: dict) -> None:
    """Ghi một dòng vào log.jsonl (để đo hiệu quả bằng `stats`). Không bao giờ làm hỏng lệnh chính."""
    try:
        if not store.is_dir():
            return
        log = store / "log.jsonl"
        rec = {"ts": _dt.datetime.now().isoformat(timespec="seconds"), **event}
        with log.open("a", encoding="utf-8") as f:
            f.write(json.dumps(rec, ensure_ascii=False) + "\n")
        if log.stat().st_size > LOG_MAX_BYTES:
            keep = log.read_text(encoding="utf-8").splitlines()[-LOG_KEEP_LINES:]
            log.write_text("\n".join(keep) + "\n", encoding="utf-8")
    except OSError:
        pass


def read_log(store: Path) -> list[dict]:
    log = store / "log.jsonl"
    if not log.exists():
        return []
    out = []
    for line in log.read_text(encoding="utf-8", errors="replace").splitlines():
        try:
            rec = json.loads(line)
        except ValueError:
            continue
        if isinstance(rec, dict):
            out.append(rec)
    return out


def ensure_gitignore(store: Path) -> None:
    """Giữ output lỗi tạm thời ngoài git (có thể chứa đường dẫn riêng, token)."""
    if not store.is_dir():
        return
    gi = store / ".gitignore"
    lines = gi.read_text(encoding="utf-8").splitlines() if gi.exists() else []
    missing = [x for x in IGNORED if x not in lines]
    if missing:
        gi.write_text("\n".join(lines + missing) + "\n", encoding="utf-8")


def today() -> str:
    return os.environ.get("FIX_LEARN_TODAY") or _dt.date.today().isoformat()


# --------------------------------------------------------------------------- normalize

_ANSI = re.compile(r"\x1b\[[0-9;]*[A-Za-z]")
_ERRORISH = re.compile(
    r"(error|exception|failed|failure|fatal|cannot|can't|could not|undefined|not found|"
    r"traceback|panic|\bE\d{3,4}\b|\bTS\d{3,5}\b|assert)",
    re.IGNORECASE,
)
_NOISE_LINE = re.compile(r"^\s*(at |File \"|Traceback \(most recent|\^+$|-+$|=+$|npm ERR! (A complete log|\s*$))")

# Dòng tóm tắt của test runner / build tool: báo "có lỗi" nhưng không nói lỗi gì.
# Lấy chúng làm signature thì một bài học sẽ khớp với mọi lỗi cùng công cụ.
_SUMMARY = re.compile(
    r"^\s*("
    r"(FAILED|ERROR|OK)\s*\((errors|failures|skipped)=|Ran \d+ tests?\b"            # unittest
    r"|(ERROR|FAIL): \w+ \([\w.]+\)"                                                 # unittest: tiêu đề từng test
    r"|Tests?:\s.*\b(failed|passed)\b|Test (Suites|Files):|Snapshots:|Time:"         # jest / vitest
    r"|=+ .*\b(failed|errors?|passed)\b.* =+$|short test summary"                     # pytest
    r"|Exit code \d+|Process finished with exit code|(Error: )?Process completed with exit code"
    r"|(Error: )?Command failed|error Command failed with exit code|.*\bELIFECYCLE\b"
    r"|npm (ERR!|error) (code|errno|path|command|syscall|signal|Lifecycle|Failed at|This is probably|A complete log)"
    r"|error: script \S+ exited with code|error: Recipe .* failed"
    r"|make(\[\d+\])?: \*\*\*.*Error \d+"
    r"|BUILD FAILED|FAILURE: Build failed|\[ERROR\] (BUILD FAILURE|Failed to execute goal|-> \[Help)"
    r"|Found \d+ errors?\b|\d+ errors? generated|error: could not compile|error: aborting due to"
    r"|FAIL(\s+\S+\s+[\d.]+s)?\s*$|ok\s+\S+\s+[\d.]+s"                              # go test
    r"|(error|ERROR):?\s*$"
    r")",
    re.IGNORECASE,
)
_TYPED = re.compile(r"^\s*(E\s+)?([\w.]*(Error|Exception|Failure)|error(\[\w+\])?|fatal)\s*:", re.I)

_SUBS = [
    (re.compile(r"\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b", re.I), "<id>"),
    (re.compile(r"\b\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?\b"), "<time>"),
    (re.compile(r"\b\d{1,2}:\d{2}:\d{2}(\.\d+)?\b"), "<time>"),
    (re.compile(r"\b0x[0-9a-f]+\b", re.I), "<hex>"),
    (re.compile(r"\b[0-9a-f]{12,}\b", re.I), "<hex>"),
    # Đường dẫn tuyệt đối / tương đối có thư mục (giữ lại tên file).
    (re.compile(r"(?<![\w.])(?:[A-Za-z]:)?(?:[\\/][\w.@+~-]+)+[\\/]([\w.@+-]+)"), r"<path>/\1"),
    (re.compile(r"(?<![\w<])(?:\.{1,2}[\\/])?(?:[\w.@+-]+[\\/])+([\w.@+-]+\.\w+)"), r"<path>/\1"),
    # Số dòng / cột.
    (re.compile(r"(:\d+)+(?=\b|\)|$)"), ":<n>"),
    (re.compile(r"\bline \d+", re.I), "line <n>"),
    (re.compile(r"\(\d+,\s*\d+\)"), "(<n>)"),
    # Số có từ 2 chữ số trở lên (thời gian chạy, PID, cổng…).
    (re.compile(r"\b\d{2,}(\.\d+)?(ms|s|kb|mb|gb)?\b", re.I), "<n>"),
]


def normalize_line(line: str) -> str:
    line = _ANSI.sub("", line).strip()
    for pat, rep in _SUBS:
        line = pat.sub(rep, line)
    return re.sub(r"\s+", " ", line).strip()


def signature(text: str) -> str:
    """Lấy dòng lỗi quan trọng nhất và chuẩn hóa nó.

    Ưu tiên dòng cuối cùng có dạng `XxxError: ...` (Python, JS), sau đó là dòng
    đầu tiên có từ khóa lỗi. Bỏ qua dòng stack trace.
    """
    lines = [_ANSI.sub("", l).rstrip() for l in text.splitlines()]
    lines = [l for l in lines if l.strip() and not _NOISE_LINE.match(l)]
    if not lines:
        return ""
    # Bỏ dòng tóm tắt; nếu chỉ còn dòng tóm tắt thì đành dùng chúng.
    lines = [l for l in lines if not _SUMMARY.match(l)] or lines
    typed = [l for l in lines if _TYPED.match(l)]
    if typed:
        # Python in lỗi chính ở cuối traceback; tsc/gcc/rustc/pytest in lỗi đầu tiên là chính.
        pick = typed[-1] if any(l.lstrip().startswith("Traceback") for l in text.splitlines()) else typed[0]
        return normalize_line(re.sub(r"^\s*E\s+", "", pick))
    for l in lines:
        if _ERRORISH.search(l):
            return normalize_line(l)
    return normalize_line(lines[0])


def tokens(text: str) -> set[str]:
    words = re.findall(r"[A-Za-z_][\w.]*|<\w+>", text.lower())
    stop = {"the", "a", "an", "of", "to", "in", "is", "at", "for", "and", "or", "not", "<n>", "<path>", "on", "with"}
    return {w for w in words if w not in stop and len(w) > 1}


# --------------------------------------------------------------------------- lesson files

FM = re.compile(r"\A---\n(.*?)\n---\n?", re.S)


def parse_value(raw: str):
    raw = raw.split(" #", 1)[0].strip() if not raw.strip().startswith(('"', "'")) else raw.strip()
    if raw.startswith("[") and raw.endswith("]"):
        inner = raw[1:-1].strip()
        if not inner:
            return []
        return [parse_value(x) for x in _split_list(inner)]
    if len(raw) >= 2 and raw[0] == raw[-1] and raw[0] in "\"'":
        inner = raw[1:-1]
        return inner.replace('\\"', '"') if raw[0] == '"' else inner
    if re.fullmatch(r"-?\d+", raw):
        return int(raw)
    if re.fullmatch(r"-?\d+\.\d+", raw):
        return float(raw)
    return raw


def _split_list(s: str) -> list[str]:
    out, cur, q = [], "", None
    for ch in s:
        if q:
            cur += ch
            if ch == q:
                q = None
        elif ch in "\"'":
            q = ch
            cur += ch
        elif ch == ",":
            out.append(cur.strip())
            cur = ""
        else:
            cur += ch
    if cur.strip():
        out.append(cur.strip())
    return out


def read_lesson(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    m = FM.match(text)
    meta: dict = {}
    if m:
        for line in m.group(1).splitlines():
            if ":" in line and not line.startswith(" "):
                k, v = line.split(":", 1)
                meta[k.strip()] = parse_value(v)
    meta["_path"] = path
    meta["_body"] = text[m.end():] if m else text
    meta.setdefault("id", path.stem)
    return meta


def fmt_value(v) -> str:
    if isinstance(v, list):
        return "[" + ", ".join(fmt_value(x) for x in v) + "]"
    if isinstance(v, float):
        return f"{v:.2f}"
    if isinstance(v, int):
        return str(v)
    s = str(v)
    if s == "" or re.search(r"[:#\[\],'\"]|^\s|\s$", s):
        return '"' + s.replace('"', '\\"') + '"'
    return s


def set_fields(path: Path, updates: dict) -> None:
    """Sửa đúng các dòng trong frontmatter, giữ nguyên phần còn lại."""
    text = path.read_text(encoding="utf-8")
    m = FM.match(text)
    if not m:
        raise SystemExit(f"{path}: không có frontmatter")
    lines = m.group(1).splitlines()
    done = set()
    for i, line in enumerate(lines):
        key = line.split(":", 1)[0].strip()
        if key in updates and not line.startswith(" "):
            comment = ""
            if " #" in line and not line.split(":", 1)[1].strip().startswith(('"', "'")):
                comment = "  #" + line.split(" #", 1)[1]
            lines[i] = f"{key}: {fmt_value(updates[key])}{comment}"
            done.add(key)
    for k, v in updates.items():
        if k not in done:
            lines.append(f"{k}: {fmt_value(v)}")
    path.write_text("---\n" + "\n".join(lines) + "\n---\n" + text[m.end():], encoding="utf-8")


def lesson_files(store: Path) -> list[Path]:
    files = []
    for d in (lessons_dir(store), unresolved_dir(store)):
        if d.is_dir():
            files += [p for p in sorted(d.glob("*.md")) if not p.name.startswith("_")]
    return files


def all_lessons(store: Path, scope: str = "project") -> list[dict]:
    out = []
    for p in lesson_files(store):
        l = read_lesson(p)
        l["_store"], l["_scope"] = store, scope
        out.append(l)
    return out


def every_lesson(store: Path) -> list[dict]:
    """Bài học của dự án và của kho chung."""
    return [l for st, scope in stores(store) for l in all_lessons(st, scope)]


def confidence(seen: int, fixed_ok: int) -> float:
    # Ước lượng Laplace: chưa có dữ liệu → 0.5; càng nhiều lần thành công càng gần 1.
    return round((fixed_ok + 1) / (seen + 2), 2)


# --------------------------------------------------------------------------- matching


def score(error_text: str, lesson: dict) -> float:
    sig = signature(error_text)
    lsig = str(lesson.get("signature") or "")
    if sig and lsig and sig == lsig:
        return 1.0
    err_tokens = tokens(normalize_line(error_text)) | tokens(sig)
    ref = lsig + " " + " ".join(str(s) for s in (lesson.get("symptoms") or []))
    ref_tokens = tokens(ref)
    if not err_tokens or not ref_tokens:
        return 0.0
    # Tỉ lệ từ của bài học xuất hiện trong lỗi, phạt nhẹ nếu lỗi quá dài.
    hit = len(ref_tokens & err_tokens) / len(ref_tokens)
    sig_hit = len(tokens(lsig) & tokens(sig)) / max(len(tokens(lsig)), 1) if lsig and sig else 0.0
    return round(max(hit * 0.8, sig_hit * 0.95), 2)


# --------------------------------------------------------------------------- commands


def read_input(args) -> str:
    if getattr(args, "file", None):
        return Path(args.file).read_text(encoding="utf-8", errors="replace")
    if getattr(args, "text", None):
        return args.text
    return sys.stdin.read()


def cmd_normalize(args) -> int:
    print(signature(read_input(args)))
    return 0


def find_matches(store: Path, text: str, threshold: float = MATCH_THRESHOLD) -> list[tuple[float, dict]]:
    """Bài học khớp với lỗi, xếp theo độ khớp rồi độ tin cậy."""
    results = []
    for l in every_lesson(store):
        if l.get("status") == "archived":
            continue
        s = score(text, l)
        if s >= threshold:
            results.append((s, l))
    results.sort(key=lambda x: (-x[0], -float(x[1].get("confidence") or 0)))
    return results


def cmd_find(args) -> int:
    store = store_dir(args.store)
    text = read_input(args)
    results = find_matches(store, text, args.threshold)
    print(f"signature: {signature(text)}")
    if not results:
        print("Không có bài học nào khớp. Đây là lỗi mới → gỡ lỗi theo quy trình, rồi tạo bài học bằng lệnh `new`.")
        return 1
    for s, l in results[: args.limit]:
        print(
            f"\n== {l['id']}  (khớp {s:.2f}, tin cậy {float(l.get('confidence') or 0):.2f}, "
            f"gặp {l.get('seen', 0)} lần, sửa được {l.get('fixed_ok', 0)} lần)"
        )
        print(f"   file: {l['_path']}" + ("  [kho chung]" if l.get("_scope") == "global" else "")
              + ("  [CHƯA GIẢI QUYẾT]" if is_unresolved(l) else ""))
        print("   " + l["_body"].strip().replace("\n", "\n   "))
    return 0


TEMPLATE = """---
id: {id}
category: {category}
signature: {signature}
symptoms: {symptoms}
confidence: {confidence}
seen: 1
fixed_ok: 1
last_seen: {today}
source_runs: [{run}]
prevention_status: proposed
---
**Nguyên nhân gốc:** {cause}
**Cách sửa:** {fix}
**Chẩn đoán nhanh:** {diagnose}
**Phòng ngừa:** {prevent}
**Đã thử nhưng không hiệu quả:** {tried}

**Lịch sử:**
"""


UNRESOLVED_TEMPLATE = """---
id: {id}
category: {category}
signature: {signature}
symptoms: {symptoms}
status: unresolved
confidence: {confidence}
seen: 1
fixed_ok: 0
last_seen: {today}
source_runs: [{run}]
---
**Trạng thái:** CHƯA GIẢI QUYẾT. Đừng lặp lại các cách dưới đây; bắt đầu từ "Cần thêm".
**Giả thuyết đã loại trừ:** {ruled_out}
**Đã thử nhưng không hiệu quả:** {tried}
**Cần thêm:** {need}

**Lịch sử:**
"""

_SECTION = re.compile(r"^\*\*(?P<k>[^*]+):\*\*\s*(?P<v>.*)$", re.M)


def _sections(body: str) -> dict:
    return {m.group("k").strip(): m.group("v").strip() for m in _SECTION.finditer(body)}


def _history(body: str) -> str:
    i = body.find("**Lịch sử:**")
    return body[i + len("**Lịch sử:**"):].lstrip("\n") if i >= 0 else ""


def _join(items) -> str:
    items = [x.strip() for x in (items or []) if x and x.strip()]
    return "; ".join(items)


def is_unresolved(lesson: dict) -> bool:
    return str(lesson.get("status") or "") == "unresolved"


DIFF_MAX_CHARS = 2500
_DIFF_SKIP = re.compile(r"(^|/)(package-lock\.json|npm-shrinkwrap\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb?|"
                        r"poetry\.lock|Pipfile\.lock|uv\.lock|Cargo\.lock|go\.sum|composer\.lock|Gemfile\.lock|"
                        r"\.env(\..*)?|.*\.(pem|key|p12|pfx|min\.js|map|svg|png|jpe?g|gif|ico|pdf|zip))$")
_SECRET = [
    (re.compile(r"(?i)((?:api[_-]?key|secret|token|passw(?:or)?d|pwd|auth)[\w-]*[\"']?\s*[:=]\s*)[\"']?[^\s\"',;]{4,}"),
     r"\1<đã-che>"),
    (re.compile(r"\b(AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9_-]{20,}|xox[abpr]-[A-Za-z0-9-]{10,}|"
                r"eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{5,})\b"), "<đã-che>"),
    (re.compile(r"(://[^/\s:@]+:)[^@\s/]+@"), r"\1<đã-che>@"),
]


def redact(text: str) -> str:
    for pat, rep_ in _SECRET:
        text = pat.sub(rep_, text)
    return text


def _git(repo: Path, *args: str) -> str | None:
    try:
        return subprocess.run(["git", "-C", str(repo), *args], capture_output=True, text=True, check=True,
                              timeout=20).stdout
    except (subprocess.CalledProcessError, FileNotFoundError, subprocess.TimeoutExpired, NotADirectoryError):
        return None


def capture_diff(repo: Path, ref: str | None = None) -> str:
    """Tóm tắt bản sửa từ git (so với `ref`, mặc định HEAD) để đưa vào bài học.

    Bỏ thư mục .fix-and-learn, file khóa phụ thuộc, .env, file nhị phân; che chuỗi giống bí mật; cắt ngắn.
    Không phải repo git hoặc không có thay đổi → chuỗi rỗng.
    """
    ref = ref or "HEAD"
    spec = ["--", ".", ":(exclude).fix-and-learn"]
    stat = _git(repo, "diff", "--no-color", "--stat=100", ref, *spec)
    full = _git(repo, "diff", "--no-color", "--no-ext-diff", "-U2", ref, *spec)
    untracked = _git(repo, "ls-files", "--others", "--exclude-standard", *spec) or ""
    if stat is None or full is None or (not stat.strip() and not untracked.strip()):
        return ""
    kept, skipped = [], []
    for chunk in re.split(r"(?m)^(?=diff --git )", full):
        m = re.match(r"diff --git a/(\S+) b/(\S+)", chunk)
        if not m:
            continue
        (skipped if _DIFF_SKIP.search(m.group(2)) else kept).append(chunk.rstrip("\n"))
    body = redact("\n".join(kept))
    if len(body) > DIFF_MAX_CHARS:
        body = body[:DIFF_MAX_CHARS].rsplit("\n", 1)[0] + "\n… (cắt bớt; xem đầy đủ bằng git)"
    notes = []
    if skipped:
        notes.append("bỏ qua nội dung: " + ", ".join(re.match(r"diff --git a/\S+ b/(\S+)", c).group(1) for c in skipped))
    new_files = [f for f in untracked.splitlines() if f.strip()]
    if new_files:
        notes.append("tệp mới chưa track (không có trong diff): " + ", ".join(new_files[:10]))
    head = f"**Bản sửa (git diff so với {ref}):**"
    out = head + "\n```\n" + stat.strip() + "\n```"
    if body.strip():
        out += "\n```diff\n" + body + "\n```"
    if notes:
        out += "\n_" + "; ".join(notes) + "_"
    return out + "\n"


def insert_before_history(path: Path, block: str) -> None:
    text = path.read_text(encoding="utf-8")
    i = text.find("**Lịch sử:**")
    text = text[:i] + block + "\n" + text[i:] if i >= 0 else text.rstrip("\n") + "\n\n" + block
    path.write_text(text, encoding="utf-8")


def slugify(s: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
    return s[:60] or "loi"


def cmd_new(args) -> int:
    store = store_dir(args.store)
    target = store
    if args.global_:
        target = global_store()
        if target is None:
            print("Kho chung đang tắt (FIX_LEARN_GLOBAL=off).", file=sys.stderr)
            return 2
    lid = slugify(args.id)
    for d in (lessons_dir(target), unresolved_dir(target)):
        if (d / f"{lid}.md").exists():
            print(f"Đã có bài học {lid} tại {d / (lid + '.md')}. Dùng `record` để cập nhật, hoặc đặt id khác.",
                  file=sys.stderr)
            return 1
    d = unresolved_dir(target) if args.unresolved else lessons_dir(target)
    d.mkdir(parents=True, exist_ok=True)
    ensure_gitignore(target)
    path = d / f"{lid}.md"
    if args.category not in CATEGORIES:
        print(f"category phải là một trong: {', '.join(CATEGORIES)}", file=sys.stderr)
        return 2
    sig = args.signature
    if sig is None and (args.error_file or args.error):
        sig = signature(Path(args.error_file).read_text(encoding="utf-8", errors="replace") if args.error_file else args.error)
    if args.unresolved:
        if not (args.tried or args.ruled_out):
            print("Bài học chưa giải quyết cần ít nhất --tried hoặc --ruled-out "
                  "(nó tồn tại để lần sau khỏi thử lại).", file=sys.stderr)
            return 2
        path.write_text(
            UNRESOLVED_TEMPLATE.format(
                id=lid, category=args.category, signature=fmt_value(sig or ""),
                symptoms=fmt_value(args.symptom or []), confidence=f"{confidence(1, 0):.2f}",
                today=today(), run=fmt_value(args.run or today()),
                ruled_out=_join(args.ruled_out) or "(chưa có)", tried=_join(args.tried) or "(chưa có)",
                need=args.need or "(chưa rõ)",
            ),
            encoding="utf-8",
        )
        log_event(store, {"event": "new", "id": lid, "signature": sig or "", "unresolved": True,
                          "global": bool(args.global_)})
        print(path)
        return 0
    missing = [f"--{k}" for k in ("cause", "fix", "prevent") if not getattr(args, k)]
    if missing:
        print(f"Thiếu {', '.join(missing)} (hoặc dùng --unresolved nếu chưa sửa được).", file=sys.stderr)
        return 2
    path.write_text(
        TEMPLATE.format(
            id=lid,
            category=args.category,
            signature=fmt_value(sig or ""),
            symptoms=fmt_value(args.symptom or []),
            confidence=f"{confidence(1, 1):.2f}",
            today=today(),
            run=fmt_value(args.run or today()),
            cause=args.cause,
            fix=args.fix,
            diagnose=args.diagnose or "(chưa có)",
            prevent=args.prevent,
            tried=_join(args.tried) or "(không có)",
        ),
        encoding="utf-8",
    )
    diff = "" if args.no_diff else capture_diff(store.parent, args.diff_ref)
    if diff:
        insert_before_history(path, diff)
    log_event(store, {"event": "new", "id": lid, "signature": sig or "", "global": bool(args.global_),
                      "diff": bool(diff)})
    print(path)
    return 0


def find_by_id(store: Path, lid: str) -> dict:
    """Tìm theo id: kho dự án trước, rồi kho chung; cả bài học đã và chưa giải quyết."""
    for st, scope in stores(store):
        for d in (lessons_dir(st), unresolved_dir(st)):
            p = d / f"{lid}.md"
            if p.exists():
                l = read_lesson(p)
                l["_store"], l["_scope"] = st, scope
                return l
    raise SystemExit(f"Không tìm thấy bài học {lid} trong {lessons_dir(store)} (và kho chung)")


def cmd_record(args) -> int:
    store = store_dir(args.store)
    l = find_by_id(store, args.id)
    if is_unresolved(l) and args.result == "success":
        print(f"{args.id} đang là bài học chưa giải quyết. Đã sửa được thì dùng `resolve` "
              "(ghi nguyên nhân, cách sửa, phòng ngừa).", file=sys.stderr)
        return 1
    seen = int(l.get("seen") or 0) + 1
    ok = int(l.get("fixed_ok") or 0) + (1 if args.result == "success" else 0)
    runs = list(l.get("source_runs") or [])
    run = args.run or today()
    if run not in runs:
        runs.append(run)
    upd = {"seen": seen, "fixed_ok": ok, "confidence": confidence(seen, ok), "last_seen": today(), "source_runs": runs}
    set_fields(l["_path"], upd)
    if args.note:
        with l["_path"].open("a", encoding="utf-8") as f:
            f.write(f"- {today()} ({args.result}): {args.note}\n")
    log_event(store, {"event": "record", "id": args.id, "result": args.result})
    print(f"{args.id}: gặp {seen}, sửa được {ok}, tin cậy {upd['confidence']:.2f}")
    if args.result == "success" and seen >= PROMOTE_MIN_SEEN and upd["confidence"] >= PROMOTE_MIN_CONFIDENCE \
            and l.get("prevention_status") != "applied":
        print("→ Đủ ngưỡng nâng thành quy tắc. Chạy: lessons.py promote")
    if args.result == "failure" and upd["confidence"] < 0.4:
        print("→ Bài học này hay sai. Xem lại nguyên nhân/cách nhận diện, hoặc tách thành bài học mới.")
    return 0


def cmd_resolve(args) -> int:
    """Bài học chưa giải quyết → đã giải quyết: điền nguyên nhân/cách sửa, giữ những gì đã thử."""
    store = store_dir(args.store)
    l = find_by_id(store, args.id)
    if not is_unresolved(l):
        print(f"{args.id} không ở trạng thái chưa giải quyết. Dùng `record` để ghi kết quả.", file=sys.stderr)
        return 1
    sec = _sections(l["_body"])
    old = [sec.get("Giả thuyết đã loại trừ", ""), sec.get("Đã thử nhưng không hiệu quả", "")]
    tried = _join([x for x in old + list(args.tried or []) if x and not x.startswith("(")]) or "(không có)"
    seen = int(l.get("seen") or 0) + 1
    ok = int(l.get("fixed_ok") or 0) + 1
    history = _history(l["_body"])
    history += f"- {today()} (resolved): {args.note or 'đã tìm ra nguyên nhân và sửa được'}\n"
    body = (f"**Nguyên nhân gốc:** {args.cause}\n**Cách sửa:** {args.fix}\n"
            f"**Chẩn đoán nhanh:** {args.diagnose or '(chưa có)'}\n**Phòng ngừa:** {args.prevent}\n"
            f"**Đã thử nhưng không hiệu quả:** {tried}\n\n**Lịch sử:**\n{history}")
    text = l["_path"].read_text(encoding="utf-8")
    m = FM.match(text)
    dest = lessons_dir(l["_store"]) / l["_path"].name
    if dest != l["_path"] and dest.exists():
        print(f"Đã có {dest}; đổi id của một trong hai bài học trước.", file=sys.stderr)
        return 1
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(text[: m.end()] + body, encoding="utf-8")
    if dest != l["_path"]:
        l["_path"].unlink()  # rời unresolved/ (không commit) sang lessons/ (commit được)
    l["_path"] = dest
    diff = "" if args.no_diff else capture_diff(store.parent, args.diff_ref)
    if diff:
        insert_before_history(dest, diff)
    runs = list(l.get("source_runs") or [])
    run = args.run or today()
    if run not in runs:
        runs.append(run)
    set_fields(l["_path"], {"status": "active", "seen": seen, "fixed_ok": ok, "confidence": confidence(seen, ok),
                            "last_seen": today(), "source_runs": runs, "prevention_status": "proposed"})
    log_event(store, {"event": "resolve", "id": args.id})
    print(f"{args.id}: đã giải quyết (gặp {seen}, sửa được {ok}, tin cậy {confidence(seen, ok):.2f})")
    return 0


def cmd_promote(args) -> int:
    store = store_dir(args.store)
    promoted = 0
    for l in every_lesson(store):
        rules = l["_store"] / "rules.md"
        seen = int(l.get("seen") or 0)
        conf = float(l.get("confidence") or 0)
        if is_unresolved(l) or l.get("prevention_status") == "applied" \
                or seen < PROMOTE_MIN_SEEN or conf < PROMOTE_MIN_CONFIDENCE:
            continue
        m = re.search(r"\*\*Phòng ngừa:\*\*\s*(.+)", l["_body"])
        prevent = m.group(1).strip() if m else ""
        if not prevent or prevent.startswith("(") or "không phòng được" in prevent.lower():
            continue
        if args.dry_run:
            print(f"[thử] {l['id']}: {prevent}")
            promoted += 1
            continue
        if not rules.exists():
            rules.write_text(
                "# Quy tắc phòng ngừa (tự sinh từ bài học, có thể sửa tay)\n\n"
                "Đọc file này trước khi build/test. Mỗi quy tắc ghi bài học gốc để tra lý do.\n\n",
                encoding="utf-8",
            )
        with rules.open("a", encoding="utf-8") as f:
            f.write(f"- **{l['id']}** ({l.get('category', '')}, {today()}): {prevent}\n")
        set_fields(l["_path"], {"prevention_status": "applied"})
        print(f"Đã nâng {l['id']} thành quy tắc: {prevent}")
        promoted += 1
    if not promoted:
        print("Chưa có bài học nào đủ ngưỡng "
              f"(gặp ≥ {PROMOTE_MIN_SEEN} lần, tin cậy ≥ {PROMOTE_MIN_CONFIDENCE}).")
    return 0


def cmd_list(args) -> int:
    store = store_dir(args.store)
    ls = every_lesson(store)
    if not ls:
        print(f"Kho trống: {lessons_dir(store)}")
        return 0
    for l in sorted(ls, key=lambda x: -float(x.get("confidence") or 0)):
        tail = "CHƯA GIẢI QUYẾT" if is_unresolved(l) else f"phòng ngừa: {l.get('prevention_status', '')}"
        if l["_scope"] == "global":
            tail += "  [chung]"
        print(f"{l['id']:40} {str(l.get('category', '')):10} tin cậy {float(l.get('confidence') or 0):.2f}  "
              f"gặp {l.get('seen', 0):>2}  {tail}")
    return 0


def cmd_stats(args) -> int:
    from collections import Counter
    store = store_dir(args.store)
    log = read_log(store)
    if not log:
        print(f"Chưa có dữ liệu: {store / 'log.jsonl'} (hook ghi log khi lệnh build/test lỗi).")
        return 0
    ev = Counter(r.get("event") for r in log)
    fails = [r for r in log if r.get("event") == "fail"]
    matched = [r for r in fails if r.get("matched")]
    recs = [r for r in log if r.get("event") == "record"]
    ok = sum(1 for r in recs if r.get("result") == "success")
    pct = lambda a, b: f"{100 * a / b:.0f}%" if b else "-"
    print(f"Khoảng thời gian: {log[0].get('ts', '?')} → {log[-1].get('ts', '?')}")
    print(f"Lỗi build/test hook bắt được: {len(fails)}; có bài học khớp: {len(matched)} ({pct(len(matched), len(fails))})")
    print(f"Lỗi được sửa xanh trong cùng phiên: {ev['fixed']}; hook nhắc ghi bài học: {ev['remind']}")
    print(f"Bài học mới: {ev['new']}; dùng lại: {len(recs)} (đúng {ok}, sai {len(recs) - ok}; tỉ lệ đúng {pct(ok, len(recs))})")
    open_ = [l["id"] for l in every_lesson(store) if is_unresolved(l)]
    print(f"Lỗi chưa giải quyết đã lưu: {len(open_)}; sau đó giải quyết được: {ev['resolve']}"
          + (f" (đang mở: {', '.join(open_[:5])})" if open_ else ""))

    known = {str(l.get("signature") or "") for l in every_lesson(store)}
    unmatched = Counter(r.get("signature") or "" for r in fails if not r.get("matched"))
    repeat = [(n, sig) for sig, n in unmatched.most_common() if n >= 2 and sig and sig not in known]
    if repeat:
        print("\nLỗi lặp lại mà chưa có bài học (nên ghi):")
        for n, sig in repeat[: args.top]:
            print(f"  {n:>3}×  {sig}")
    used = Counter(i for r in fails for i in (r.get("matched") or []))
    if used:
        print("\nBài học được gợi ý nhiều nhất:")
        for i, n in used.most_common(args.top):
            print(f"  {n:>3}×  {i}")
    return 0


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--store", help="thư mục kho (mặc định .fix-and-learn ở gốc git)")
    sub = p.add_subparsers(dest="cmd", required=True)

    def add_diff(sp):
        sp.add_argument("--no-diff", action="store_true", help="không đính kèm git diff của bản sửa")
        sp.add_argument("--diff-ref", help="so diff với ref này (mặc định HEAD; vd HEAD~1 nếu đã commit bản sửa)")

    def add_input(sp):
        sp.add_argument("--file", help="file chứa output lỗi")
        sp.add_argument("--text", help="thông báo lỗi (nếu không có thì đọc stdin)")

    sp = sub.add_parser("normalize", help="in signature đã chuẩn hóa")
    add_input(sp)
    sp.set_defaults(fn=cmd_normalize)

    sp = sub.add_parser("find", help="tìm bài học khớp với lỗi")
    add_input(sp)
    sp.add_argument("--limit", type=int, default=5)
    sp.add_argument("--threshold", type=float, default=MATCH_THRESHOLD)
    sp.set_defaults(fn=cmd_find)

    sp = sub.add_parser("new", help="tạo bài học mới")
    sp.add_argument("--id", required=True, help="tên ngắn, vd build-fails-stale-schema")
    sp.add_argument("--category", required=True, help="/".join(CATEGORIES))
    sp.add_argument("--signature", help="signature đã chuẩn hóa (mặc định tính từ --error/--error-file)")
    sp.add_argument("--error", help="thông báo lỗi gốc")
    sp.add_argument("--error-file", help="file chứa output lỗi gốc")
    sp.add_argument("--symptom", action="append", help="triệu chứng (lặp lại được)")
    sp.add_argument("--cause")
    sp.add_argument("--fix")
    sp.add_argument("--diagnose")
    sp.add_argument("--prevent")
    sp.add_argument("--tried", action="append", help="cách đã thử không được (lặp lại được)")
    sp.add_argument("--unresolved", action="store_true",
                    help="chưa sửa được: lưu những gì đã thử/loại trừ để lần sau không làm lại")
    sp.add_argument("--ruled-out", action="append", help="giả thuyết đã loại trừ, kèm bằng chứng (lặp lại được)")
    sp.add_argument("--need", help="thông tin/quyền còn thiếu để sửa tiếp")
    sp.add_argument("--global", dest="global_", action="store_true",
                    help="lưu vào kho chung ~/.fix-and-learn (lỗi do máy/môi trường/công cụ, không do code dự án)")
    add_diff(sp)
    sp.add_argument("--run")
    sp.set_defaults(fn=cmd_new)

    sp = sub.add_parser("resolve", help="chuyển bài học chưa giải quyết thành đã giải quyết")
    sp.add_argument("--id", required=True)
    sp.add_argument("--cause", required=True)
    sp.add_argument("--fix", required=True)
    sp.add_argument("--diagnose")
    sp.add_argument("--prevent", required=True)
    sp.add_argument("--tried", action="append", help="thêm cách đã thử không được (lặp lại được)")
    sp.add_argument("--note")
    add_diff(sp)
    sp.add_argument("--run")
    sp.set_defaults(fn=cmd_resolve)

    sp = sub.add_parser("record", help="ghi kết quả áp dụng một bài học")
    sp.add_argument("--id", required=True)
    sp.add_argument("--result", required=True, choices=["success", "failure"])
    sp.add_argument("--note", help="ghi chú thêm vào cuối bài học")
    sp.add_argument("--run")
    sp.set_defaults(fn=cmd_record)

    sp = sub.add_parser("promote", help="nâng bài học đủ ngưỡng thành quy tắc")
    sp.add_argument("--dry-run", action="store_true")
    sp.set_defaults(fn=cmd_promote)

    sp = sub.add_parser("list", help="liệt kê bài học")
    sp.set_defaults(fn=cmd_list)

    sp = sub.add_parser("stats", help="đo hiệu quả từ log.jsonl")
    sp.add_argument("--top", type=int, default=5)
    sp.set_defaults(fn=cmd_stats)

    args = p.parse_args(argv)
    rc = args.fn(args)
    ensure_gitignore(store_dir(args.store))
    return rc


if __name__ == "__main__":
    sys.exit(main())
