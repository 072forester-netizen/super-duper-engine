# Đề thi thử TOCFL (考)

`nghe-a.txt`, `doc-a.txt`: Band A. `doc-b.txt`, `doc-c.txt`: đọc hiểu Band B, C. Nghe Band B, C lấy từ `tools/conv`, điền từ lấy từ các đoạn văn của `tools/fill`.
Sửa xong chạy `python3 tools/build_exam.py` (cần `pypinyin`) để sinh `games/data/exam.json`; thêm `--py` để soát pinyin.

    # mã cấp loại        p1–p5 = các phần của Band A; 文, 公告, 信, 廣告, 表… = bài đọc hiểu
    ~ hình               tên hình cách nhau bằng dấu cách, `;` xuống hàng, `x*3` lặp, `!x` cấm; time=7:30, price=250, date=10/5
    m / f 中文=nghĩa      câu của giọng nam, giọng nữ
    | đoạn văn           [] dòng của thông báo hoặc bảng (ô cách bằng ｜)      = bản dịch
    ? 中文=nghĩa @loại    ct chi tiết, yc ý chính, ld lý do, sl suy luận, td ý định, nt nghĩa từ
    * đáp án đúng (đứng đầu)      - đáp án sai      + sáu ý của phần điền đoạn, ý cuối là ý dư
    ! vì sao

Câu tự soạn theo dạng đề, không chép đề của TOCFL. Không đổi mã đã phát hành (sổ câu sai dựa vào mã).
Hình: Fluent Emoji Flat của Microsoft, giấy phép MIT (`games/data/exam-LICENSE.txt`), chỉ giữ hình đang dùng ở `hinh.json`.
Thêm hình mới: `python3 tools/build_exam.py --hinh <icons.json của gói @iconify-json/fluent-emoji-flat>`.
