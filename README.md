# TOCFL Band B — web học mỗi ngày

Trang web tĩnh, dùng chính trên điện thoại, để học lên TOCFL cấp 3 (Band B). Chữ Phồn thể, pinyin đọc theo Đài Loan.

## Có gì

| Mục | Làm gì |
|---|---|
| **Hôm nay** | Việc của ngày theo `schedule.json` (2 giờ, T2–T7 học, Chủ nhật thi thử), số thẻ cần ôn, chuỗi ngày học, số ngày tới kỳ thi |
| **Ôn tập** | Thẻ lật cho mọi từ và điểm ngữ pháp đến hạn; mục "chưa vững" lên trước. Bấm Nhớ/Quên để dời lịch ôn (1, 3, 7, 14, 30, 60 ngày) |
| **Từ vựng** | 12 chủ đề × 10 từ: danh sách đầy đủ hoặc học bằng thẻ lật, nghe đọc từ và câu ví dụ |
| **Viết** | 12 bộ × 4 câu (điền trống, sửa câu, dịch), tự chấm và giải thích; sai thì điểm ngữ pháp thành "chưa vững" |
| **Nghe** | 12 bài, đọc bằng giọng zh-TW của máy, 3 chế độ (chỉ nghe → chữ Hán → đầy đủ), 3 tốc độ, câu hỏi trắc nghiệm |
| **Tiến độ** | Lịch các ngày đã học, trình độ ước lượng, sổ theo dõi, danh sách "chưa vững" kèm ghi chú lỗi, ô ghi lỗi từ tin nhắn với Claude, sao lưu / nhập |

Nút **拼音** trên cùng bật/tắt mọi pinyin. Nút **◐** đổi giao diện: theo máy → sáng → tối.

## Dữ liệu

- Nội dung nằm trong `data/*.json` (xem `data/README.md`). `data/extra_words.json` bổ sung pinyin, nghĩa cho các từ ngày 1, từ phải tra trong bài test và từ học qua chat.
- Tiến độ lưu trong `localStorage` của trình duyệt (khóa `tocfl.v1`). Đổi máy hoặc xóa dữ liệu trình duyệt sẽ mất, nên thỉnh thoảng bấm **Tải bản sao lưu** ở mục Tiến độ.
- Sau khi sửa file JSON, chạy `python tools/build_bundle.py` để cập nhật `data/bundle.js` (bản gộp dùng khi mở thẳng file `index.html` không qua máy chủ).

## Chạy thử trên máy

```
python -m http.server 8000
```

Rồi mở http://localhost:8000. Thử một ngày khác: thêm `#/?date=2026-12-20` vào địa chỉ (bỏ bằng `#/?date=`).

## Đưa lên điện thoại

Bật GitHub Pages cho nhánh `main` (Settings → Pages → Deploy from a branch). Mở địa chỉ Pages trên điện thoại, chọn "Thêm vào màn hình chính" để dùng như ứng dụng.
