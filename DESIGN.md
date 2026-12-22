# 華語TOCFL — Quy cách thiết kế

Mọi phần làm mới hoặc sửa trên web, app Android và chế độ người thân đều phải theo file này. Nếu một phần mới chưa có trong quy cách, thêm quy cách trước rồi mới làm.

## 1. Nguyên tắc
- **Thẳng hàng.** Mỗi khối dùng lưới rõ ràng: nội dung ở cột trái, nút hành động ở cột phải, cùng một mép. Không đặt nút chen giữa dòng chữ.
- **Ngăn nắp.** Mỗi việc chỉ có một kiểu thành phần (một kiểu nút nghe, một kiểu khối ví dụ, một kiểu thông báo).
- **Hiện đại, gọn.** Mọi giá trị lấy từ biến chung trong `css/style.css` (khối "v3.5.0 — Bộ luật thiết kế chung"):
  - **Khoảng cách:** chỉ 4 · 8 · 12 · 16 · 24 · 32 px (`--s-1`…`--s-6`). Lề trang 16, giữa các thẻ 12, giữa các mục 24.
  - **Cỡ chữ (5 bậc, theo rem để nút Aa phóng được):** `--fs-1` 24 tiêu đề trang · `--fs-2` 18 tiêu đề mục · `--fs-3` 16 nội dung · `--fs-4` 14 ghi chú · `--fs-5` 12 nhãn.
  - **Chữ Hán học tập (3 bậc):** `--zh-s` 20 trong câu · `--zh-m` 28 trong danh sách lớn · `--zh-l` 44 trên thẻ ôn. Lớp tiện dùng: `.sz-s` `.sz-m` `.sz-l`.
  - **Bo góc:** `--r-s` 8 ô nhập, nhãn nhỏ · `--r-m` 12 nút, thông báo · `--r-l` 16 thẻ · 999 nhãn tròn · 50% nút tròn.
  - **Viền:** thẻ luôn viền mảnh màu `--line`. Không viền đỏ để "làm nổi"; muốn nổi thì dùng nền nhạt.
- **Đồng bộ.** Một tính năng phải chạy giống nhau trên web, app Android (Capacitor) và chế độ người thân.

## 2. Màu
- Dùng biến CSS: `--text`, `--muted`, `--line`, `--surface`, `--accent` (son đỏ), `--ok`, `--bad`, `--warn`.
- Màu trạng thái chỉ là **nền nhạt và viền cùng màu**. Chữ và ký hiệu giữ màu mực. Không tô màu chữ, không dùng vạch dày bên trái.
- Màu thanh điệu chỉ dùng cho **chữ đang học**. Tiêu đề (`h1`, `h2`), thẻ dẫn trang (`a.card`, `.list a`), nút quay lại không tô màu (danh sách SKIP trong `js/hanzi.js`).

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
| Nhãn trạng thái | `stBadge(st, cls)` | Kiểu con dấu, theo quy tắc màu ở mục 2. |
| Đầu trang | `.back` + `h1` + `p.sub` | Nút quay lại nhỏ màu nhạt (`<a class="back">`), tiêu đề, dòng phụ **tối đa 1 câu**. Câu thừa tự vào mục "Cách dùng" (`tidyPage()`). |
| Thẻ dẫn trang | `.list > a.card` | Tên đậm, 1 dòng phụ, bên phải: nhãn rồi mũi tên. Cao tối thiểu 56. Mũi tên tự thêm nếu thẻ chưa có `.go`. |
| Hàng mở/đóng | `details.card > summary.sum` | Tên · nhãn · mũi tên xuống (`.gp-x`). Không hiện mã nội bộ (g01, w02, l03). |
| Hàng việc | `.task` | Tick trái · tên + 1 dòng mô tả (bấm cả hàng để mở) · "20 phút" phải. |
| Hàng trong thẻ | `.li-row` | Kẻ mảnh giữa các hàng, cách 8. |
| Ô số | `.stat`, `.trk-c` | Số `--fs-1` + nhãn; luôn vừa màn hình (tự xuống 2 cột). |
| Hàng phím tắt (v5.3.0) | `.li-row.kb-row` + `kbd.key` | Tên việc trái · các phím (ô `kbd.key`: nền `--surface-2`, viền mảnh, đáy dày 2px, chữ đậm `--fs-4`) · nút "Đổi" phải. Bấm Đổi: hàng dùng kiểu chọn chung (nền `--accent-soft`, chữ "Bấm phím mới…" màu chính) và có "Bỏ trống", "Hủy"; Esc hoặc bấm ra ngoài cũng hủy. Phím trùng giữa hai việc: ô phím tô kiểu cảnh báo + một khung CẢNH BÁO. Phím lưu ở `tocfl.keys` (mỗi máy), dùng chung với trang trò chơi (trò chơi chỉ ghi id `g.*`). Điện thoại không bàn phím: không hiện mục này. |
| Thưởng giờ (v5.2.2) | `.sp-plus` | Viên nhỏ cạnh đồng hồ khi trả lời đúng ("+5 giây"): nền `--ok-soft`, viền `--ok`, chữ mực. Hiện 0,9 s: vào 200 ms, đứng yên, ra 200 ms; máy giảm chuyển động thì hiện tĩnh. |
| Nút | `.btn` | Cao 44 (thường) hoặc 36 (`.small`), chữ **không xuống dòng**. |

