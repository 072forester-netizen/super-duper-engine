# Truyện Giao tiếp nhập vai "Phố Nguyệt Hà"

Nội dung viết ở `story.py` (chương 1), `story2.py`, `story3.py`, `story4.py` (mạch đời sống). Chạy `python tools/world/story.py` (cần pypinyin) để sinh `games/world/story.js`; không sửa tay tệp này.
Khung chat mẫu: `games/world/chat.html`, `chat.js`, `chat.css`. Bản 3D (`index.html`, `world.*`, `img/`, `ch.py`, `bg.py`) đang cất, dùng lại sau.

## window.WORLD
- `roles[]`: `{id, zh, vi, ds, chs[]}`. Chương sau mở khi xong chương trước trong cùng vai.
- `chs{id: [tên, mức]}`, `place{bg: tên nơi}` (dùng khi nút không có `pl`).
- `people{id}`: `zh, py, vi, ch` (chữ trên ảnh đại diện), `col` (r g b y o v), `g` (giọng: m, f hoặc rỗng), `tone` [độ cao, tốc độ], `say` (tả cách nói, hiện trong sổ tay).
- `facts[]`: `[cờ hoặc tên nút, người, điều biết được]`, chỉ hiện khi cờ đã có.

## window.STORY
`STORY[chương] = {start, nodes, voc: [[chữ, pinyin, nghĩa, cấp]]}`. Mỗi câu là `[chữ, pinyin, nghĩa]`.

Nút: `who` (rỗng = chữ trong cuốn sổ), `l` câu nói, `pre[]` các câu nói trước đó `{who, l}`, `alt {need, l}` câu thay khi đã có cờ, `nar` lời dẫn, `pl` nơi chốn, `at` [thứ 1–7, phút trong ngày], `g` việc cần làm, `o[]` câu đáp, `end` [tên kết, lời kết].

Câu đáp: `t` (ok hợp, off hơi lệch, bad sai nghĩa), `l`, `r` lời người kia đáp lại, `why` vì sao lệch, `go` nút kế (không có thì người kia đáp rồi chọn lại), `rel` thiện cảm cộng trừ, `set` cờ bật lên, `need` cờ phải có mới hiện, `by` lý do hiện câu đó, `nat` cách người Đài Loan hay nói.

## Khung chat phải giữ
- Cờ dùng chung mọi vai và mọi chương; đi qua nút hay tới kết nào cũng bật cờ mang tên nút đó. Chơi lại chương thì xóa cờ của chương ấy. Tên nút không trùng giữa các chương.
- Giờ ảo: vào nút có `at` thì đồng hồ nhảy tới giờ đó nếu muộn hơn; mỗi câu người chơi nhắn cộng một phút. Lời thoại có nhắc giờ nên không đổi quy tắc này.
- Sai thì phải nói được câu hợp mới đi tiếp. Tối đa 4 câu đáp một lượt.
- Cuối chương: câu cần sửa, người Đài Loan hay nói, từ trong chương. Có sổ tay nhân vật.
- Lưu ở localStorage `choi.world2`.

## Cấp câu thoại (A2, B1, B2)
Người chơi chọn cấp; cốt truyện giữ nguyên, câu thoại đổi. Câu gốc là B1, câu A2 và B2 viết ở `level4.py`. `STORY[chương].lvs` là các cấp đã có (mảng rỗng: chương chưa chia cấp, cấp nào cũng dùng câu gốc).
Khung chat gọi `storyAt(chương, cấp)`, nhận về đúng hình dạng của `STORY[chương]` với câu của cấp đó. Tên nút, thứ tự câu đáp, nút kế, cờ, điểm quý mến giống nhau ở mọi cấp, nên đổi cấp giữa chừng vẫn chơi tiếp được.

## Giọng thu sẵn
`python tools/world/voice.py THƯ_MỤC_MÔ_HÌNH [chương ...]` thu cả chương thành `games/world/voice/<chương>.mp3` và ghi bảng tra `games/world/voice.js`: `window.VOICE[chương]["người|câu chữ Hán"] = [byte đầu, số byte, mã]` (người chơi, chữ trong sổ, từ vựng: người là chuỗi rỗng). Cắt đúng đoạn byte đó ra Blob `audio/mpeg` là phát được. Khung chat tìm trong bảng này trước, không có mới dùng giọng của máy. App Claude trên Android và WebView không có giọng của máy.
Giọng từng người ở `CAST`. Mô hình Kokoro v1.1-zh, giấy phép Apache 2.0.
