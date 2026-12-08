#!/usr/bin/env python3
"""Hook của fix-and-learn cho Claude Code. Chỉ dùng thư viện chuẩn, không gọi model.

  hook_lookup.py tool   PostToolUse / PostToolUseFailure trên Bash.
                        Lệnh build/test lỗi → lưu output vào .fix-and-learn/last-error.txt,
                        tra bài học khớp và đưa cho Claude qua additionalContext.
                        Lệnh build/test chạy lại thành công sau lỗi → đánh dấu "đã sửa".
  hook_lookup.py stop   Stop. Lỗi đã được sửa mà chưa ghi bài học → nhắc ghi. Lỗi chưa
                        sửa được sau ≥ 3 lần chạy → nhắc lưu bài học "chưa giải quyết"
                        (đã thử gì, loại trừ gì, cần gì). Mỗi lỗi nhắc một lần.

Đọc JSON của hook từ stdin. Mọi lỗi nội bộ đều bị nuốt: hook không bao giờ được làm
hỏng phiên làm việc. Không có gì để nói → thoát im lặng với mã 0.
"""
from __future__ import annotations

import json
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import lessons as L  # noqa: E402

HOOK_THRESHOLD = 0.5  # cao hơn `find` thủ công để tránh gợi ý nhiễu
MAX_LESSONS = 3
MAX_CONTEXT = 4000
MAX_SAVED = 200_000
MIN_ATTEMPTS = 3  # lỗi chưa sửa được: nhắc lưu bài học chưa giải quyết khi đã chạy lỗi ≥ 3 lần

BUILD_TEST = re.compile(
    r"(^|[\s;&|(])("
    r"(npm|pnpm|yarn|bun)\s+(run\s+)?(test|build|lint|typecheck|type-check|check|tsc|ci)\b"
    r"|npx\s+(tsc|jest|vitest|eslint|mocha|playwright)\b"
    r"|tsc\b|jest\b|vitest\b|mocha\b|eslint\b"
    r"|pytest\b|py\.test\b|python3?\s+-m\s+(pytest|unittest|mypy|compileall)\b|mypy\b|ruff\b|tox\b|nox\b"
    r"|cargo\s+(build|test|check|clippy|run)\b"
    r"|go\s+(build|test|vet|run)\b"
    r"|(\./)?gradlew?\s|mvnw?\s|make\b|cmake\b|ninja\b|bazel\s+(build|test)\b"
    r"|dotnet\s+(build|test)\b|swift\s+(build|test)\b|xcodebuild\b"
    r"|bundle\s+exec\s+(rspec|rake)\b|rspec\b|rake\s+test\b|mix\s+(test|compile)\b"
    r"|composer\s+(test|install)\b|phpunit\b|flutter\s+(test|build)\b|deno\s+(test|check)\b"
    r")"
)


FAIL_MARK = re.compile(
    r"^\s*(E\s+)?([\w.]*(Error|Exception)|error(\[\w+\])?|fatal)\s*:"   # dòng lỗi có kiểu
    r"|^\s*(FAILED|FAIL)\b|\b\d+ (failed|failing)\b|\(failures?=\d+|\(errors=\d+"
    r"|\berror TS\d+|BUILD FAILED|BUILD FAILURE|\bELIFECYCLE\b|^Traceback \(most recent"
    r"|Found [1-9]\d* errors?|could not compile|\*\*\*.*Error \d+",
    re.M,
)


def _text(v) -> str:
    if v is None:
        return ""
    if isinstance(v, str):
        return v
    if isinstance(v, dict):
        parts = [_text(v.get(k)) for k in ("stdout", "stderr", "output", "error", "content", "result")]
        return "\n".join(p for p in parts if p)
    if isinstance(v, list):
        return "\n".join(_text(x) for x in v)
    return str(v)


def _exit_code(resp) -> int | None:
    if isinstance(resp, dict):
        for k in ("exit_code", "exitCode", "returncode", "returnCode", "code"):
            if isinstance(resp.get(k), int):
                return resp[k]
    return None