- **Mục lục trang (`secNav()`, v3.3.2):** trang nào có từ 4 mục `<h2>` trở lên (Cài đặt, Tiến độ) thì gọi `secNav()` sau khi vẽ. Thanh nhãn tròn ghim ngay dưới thanh trên cùng, cuộn ngang, bấm là nhảy tới mục, nhãn của mục đang xem tô màu chính. Tên nhãn ngắn (1–2 chữ): đặt `data-nav="..."` cho tiêu đề dài.

- **Chữ trên giao diện:** không có mã nội bộ, tên file hay chữ kỹ thuật (next_review, .json, g01). Nút là động từ ngắn.

### Chuyển động và hành vi (v3.5.0)
- Chỉ chuyển động bằng dịch chuyển + độ mờ, 150–250 ms, gia tốc `--ease`. Máy bật "Giảm chuyển động" thì tắt hết.
- **Chuyển trang** (`Nav.enter`): khác tab = hiện dần + trồi 8px; vào trang con = trượt từ phải; quay lại = trượt từ trái. Thanh trên, thanh tab đứng yên.
- **Ghi nhớ** (`Nav`, localStorage `tocfl.nav`): mỗi tab nhớ trang con + vị trí cuộn; bấm tab đang mở = về đầu tab; mở lại app = trang lần trước; nhớ mục đóng/mở và chữ đang gõ dở (textarea có id).
- **Cỡ chữ** (nút Aa, `TXT`, localStorage `tocfl.txt`): 5 mức 90 · 100 · 112 · 125 · 140 %. Chỉ chữ to lên (rem), khoảng cách giữ px nên bố cục không vỡ. Thanh trên và thanh tab cố định cỡ.
- **Máy tính (≥960px, v3.9.3):** thanh tab nằm trên đầu trang cùng hàng với tên web (tab đang mở = viên đỏ); không có nút nhanh 拼音 聲 查 Aa ◐ ở trên, các mục đó nằm trong Cài đặt > Giao diện (và phím tắt). Điện thoại giữ thanh tab dưới + nút nhanh.
- **Kiểu chọn chung (v3.9.4, người dùng chọn "C · Nền nhạt"):** mục đang chọn ở MỌI thanh chọn (thanh mục, thanh tab, nút bật tắt, seg, cỡ chữ) = nền `--accent-soft` + chữ `--accent` đậm, không viền nút; mục chưa chọn = chữ xám, không nền. Không dùng nền đỏ đặc cho trạng thái đang chọn.
- **Độ mượt** (`PreBlur`): trên máy cảm ứng, ô không dùng `backdrop-filter`; ảnh nền được làm mờ sẵn một lần bằng canvas rồi đặt cố định sau ô. Máy tính giữ kính mờ thật. Thanh trên, thanh tab, mục lục vẫn kính mờ thật.

- **Số giờ cuộn** (v5.7.2): mọi số giờ/giây đếm ngược cập nhật bằng `Flip.set(el, chuỗi)` (js/flip.js). Kiểu chữ giữ nguyên, không thẻ/khung, không mờ dần; chữ số nào đổi thì cuộn xuống trong ô của nó (số cũ ra dưới, số mới từ trên vào, .32 s, transform). Giảm chuyển động thì đổi ngay.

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
- Không dùng `style="…"` viết thẳng trong thẻ. Thêm class vào `css/style.css` theo đúng mục của quy cách. Ngoại lệ duy nhất: giá trị động (`style="width:${pct}%"`, biến `--k`) và `display:none`.
- Tiện ích có sẵn: `.m-0 .mt-1..3 .mb-0..3 .my-1..3 .py-1 .ta-l .ta-c .ta-r .jc .ai-start .wrap .g-3 .flex .w-full .w-half .plain .f-ui .t-note .t-bad .sum .lh-zh .lh-tight`. Không dùng tên `.tc` (đã là lớp chữ tô màu thanh điệu).
- Dùng hàm dùng chung (`sayBtn`, `exRow`, `noticeHTML`, `stBadge`, `ic`), không tự viết lại.
- Đánh số phiên bản vX.Y.Z (mỗi số 0–9): cập nhật lớn thì Y+1, sửa nhỏ thì Z+1. Đổi cùng lúc `APP_VERSION`, `CACHE` trong `sw.js` và `?v=` trong `index.html`.

## 8. Kiểm tra trước khi phát hành
0. Chạy `node tools/lint-design.js`: phải báo "không có chỗ lệch luật" (cỡ chữ, bo góc, khoảng cách, style viết thẳng).
1. Chụp màn hình điện thoại 420 px: các cột thẳng hàng, nút nghe cùng một cột.
2. Giao diện tối, và khi tắt 拼音.
3. Chế độ người thân (`?nguoi-than`).
4. App Android: giọng đọc qua plugin, sao lưu vào `Documents/TOCFL`.
5. Không có lỗi JavaScript.

