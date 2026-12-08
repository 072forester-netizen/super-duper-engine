# super-duper-engine

Skill **fix-and-learn** cho Claude Code: sửa lỗi code/build/test, rồi học từ mỗi lỗi để lần sau
sửa nhanh hơn và không gặp lại. Kế hoạch đầy đủ: [PLAN.md](PLAN.md).

## Cài đặt

- Dùng trong repo này: skill đã nằm ở `.claude/skills/fix-and-learn/`, Claude Code tự nhận.
- Dùng cho mọi dự án: chép thư mục `.claude/skills/fix-and-learn/` vào `~/.claude/skills/`.

Cần Python 3.9 trở lên, không cần cài thêm gì.

## Cách hoạt động

1. Trước khi build/test: làm theo quy tắc phòng ngừa trong `.fix-and-learn/rules.md` (nếu có).
2. Gặp lỗi: tra kho bài học `.fix-and-learn/lessons/` bằng thông báo lỗi đã chuẩn hóa.
3. Sửa (theo bài học cũ, hoặc gỡ lỗi từ đầu nếu là lỗi mới), chạy lại test, tự lặp tối đa 5 vòng.
4. Test qua: ghi bài học mới hoặc cập nhật độ tin cậy của bài học cũ.
5. Bài học gặp ≥ 3 lần và tin cậy ≥ 0.8: tự thành quy tắc phòng ngừa.

Nên commit thư mục `.fix-and-learn/` của mỗi dự án để cả nhóm dùng chung bài học.

## Phát triển

```bash
python3 -m unittest discover -s tests          # unit test cho scripts/lessons.py
```

Bộ kiểm thử hành vi của skill nằm ở `.claude/skills/fix-and-learn/evals/` (5 tình huống, định dạng
skill-studio / `claude plugin eval`).
