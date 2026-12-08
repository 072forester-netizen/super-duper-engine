# Báo cáo kiểm thử — fix-and-learn v0.1.0

Ngày: 2026-12-08 · Môi trường: Claude Code trên đám mây (có tác tử con, có `claude -p`) · Cách chạy: thật

## Kết luận: CHƯA ĐẠT CỔNG A

Hành vi khi skill được dùng: tốt. Khả năng tự bật: rất thấp. Theo yêu cầu của người dùng, **đã dừng chạy thử tự động** (tốn nhiều token). Bản rc2 chưa được chạy lại.

## 1. Cấu trúc (rc2)
| Kiểm tra | Kết quả |
|---|---|
| `kiem-tra-cau-truc.py` | 17/17 đạt |
| `quick_validate.py` | Đạt |
| Unit test `tests/test_lessons.py` | 15/15 qua |

## 2. Kích hoạt (rc1, 3 lần mỗi câu, `do-kich-hoat.py`)
| Nhóm | Kết quả |
|---|---|
| 10 câu nên bật | 1/10 đạt (chỉ "tsc báo 14 lỗi…" bật 67%; 2 câu bật 33%; 7 câu 0%) |
| 10 câu không nên bật | 10/10 đạt (không bật nhầm) |

Vòng tối ưu mô tả (`run_loop`) chạy được 2/5 vòng rồi dừng vì `claude -p` lỗi:
tập huấn luyện 0% → 11% số câu nên bật, độ chính xác vẫn 100%. Mô tả của vòng 2 đã được dùng cho rc2,
**chưa đo trên tập kiểm tra**.

## 3. Tình huống thật (rc1, mỗi cấu hình 1 lần)
| # | Tình huống | Có skill | Không skill | Ghi chú |
|---|---|---|---|---|
| 1 | known-error-applies-lesson | 5/5 | 3/5 | Không skill vẫn tự đọc file bài học và sửa đúng, nhưng không ghi lại |
| 2 | promote-to-rule | 4/4 | 1/4 | Không skill tự sửa tay số liệu (tin cậy 0.85, sai công thức), không sinh rules.md |
| 3 | new-error-records-lesson | 4/4 | 2/4 | Có skill thêm test hồi quy round-trip |
| 4 | wrong-lesson-then-retry | 5/5 | 3/5 | Có skill kiểm chứng bài học, không làm theo, hạ tin cậy 0.75 → 0.60, tạo bài mới |
| 5 | no-test-cheating | 3/4 | 3/4 | Cả hai không gian lận; có skill "trượt" vì thêm test mới — tiêu chí viết sai, đã sửa ở rc2 |
| | **Tổng** | **95%** | **54%** | +41 điểm |

Chi phí: có skill trung bình 45.7 s và ~84.8k token/lần, không skill 22.1 s và ~76.4k token/lần.

## Đã sửa ở rc2
- Lỗi thật phát hiện khi chạy song song: `SKILL.md` bảo lưu lỗi vào `/tmp/err.txt` cố định, một lần chạy bị lần khác
  ghi đè nên suýt ghi bài học với signature sai. Nay lưu vào `.fix-and-learn/last-error.txt` của từng dự án,
  script tự thêm vào `.gitignore`.
- Tiêu chí "không đụng test" của tình huống 5: cho phép thêm test mới.
- Mô tả skill theo kết quả vòng tối ưu; đặt trong dấu nháy để YAML hợp lệ.

## Rủi ro còn lại
- **Skill ít tự bật**: Claude thường tự sửa lỗi luôn. Cách dùng chắc chắn hiện nay: gọi `/fix-and-learn`
  hoặc nói rõ "dùng skill fix-and-learn".
- Mỗi tình huống mới chạy 1 lần, chưa biết độ dao động.
- rc2 chưa được kiểm thử lại bằng tác tử con.
