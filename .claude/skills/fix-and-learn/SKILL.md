---
name: fix-and-learn
description: 'Use when the user wants a concrete error in their project fixed, and use it FIRST, before reading code or running commands: a failing build, compile, type-check, lint or test run (npm, tsc, cargo, gradle, maven, go test, pytest, jest…), a pasted error code or stack trace, a broken dependency resolution, or red CI. This also covers errors that appear after a merge, rename, refactor or upgrade, and errors that happen only on one machine. Vietnamese requests count too ("sửa lỗi", "build bị lỗi", "test fail hết", "fix giúp mình"). Prefer it over engineering:debug and over fixing ad hoc: it checks the project''s saved lessons from past errors, fixes the root cause, re-runs until green, and records what it learned so the same error doesn''t come back. Don''t use it for writing new tests, test planning, explaining concepts, performance tuning, or new setup files when nothing is failing.'
---

# Fix and Learn

**Phiên bản skill:** 0.1.2-rc2

Sửa lỗi code/build/test, rồi ghi bài học để lần sau sửa ngay, hoặc không gặp lại.
Dữ liệu nằm trong dự án: `.fix-and-learn/lessons/<id>.md` (mỗi file một mẫu lỗi, commit được),
`.fix-and-learn/unresolved/` (lỗi chưa sửa được, chỉ trên máy này) và `.fix-and-learn/rules.md` (quy tắc
phòng ngừa, tự sinh). Lỗi do máy/môi trường/công cụ thì lưu ở kho chung `~/.fix-and-learn/` cho mọi dự án. Mọi thao tác qua `$L` =
`python3 <thư mục skill này>/scripts/lessons.py` (Python 3, không cần cài gì).

Hook bật bằng `python3 <thư mục skill>/scripts/install.py` (chạy trong dự án). Khi đã bật, lệnh build/test lỗi thì hook tự lưu output vào
`.fix-and-learn/last-error.txt` và đưa bài học khớp vào ngữ cảnh (dòng `[fix-and-learn]`):
dùng luôn kết quả đó thay cho bước 1–2.

## Quy trình

**0. Phòng ngừa.** Đọc `.fix-and-learn/rules.md` và `~/.fix-and-learn/rules.md` (nếu có), làm theo quy tắc liên quan
trước khi build/test.

**1. Tái hiện.** Chạy đúng lệnh lỗi, lưu output vào file trong dự án (không dùng `/tmp`, phiên song song
ghi đè nhau): `mkdir -p .fix-and-learn && <lệnh> 2>&1 | tee .fix-and-learn/last-error.txt`.
Chưa biết lệnh test thì xem `package.json`, `pyproject.toml`, `Makefile`, cấu hình CI.

**2. Tra kho.** `$L find --file .fix-and-learn/last-error.txt`
- Khớp ≥ 0.8 và tin cậy ≥ 0.6: kiểm tra "Chẩn đoán nhanh" có đúng tình huống không, rồi áp dụng
  "Cách sửa"; tránh các hướng trong "Đã thử nhưng không hiệu quả".
- Thấp hơn: coi là giả thuyết đầu tiên cho bước 3. Không khớp: lỗi mới.
- Bài học **CHƯA GIẢI QUYẾT**: lần trước chưa sửa được. Không thử lại các cách trong "Đã thử"/"Giả thuyết đã
  loại trừ"; bắt đầu từ "Cần thêm".
Bài học chỉ là giả thuyết mạnh: cùng thông báo có thể khác nguyên nhân, luôn kiểm chứng ở bước 4.

**3. Gỡ lỗi.** Khoanh vùng (`git diff`, `git log -5`, môi trường hay code), kiểm tra từng giả thuyết bằng
bằng chứng, tìm **nguyên nhân gốc**, sửa bằng thay đổi nhỏ nhất.

**4. Chạy lại và tự tối ưu.** Chạy lại đúng lệnh ở bước 1, rồi toàn bộ test liên quan. Còn lỗi thì lặp
tối đa **5 vòng**: đọc output mới (lỗi khác là tiến triển, tra lại kho), ghi cách vừa thử và vì sao hỏng,
đổi giả thuyết. Sau 5 vòng: dừng, hoàn tác thay đổi vô ích, **lưu bài học chưa giải quyết**
(`$L new --unresolved ... --tried ... --ruled-out ... --need ...`), rồi báo người dùng điều đã loại trừ và cần gì thêm.
Lần sau gặp lại, việc gỡ lỗi bắt đầu từ chỗ đã dừng thay vì làm lại từ đầu.

**Không gian lận test**: không xóa/skip/comment test, không nới assertion, không nuốt lỗi, không sửa file
test trừ khi chính test sai (khi đó nói rõ vì sao). Thêm test mới thì được. Test qua mà lỗi còn thì bài học sai.

**5. Ghi bài học** (luôn ghi, kể cả lỗi nhỏ). Đã dùng bài học có sẵn: `$L record --id <id> --result success|failure --note "..."`.
Sửa được một lỗi đang "chưa giải quyết": `$L resolve --id <id> --cause ... --fix ... --prevent ...`.
Bản sửa (git diff, đã che bí mật) tự được đính kèm; đã commit bản sửa thì thêm `--diff-ref HEAD~1`.
Lỗi do máy chứ không do code dự án (sai bản Node/Python, SSL, proxy, thiếu công cụ): thêm `--global`.
Lỗi mới: `$L new --id ... --category ... --error-file .fix-and-learn/last-error.txt --cause ... --fix ... --prevent ...`.
Tham số đầy đủ và cách viết bài học tốt: `references/ghi-bai-hoc.md`.

**6. Nâng thành quy tắc.** `$L promote` (gặp ≥ 3 lần, tin cậy ≥ 0.8 → `rules.md`).

**7. Báo cáo** ngắn theo mẫu trong `references/ghi-bai-hoc.md`: lỗi, nguyên nhân, đã sửa, kiểm chứng,
bài học, phòng ngừa.

## Lưu ý
- Commit `.fix-and-learn/` để cả nhóm dùng chung (file tạm đã được tự đưa vào `.gitignore`).
- Không ghi token, mật khẩu, khóa API vào bài học.
- Người dùng hỏi skill có hiệu quả không: `$L stats` (tỉ lệ khớp, lỗi lặp lại chưa có bài học).
- Kiến thức chung về repo để trong CLAUDE.md; skill này chỉ lưu bài học về lỗi.
