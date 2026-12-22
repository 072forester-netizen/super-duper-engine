# Nội dung trò 播 Nghe hội thoại

Mỗi tệp `.txt` là một cấp. Sửa ở đây rồi chạy `python3 tools/build_conv.py` (cần `pypinyin`) để sinh `games/data/conv.json`.

    # mã cấp loại          loại: r = nghe một câu, chọn câu đáp · d = hội thoại · p = một người nói (thêm tên: 廣播, 新聞, 留言…)
    m 中文=nghĩa            câu của giọng nam (m) hoặc giọng nữ (f)
    ? 中文=nghĩa            câu hỏi (loại r không cần)
    * 中文=nghĩa            đáp án đúng
    - 中文=nghĩa            đáp án sai (đủ ba)
    ! tiếng Việt            vì sao, một hoặc hai câu, nhắc đúng chỗ trong bài nghe

Một bài nghe có tối đa ba câu hỏi. Không đổi mã đã phát hành (lịch gặp lại dựa vào mã).
Tự viết theo dạng đề mẫu trên tocfl.edu.tw, không chép đề. Đáp án sai phải nghe có vẻ đúng nhưng trái với bài nghe.