## 9. Trang trò chơi — ngôn ngữ thiết kế (v4.5.0, v4.6.0)
Năm nguyên tắc người dùng đặt cho trang 華語遊戲, mỗi nguyên tắc thành luật kiểm được:

1. **Tiên phong.** Dấu ấn riêng là **khối chữ Hán nổi** (khối vàng, có gờ dưới) trong sân chơi, trên nền đêm hội đèn lồng; xung quanh phẳng để khối nổi bật. Mỗi lần chạm có phản hồi: khối lún, âm thanh ngắn.
2. **Hiện đại.** Một hướng chuyển màu duy nhất (170°), bo góc theo `--r-*`, chuyển động 150–250 ms bằng `transform`/`opacity`, tôn trọng "giảm chuyển động". Không họa tiết giả cổ, không bóng mờ nhòe trên chữ.
3. **Trọng tâm.** Mỗi màn chỉ có **một** điểm nhìn chính (câu hỏi hoặc chữ lớn) và **một** nút chính (đỏ). Hướng dẫn dài gập vào "Cách chơi". Màu vàng chỉ đánh dấu thứ đang chọn hoặc đáp án gợi ý, không dùng để trang trí.
4. **Sắc nét.** Gờ khối là bóng cứng (không nhòe), nhòe chỉ ở bóng đổ dưới đất. Chữ trên khối có độ tương phản ≥ 4.5:1 (chữ nâu đậm trên vàng/giấy, chữ trắng trên đỏ/ngọc/trời). Phát sáng chỉ dùng để báo đúng.
5. **Đồng bộ.** **Khối nổi chỉ dùng trong sân chơi** (ô chữ, mảnh ghép, thẻ, đáp án, phím thanh điệu, thẻ giải thích sau khi trả lời). Ngoài sân chơi (trang chủ, màn bắt đầu, màn kết quả, thanh trên, nút Dừng/Xóa/Gợi ý/Bắt đầu/Câu tiếp, nút tùy chọn) là **phẳng**: giữ màu và luật màu chữ, không gờ, không bóng đổ, không nghiêng 3D; chạm thì co nhẹ (scale .98). Mọi khối trong sân chơi lấy màu và bóng từ biến trong `games/games.css` (`body.gm`):
   - Sắc khối: `--k-red` (hành động, mặt sau thẻ), `--k-gold` (đang chọn, bộ gợi âm, chữ ví dụ), `--k-sky` (bộ phận để ghép), `--k-jade` (nghe), `--k-paper` (đáp án để chọn), `--k-ok` (đáp án đúng), `--k-night` (phím thanh điệu).
   - Gờ: khối thường 6 px, khối nhỏ 4 px, khối sân khấu 8 px; khi chạm lún 4 px và gờ còn 2 px.
   - Bóng: `--k-hi` (viền sáng trên), `--k-drop` / `--k-drop-l` (bóng đổ), `--k-ring-bad` (chọn sai), `--k-ring-sel` (đang chọn), `--k-glow-ok` (đúng).
   - **Màu chữ trên khối = chính màu khối pha tối** (`--g-ink-gold`, `--g-ink-red`, `--g-ink-jade`, `--g-ink-sky`; giấy dùng `--g-ink`), không dùng chữ trắng, không bóng chữ. Khối tối (tím, đêm) thì ngược lại: chữ là màu khối pha sáng (`--g-ink-violet`). Riêng mặt sau thẻ Lật cặp giữ chữ vàng trên đỏ (hoa văn, không phải chữ để đọc).
   - `node tools/lint-design.js` báo lỗi nếu `background`/`box-shadow` trong luật riêng có mã màu viết thẳng.
