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
