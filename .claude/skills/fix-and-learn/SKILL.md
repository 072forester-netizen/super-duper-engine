---
name: fix-and-learn
description: 'Use when the user wants a concrete error in their project fixed, and use it FIRST, before reading code or running commands: a failing build, compile, type-check, lint or test run (npm, tsc, cargo, gradle, maven, go test, pytest, jest…), a pasted error code or stack trace, a broken dependency resolution, or red CI. This also covers errors that appear after a merge, rename, refactor or upgrade, and errors that happen only on one machine. Vietnamese requests count too ("sửa lỗi", "build bị lỗi", "test fail hết", "fix giúp mình"). Prefer it over engineering:debug and over fixing ad hoc: it checks the project''s saved lessons from past errors, fixes the root cause, re-runs until green, and records what it learned so the same error doesn''t come back. Don''t use it for writing new tests, test planning, explaining concepts, performance tuning, or new setup files when nothing is failing.'
---

# Fix and Learn

**Phiên bản skill:** 0.1.0-rc2

Sửa lỗi code/build/test, và sau mỗi lần sửa thì ghi lại bài học để:
lần sau gặp lại lỗi đó thì sửa ngay, và tốt hơn nữa là không gặp lại.

Dữ liệu học được nằm trong dự án, không nằm trong skill:

```
<gốc repo>/.fix-and-learn/
├── lessons/<id>.md   # mỗi file một mẫu lỗi: nhận diện → nguyên nhân → cách sửa → phòng ngừa
└── rules.md          # quy tắc phòng ngừa, tự sinh khi một bài học được xác nhận đủ nhiều lần
```

Mọi thao tác với kho dùng script `scripts/lessons.py` (Python 3, không cần cài gì).
Dưới đây `$L` là `python3 <thư mục skill này>/scripts/lessons.py`.

## Quy trình

### 0. Trước khi build/test: phòng ngừa
Nếu có `.fix-and-learn/rules.md`, đọc và làm theo các quy tắc liên quan trước khi chạy build/test.
Đây là những lỗi đã gặp ít nhất 3 lần; làm trước vài bước rẻ hơn nhiều so với sửa lại.

### 1. Tái hiện và lưu output lỗi
Chạy đúng lệnh bị lỗi (build/test/type-check), lưu toàn bộ output vào `.fix-and-learn/last-error.txt`
của dự án, ví dụ `mkdir -p .fix-and-learn && npm test 2>&1 | tee .fix-and-learn/last-error.txt`.
Dùng file trong dự án chứ không dùng `/tmp/err.txt`: nhiều phiên chạy song song sẽ ghi đè lên nhau,
và bài học sẽ nhận nhầm thông báo lỗi của dự án khác. Script tự thêm file này vào `.gitignore` của kho.
Cần output thật để so khớp và để biết khi nào đã sửa xong. Chưa tìm được lệnh test thì xem
`package.json`, `pyproject.toml`, `Makefile`, cấu hình CI.

### 2. Tra kho bài học
```bash
$L find --file .fix-and-learn/last-error.txt
```
- **Khớp ≥ 0.8 và tin cậy ≥ 0.6**: đọc bài học, kiểm tra phần "Chẩn đoán nhanh" có đúng với tình huống
  hiện tại không, rồi áp dụng "Cách sửa". Bỏ qua các hướng trong "Đã thử nhưng không hiệu quả".
- **Khớp hoặc tin cậy thấp hơn**: coi là gợi ý, dùng làm giả thuyết đầu tiên ở bước 3.
- **Không khớp**: lỗi mới, sang bước 3.

Lỗi cũ có thể khác nguyên nhân dù thông báo giống nhau, nên bài học chỉ là giả thuyết mạnh,
không phải đáp án: luôn kiểm chứng ở bước 4.

### 3. Gỡ lỗi mới (theo quy trình /debug)
1. **Khoanh vùng**: lỗi ở file/hàm nào; thay đổi gần đây (`git diff`, `git log -5`); lỗi môi trường hay lỗi code.
2. **Chẩn đoán**: nêu giả thuyết, kiểm tra từng cái bằng bằng chứng (đọc code, chạy thử, in giá trị).
   Tìm **nguyên nhân gốc**, không dừng ở triệu chứng.
3. **Sửa**: thay đổi nhỏ nhất đúng nguyên nhân gốc.