6. **Thanh trên khi chơi** dùng `hudBar(stopId, slots)`: luôn 3 ô (tiến độ · điểm/đúng · chuỗi/sai/giờ), nhãn chữ hoa nhỏ ở trên, số vàng ở dưới, nút Dừng ở phải. Trò mới phải theo đúng mẫu này.
7. **Dữ liệu trò chơi** (`tocfl.games`): phần thành tích (kỷ lục, sao, câu đã gặp, câu cần gặp lại, Sổ chữ, lịch ôn bộ thủ, tiến độ 景 `tocfl.canh`) do chính trang trò chơi đồng bộ giữa các máy: file `tocfl-games.json` trong gist của web học, dùng token ở `tocfl.sync` (`GSync`, `gamesOut`/`mergeGames` trong `games/games.js`; v5.6.0). Cài đặt từng máy (nhạc, âm, pinyin, cấp đang chọn, phím tắt) không đồng bộ. Truyện Giao tiếp (`choi.world2`) đi cùng qua `storyOut`/`mergeStory`: gộp theo giờ chơi, chơi lại chương thì ghi số âm vào `flags` chứ không xóa khóa. Trò mới có thành tích thì thêm vào hai hàm này. Câu chơi sai KHÔNG gửi sang Ôn tập của web học (người dùng 2026-12-20); chỉ gặp lại ở ván sau qua `fresh()`/`mark()`.
8. **Sân chơi** (v4.6.0): mọi màn chơi đặt phần chơi trong `arena(cảnh, html)` → `.gm-arena.sc-<cảnh> > .ga-in`. **Từ v5.0.0 không còn khung**: cảnh (`::before`, `.op-sky`, `.ch-river`) cố định phủ **toàn màn hình**, nằm sau thanh trên, HUD (nền mờ tối) và nút. Ô chọn sai sáng đỏ (`--k-bad`, `--k-glow-bad`), số HUD chạy tăng dần (`hudRoll`), trò tính giờ cả lượt cộng giây khi đúng (`TIME.bonus`, `clock().add`). Nền cảnh riêng từng trò ở `games/scenes.css`, **sinh bởi `tools/build_scenes.py`** (sửa ở đó rồi chạy lại). Cảnh: `tones` sân khấu đêm 4 sóng màu thanh · `order` tường gạch · `pairs` bàn sơn mài mây vàng · `listen` hồ đêm gợn sóng · `parts` giấy 米字格 trên gỗ · `rad` kệ thư pháp bộ thủ mờ · `taipei` phố đêm có 101. Nền cảnh chỉ là họa tiết mờ phía sau (độ đậm thấp), không bao giờ làm khối khó đọc. Phần trong sân cuộn được; **nút điều khiển (`.or-acts`) nằm sau sân, ngoài khung**, nên "Câu tiếp" luôn đứng yên ở vùng thấp, thẻ giải thích cuộn phía trên (`showIn()` đưa thẻ vào tầm nhìn). **Nền động không được làm giật (v5.4.1)**: chỉ cho chuyển động bằng `transform`/`opacity` trên lớp riêng; không animate `box-shadow`, `filter` hay nền cỡ lớn. Ảnh SVG nền có hoạt ảnh bên trong chỉ dùng cho máy có chuột (`@media (hover: hover) and (pointer: fine)`); màn hình cảm ứng dùng bản đứng yên (`still()` trong `build_scenes.py`). Lớp nền cố định cao `100lvh` để thanh địa chỉ trượt không làm co giãn cảnh; trên cảm ứng không dùng `backdrop-filter` và nền `fixed`.
9. **Màn bắt đầu chỉ hiện tùy chọn có tác dụng** với chế độ đang chọn (ví dụ Cấu tạo chỉ có ở Ghép chữ); nhãn mức Khó nói rõ khó ở đâu.
10. **Thẻ giải thích chữ**: bộ phận chỉ nghĩa = khối giấy (`--k-paper`), bộ phận gợi âm = khối vàng (`--k-gold`). **Mọi bộ phận ghi pinyin + nghĩa (v5.8.0)**: viên bộ phận = pinyin trên, chữ giữa, nghĩa dưới (`pieceIn()`); thẻ giải thích = pinyin · Hán Việt · nghĩa → chỉ nghĩa / chỉ gợi âm. Riêng Tìm bộ gợi âm ẩn pinyin trên viên tới khi trả lời (pinyin lộ đáp án). Nghĩa tiếng Việt chỉ một từ đơn thì thêm từ hoặc chú thích trong ngoặc, ví dụ "roi (dùng để quất)" (bảng `tools/vi_ro.txt`).
11. **Ghép chữ trên ô ly** (v4.6.0): không còn ô trống để ghép. Người chơi chạm các bộ phận có trong chữ, theo thứ tự nào cũng được; bộ đúng thì nét của bộ đó viết dần trên ô ly 米字格 (khối giấy) đúng vị trí trong chữ; bộ sai lắc rồi mờ đi, sai 2 lần thì xem đáp án. Đủ bộ thì cả chữ viết lại từ nét đầu tới nét cuối. Nét lấy từ `games/data/strokes.json`, **sinh bởi `tools/build_strokes.py`** từ Make Me a Hanzi (giấy phép trong `games/data/strokes-LICENSE.txt`, phải đi kèm). Thứ tự nét theo chuẩn đại lục, vài chữ khác chuẩn Đài Loan.

