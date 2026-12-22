# Kho câu Điền từ (từ bản 2.20.0)

Mỗi cấp một tệp: a1 a2 b1 b2 c1 c2 c3 (c3 = C2+). `python3 tools/build_drill.py` đọc cả thư mục, tự kiểm rồi ghi `games/data/drill.json`.

- Câu từ vựng: `câu có [đáp án]|nhiễu nhiễu nhiễu|nghĩa|manh mối (có thể bỏ)`
- Câu ngữ pháp: thêm `@mã|` ở đầu, mã và đáp án phải có trong `fill_use.txt`
- Đoạn văn: dòng `# mã|loại bài`, một dòng chữ Hán với `[đáp án/nhiễu nhiễu nhiễu]`, một dòng nghĩa
- Nghĩa của lựa chọn không có trong bảng từ TBCL: `gloss.txt`, `từ|pinyin|nghĩa`

Bốn lựa chọn cùng loại từ và chỉ một đáp án hợp lý. Không đổi mã đoạn và câu đã phát hành: lịch gặp lại dựa vào chúng.