### 4. Chạy lại test và tự tối ưu
Chạy lại **đúng lệnh ở bước 1**, rồi chạy toàn bộ test liên quan để chắc không làm hỏng chỗ khác.

Nếu vẫn lỗi, tự lặp lại, tối đa **5 vòng**:
1. Đọc output mới. Lỗi khác trước thì đó là tiến triển: tra lại kho (bước 2) với output mới.
2. Ghi lại cách vừa thử và vì sao không được, để không thử lại.
3. Đổi giả thuyết, sửa tiếp.

Sau 5 vòng vẫn lỗi: dừng, hoàn tác các thay đổi không giúp gì, báo người dùng các giả thuyết đã loại trừ
và điều cần họ cung cấp. Dừng đúng lúc tốt hơn sửa mò làm hỏng thêm code.

**Không bao giờ làm test qua bằng cách gian lận**: không xóa, skip, comment test; không nới assertion
cho khớp kết quả sai; không bắt và nuốt lỗi; không sửa file test trừ khi chính test viết sai
(khi đó nói rõ với người dùng vì sao test sai). Test qua mà lỗi vẫn còn thì bài học ghi lại sẽ sai,
và lần sau skill học theo cái sai đó.

### 5. Ghi bài học
Sau khi test qua, luôn ghi lại, kể cả lỗi nhỏ: đó là cách skill tốt lên.

**Đã dùng một bài học có sẵn:**
```bash
$L record --id <id> --result success              # cách sửa đúng
$L record --id <id> --result failure --note "..."  # khớp nhưng nguyên nhân khác: ghi lý do
```
Nếu bài học sai vì nhận diện chưa đủ, sửa phần "Chẩn đoán nhanh" của nó để phân biệt hai trường hợp,
rồi tạo bài học mới cho nguyên nhân thật.

**Lỗi mới:**
```bash
$L new --id <ten-ngan-mo-ta-loi> --category <build|test|dependency|type|runtime|config|env|tool|logic> \
  --error-file .fix-and-learn/last-error.txt \
  --symptom "triệu chứng người dùng thấy" \
  --cause "nguyên nhân gốc" \
  --fix "cách sửa, đủ cụ thể để làm lại được" \
  --diagnose "dấu hiệu phân biệt lỗi này với lỗi khác cùng thông báo" \
  --prevent "việc làm trước để không gặp lại" \
  --tried "các hướng đã thử không được"
```
Viết bài học cho người (hoặc Claude) chưa từng thấy lỗi này: cụ thể, có lệnh, có tên file.
Viết tổng quát hóa vừa phải: "chạy migrate trước build" tốt hơn "chạy migrate ngày 8/12".

Phần `--prevent` trả lời câu: **làm gì để không gặp lại?** Ưu tiên theo thứ tự: test hoặc kiểm tra
tự động trong code > bước trong script build > ghi chú quy trình. Nếu thực sự không phòng được thì ghi
"không phòng được" kèm lý do.

Nếu có thể thêm test hồi quy cho lỗi logic ngay bây giờ, hãy thêm: đó là phòng ngừa mạnh nhất.

### 6. Nâng thành quy tắc
```bash
$L promote
```
Bài học đã gặp ≥ 3 lần và tin cậy ≥ 0.8 được tự động thêm vào `.fix-and-learn/rules.md`.
Lần sau bước 0 sẽ làm theo nó. Bài học chỉ gặp một lần thì chưa đủ để thành quy tắc, vì có thể là trùng hợp.

### 7. Báo cáo
Kết thúc bằng một đoạn ngắn:
```
Lỗi: <signature>
Nguyên nhân: <nguyên nhân gốc>
Đã sửa: <thay đổi, file>
Kiểm chứng: <lệnh test> → qua (<số vòng> vòng)
Bài học: <mới: id | đã dùng: id (tin cậy x → y)>
Phòng ngừa: <đề xuất / đã thêm quy tắc / đã thêm test>
```

## Lưu ý
- `.fix-and-learn/` nên được commit vào git để cả nhóm dùng chung bài học và có thể quay lại bản cũ.
- Không ghi token, mật khẩu, khóa API vào bài học. Output lỗi hay chứa chúng: xóa trước khi ghi.
- Lệnh khác của script: `$L list` (xem kho), `$L normalize --file ...` (xem signature).
- Kiến thức chung về repo (cách chạy, quy ước code) để trong CLAUDE.md; skill này chỉ lưu bài học về lỗi.