- **Nhãn cấp TOCFL** (v5.2.1): mọi chỗ hiện cấp A1–B2 trong trò chơi dùng `lvTag(lv)` → `.gm-lv`, mỗi cấp một màu cố định: A1 ngọc, A2 lam, B1 vàng, B2 đỏ; chữ là màu đậm cùng sắc. Không viết cấp bằng chữ xám thường. Từ v5.4.0 (từ vựng đủ 7 cấp TBCL): C1 tím, C2 giấy, C2+ ngự ấn (v5.14.1: dải vàng sang cam son, chữ đỏ thẫm, quầng vàng nhẹ; bản cũ nền đêm bị người dùng chê "màu đen khó coi"); `lvTag` nhận cả số cấp 1–7. Cấp TBCL ↔ TOCFL: 1 A1, 2 A2, 3 B1, 4 B2, 5 C1, 6 C2, 7 C2+. Web học: `tocTag(n)` cho nhãn khi tra từ, Kho từ có 7 nút cấp (`.seg-7`). Mọi trò chọn cấp bằng nhãn TOCFL: trò lấy từ trong kho từ (Thanh điệu, Nối chữ, Lật cặp, Nghe chọn chữ, Trái nghĩa) dùng `LV7` (A1…C2+, từ cấp 5–7 tải lười từ `data/words-c.json` qua `needLv`); trò có dữ liệu riêng tới B2 dùng `LV4`; Nghe số là độ khó (Dễ…Rất khó), không phải cấp từ.
- **Phím tắt máy tính** (v5.3.1): trang `#/keys` (lối vào ở chân trang chủ, ẩn trên máy cảm ứng). Lưu chung `localStorage tocfl.keys` với web học; trò chơi chỉ ghi id `g.*` (g.o1–g.o5, g.go, g.say, g.clear, g.stop), đọc g.oN/g.go trước rồi o1–o5/go của web học rồi mặc định. Trò mới bắt phím chọn đáp án bằng `optIdx(e, n)`, không viết cứng 1–4.
- **Chỉ bản máy tính** (v5.3.1): class `.pc-only` (chỉ hiện ở màn ≥ 960px) và `.pc-hide` (ẩn ở đó). Biến thể bộ thủ (`rad[n].var`, bảng VAR trong tools/build_bujian.py) hiện trong thẻ giải thích Học bộ thủ và ở bảng tra `#/radicals/bang`, chỉ bản máy tính.
- **Ba cột ở bản máy tính** (v5.3.1, người dùng chọn "A: Ba cột"): màn ≥ 960px, `desk()` (MutationObserver trên #app) biến `.gm-full` thành lưới 3 cột: trái = `.gm-hud` dựng dọc + `.gm-keyhelp`; giữa = sân chơi + `.or-acts`; phải = `.gm-side` (ô giải thích `#xx-out` được dời sang + "Câu vừa làm" từ `mark()` / `deskPush()`, có nghĩa tiếng Việt). Nút chọn và nút chính có nhãn phím (`data-kh`). Trò mới: đặt ô giải thích trong phần tử id `xx-out` và gọi `mark()` hoặc `deskPush()` để hiện ở cột phải.
- **Web trò chơi riêng /choi** (v5.9.0): cùng mã `games/games.js` với /games (đặt `window.GAME_SITE = { solo: true, base: '../games/', api }`). Không nút sang web học, không thẻ 景, lưu riêng `choi.*`. Trang Bảng xếp hạng (#/rank) và Tên/Đồng bộ (#/sync) phẳng như màn bắt đầu. Trò mới muốn có xếp hạng: gọi `scoreRun(trò, khóa, điểm)` khi hết ván, thêm vào `RANKS()` và `GAMES` trong server/worker.js.

- **Xếp hạng tổng thể, đấu trực tiếp** (v5.11.0, /choi): bậc hạng là viên chữ màu viền mảnh `.gm-tier.r1–r8` (không dùng tên lớp t1…, trùng màu thanh điệu). Trò mới có `go:` trong startScreen thì thêm `duel: 'id'` để có nút Đấu với bạn; mỗi câu gọi `mark()` để đối thủ thấy tiến độ. Viên đối thủ `.gm-vs` nằm sát đáy, không bấm được. Trong trận (lớp `html.duel`): nút Dừng hiện "Đầu hàng" (thua ngay, trừ gấp đôi điểm solo; rời trận cũng tính đầu hàng) và không có nút Nghe chậm. Huy hiệu hạng (games/emblem.js, chỉ /choi): hình nền `.em-bg.rN` sau mọi trang (trong ván, cảnh của trò che lên), bậc càng cao càng nhiều lớp hiệu ứng; màn Thăng hạng `.em-promo` khi bậc tổng thể Mọi lúc tăng, chạm là đóng. Sảnh /choi (v5.12.0): thẻ người chơi có huy hiệu + thanh tiến độ, hai nút lớn Đấu trực tiếp / Xếp hạng, lưới ô trò; thẻ kính viền kim loại, nút chính, chip, thanh tiến độ lấy màu theo bậc (`--tier-*` trên `html.solo`). Logo `choi/logo.svg` sinh từ `Emblem.logo()`.

- **Giao diện "Chữ ánh sáng" của /choi** (bản 2.0, người dùng 2026-12-22: "hiện đại, tương lai", "đóng mở, vuốt chạm mượt mà, logic"): `games/lobby.css` (nạp sau cùng, mọi luật dưới `html.solo`) + `games/lobby.js`. Sân chơi giữ nguyên các luật trên.
  - Nền phẳng lạnh `--g-night`, thẻ `--sf`; **màu bậc hạng `--lit` là nguồn sáng chính**, cùng nắng sớm ở chân trời (mục Chân trời): chữ đang viết, thứ đang chọn, nút chính, số liệu. Không chuyển màu trên thẻ, không kính mờ, không quầng quanh nút. Ngoài sân chơi, "đang chọn" = nền `--lit` chữ `--tier-deep` (thay cho vàng).
  - Tiêu đề, nút, con số dùng phông Saira (`--disp`); chữ đọc vẫn Be Vietnam Pro. Nhãn viết thường, không giãn chữ.
  - **Trò nổi bật** (`.st`): chữ của trò viết dần theo đúng thứ tự nét trên ô 米, nét từ `games/data/lobby.json` (sinh bởi `tools/build_lobby.py`). Điện thoại vuốt ngang để đổi; máy tính rê chuột vào ô hoặc phím ← →. Trò mới: thêm chữ vào CHARS trong tool đó rồi chạy lại.
  - **Màn bắt đầu là tấm mở đè lên sảnh** (`Lobby.openSheet`), sảnh phía sau không vẽ lại và giữ chỗ cuộn. Đóng bằng: kéo xuống (điện thoại), bấm ra ngoài, nút ✕, Esc, nút Back; tất cả đi qua `leave()`.
  - **Thanh dưới** (`.dock`, dưới 1100px): Chơi, Đấu, Hạng, Tôi; trang trượt theo đúng chiều của thanh; ẩn khi đang chơi hoặc đang mở tấm.
  - Mục gập (`details`, Top tuần) mở theo chiều cao thật. Mọi cử chỉ kéo phải theo ngón tay 1:1 và quay lại được khi thả sớm.
  - **Số bản riêng**: /choi đánh số 2.x, tách với web học. Mỗi lần phát hành đổi cùng lúc `?v=` trong `choi/index.html`, `GAME_SITE.ver` và `V` trong `choi/sw.js` (lint kiểm khớp). Dữ liệu tải qua `dataUrl()` để có số bản.
  - **Nền tảng**: `choi/sw.js` lưu sẵn mọi thứ để chơi khi mất mạng (kho `choi-…`; web học chỉ dọn kho `tocfl-…`). File mới mà trò cần thì thêm vào CORE hoặc LATER.
  - **Chân trời** (người dùng 2026-12-22 "cảm giác tương lai tươi sáng đang chờ phía trước"): `Lobby.dawn(kind, lit)` = bình minh trên đường chân trời cong. Ở sảnh nằm dưới chữ của trò nổi bật, càng gần bậc kế (`--sun`) càng sáng; màn chờ tải, kết quả (theo số sao) và thăng hạng dùng lại. Màu nắng `--sunlit`, `--ember` chỉ dùng ở đây. Chữ và nút không đặt lên vệt nắng sáng nhất.
  - **Màn chơi 2.0** (`games/play.css`, lớp `.v2` trên `.gm-full`; người dùng 2026-12-22 "Ok" mẫu Nghe chọn chữ rồi "Ok" áp dụng cho các trò còn lại; mọi trò trừ Giao tiếp): cảnh phủ cả màn hình dựng từ `Lobby.dawn('play', sáng)` + `Lobby.sky(nút)`, đúng liên tiếp thì trời sáng dần, sai thì tối lại. Bố cục đứng yên suốt câu: chữ đúng, pinyin, nghĩa hiện ngay trong cảnh, ô chọn không nhảy chỗ, hàng nút luôn có chỗ sẵn. Ô chọn nền `--sf-2`, chữ sáng, gờ sáng ở đáy, lún khi chạm; đúng `--v2-ok`, sai `--v2-bad`. Giờ là vạch mảnh, luật màu xanh → vàng → đỏ giữ nguyên; biểu tượng mạng theo mẫu người chơi chọn.
  - **Cảnh riêng từng trò** (`games/scene.js`, `Scene.html(loại, sáng)`): bóng nét vẽ SVG đặt lên chân trời bình minh, mỗi trò một nơi: Bắt thanh điệu = bốn dải thanh, Lượng từ = chợ sớm, Xếp câu = thành phố đang xây, Lật cặp = đôi hạc trên biển mây, Ghép bộ thủ = sơn thủy, Học bộ thủ = cây và rễ, Điền ngữ pháp = cây cầu thiếu nhịp (đúng thì nhịp hạ xuống). Nối chữ, Nghe số, Trái nghĩa giữ cảnh đã duyệt. `Scene.at(phần tử)` đặt chân trời theo bố cục, `Scene.light(chuỗi)` làm sáng dần. Trò mới phải có cảnh của nó, vẽ bằng token màu, không dùng ảnh chữ mờ.
  - **Chuyển động** (`games/motion.js`, `games/motion.css` phần 1; người dùng 2026-12-22 "cải thiện thêm hiệu ứng, chuyển động, thu phóng cửa sổ"): mọi hiệu ứng nằm ở một chỗ, trò không tự viết riêng. Cửa sổ có nơi đi và nơi về: tấm phóng ra từ ô vừa chạm, nở thành màn chơi, đóng thì thu về ô đó (`openWin`, `closeWin`, `start`, `stop`). Đổi câu thì cảnh nối tiếp, không giật về đầu. `sfx('ok' | 'bad')` tự gọi `Motion.beat`: đúng thì đốm sáng bay về mặt trời, sai thì cảnh chùng xuống. Chỉ dùng transform, opacity, clip-path; "Giảm chuyển động" thì tắt hết; đang chuyển động vẫn bấm được.
  - **Màn chơi máy tính: toàn cảnh** (`games/desk.css`; người dùng 2026-12-22 "Thiết kế lại không gian trong trò chơi trên web máy tính"; thay ba khung của v5.3.1 ở /choi): không đặt khung che cảnh. Số liệu là một dải mảnh trên cùng, bảng phím gập vào nút Phím tắt; câu hỏi giữa trời; phím trả lời MỘT HÀNG ở đáy, cùng thứ tự phím 1 2 3 4; giải thích hiện bên phải khi có, "Câu vừa làm" ba dòng mờ dần bên trái. Hai bên (`--wing`) luôn chừa chỗ sẵn nên không gì nhảy chỗ. Màn 2K trở lên tăng một bậc cỡ chữ.
  - **Trang Đấu, Hạng, Tôi** (`games/pages.css`, hàm `duo` và `podium` trong games.js): cùng một đường chân trời với sảnh. `.duo` là hai mặt trời, trái màu bậc của mình, phải màu nắng của đối thủ; độ cao nói trạng thái (chưa vào phòng = dưới chân trời, vào = ló lên, sẵn sàng = lên cao, đếm ngược = nhập làm một, hết trận = người thắng ở cao). Bảng hạng có bục ba người đầu, danh sách từ hạng 4. Từ 900px hai cột dùng hết bề ngang. Phòng chờ đổi tại chỗ (`duoSet`), không vẽ lại mỗi 1,5 giây.
  - **Cỡ cửa sổ** (`games/motion.css` phần 2; "tận dụng và tối ưu không gian"): điện thoại dọc thấy đủ 12 trò trong một màn hình; xoay ngang (cao ≤ 500px) thì cảnh và câu hỏi bên trái, phím bên phải, thanh dưới thành thanh đứng; máy tính bảng dùng hết bề ngang; từ 900px cả sảnh nằm gọn trong cửa sổ. Trong ván thanh trên trong suốt. Đổi cỡ hoặc xoay máy không được làm mất ván. Trò mới phải thử ở 360×640, 390×844, 844×390, 820×1180, 1024×700, 1366×768, 1920×1080.
  - **Thu phóng màn hình, cỡ chữ** (`games/view.js`; người dùng 2026-12-22 "Tạo thêm cài đặt trượt Thu/phóng màn hình, Cỡ chữ"): hai thanh trượt ở trang Tôi, lưu riêng từng máy (`choi.view`), không đồng bộ. Cỡ chữ = `--txt` nên mọi cỡ chữ phải là rem. Thu phóng = đổi khung nhìn thật (điện thoại: thẻ viewport; máy tính: trang chạy trong khung `#view-frame`), nên luật `@media`, vh/vw và toạ độ chạm không phải sửa. Mức phóng lớn nhất tự giới hạn theo máy (`room`) để màn chơi còn thấy đủ ô trả lời. Màn mới phải thử ở 300×617 và 1138×542, cỡ chữ 130%.
  - **Âm thanh** (`games/audio.js`): tương lai, điện ảnh, nhưng nhường chỗ cho tiếng Trung. Nền trầm và dải âm rộng, thủy tinh, đàn tranh ngũ cung Rê, trong một không gian lớn; hòa âm Rê trưởng đi lên từng bậc (`CINE`, tám ô nhịp, nửa sau sáng hơn) cho mọi trò. Khi có tiếng đọc, `Music.duck` hạ nhạc và `Sound.focus` khép màn lọc xuống 520 Hz để phụ âm và thanh điệu nghe rõ. Trò phải nghe (`quiet` trong `SONGS`) không có giai điệu. Đúng liên tiếp thì cao dần, sai là một cú rơi trầm, không chói. Không để nhạc chỉ có âm dưới 150 Hz: loa điện thoại không phát được.
  - **Logo**: mặt trời kiểu chữ cổ (vòng tròn có chấm) và vầng trăng ghép thành 明, chữ có trong 文明 (văn minh) và 明天 (ngày mai); người dùng chọn 2026-12-22. Trong trang lấy màu bậc hạng (`.lg`), biểu tượng ứng dụng giữ màu ngọc.
  - **Khung chat Giao tiếp nhập vai** (`games/talk.js`, `games/talk.css`; bật bằng `GAME_SITE.talk2`, truyện ở `games/world/`): trời sau khung chat chạy theo giờ trong truyện (mặt trời ban ngày, mặt trăng ban đêm, đèn cửa sổ), dãy phố đổi theo nơi chốn (`PLACE` và `DRAW` trong talk.js; từ v2.6.0 có thêm cửa hàng tiện lợi, nhà máy, Cửu Phần, đồi trà, bờ biển, thư viện, phim trường; nơi mới trong truyện mà chưa có cảnh thì hiện phố). Vai nhiều chương là thẻ chọn ở đầu trang Phố, vai một chương nằm ở "Mỗi người một chuyện" và vào thẳng truyện (`LONG`, `ONE`, tự chia theo số chương), mưa khi nút có `wx: "mua"` (hết mưa: `wx: ""`). Chữ nằm trên cảnh luôn có nền tối hoặc bóng chữ. Tin của người kia bên trái, của mình bên phải màu bậc hạng, câu lệch màu đỏ nhạt kèm lời giải thích ngay dưới. Mọi thay đổi trong khung chat đi qua `settle()` để tin cũ trượt chứ không nhảy; câu vừa chọn bay từ khung đáy lên thành tin nhắn. **Ôn câu sai** (v2.5.0): `again()` hỏi `AGAIN` trong story.js trước mỗi nút; tin ôn mở bằng dòng "Điện thoại rung", không đổi giờ, thiện cảm, cấp; `SV.rv.t` ghi lúc đổi từng cặp để đồng bộ. **Nhịp chat (v2.4.0, người dùng 2026-12-22 "còn lag")**: chữ không bao giờ chờ giọng đọc; giọng xếp hàng đọc theo sau (`say`), chọn câu mới thì dừng câu cũ. **Không có ô nền dưới đáy** (v2.7.0, người dùng "tắt cái ô đen… nó làm hẹp đi khung chat"): câu đáp nổi thẳng trên cảnh, chọn xong thì khung đáy biến mất (`clear`) và chat dùng hết màn hình. **Mỗi câu cách câu trước 3 giây** (`PACE`, người dùng "độ trễ của mỗi câu là 3 giây… để tránh bị ngợp"): lời dẫn, tin nhắn và lời giải thích đều gọi `await rest(PACE)` trước rồi `mark()` sau; "đang gõ" hiện từ giây 1,2. Chạm màn hình chỉ bỏ qua một lần chờ, không bỏ qua cả lượt. Chuyển động dùng chung `MOVE` (640 ms) và `EASE` (CSS là `--ease`), nối nhau chứ không đè lên nhau; bong bóng "đang gõ" lớn ra thành tin (`grow`), **Câu đáp vào lần lượt** (v2.8.0, nhịp 3 giây từ v2.8.1): người kia nói xong 3 giây (`SLOW`) thì câu đáp đầu tiên trượt ngang từ mép phải vào, cứ 3 giây thêm một câu, câu mới đẩy tin nhắn và các câu trước lên (`push`). Điện thoại: câu đáp nằm bên phải như tin của mình, ở ngay trong dòng chat (`.flow`) nên vuốt lên xuống cùng tin nhắn, không che tin nào (người dùng 22:24); đang vuốt hoặc đang đọc lại ở trên thì tin mới không kéo màn hình xuống; máy tính: vào từng ô của hàng đáy từ trái sang. Câu nào đã hiện là chọn được ngay; số nhỏ cạnh việc cần làm cho biết đã hiện mấy câu. Trời là tranh tĩnh, đổi giờ thì tranh mới hiện dần đè lên; không animate biến màu, `box-shadow` hay nền. Mưa chỉ đổi `transform` và rơi đúng một ô nền rồi mới lặp. Thiện cảm = độ cao của mặt trời nhỏ. Không điểm, không giờ, không tiếng đúng sai. Người chơi không chọn cấp: `TALK.node` chọn bộ câu dễ, vừa, khó; cuối chương báo cấp ước tính bằng mặt trời trên thang A1 đến B2 (người dùng 2026-12-22). Nút 音 và 拼音 của thanh trên dùng chung, khung chat không có nút riêng.

## 10. 景 Khung cảnh (/canh, v5.1.0)

- Trò nhập vai 3D riêng, dùng three.js r170 để sẵn trong `canh/vendor/` (giấy phép MIT kèm theo, không gọi CDN).
- Dữ liệu sinh bằng `python3 -I tools/build_canh.py` → `canh/data/world.json`. Sửa nội dung ở script rồi chạy lại.
- 3D chỉ ở cảnh (thành phố, trong nhà, nhân vật). HUD, thẻ nhiệm vụ và bảng dưới phẳng: nền giấy, chữ mực, nút đỏ/vàng như trang trò chơi.
- Ngày đêm theo đồng hồ máy; thử giờ khác bằng `?gio=21`. `?thu` chỉ để chạy thử tự động.
- Không dùng màu, chữ hay hình của thương hiệu thật (tiệm tiện lợi chỉ ghi 便利商店).
- Từ sai KHÔNG gửi sang Ôn tập (người dùng 2026-12-20). Tiến độ ở `tocfl.canh`, đồng bộ cùng tiến trình trò chơi (file `tocfl-games.json` trong gist, khi mở trang trò chơi).
