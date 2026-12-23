# TOCFL Band B — web học mỗi ngày

Trang web tĩnh, dùng chính trên điện thoại, để học lên TOCFL cấp 3 (Band B). Chữ Phồn thể, pinyin đọc theo Đài Loan.

## Có gì

| Mục | Làm gì |
|---|---|
| **Hôm nay** | Việc của ngày theo `schedule.json` (2 giờ, T2–T7 học, Chủ nhật thi thử), số thẻ cần ôn, chuỗi ngày học, số ngày tới kỳ thi. Nút **Chế độ 5 phút** cho ngày mệt: ôn 10 thẻ, học 5 từ, làm 1 câu |
| **Ôn tập** | Từ vựng: trắc nghiệm nhìn chữ Hán chọn nghĩa hoặc pinyin (4 đáp án), web tự chấm. Ngữ pháp: thẻ lật có công thức và ví dụ. Mục "chưa vững" lên trước; lịch ôn 1, 3, 7, 14, 30, 60 ngày |
| **Từ vựng** | 24 chủ đề × 10 từ (240 từ): danh sách đầy đủ hoặc học bằng thẻ lật, nghe đọc từ và câu ví dụ. Lịch học xoay vòng 24 chủ đề, 12 bài nghe |
| **Ngữ pháp** | 118 điểm ngữ pháp TOCFL A1–B2 (`data/grammar.json`, trường `level`), chia theo cấp: công thức, giải thích, ví dụ có nghe, lỗi bạn từng mắc, và bộ bài tập (24 bộ × 4 câu cũ + 93 bộ × 3 câu mới: điền trống, sửa câu, dịch) có chấm và giải thích; chấp nhận nhiều đáp án đúng. Nguồn soạn: `tocfl-content/grammar-src/` trong thư mục dự án |
| **Nghe** | 12 bài, đọc bằng giọng zh-TW của máy, 3 chế độ (chỉ nghe → chữ Hán → đầy đủ), 3 tốc độ, câu hỏi trắc nghiệm |
| **Tiến độ** | Lịch các ngày đã học, trình độ ước lượng, sổ theo dõi, danh sách "chưa vững" kèm ghi chú lỗi, ô ghi lỗi từ tin nhắn với Claude, sao lưu bằng file hoặc **mã sao lưu** (chép/dán sang máy khác) |

Web dùng được khi mất mạng sau lần mở đầu tiên (`sw.js`). Nút **拼音** trên cùng bật/tắt mọi pinyin. Nút **◐** đổi giao diện: theo máy → sáng → tối.

## Dữ liệu

- Nội dung nằm trong `data/*.json` (xem `data/README.md`). `data/extra_words.json` bổ sung pinyin, nghĩa cho các từ ngày 1, từ phải tra trong bài test và từ học qua chat.
- `data/rieng.enc`: dữ liệu riêng của chủ web (lỗi Claude sửa trong chat, kết quả bài test, đánh giá của Claude), mã hóa bằng khóa chủ (`tools/build_private.py`). Chỉ máy đã nạp khóa chủ (hoặc đã bật đồng bộ) mới dùng; bản thường bắt đầu trống. `tracker.json` công khai chỉ còn danh sách mục ở trạng thái mới.
- Tiến độ lưu trong `localStorage` của trình duyệt (khóa `tocfl.v1`). Đổi máy hoặc xóa dữ liệu trình duyệt sẽ mất, nên thỉnh thoảng bấm **Tải bản sao lưu** ở mục Tiến độ.
- Sau khi sửa file JSON, chạy `python tools/build_bundle.py` để cập nhật `data/bundle.js` (bản gộp dùng khi mở thẳng file `index.html` không qua máy chủ).

## Chạy thử trên máy

```
python -m http.server 8000
```

Rồi mở http://localhost:8000. Thử một ngày khác: thêm `#/?date=2026-12-20` vào địa chỉ (bỏ bằng `#/?date=`).

## Đưa lên điện thoại

Bật GitHub Pages cho nhánh `main` (Settings → Pages → Deploy from a branch). Mở địa chỉ Pages trên điện thoại, chọn "Thêm vào màn hình chính" để dùng như ứng dụng.

