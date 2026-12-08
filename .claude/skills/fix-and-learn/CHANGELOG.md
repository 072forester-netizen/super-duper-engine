# Changelog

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
