# Truyện Giao tiếp nhập vai "Phố Nguyệt Hà"

Nội dung viết ở `story.py` (chương 1), `story2.py`, `story3.py`, `story4.py` (mạch đời sống), `story5.py` (mạch người thuê nhà), `story6.py` (mỗi vai một tình huống mới), `story7.py` (mười vai mới, mỗi vai một chương; lời thoại ở `story7a.txt`, `story7b.txt`, cả ba bộ câu cạnh nhau, cách viết ở đầu `story7.py`), `story8.py` (đợt 25 truyện trải band A, B, C; lời thoại ở `story8a.txt`, `story8b.txt`, `story8c.txt`), `story9.py` (chương sau của sáu truyện dài; lời thoại ở `story9a.txt` tới `story9g.txt`), `story10.py` (mười truyện dài mới; lời thoại ở `story10a.txt`, `story10b.txt`, `story10c.txt, story10d.txt đến story10f.txt (chương 2), story10g.txt đến story10i.txt (chương 3), story10j.txt đến story10l.txt (chương 4), story10m.txt đến story10o.txt (chương 5, chương kết)`). Chạy `python tools/world/story.py` (cần pypinyin) để sinh `games/world/story.js`; không sửa tay tệp này.
Khung chat mẫu: `games/world/chat.html`, `chat.js`, `chat.css`. Bản 3D (`index.html`, `world.*`, `img/`, `ch.py`, `bg.py`) đang cất, dùng lại sau.

## window.WORLD
- `roles[]`: `{id, zh, vi, ds, chs[], g, band}`; `g` (m, f) là giọng câu người chơi, có từ `story7.py` trở đi; `band` (A, B, C) chỉ truyện của `story8.py` có, hiện ở thẻ vai. Chương sau mở khi xong chương trước trong cùng vai.
- `chs{id: [tên, mức]}`, `place{bg: tên nơi}` (dùng khi nút không có `pl`).
- `people{id}`: `zh, py, vi, ch` (chữ trên ảnh đại diện), `col` (r g b y o v), `g` (giọng: m, f hoặc rỗng), `tone` [độ cao, tốc độ], `say` (tả cách nói, hiện trong sổ tay).
- `facts[]`: `[cờ hoặc tên nút, người, điều biết được]`, chỉ hiện khi cờ đã có.

## window.STORY
`STORY[chương] = {start, nodes, voc: [[chữ, pinyin, nghĩa, cấp]], gram, up}`. `gram: [[mẫu, giải thích, [ví dụ, pinyin, nghĩa]]]` là ngữ pháp trong chương, hiện ở màn kết (chỉ truyện `story8.py` có). `up`: -1 với chương band A, 1 với band C, để `TALK` tính đúng độ khó. Mỗi câu là `[chữ, pinyin, nghĩa]`.

Nút: `who` (rỗng = chữ trong cuốn sổ), `l` câu nói, `pre[]` các câu nói trước đó `{who, l}`, `alt {need, l}` câu thay khi đã có cờ, `nar` lời dẫn, `pl` nơi chốn, `at` [thứ 1–7, phút trong ngày], `wx` thời tiết ("mua": mưa từ nút này, "": tạnh; không có: giữ như trước), `g` việc cần làm, `o[]` câu đáp, `end` [tên kết, lời kết].

Câu đáp: `t` (ok hợp, off hơi lệch, bad sai nghĩa), `l`, `r` lời người kia đáp lại, `why` vì sao lệch, `go` nút kế (không có thì người kia đáp rồi chọn lại), `rel` thiện cảm cộng trừ, `set` cờ bật lên, `need` cờ phải có mới hiện, `by` lý do hiện câu đó, `nat` cách người Đài Loan hay nói.

## Khung chat phải giữ
- Cờ dùng chung mọi vai và mọi chương; đi qua nút hay tới kết nào cũng bật cờ mang tên nút đó. Chơi lại chương thì xóa cờ của chương ấy. Tên nút không trùng giữa các chương.
- Giờ ảo: vào nút có `at` thì đồng hồ nhảy tới giờ đó nếu muộn hơn; mỗi câu người chơi nhắn cộng một phút. Lời thoại có nhắc giờ nên không đổi quy tắc này.
- Dưới mỗi câu đáp có nghĩa tiếng Việt (`l[2]`), nút "Việt" bật tắt, mặc định bật (người dùng yêu cầu 2026-12-23).
- Sai thì phải nói được câu hợp mới đi tiếp. Tối đa 4 câu đáp một lượt.
- Cuối chương: câu cần sửa, người Đài Loan hay nói, từ trong chương. Có sổ tay nhân vật.
- Lưu ở localStorage `choi.world2`.

