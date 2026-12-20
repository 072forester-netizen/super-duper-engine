# Máy chủ xếp hạng + đồng bộ cho web trò chơi `/choi`

Cloudflare Worker (miễn phí) + cơ sở dữ liệu D1. Mã nằm ở `worker.js`, bảng ở `schema.sql`.
Không có khóa bí mật nào trong repo: người chơi chỉ có mã khôi phục, máy chủ chỉ lưu bản băm của mã.

## Cài bằng trang web Cloudflare (không cần dòng lệnh, khoảng 10 phút)

1. Vào <https://dash.cloudflare.com/sign-up>, tạo tài khoản miễn phí (không cần thẻ).
2. **Tạo cơ sở dữ liệu:** menu trái **Storage & Databases → D1 SQL Database → Create**. Tên: `hoa-ngu-xep-hang`. Bấm **Create**.
3. **Tạo bảng:** trong cơ sở dữ liệu vừa tạo, mở tab **Console**, dán toàn bộ nội dung `schema.sql`, bấm **Execute**.
4. **Tạo Worker:** menu trái **Compute (Workers) → Workers & Pages → Create → Start with Hello World**. Tên: `hoa-ngu-xep-hang`. Bấm **Deploy**.
5. **Dán mã:** bấm **Edit code**, xóa hết mã mẫu trong `worker.js`, dán toàn bộ `server/worker.js` của repo, bấm **Deploy**.
6. **Nối cơ sở dữ liệu:** trong Worker, tab **Settings → Bindings → Add → D1 database**. Variable name: `DB` (viết hoa), chọn `hoa-ngu-xep-hang`, bấm **Deploy/Save**.
7. **Lấy địa chỉ:** trên trang Worker có địa chỉ dạng `https://hoa-ngu-xep-hang.<tên-bạn>.workers.dev`. Gửi địa chỉ này cho Claude (địa chỉ này công khai, không phải bí mật).
8. Claude điền địa chỉ vào `api:` trong `choi/index.html`, thế là bảng xếp hạng và đồng bộ chạy.

Kiểm tra nhanh: mở `https://…workers.dev/api/top?game=opp&key=t2` trên trình duyệt, thấy `{"top":[],"mine":null}` là đúng.

## Cài bằng dòng lệnh (tùy chọn)

```
cd server
npx wrangler login
npx wrangler d1 create hoa-ngu-xep-hang      # chép database_id vào wrangler.toml
npx wrangler d1 execute hoa-ngu-xep-hang --remote --file schema.sql
npx wrangler deploy
```

## Gói miễn phí

Workers: 100.000 lượt gọi mỗi ngày. D1: 5 GB, 5 triệu lượt đọc và 100.000 lượt ghi mỗi ngày. Một ván chơi tốn khoảng 3 lượt gọi, dư cho vài nghìn ván mỗi ngày.

## Chống gian lận

- Trước mỗi ván, trang xin một **vé** (`/api/run`); máy chủ tự ghi giờ bắt đầu. Điểm gửi kèm vé, vé chỉ dùng một lần.
- Máy chủ tính thời gian ván bằng đồng hồ của chính nó và chỉ nhận điểm không vượt giới hạn hợp lý của từng trò (`GAMES` trong `worker.js`).
- Khóa mục (cấp, loại) phải đúng danh sách; gửi điểm cách nhau ít nhất 3 giây; mỗi địa chỉ mạng tạo tối đa 20 người chơi mỗi giờ.
- Chỉ nhận lời gọi từ trang GitHub Pages của web (`ALLOW_ORIGIN`).
- Tên: 2–16 ký tự, chặn từ xấu, email, đường link, dãy số dài.

Muốn xóa một người chơi gian lận: D1 Console → `DELETE FROM best WHERE player = (SELECT id FROM players WHERE name = 'Tên');`
