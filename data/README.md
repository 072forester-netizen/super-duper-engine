# Nội dung học TOCFL Band B (chuẩn bị cho trang web)

Soạn ngày 2026-12-10. Chỉ có nội dung, chưa có giao diện. Mọi file là JSON UTF-8, chữ Phồn thể, pinyin đọc theo Đài Loan, nên sau này trang web chỉ cần đọc file là dùng được.

| File | Nội dung |
|---|---|
| `vocab.json` | 120 từ, 12 chủ đề × 10 từ. Mỗi từ có: chữ Hán, pinyin, Hán Việt, từ loại, nghĩa, 1 câu ví dụ (chữ Hán + pinyin + dịch). |
| `writing.json` | 12 bộ bài tập × 4 câu (điền chỗ trống, sửa câu sai, dịch Việt→Trung), bám các lỗi bạn đã mắc. Mỗi câu có đáp án, pinyin, giải thích tiếng Việt. |
| `listening.json` | 12 kịch bản nghe (hội thoại, thông báo, bản tin), mỗi bài 3 câu hỏi trắc nghiệm kiểu TOCFL, có đáp án và giải thích. Dùng từ của chủ đề cùng ngày. |
| `schedule.json` | Khung 2 giờ/ngày T2–T7, Chủ nhật thi thử; lịch cụ thể 2 tuần đầu (14–27/12/2026); các giai đoạn tới kỳ thi tháng 6/2027. |
| `tracker.json` | Sổ theo dõi từ vựng **và** ngữ pháp: trạng thái, ngày gặp, số lần sai, ngày nhắc ôn kế tiếp, ghi chú lỗi. |

## Liên kết giữa các file
- Ngày học thứ N dùng `t0N` (từ vựng), `w0N` (viết), `l0N` (nghe). Bộ viết `w0N` ứng với điểm ngữ pháp `g0N` trong tracker.
- Chủ nhật: nghe lại 6 bài của tuần, kiểm tra 60 từ, viết 1 đoạn văn theo đề trong `schedule.json`.

## Sổ theo dõi (tracker.json)
- Trạng thái: `chua_hoc` → `moi` → `chua_vung` / `da_vung`.
- Nguồn ghi nhận: `lesson` (bài học), `test` (bài test, thi thử), `chat` (câu tiếng Trung bạn tự viết khi nhắn với Claude).
- Nhắc ôn theo khoảng 1, 3, 7, 14, 30, 60 ngày. Sai một lần thì quay về "chưa vững", +1 số lần sai, nhắc lại ngày mai. Đúng liên tiếp đủ lâu thì thành "đã vững". Quy tắc chi tiết ở `srs_rules`.
- Đã ghi sẵn: 7 điểm ngữ pháp "chưa vững" và 4 từ "chưa vững" từ bài test ngày 3/12, 10 từ ngày 1 ở trạng thái "mới". Tất cả hẹn ôn ngày 11/12.

## Gợi ý cho trang web sau này
- Bật/tắt pinyin: ẩn mọi trường `pinyin`, `answer_pinyin`, `q_pinyin`.
- Nghe: đọc trường `zh` bằng giọng TTS zh-TW của điện thoại.
- Lưu dữ liệu: chỉ `tracker.json` thay đổi khi học; có thể lưu trong localStorage và xuất/nhập file để sao lưu.

## Lưu ý
- Danh sách từ do Claude chọn theo trình độ cấp 3–4, chưa đối chiếu từng từ với danh sách 8000 từ chính thức. Một số từ là từ đời sống Đài Loan (悠遊卡, 健保卡).
- Bài nghe số 11 là nội dung hư cấu để luyện nghe, không phải số liệu thật.