## Ba bộ câu, máy tự ước tính cấp
Người chơi không chọn cấp (người dùng quyết định 2026-12-22). Mỗi lượt có ba bộ câu cùng cốt truyện: A2 (dễ), B1 (câu gốc), B2 (khó), viết ở `level4.py` (đời sống), `level_an.py` (du học sinh), `level_hai.py` (nhân viên quán), `level_bao.py` (văn phòng), `level_giao.py` (giao hàng), `level_thue.py` (người thuê nhà), `level6.py` (sáu chương của `story6.py`). Tên nút, thứ tự câu đáp, nút kế, cờ, điểm quý mến giống nhau ở cả ba bộ.
Khung chat dùng `window.TALK` (trong `story.js`), không gọi `storyAt` nữa:
- `TALK.node(sv, run, id)`: nút của lượt này, đúng hình dạng nút trong `STORY`. Lấy bộ câu gần sức người chơi, ưu tiên bộ chưa gặp nên chơi lại thấy câu khác. `sv` là phần lưu lâu dài, `run` là ván đang chơi có `run.k`; hàm ghi thêm vào hai thứ này nên phải lưu cả hai.
- `TALK.mark(sv, run, id, ok, opts)`: gọi một lần cho câu đáp đầu tiên của mỗi lượt, `opts` là các câu đáp đang hiện.
- `TALK.level(sv)`: `A1`, `A2`, `B1`, `B2`, hoặc rỗng khi chưa đủ 6 lượt. `run.by`: `[[đúng, tổng], …]` theo dễ, vừa, khó. Là ước tính trong trò, không phải điểm thi.
- Nút có `tie`: phải cùng bộ câu với nút đó vì lời thoại nhắc lại chi tiết.

## Ôn câu sai ngay trong truyện
Chọn sai một cặp dễ nhầm (`review.py`, 40 cặp) thì chương sau một người quen nhắn tin riêng, bắt chọn lại cặp ấy trong tình huống khác. Trả lời đúng: ba chương sau hỏi lần nữa, đúng hai lần liền thì thôi. Trả lời sai: chương kế gặp lại. Nhiều nhất hai tin một chương, chỉ lúc truyện đổi nơi hoặc nhảy giờ; người nhắn đã gặp trong vai đang chơi và không có mặt trong chương này. Không đụng tới cốt truyện, `TALK`, giờ ảo hay thiện cảm.
Khung chat gọi `window.AGAIN` (trong `story.js`):
- `AGAIN.miss(sv, run, zh)`: mỗi lần chọn câu không hợp trong truyện, `zh` là chữ Hán của câu đã chọn.
- `AGAIN.next(sv, run, id)`: trước khi hiện nút `id`. Trả về `null` hoặc tin `{id, name, note, who, l, o: [{t, l, r}]}`; `run.id` phải được lưu là `id` trước đó để tải lại trang vẫn ra đúng tin. Khung tự xáo câu đáp.
- `AGAIN.done(sv, run, id, ok)`: một lần, cho câu đáp đầu tiên. Chọn sai thì hiện `r`, `note`, rồi cho chọn lại tới khi đúng.
- `AGAIN.summary(sv, run)`: `{got, miss, wait}` cho màn cuối chương.
Lưu ở `sv.rv` (`{c, m, ok}`, cần đồng bộ giữa các máy) và `run.rv`. Không đổi id cặp đã phát hành. Mười vai của `story7.py` chưa có cặp ôn (mỗi vai mới một chương nên chưa có người quen để nhắn lại). Khung web thêm `sv.rv.t`, giữ nguyên. Không có tiếng đúng sai.

## Giọng đọc
Dùng giọng Google của máy (speechSynthesis, zh-TW), chỉ hai giọng: nhân vật nam giọng nam, nhân vật nữ giọng nữ, theo `people[].g`. Câu của người chơi đọc theo vai: 阿海, 阿寶, 阿德, 小武 (tien), 阿強 (xuong), 阿福 (bep), 阿山 (tra), 阿龍 (phim) là nam; 阿梅, 阿蘭 (cham), 小春 (thuy), 阿玉 (dan), 小雪 (sach), 阿月 (banh) là nữ; 明安 không nêu giới tính thì dùng giọng nữ mặc định. Máy không cho chọn giọng nam thì hạ độ cao. `tone` không còn dùng.

## Giọng thu sẵn (tạm cất 2026-12-22)
Người dùng bảo tạm ngưng thu giọng từng người. Gói 9 chương đã thu: thư mục dự án `tocfl-content/games/giong-thu-san/`. Cách dùng khi bật lại:
`python tools/world/voice.py THƯ_MỤC_MÔ_HÌNH [chương ...]` thu cả chương thành `games/world/voice/<chương>.mp3` và ghi bảng tra `games/world/voice.js`: `window.VOICE[chương]["người|câu chữ Hán"] = [byte đầu, số byte, mã]` (người chơi, chữ trong sổ, từ vựng: người là chuỗi rỗng). Cắt đúng đoạn byte đó ra Blob `audio/mpeg` là phát được. Khung chat tìm trong bảng này trước, không có mới dùng giọng của máy. App Claude trên Android và WebView không có giọng của máy.
Giọng từng người ở `CAST`. Mô hình Kokoro v1.1-zh, giấy phép Apache 2.0.

## Giọng tiếng Việt (người dùng chọn 2026-12-23: miền Nam)

Dùng cho mọi bản dịch của các trò: ba, dạ, nha, ha, ly, chén (cơm), tô (mì, canh), dĩa, muỗng, dù, nón, mền, trái (cam), trái cây, heo, đậu hũ, mắc, trễ, bệnh, té, dơ, lượm, quẹo, đậu xe, kẹt xe, xe lửa, xe hơi, máy lạnh, cúp điện, hẻm, tiệm sách, tụi mình, hồi nãy, vậy (thay "thế"), đó (thay "đấy"), ngàn.
Tầng có số giữ chữ "tầng" (二樓 = tầng hai), vì "lầu hai" ở miền Nam là tầng ba; "trên lầu / dưới lầu" thì dùng được.
Đổi tên nơi chốn của cảnh thì phải sửa cả bảng PLACE trong games/talk.js.
