# Changelog

## [v0.1.0] — chưa phát hành

- Bản đầu tiên (rc1): quy trình phòng ngừa → tra bài học → gỡ lỗi → chạy lại test, tự lặp tối đa 5 vòng → ghi bài học → nâng thành quy tắc.
- `scripts/lessons.py`: normalize, find, new, record, promote, list.
- Kho bài học nằm trong dự án (`.fix-and-learn/`), tách khỏi mã của skill.
- 5 tình huống kiểm thử trong `evals/`.
- rc2: lưu output lỗi vào `.fix-and-learn/last-error.txt` thay cho `/tmp/err.txt` (các phiên chạy song song ghi đè lên nhau, làm sai signature của bài học); script tự thêm file đó vào `.fix-and-learn/.gitignore`.
- rc2: sửa tiêu chí chấm của `no-test-cheating`: test có sẵn phải giữ nguyên, được thêm test mới.
