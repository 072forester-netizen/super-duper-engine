# Ghi bài học (chi tiết cho bước 5–7)

`$L` là `python3 <thư mục skill>/scripts/lessons.py`.

## Đã dùng một bài học có sẵn
```bash
$L record --id <id> --result success              # cách sửa đúng
$L record --id <id> --result failure --note "..."  # khớp nhưng nguyên nhân khác: ghi lý do
```
Nếu bài học sai vì nhận diện chưa đủ, sửa phần "Chẩn đoán nhanh" của nó để phân biệt hai trường hợp,
rồi tạo bài học mới cho nguyên nhân thật.

## Lỗi mới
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
- Viết cho người (hoặc Claude) chưa từng thấy lỗi này: cụ thể, có lệnh, có tên file.
- Tổng quát hóa vừa phải: "chạy migrate trước build" tốt hơn "chạy migrate ngày 8/12".
- `--prevent` trả lời: **làm gì để không gặp lại?** Ưu tiên: test/kiểm tra tự động trong code >
  bước trong script build > ghi chú quy trình. Thực sự không phòng được thì ghi "không phòng được" kèm lý do.
- Lỗi logic mà thêm được test hồi quy ngay thì thêm: đó là phòng ngừa mạnh nhất.
- Không ghi token, mật khẩu, khóa API. Output lỗi hay chứa chúng: xóa trước khi ghi.

### Bản sửa (git diff) tự đính kèm
`new` và `resolve` tự thêm mục **Bản sửa**: `git diff --stat` và diff rút gọn (≤ 2500 ký tự) so với `HEAD`.
- Đã commit bản sửa: `--diff-ref HEAD~1` (hoặc commit trước bản sửa). Không muốn đính kèm: `--no-diff`.
- Tự bỏ qua: thư mục `.fix-and-learn/`, file khóa phụ thuộc (package-lock, yarn.lock, poetry.lock, Cargo.lock,
  go.sum…), `.env*`, khóa/chứng chỉ, file nhị phân. Chuỗi giống token/mật khẩu được thay bằng `<đã-che>`.
- Diff chỉ là minh họa: "Cách sửa" vẫn phải viết bằng lời, tổng quát hóa được.

### Kho dự án hay kho chung?
- Lỗi do code/cấu hình của dự án → kho dự án (mặc định).
- Lỗi do máy, môi trường, công cụ, dùng lại được ở dự án khác (sai bản Node/Python/JDK, chứng chỉ SSL, proxy,
  thiếu công cụ hệ thống, quyền thư mục) → `--global`, lưu ở `~/.fix-and-learn/` (đổi bằng `FIX_LEARN_GLOBAL`,
  `off` để tắt). `find`, `record`, `promote`, `list` và hook tra cả hai kho; trùng id thì kho dự án được ưu tiên.

## Lỗi chưa sửa được (sau 5 vòng, hoặc phải dừng để chờ người dùng)
Lưu lại để lần sau không làm lại từ đầu. File nằm ở `.fix-and-learn/unresolved/` (không commit, chỉ trên máy
này); `resolve` chuyển nó sang `lessons/` để commit:
```bash
$L new --id <ten-ngan> --category <...> --unresolved \
  --error-file .fix-and-learn/last-error.txt \
  --tried "cách đã thử và vì sao không được" --tried "..." \
  --ruled-out "giả thuyết đã loại trừ + bằng chứng" \
  --need "thông tin/quyền còn thiếu (log CI, phiên bản, quyền truy cập...)"
```
- Cần ít nhất một `--tried` hoặc `--ruled-out`; không cần `--cause/--fix/--prevent`.
- Ghi bằng chứng cho mỗi giả thuyết loại trừ ("không phải firewall: curl localhost vẫn được"), để lần sau tin được.
- Bài học chưa giải quyết không bao giờ thành quy tắc, và `record --result success` bị từ chối với nó.
- Lần sau vẫn chưa sửa được: `$L record --id <id> --result failure --note "loại trừ thêm: ..."`.
- Sửa được: `$L resolve --id <id> --cause ... --fix ... --prevent ... [--diagnose ...]`. Những gì đã thử và đã
  loại trừ được giữ lại trong "Đã thử nhưng không hiệu quả".

## Nâng thành quy tắc
```bash
$L promote
```
Bài học gặp ≥ 3 lần và tin cậy ≥ 0.8 được thêm vào `.fix-and-learn/rules.md`; bước 0 lần sau sẽ làm theo.
Gặp một lần chưa đủ: có thể là trùng hợp.

## Lệnh khác
`$L list` (xem kho), `$L normalize --file ...` (xem signature), `$L stats` (đo hiệu quả từ `log.jsonl`:
tỉ lệ lỗi có bài học khớp, tỉ lệ bài học đúng, lỗi lặp lại chưa có bài học → nên ghi ngay).

## Mẫu báo cáo cuối
```
Lỗi: <signature>
Nguyên nhân: <nguyên nhân gốc>
Đã sửa: <thay đổi, file>
Kiểm chứng: <lệnh test> → qua (<số vòng> vòng)
Bài học: <mới: id | đã dùng: id (tin cậy x → y)>
Phòng ngừa: <đề xuất / đã thêm quy tắc / đã thêm test>
```