## Kho từ TBCL (v1.3)

`data/tbcl.json` có 2.709 từ cấp 1–4 trong danh sách chính thức **TBCL華語文詞表2026修訂版** của 國家教育研究院 (https://coct.naer.edu.tw/page.jsp?ID=41). Trang `#/bank` cho đánh dấu từ đã biết hoặc đưa từ vào ôn tập. Mỗi từ trong `vocab.json` có `tbcl_level`. Tạo lại bằng `python tools/build_tbcl.py <file.xlsx>` (cần `openpyxl`).

## Luyện liên từ (v1.4)

`data/conjunctions.json`: 26 liên từ chia cấp A1–B2, mỗi liên từ có giải thích, ví dụ, 4 câu điền và 2 câu ghép vế. Trang `#/conj` (vào từ Ngữ pháp). A1–B1 mở sẵn, B2 mở khi đã luyện hết B1 và ≥70% không "chưa vững" (hoặc bấm Mở sớm). Câu sai ghi vào mục ngữ pháp tương ứng (`item_id`: g14, g15, g16, g18, g23 hoặc cj..) và vào ôn tập ngày mai.

## Bản máy tính có phông cảnh (v1.7)

Khi màn hình rộng từ 960px trở lên (máy tính), web dùng bố cục riêng. Thanh điều hướng nằm bên trái, nội dung nằm trong khung kính mờ đặt trên phông núi non. Điện thoại giữ nguyên giao diện cũ. Nút **⛰** trên cùng (chỉ hiện trên máy tính) đổi phông: **núi vẽ** → **ảnh thật** → **tắt**. Phông tự đổi theo nút ◐:

- Núi vẽ (`img/bg-day.svg`, `img/bg-night.svg`): bình minh và biển mây khi giao diện sáng, đêm trăng sao khi giao diện tối. Biển mây trôi chậm, và đứng yên nếu máy bật chế độ giảm chuyển động. Tạo bằng code, chạy được khi mất mạng.
- Ảnh thật (`img/photo-day.jpg`, `img/photo-night.jpg`) lấy từ Wikimedia Commons, giấy phép CC BY-SA 4.0. Tên tác giả hiện ở góc phải dưới màn hình: [Biển mây núi Tuyết – Orioncity](https://commons.wikimedia.org/wiki/File:Cloud_Ocean_Taiwan_Big_Snow_Mountain.JPG), [Hoàng hôn trên Ngọc Sơn – 邱文強](https://commons.wikimedia.org/wiki/File:DSC09157_%E5%BE%9E%E7%8E%89%E5%B1%B1%E8%B3%9E%E5%A4%95%E9%99%BD%E9%9B%B2%E6%B9%A7.WDPA_ID_9030.jpg).

## Tối ưu học và đồng bộ (v1.8)

- **Ẩn pinyin kiểu "chạm để xem":** khi tắt **拼音**, pinyin hiện mờ, chạm vào dòng nào thì dòng đó mới hiện. Web đếm số lần bạn phải xem cho mỗi chữ hoặc câu (`S.peeks`). Mục Tiến độ có danh sách "Chữ bạn hay phải xem pinyin".
- **Thi thật khi nghe:** ở chế độ 1 có nút **⏱ Thi thật**. Bài nghe phát một lần, sau đó từng câu hỏi hiện ra với 10 giây, không quay lại được. Hết giờ thì câu đó tính sai.
- **Phím tắt trên máy tính:** 1–4 (hoặc A–D) chọn đáp án, Enter để kiểm tra hoặc sang câu tiếp (trong ô viết cũng dùng được, Shift+Enter để xuống dòng), Space lật thẻ, ← Quên, → Nhớ.
- **Đồng bộ qua GitHub Gist:** vào Tiến độ, mục "Đồng bộ điện thoại và máy tính", dán token GitHub chỉ có quyền `gist`. Tiến độ được lưu vào một gist riêng tư (file `tocfl-progress.json`) và tự gộp giữa các máy: mỗi mục trong sổ lấy bản mới hơn, còn các ngày học được cộng dồn. Cài đặt giao diện (sáng/tối, phông, pinyin) giữ riêng trên từng máy. Token chỉ lưu trong `localStorage` (khóa `tocfl.sync`), không nằm trong bản sao lưu hay trên gist.
- **Tải nhẹ hơn:** `data/bundle.js` chỉ được tải khi mở thẳng file `index.html` mà không có máy chủ, nên lần mở đầu nhẹ hơn khoảng 340 KB.

## Màu thanh điệu và tra từ (v1.9)

- **Màu theo thanh điệu** (nút **聲**, bật sẵn): mỗi chữ Hán và âm tiết pinyin có màu theo thanh: 1 xanh dương, 2 xanh lá, 3 cam, 4 đỏ, thanh nhẹ xám. Thanh lấy từ chính dòng pinyin đi kèm (cách đọc Đài Loan). Câu không có pinyin thì web tách từ theo từ điển (từ vựng + TBCL) để chọn đúng âm của chữ đa âm. Chữ ngoài dữ liệu dùng bảng dự phòng 5.401 chữ phồn thể thường dùng.
- **Tra từ** (nút **查**): khi bật, chạm vào chữ Hán ở bất cứ trang nào sẽ mở thẻ của từ đó, gồm pinyin, Hán Việt, nghĩa, cấp TBCL, nút nghe, nút thêm vào ôn tập và nút "Phân tích cả câu".
- **Trang `#/lookup`** (vào từ mục Từ vựng): dán một câu, web tách thành từng từ như ứng dụng từ điển.
- Mã nằm trong `js/hanzi.js`. Bảng dự phòng pinyin và âm Hán Việt theo từng chữ lấy từ Unicode Unihan (`kMandarin`, `kVietnamese`, các chữ Big5 cấp 1; © Unicode, Inc., Unicode License v3). Bảng này chỉ để tham khảo, nên khi ghép theo từng chữ web có ghi chú "tham khảo".

## Giao diện máy tính mới (v1.10)

- Nội dung không còn nằm trong khung riêng mà đặt thẳng lên phông. Mặc định nội dung rộng hơn và chữ to hơn (115%).
- Mục **Tiến độ → Giao diện trên máy tính** có 4 thanh kéo: độ đục của ô, độ mờ phông phía sau ô, cỡ nội dung và bề rộng nội dung. Kéo là thấy thay đổi ngay. Các chỉnh này lưu riêng trên từng máy và không đồng bộ.
- Trên giao diện, tên danh sách từ hiện là **TOCFL** (dữ liệu vẫn là danh sách TBCL dùng cho kỳ thi TOCFL).

## Mục Cài đặt và giao diện điện thoại (v1.11)

- Thanh điều hướng luôn nằm ở dưới. Trên máy tính, thanh này là một dải nổi ở giữa màn hình.
- Thêm tab **設 Cài đặt** (`#/settings`), gom mọi thiết lập về một chỗ: sáng/tối, phông cảnh (núi vẽ / ảnh thật / tắt), bật/tắt pinyin, màu thanh điệu, tra từ, 4 thanh kéo (độ đục ô, độ mờ phông, cỡ nội dung, bề rộng), đồng bộ Gist, sao lưu và **Kiểm tra bản mới**. Mục Tiến độ chỉ còn số liệu học.
- Điện thoại cũng có phông cảnh và ô trong suốt. Phông được vẽ bằng một lớp cố định (`body::before`), nên chạy được trên iPhone.

## v1.12 (2026-12-12)
- **Nghĩa tiếng Việt cho kho từ TOCFL**: `data/tbcl_vi.json` (khóa = `seq` trong `tbcl.json`) do Claude soạn cho 2.503 từ cấp 1–4 chưa có nghĩa. Hiện trong Kho từ (tìm được theo nghĩa), ô tra từ (ghi "nghĩa do Claude soạn") và thẻ ôn của từ thêm từ kho. Số phân nghĩa ("本1") và ghi chú "(變)" trong pinyin được bỏ khi hiển thị/tra.
- v5.19.0: nghĩa cấp 5–7 đã đọc lại và sửa từng từ. `data/tbcl_vi.json` là bản gốc, sửa thẳng ở đó rồi chạy lại các script dựng dữ liệu; `build_tbcl_vi.py` chỉ điền từ còn thiếu. Từ còn theo CVDICT có số seq trong `cvdict`.
- **Đọc hiểu kiểu TOCFL** (`#/read`): `data/reading.json` → `passages` (28 bài, 60 câu, mức 1–5).
- **Thi thử thích ứng** (`#/mock`): nghe (`listen_items`, phát 1 lần, 10 giây/câu) rồi đọc (giới hạn ~100 giây/câu). Chọn câu theo năng lực ước lượng (EAP, mô hình Rasch có đoán mò), điểm mỗi phần = 47 + 15θ (0–100). Kết quả lưu `S.mocks`, đồng bộ qua Gist.
- **Luyện nói theo** (`#/speak`): 24 câu mẫu (`speaking`) hoặc câu tự nhập; nhận dạng giọng `zh-TW` (Web Speech API), so từng chữ (đúng chữ / cùng âm khác chữ / thiếu); ghi âm và nghe lại bằng MediaRecorder. Không chấm thanh điệu.

## v1.13 (2026-12-13)
- **Giáo trình 當代中文課程** (`#/book`): `data/textbook.json` = từ mới theo bài của quyển 2 (15 bài, 659 từ) và quyển 3 (12 bài, 850 từ), lấy từ bảng 生詞索引 cuối sách (chữ, pinyin, số bài-hội thoại-thứ tự). Nghĩa tiếng Việt do Claude viết. Không chép bài khóa.
- Học theo bài bằng thẻ (`?cards=new|all|quiz`), từ được ghi vào sổ ôn với id `b-<chữ>` (chung với Kho từ) hoặc id của từ vựng web nếu trùng.
- File nghe của sách: người học chọn file mp3 (dạng `02-01.mp3`) trên máy, lưu vào IndexedDB `tocfl-audio` (khóa `<quyển>/<bài>-<track>`), phát trong trang bài học, chỉnh tốc độ 0.75–1×. Không tải lên mạng.

## v1.14 (2026-12-13)
- Trang quyển sách có nút **Nạp file gói** (`goi-giao-trinh.json`): gói riêng chứa bài khóa, bản dịch tiếng Việt, ngữ pháp và bài tập. Gói chỉ lưu trong IndexedDB của máy, **không có trong repo này** (nội dung sách có bản quyền).
- Trang bài hiện bài khóa (pinyin, nghe từng câu, ẩn/hiện tiếng Việt, nút phát file sách), ngữ pháp có ví dụ, câu chọn đáp án và bài tập tự viết có gợi ý.

## v1.15 (2026-12-13)
- Một nút **Chọn file** cho cả quyển: nhận thẳng file zip (không cần giải nén) gồm file nghe và/hoặc file nội dung .json; cũng nhận .json hay .mp3 lẻ. Zip được đọc ngay trong trình duyệt (DecompressionStream cho file nén), mp3 lưu thành Blob để chạy được trên Safari.
- Lỗi khi nạp được hiện ngay trên trang.

## v1.16 (2026-12-13)
- Trang quyển: ô trạng thái nằm trên cùng. Đã nạp thì hiện "✓ Đã nạp file Quyển N · Bài khóa & Ngữ pháp đã được mở khóa" với hai nhãn (file nghe, số bài); nút nạp lại/xóa thu gọn.
- Trang bài không còn dòng nhắc "chưa có file nghe / chưa nạp gói"; nhắc nạp chỉ ở trang quyển.

## v1.17 (2026-12-13)
- Chưa nạp: tiêu đề "⚠️ Chưa nạp file Quyển N". Bỏ dấu 📖 ở từng bài.

## Cách đánh số phiên bản (từ v2.7.1, 2026-12-13)
- Dạng **vX.Y.Z**, mỗi số từ 0 đến 9; khi một số lên tới 10 thì về 0 và số bên trái tăng 1.
- **Y** (số thứ 2): cập nhật lớn (tính năng mới). Khi Y tăng, Z về 0.
- **Z** (số thứ 3): sửa đổi chi tiết nhỏ (giao diện, chữ).
- **X** (số thứ 1): chỉ tăng khi Y vượt quá 9.
- Quy đổi: v1.17 cũ = v2.7.0; lần đổi cách đánh số này (sửa nhỏ) = v2.7.1.

## v2.8.0 (2026-12-13): bộ ký hiệu riêng "Mực & Giấy"
- Thay toàn bộ emoji/ký tự ký hiệu bằng bộ ký hiệu tự vẽ (nét 1,75, khung 24×24), `ic(name)` trong js/app.js.
- 3D chỉ ở chính ký hiệu: nét mực đậm dần + 2 lớp bóng đỏ son. Ô, nút, thông báo giữ phẳng.
- Hiệu ứng khi chạm; ký hiệu có khung thì khung đứng yên, chỉ phần trong chuyển động (riêng đồng hồ hết giờ rung như chuông). Tắt khi máy bật giảm chuyển động.
- Phát / Tạm dừng gộp làm một nút (▶ ⇄ ‖).
- Màu trạng thái chỉ tô nền + viền, chữ giữ màu mực. Thanh điều hướng trên/dưới giữ kiểu chữ Hán.

## v2.8.1 (2026-12-13)
- Bỏ 3D ở ký hiệu (giữ ký hiệu phẳng, vẫn giữ hiệu ứng khi chạm).

## v2.8.2 (2026-12-13)
- Ký hiệu cảnh báo đổi lại tam giác thường (đỉnh hướng lên).

## v2.9.0 (2026-12-13)
- Khen thưởng ngọc bội đủ 6 cấp TOCFL (A1 Bạch ngọc → C2 Đế vương ngọc), mỗi cấp một hộp đựng riêng. Ngọc có chữ (福 鳳 龍) "thở": chữ sáng lên, ánh sáng lan dần ra từng chi tiết rồi tắt dần.
- Tiến độ: 玉匣 Hộp ngọc thay cho dòng "Huy hiệu" (cấp đã đạt, cấp mục tiêu kèm %, cấp chưa đạt). Chạm ô đã đạt để xem lại nghi thức.
- Nghi thức nhận ngọc khi cấp tổng (đọc + nghe) tăng: 恭喜 + 升級 tràn màn hình → tách lên/xuống → rương rơi, niêm phong chéo X → chạm để xé niêm phong, mở nắp → ngọc ra giữa màn hình → "Cất vào Hộp ngọc".
- Màn hoàn thành bộ thẻ: con dấu 好棒, đếm điểm, giấy và đồng vàng rơi, chuông.
- Mã: css/reward.css, js/reward.js (sinh từ bản xem trước đã duyệt).

## v2.9.1 (2026-12-13)
- Nghi thức nhận ngọc tự canh theo chiều cao màn hình thật (máy tính bảng nằm ngang, thanh địa chỉ): 恭喜 không bị cắt, 升級 không che chữ "Chạm vào hộp để mở".
- Trắc nghiệm: đáp án đúng tô xanh rõ, đáp án chọn sai tô đỏ rõ.

## v2.9.2 (2026-12-13)
- Gỡ bản v3.0.0 (kính mờ đều + nền giấy dó) theo yêu cầu; web trở lại như v2.9.1.

## v2.9.3 (2026-12-13)
- Danh sách bài trong giáo trình: mũi tên và số từ đã học nằm gọn bên phải, không còn đè lên chữ.
- Ô "Đã nạp file": dòng "Nạp lại hoặc xóa" có mũi tên gập/mở, không còn khung trắng khi bấm; hai nút cùng hàng, cùng chiều cao.

## v2.9.4 (2026-12-13)
- Tắt pinyin thì pinyin ẩn hẳn, không còn lớp che mờ.
- Ô "Chưa nạp file": mục còn thiếu hiện thành nhãn viền đứt có chữ "Cần nạp:", thẳng hàng; nút "Chọn file" cách đều.

## v2.9.5
- Tắt pinyin: ẩn hẳn mọi dòng pinyin, kể cả dòng đã chạm xem trước đó và dòng pinyin dưới hội thoại giáo trình (bỏ luật làm mờ cũ).
- Trình duyệt luôn hỏi lại bản mới (service worker dùng `cache: no-cache`, file CSS/JS có `?v=`), để bản sửa hiện ngay, không còn dùng CSS cũ.
