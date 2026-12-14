# 華語TOCFL — Quy cách thiết kế

Mọi phần làm mới hoặc sửa trên web, app Android và chế độ người thân đều phải theo file này. Nếu một phần mới chưa có trong quy cách, thêm quy cách trước rồi mới làm.

## 1. Nguyên tắc
- **Thẳng hàng.** Mỗi khối dùng lưới rõ ràng: nội dung ở cột trái, nút hành động ở cột phải, cùng một mép. Không đặt nút chen giữa dòng chữ.
- **Ngăn nắp.** Mỗi việc chỉ có một kiểu thành phần (một kiểu nút nghe, một kiểu khối ví dụ, một kiểu thông báo).
- **Hiện đại, gọn.** Khoảng cách theo thang 4 · 8 · 12 · 16 · 24 px. Bo góc: thẻ 16, khung thông báo 12, nút tròn 50%.
- **Đồng bộ.** Một tính năng phải chạy giống nhau trên web, app Android (Capacitor) và chế độ người thân.

## 2. Màu
- Dùng biến CSS: `--text`, `--muted`, `--line`, `--surface`, `--accent` (son đỏ), `--ok`, `--bad`, `--warn`.
- Màu trạng thái chỉ là **nền nhạt và viền cùng màu**. Chữ và ký hiệu giữ màu mực. Không tô màu chữ, không dùng vạch dày bên trái.
- Màu thanh điệu chỉ dùng cho chữ Hán và pinyin.

## 3. Chữ
- Chữ Hán `.zh`: ví dụ 19 px, từ chính trong thẻ 26 px.
- Pinyin `.py-line` (ẩn hết khi tắt 拼音). Nghĩa và chú thích `.note`.

## 4. Thành phần
| Thành phần | Mã | Quy cách |
|---|---|---|
| Nút nghe | `sayBtn(text)` → `.say` | Nút tròn 36 px, viền mảnh, ký hiệu loa 18 px. Luôn ở **cột phải**, thẳng hàng với dòng chữ Hán đầu tiên. |
| Khối ví dụ / câu thoại | `exRow(zh, py, vi)` → `.exr` | Lưới 2 cột `1fr 36px`, cách 12 px. Trái: chữ Hán, pinyin, nghĩa. Phải: nút nghe. Các khối cách nhau bằng đường kẻ mảnh. |
| Dòng từ trong danh sách | `.row.space` | Trái: chữ, pinyin, nghĩa. Phải: nhãn trạng thái, nút nghe, nút tác vụ theo đúng thứ tự đó. |
| Nút | `.btn`, `.btn.primary`, `.btn.small` | Một nút chính (primary) cho mỗi khối. Nhóm nút dùng `.btns`. |
| Nhãn trạng thái | `stBadge()` | Kiểu con dấu, theo quy tắc màu ở mục 2. |

- **Mục lục trang (`secNav()`, v3.3.2):** trang nào có từ 4 mục `<h2>` trở lên (Cài đặt, Tiến độ) thì gọi `secNav()` sau khi vẽ. Thanh nhãn tròn ghim ngay dưới thanh trên cùng, cuộn ngang, bấm là nhảy tới mục, nhãn của mục đang xem tô màu chính. Tên nhãn ngắn (1–2 chữ): đặt `data-nav="..."` cho tiêu đề dài.

## 5. Ký hiệu
- Chỉ dùng bộ ký hiệu riêng `ic(name)`, không dùng emoji trong giao diện.
- **Mẹo** (`ic('hint')`) có ký hiệu riêng, giữ nguyên, không đổi sang khung thông báo.

## 6. Thông báo
Cùng một khung `noticeHTML(kind, title, info)`:
- **Lỗi:** ⚠ `LỖI: <Lỗi Gì Viết Hoa Chữ Đầu>.` và dòng ℹ `: <cách xử lý>.` — `alertHTML`, `toastErr`, `new Err()`. Nền đỏ nhạt.
- **Cảnh báo:** ⚠ `CẢNH BÁO: <Điều Cần Chú Ý>.` và dòng ℹ `: <làm gì>.` — `warnHTML`, `toastWarn`. Nền vàng nhạt.
- **Thông tin:** chỉ dòng ℹ `: <nội dung>.` — `infoHTML`, `toastInfo`. Nền xám nhạt.
- **Bố cục (v3.3.1):** lưới 2 cột. Cột trái chỉ có ký hiệu (⚠ hoặc ℹ: dính liền, không cách); cột phải là chữ, mọi dòng chữ thẳng một mép trái. Dòng đầu: `**LỖI:** Nội Dung.` (nhãn đậm, 1 dấu cách rồi nội dung).
- **Mỗi khối chỉ 1 thông báo.** Không lồng thông báo trong khung đã tô màu; khung chứa nó luôn là thẻ thường (nền mặt giấy, viền mảnh). Lỗi mới thay chỗ cảnh báo cũ, không chồng thêm khung.
- Chữ tiến trình ("Đang nạp…") là chữ ghi chú thường, không dùng khung thông báo.
- Chỉ viết ngắn như trên, không giải thích dài. Báo thành công ("Đã lưu", "Đã chép") dùng `toast()` thường.

## 7. Code
- Phần mới không dùng `style="…"` viết thẳng trong thẻ. Thêm class vào `css/style.css` theo đúng mục của quy cách.
- Dùng hàm dùng chung (`sayBtn`, `exRow`, `noticeHTML`, `stBadge`, `ic`), không tự viết lại.
- Đánh số phiên bản vX.Y.Z (mỗi số 0–9): cập nhật lớn thì Y+1, sửa nhỏ thì Z+1. Đổi cùng lúc `APP_VERSION`, `CACHE` trong `sw.js` và `?v=` trong `index.html`.

## 8. Kiểm tra trước khi phát hành
1. Chụp màn hình điện thoại 420 px: các cột thẳng hàng, nút nghe cùng một cột.
2. Giao diện tối, và khi tắt 拼音.
3. Chế độ người thân (`?nguoi-than`).
4. App Android: giọng đọc qua plugin, sao lưu vào `Documents/TOCFL`.
5. Không có lỗi JavaScript.
