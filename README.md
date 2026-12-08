# super-duper-engine

Skill **fix-and-learn** cho Claude Code: sửa lỗi code/build/test, rồi học từ mỗi lỗi để lần sau
sửa nhanh hơn và không gặp lại. Kế hoạch đầy đủ: [PLAN.md](PLAN.md).

## Cài đặt

Bản phát hành mới nhất: **v0.1.1** — `releases/fix-and-learn-v0.1.1.zip` (giải nén vào `~/.claude/skills/` hoặc `.claude/skills/` của dự án).


- Dùng trong repo này: skill đã nằm ở `.claude/skills/fix-and-learn/`, Claude Code tự nhận.
- Dùng cho mọi dự án: chép thư mục `.claude/skills/fix-and-learn/` vào `~/.claude/skills/`.

Cần Python 3.9 trở lên, không cần cài thêm gì.

### Hook tự tra bài học (nên bật)

Skill không phải lúc nào cũng tự bật. Hook bù cho việc đó mà không tốn token model:

- Lệnh Bash build/test lỗi (npm/pnpm/yarn test|build, tsc, pytest, unittest, jest, vitest, cargo,
  go test/build, gradle, mvn, make, …) → hook lưu output vào `.fix-and-learn/last-error.txt` và
  đưa bài học khớp cho Claude xem ngay.
- Lỗi đó đã được sửa (lệnh build/test chạy lại xanh) mà chưa ghi bài học → khi Claude định dừng,
  hook nhắc ghi bài học, chỉ một lần.

Repo này đã bật sẵn trong `.claude/settings.json`. Bật cho dự án khác (chạy trong thư mục dự án):

```bash
python3 ~/.claude/skills/fix-and-learn/scripts/install.py            # ghi .claude/settings.json (commit được)
python3 ~/.claude/skills/fix-and-learn/scripts/install.py --local    # chỉ máy này
python3 ~/.claude/skills/fix-and-learn/scripts/install.py --uninstall
```

Script giữ nguyên các cấu hình khác và chạy lại nhiều lần cũng không sao. Xem hoặc tắt hook bằng `/hooks`.

### Đo hiệu quả

Hook ghi log vào `.fix-and-learn/log.jsonl` (không commit). Xem tổng hợp:

```bash
python3 ~/.claude/skills/fix-and-learn/scripts/lessons.py stats
```

Gồm: số lỗi build/test, bao nhiêu % có bài học khớp, tỉ lệ bài học đúng, và các lỗi lặp lại mà chưa có bài học.

## Cách hoạt động

1. Trước khi build/test: làm theo quy tắc phòng ngừa trong `.fix-and-learn/rules.md` (nếu có).
2. Gặp lỗi: tra kho bài học `.fix-and-learn/lessons/` bằng thông báo lỗi đã chuẩn hóa.
3. Sửa (theo bài học cũ, hoặc gỡ lỗi từ đầu nếu là lỗi mới), chạy lại test, tự lặp tối đa 5 vòng.
4. Test qua: ghi bài học mới hoặc cập nhật độ tin cậy của bài học cũ. Sau 5 vòng vẫn lỗi: lưu bài học
   "chưa giải quyết" (đã thử gì, loại trừ gì, cần gì) để lần sau tiếp tục từ chỗ đã dừng.
5. Bài học gặp ≥ 3 lần và tin cậy ≥ 0.8: tự thành quy tắc phòng ngừa.

Nên commit thư mục `.fix-and-learn/` của mỗi dự án để cả nhóm dùng chung bài học (lỗi chưa giải quyết
ở `unresolved/` và các file tạm tự được đưa vào `.gitignore`). Lỗi do máy/môi trường được lưu ở kho chung
`~/.fix-and-learn/`, dùng cho mọi dự án. Mỗi bài học tự kèm bản sửa từ git diff (đã che bí mật).

## Phát triển

```bash
python3 -m unittest discover -s tests          # unit test cho lessons.py, hook_lookup.py, install.py
```

Bộ kiểm thử hành vi của skill nằm ở `.claude/skills/fix-and-learn/evals/` (5 tình huống, định dạng
skill-studio / `claude plugin eval`).
