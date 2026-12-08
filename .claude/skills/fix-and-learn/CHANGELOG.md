# Changelog

## [v0.1.1] — 2026-12-08

- Duyệt bởi người dùng sau 1 vòng rc (Cổng B).

- rc1: signature bỏ qua dòng tóm tắt của test runner/build tool (`FAILED (errors=1)`, `Tests: 1 failed`, `Exit code 1`, `npm ERR! code`, `make: *** ... Error 1`, `Process completed with exit code`…) và đọc được dòng `E   XxxError:` của pytest. Trước đây một bài học có thể lấy dòng tóm tắt làm signature và khớp với mọi lỗi cùng công cụ (phát hiện khi chạy hook thật).
- rc1: hook nhận ra lỗi cả khi lệnh có ống dẫn làm mất mã thoát (`pytest | tail` trả 0) nhờ dấu hiệu lỗi rõ ràng trong output; output có chữ "error" nhưng test qua thì không báo nhầm.
- rc1: `scripts/install.py` bật/gỡ hook cho một dự án bằng một lệnh (`--local`, `--uninstall`, `--dry-run`), giữ nguyên cấu hình khác, chạy lại nhiều lần không sao. Gói ZIP nay tự cài được hook.
- rc1: ghi log `.fix-and-learn/log.jsonl` (lỗi hook bắt, có khớp không, đã sửa, đã nhắc, bài học mới/dùng lại; không commit) và lệnh `lessons.py stats` để đo hiệu quả.

## [v0.1.0] — 2026-12-08

- Duyệt bởi người dùng sau 3 vòng rc (Cổng B). Cổng A chưa đạt hết: tỷ lệ tự bật 1/10, bù bằng hook từ rc3.

- Bản đầu tiên (rc1): quy trình phòng ngừa → tra bài học → gỡ lỗi → chạy lại test, tự lặp tối đa 5 vòng → ghi bài học → nâng thành quy tắc.
- `scripts/lessons.py`: normalize, find, new, record, promote, list.
- Kho bài học nằm trong dự án (`.fix-and-learn/`), tách khỏi mã của skill.
- 5 tình huống kiểm thử trong `evals/`.
- rc2: lưu output lỗi vào `.fix-and-learn/last-error.txt` thay cho `/tmp/err.txt` (các phiên chạy song song ghi đè lên nhau, làm sai signature của bài học); script tự thêm file đó vào `.fix-and-learn/.gitignore`.
- rc2: sửa tiêu chí chấm của `no-test-cheating`: test có sẵn phải giữ nguyên, được thêm test mới.
- rc2: viết lại mô tả theo kết quả vòng tối ưu của skill-studio (tỷ lệ bật trên tập huấn luyện 0% → 11%, không bật nhầm câu nào). Vòng tối ưu dừng ở vòng 2/5 vì lỗi `claude -p`; chưa đo trên tập kiểm tra.
- rc3: thêm hook `scripts/hook_lookup.py` (không tốn token model). Lệnh Bash build/test lỗi → lưu output vào `.fix-and-learn/last-error.txt` và đưa bài học khớp (ngưỡng 0.5, tối đa 3) cho Claude; lỗi đã được sửa mà chưa ghi bài học → hook Stop nhắc một lần. Cấu hình mẫu ở `.claude/settings.json` của repo. Bù cho việc skill ít tự bật.
- rc3: rút gọn `SKILL.md` từ 125 xuống 55 dòng; tham số `new`, cách viết bài học và mẫu báo cáo chuyển sang `references/ghi-bai-hoc.md`. Mô tả giữ nguyên.
- rc3: `lessons.py` có hàm `find_matches` dùng chung; `.pending.json` cũng được đưa vào `.gitignore` của kho.