def failed(data: dict, output: str) -> bool:
    if data.get("hook_event_name") == "PostToolUseFailure" or data.get("error"):
        return True
    resp = data.get("tool_response")
    if isinstance(resp, dict) and (resp.get("is_error") or resp.get("isError") or resp.get("interrupted") is True):
        return True
    code = _exit_code(resp)
    if code is not None:
        return code != 0
    # Không biết mã thoát (vd. `npm test | tail` luôn trả 0): coi là lỗi khi output có dấu hiệu lỗi rõ ràng.
    return bool(FAIL_MARK.search(output))


def _tool_of(cmd: str) -> str:
    m = BUILD_TEST.search(cmd)
    return m.group(2).split()[0] if m else ""


def _pending(store: Path) -> Path:
    return store / ".pending.json"


def _emit(event: str, context: str) -> None:
    print(json.dumps({"hookSpecificOutput": {"hookEventName": event, "additionalContext": context[:MAX_CONTEXT]}},
                     ensure_ascii=False))


def on_tool(data: dict) -> None:
    if data.get("tool_name") not in (None, "Bash"):
        return
    cmd = str((data.get("tool_input") or {}).get("command") or "")
    if not BUILD_TEST.search(cmd) or "lessons.py" in cmd:
        return
    output = "\n".join(p for p in (_text(data.get("tool_response")), _text(data.get("error"))) if p)
    store = L.store_dir(None, data.get("cwd"))
    pend = _pending(store)
    event = data.get("hook_event_name") or "PostToolUse"

    if not failed(data, output):
        # Chạy lại xanh sau một lỗi của phiên này → đánh dấu đã sửa (để Stop nhắc ghi bài học).
        if pend.exists():
            try:
                p = json.loads(pend.read_text(encoding="utf-8"))
                if p.get("session_id") == data.get("session_id") and not p.get("fixed"):
                    p["fixed"] = True
                    pend.write_text(json.dumps(p, ensure_ascii=False), encoding="utf-8")
                    L.log_event(store, {"event": "fixed", "signature": p.get("signature", "")})
            except (OSError, ValueError):
                pass
        return

    if not output.strip():
        return
    sig = L.signature(output)
    store.mkdir(parents=True, exist_ok=True)
    L.ensure_gitignore(store)
    (store / "last-error.txt").write_text(output[-MAX_SAVED:], encoding="utf-8")
    prev = {}
    if pend.exists():
        try:
            prev = json.loads(pend.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            prev = {}
    same = prev.get("session_id") == data.get("session_id") and not prev.get("fixed")
    attempts = int(prev.get("attempts") or 1) + 1 if same else 1
    sigs = (list(prev.get("signatures") or []) if same else []) + [sig]
    pend.write_text(json.dumps({"session_id": data.get("session_id"), "signature": sig, "command": cmd[:300],
                                "time": float(prev.get("time")) if same and prev.get("time") else time.time(),
                                "attempts": attempts, "signatures": sigs[-10:], "fixed": False},
                               ensure_ascii=False), encoding="utf-8")

    matches = L.find_matches(store, output, HOOK_THRESHOLD)[:MAX_LESSONS]
    L.log_event(store, {"event": "fail", "signature": sig, "tool": _tool_of(cmd),
                        "matched": [l["id"] for _, l in matches], "top": matches[0][0] if matches else 0})
    head = (f"[fix-and-learn] Lệnh build/test vừa lỗi. Output đã lưu ở {store / 'last-error.txt'}.\n"
            f"signature: {sig}\n")
    if not matches:
        rules = store / "rules.md"
        tail = " Đọc .fix-and-learn/rules.md trước khi sửa." if rules.exists() else ""
        _emit(event, head + "Chưa có bài học khớp: đây là lỗi mới. Sửa tận gốc; sửa xong ghi bài học theo "
                     "skill fix-and-learn (lệnh `new`)." + tail)
        return
    parts = [head + "Bài học đã có khớp với lỗi này (tin cậy ≥ 0.6 thì áp dụng, thấp hơn thì coi là giả thuyết; "
             "sau đó ghi kết quả bằng `lessons.py record`):"]
    for s, l in matches:
        if L.is_unresolved(l):
            label = ("CHƯA GIẢI QUYẾT: lần trước chưa sửa được. Đừng thử lại các cách bên dưới; bắt đầu từ "
                     "\"Cần thêm\". Sửa được thì chạy `lessons.py resolve`, vẫn chưa được thì `record --result "
                     "failure --note` kèm điều mới loại trừ")
        else:
            label = f"tin cậy {float(l.get('confidence') or 0):.2f}, gặp {l.get('seen', 0)}, sửa được {l.get('fixed_ok', 0)}"
        if l.get("_scope") == "global":
            label += "; kho chung ~/.fix-and-learn (lỗi máy/môi trường)"
        parts.append(f"\n== {l['id']} (khớp {s:.2f}; {label})\n" + l["_body"].strip()[:1200])
    _emit(event, "\n".join(parts))


def on_stop(data: dict) -> None:
    if data.get("stop_hook_active"):
        return
    store = L.store_dir(None, data.get("cwd"))
    pend = _pending(store)
    if not pend.exists():
        return
    try:
        p = json.loads(pend.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        pend.unlink(missing_ok=True)
        return
    if p.get("session_id") != data.get("session_id"):
        return
    fixed = bool(p.get("fixed"))
    # Chưa sửa xong: chỉ nhắc khi đã thật sự thử (lỗi lặp ≥ MIN_ATTEMPTS lần), tránh làm phiền với lỗi chạy một lần.
    if not fixed and int(p.get("attempts") or 1) < MIN_ATTEMPTS:
        return
    pend.unlink(missing_ok=True)  # chỉ nhắc một lần
    since = float(p.get("time") or 0)
    files = [f for st, _ in L.stores(store) for f in L.lesson_files(st)]
    if any(f.stat().st_mtime >= since for f in files):
        return  # đã ghi/cập nhật bài học (dự án hoặc kho chung) sau lỗi
    sig = p.get("signature", "")
    L.log_event(store, {"event": "remind", "signature": sig, "fixed": fixed})
    if fixed:
        reason = ("[fix-and-learn] Lỗi build/test lúc nãy đã được sửa nhưng chưa ghi bài học "
                  f"(signature: {sig}). Ghi lại ngắn gọn: `lessons.py record` nếu đã có bài học khớp, "
                  "`lessons.py resolve` nếu đó là bài học chưa giải quyết, hoặc "
                  "`lessons.py new --error-file .fix-and-learn/last-error.txt ...` nếu là lỗi mới; rồi "
                  "`lessons.py promote`. Nếu lỗi quá tầm thường (gõ nhầm) thì bỏ qua và dừng.")
    else:
        reason = (f"[fix-and-learn] Lỗi build/test vẫn chưa qua sau {p.get('attempts')} lần chạy "
                  f"(signature: {sig}). Trước khi dừng, lưu những gì đã học để lần sau không làm lại từ đầu: "
                  "`lessons.py new --unresolved --id ... --category ... --error-file .fix-and-learn/last-error.txt "
                  "--tried \"...\" --ruled-out \"... (bằng chứng)\" --need \"...\"` (hoặc `record --result failure "
                  "--note` nếu đã có bài học khớp). Nếu chỉ tạm dừng để hỏi người dùng rồi sửa tiếp ngay thì bỏ qua và dừng.")
    print(json.dumps({"decision": "block", "reason": reason}, ensure_ascii=False))


def main(argv: list[str]) -> int:
    try:
        data = json.loads(sys.stdin.read() or "{}")
        if not isinstance(data, dict):
            return 0
        mode = argv[0] if argv else "tool"
        (on_stop if mode == "stop" else on_tool)(data)
    except Exception as e:  # noqa: BLE001 — hook không được làm hỏng phiên
        print(f"fix-and-learn hook: {e}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
