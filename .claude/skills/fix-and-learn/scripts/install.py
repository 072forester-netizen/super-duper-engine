#!/usr/bin/env python3
"""Bật (hoặc gỡ) hook của fix-and-learn cho một dự án. Chỉ dùng thư viện chuẩn.

  python3 install.py                 # cài vào .claude/settings.json của dự án (gốc git hiện tại)
  python3 install.py --local         # cài vào .claude/settings.local.json (chỉ máy này, không commit)
  python3 install.py --project DIR   # chọn dự án khác
  python3 install.py --uninstall     # gỡ hook của fix-and-learn, giữ nguyên mọi cấu hình khác
  python3 install.py --dry-run       # chỉ in kết quả, không ghi

Chạy lại bao nhiêu lần cũng được: hook cũ của fix-and-learn được thay, hook khác không bị đụng.
"""
from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

HOOK = Path(__file__).resolve().parent / "hook_lookup.py"
MARK = "hook_lookup.py"
EVENTS = {"PostToolUse": ("Bash", "tool"), "PostToolUseFailure": ("Bash", "tool"), "Stop": (None, "stop")}


def git_root(start: Path) -> Path:
    try:
        out = subprocess.run(["git", "rev-parse", "--show-toplevel"], cwd=start,
                             capture_output=True, text=True, check=True).stdout.strip()
        return Path(out)
    except (subprocess.CalledProcessError, FileNotFoundError):
        return start


def hook_path(project: Path) -> str:
    """Đường dẫn script trong lệnh hook: tương đối theo dự án / thư mục nhà nếu được, để commit được."""
    for var, base in (("CLAUDE_PROJECT_DIR", project.resolve()), ("HOME", Path.home().resolve())):
        try:
            return f"${var}/{HOOK.relative_to(base).as_posix()}"
        except ValueError:
            continue
    return HOOK.as_posix()


def command(project: Path, mode: str) -> str:
    py = "python" if os.name == "nt" else "python3"
    return f'{py} "{hook_path(project)}" {mode}'


def strip_ours(hooks: dict) -> dict:
    out = {}
    for event, groups in hooks.items():
        if not isinstance(groups, list):
            out[event] = groups
            continue
        kept = []
        for g in groups:
            if isinstance(g, dict) and isinstance(g.get("hooks"), list):
                hs = [h for h in g["hooks"] if not (isinstance(h, dict) and MARK in str(h.get("command", "")))]
                if not hs:
                    continue
                g = {**g, "hooks": hs}
            kept.append(g)
        if kept:
            out[event] = kept
    return out


def apply(settings: dict, project: Path, uninstall: bool) -> dict:
    hooks = strip_ours(settings.get("hooks") or {})
    if not uninstall:
        for event, (matcher, mode) in EVENTS.items():
            group = {"hooks": [{"type": "command", "command": command(project, mode), "timeout": 15}]}
            if matcher:
                group = {"matcher": matcher, **group}
            hooks.setdefault(event, []).append(group)
    new = dict(settings)
    if hooks:
        new["hooks"] = hooks
    else:
        new.pop("hooks", None)
    return new


def ensure_ignored(project: Path, rel: str) -> bool:
    gi = project / ".gitignore"
    lines = gi.read_text(encoding="utf-8").splitlines() if gi.exists() else []
    if rel in lines:
        return False
    gi.write_text("\n".join(lines + [rel]) + "\n", encoding="utf-8")
    return True


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--project", help="thư mục dự án (mặc định: gốc git của thư mục hiện tại)")
    ap.add_argument("--local", action="store_true", help="ghi vào .claude/settings.local.json")
    ap.add_argument("--uninstall", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args(argv)

    project = git_root(Path(a.project).resolve() if a.project else Path.cwd())
    name = "settings.local.json" if a.local else "settings.json"
    target = project / ".claude" / name
    try:
        settings = json.loads(target.read_text(encoding="utf-8")) if target.exists() else {}
    except ValueError as e:
        print(f"{target} không phải JSON hợp lệ ({e}). Sửa file đó trước; không ghi gì.", file=sys.stderr)
        return 2
    if not isinstance(settings, dict):
        print(f"{target} phải là một object JSON. Không ghi gì.", file=sys.stderr)
        return 2

    new = apply(settings, project, a.uninstall)
    text = json.dumps(new, ensure_ascii=False, indent=2) + "\n"
    if a.dry_run:
        print(text, end="")
        return 0
    if new == settings and target.exists():
        print(f"Không có gì thay đổi: {target}")
        return 0
    target.parent.mkdir(parents=True, exist_ok=True)
    tmp = target.with_suffix(".json.tmp")
    tmp.write_text(text, encoding="utf-8")
    tmp.replace(target)
    print(("Đã gỡ" if a.uninstall else "Đã cài") + f" hook fix-and-learn: {target}")
    if a.local and not a.uninstall and ensure_ignored(project, ".claude/settings.local.json"):
        print("Đã thêm .claude/settings.local.json vào .gitignore")
    if not a.uninstall:
        print("Hook có hiệu lực ở phiên mới (hoặc mở /hooks trong phiên đang chạy để nạp lại).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
