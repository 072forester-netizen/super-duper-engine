# Kế hoạch: Skill tự học sau mỗi lần thực hiện ("Self-Learning Skill")

## 1. Mục tiêu

Xây dựng một **skill** (gói hướng dẫn + script mà AI agent như Claude Code dùng để làm một việc)
có khả năng **tự cải thiện sau mỗi quá trình**:

1. Thực hiện nhiệm vụ theo quy trình hiện có (playbook).
2. Ghi lại diễn biến: bước nào chạy tốt, bước nào lỗi, người dùng sửa gì.
3. Rút ra bài học (lesson) có cấu trúc.
4. Cập nhật playbook để lần sau làm tốt hơn — nhưng có kiểm soát (review, kiểm thử, có thể rollback).

Ví dụ áp dụng: "cách deploy dự án", "cách viết báo cáo tuần", "cách sửa lỗi build",
"cách tạo slide theo mẫu công ty"…

## 2. Kiến trúc tổng quan

```
           ┌──────────────┐
  Yêu cầu ─▶  1. Truy hồi  │  đọc SKILL.md + lessons liên quan
           └──────┬───────┘
                  ▼
           ┌──────────────┐
           │ 2. Thực hiện │  làm theo playbook, ghi log từng bước
           └──────┬───────┘
                  ▼
           ┌──────────────┐
           │ 3. Đánh giá  │  thành công? lỗi? người dùng sửa gì?
           └──────┬───────┘
                  ▼
           ┌──────────────┐
           │ 4. Rút bài học│  tạo lesson có cấu trúc
           └──────┬───────┘
                  ▼
           ┌──────────────┐
           │ 5. Hợp nhất  │  gộp / loại trùng / nâng thành quy tắc
           └──────┬───────┘
                  ▼
           ┌──────────────┐
           │ 6. Kiểm định │  chạy eval; đạt → cập nhật, không đạt → rollback
           └──────────────┘
```

## 3. Cấu trúc thư mục đề xuất

```
learning-skill/
├── SKILL.md                 # Mô tả skill + quy trình chính (playbook "đang dùng")
├── playbook/
│   ├── steps.md             # Các bước chuẩn, được cập nhật dần
│   └── rules.md             # Quy tắc rút ra từ nhiều lesson ("luôn…", "không bao giờ…")
├── memory/
│   ├── runs/                # Log từng lần chạy: YYYY-MM-DD-<id>.json
│   └── lessons/             # Bài học: <slug>.md (mỗi file một bài học)
├── scripts/
│   ├── log_run.py           # Ghi log một lần chạy
│   ├── reflect.py           # Sinh lesson từ log (gọi LLM hoặc theo template)
│   ├── consolidate.py       # Gộp lesson trùng, tăng/giảm độ tin cậy, nâng thành rule
│   └── evaluate.py          # Chạy bộ test để so sánh playbook cũ/mới
├── evals/
│   └── cases/               # Tình huống mẫu + kết quả mong đợi
└── CHANGELOG.md             # Lịch sử thay đổi playbook (để rollback)
```

## 4. Mô hình dữ liệu

### 4.1 Log một lần chạy (`memory/runs/*.json`)
```json
{
  "id": "2026-12-08-001",
  "task": "deploy ứng dụng web lên staging",
  "playbook_version": "v7",
  "steps": [
    {"name": "build", "status": "ok", "duration_s": 42},
    {"name": "migrate-db", "status": "error", "error": "timeout", "fix": "tăng timeout lên 120s"}
  ],
  "outcome": "success_after_fix",
  "user_feedback": "Nhớ chạy migrate trước khi build",
  "notes": "..."
}
```

### 4.2 Bài học (`memory/lessons/*.md`)
```markdown
---
id: migrate-before-build
trigger: "khi deploy có thay đổi schema DB"
confidence: 0.6        # tăng khi được xác nhận lại, giảm khi sai
seen: 3                # số lần gặp
last_seen: 2026-12-08
source_runs: [2026-12-01-002, 2026-12-08-001]
---
Chạy migrate DB **trước** bước build.
**Vì sao:** build đọc schema để sinh type; schema cũ gây lỗi.
**Áp dụng:** kiểm tra thư mục migrations/ có file mới không trước khi build.
```

## 5. Vòng học chi tiết

| Bước | Việc cần làm | Kết quả |
|------|--------------|---------|
| Truy hồi | Tìm lesson có `trigger` khớp nhiệm vụ (từ khóa, hoặc embedding nếu nhiều) | Danh sách ≤ 5 lesson liên quan nhất, đưa vào ngữ cảnh |
| Thực hiện | Làm theo `steps.md` + `rules.md`, ghi lại từng bước | File log |
| Đánh giá | Kết hợp: tín hiệu tự động (test pass/fail, exit code) + phản hồi người dùng | `outcome` |
| Rút bài học | Prompt "phản tư": *Điều gì bất ngờ? Lần sau nên làm khác gì? Áp dụng khi nào?* | 0–3 lesson mới |
| Hợp nhất | Lesson trùng → gộp, `seen += 1`, `confidence` tăng; lesson bị bác bỏ → giảm | Kho lesson gọn |
| Nâng cấp | Lesson có `seen ≥ 3` và `confidence ≥ 0.8` → chuyển thành rule trong `rules.md` / sửa `steps.md` | Playbook phiên bản mới |
| Kiểm định | Chạy `evals/` với playbook mới; điểm không giảm → chấp nhận | Cập nhật hoặc rollback |

## 6. Nguyên tắc an toàn & chất lượng

- **Không tự sửa playbook ngay sau một lần chạy**: chỉ tạo lesson; cần lặp lại nhiều lần mới nâng thành quy tắc.
- **Con người duyệt** các thay đổi lớn (xóa bước, đổi thứ tự, thêm lệnh nguy hiểm). Có thể dùng PR/diff để duyệt.
- **Phiên bản hóa** playbook bằng git + `CHANGELOG.md`, rollback dễ dàng.
- **Lão hóa (decay)**: lesson lâu không dùng giảm `confidence`, quá ngưỡng thì lưu trữ.
- **Không lưu bí mật** (mật khẩu, token) vào log/lesson; lọc trước khi ghi.
- **Giới hạn ngữ cảnh**: chỉ nạp lesson liên quan, tránh SKILL.md phình to.

## 7. Lộ trình triển khai

| Giai đoạn | Thời gian | Nội dung | Tiêu chí hoàn thành |
|-----------|-----------|----------|----------------------|
| **0. Chọn nhiệm vụ mẫu** | 0.5 ngày | Chọn 1 việc cụ thể, lặp lại thường xuyên, đo được kết quả | Có mô tả nhiệm vụ + 5 tình huống eval |
| **1. MVP thủ công** | 1–2 ngày | `SKILL.md`, `steps.md`, cuối mỗi lần chạy agent tự ghi lesson dạng markdown | Sau 5 lần chạy có ≥ 3 lesson hữu ích |
| **2. Tự động ghi log & phản tư** | 2–3 ngày | `log_run.py`, `reflect.py`; tích hợp hook "kết thúc phiên" (vd. Stop hook của Claude Code) | Log + lesson sinh tự động sau mỗi lần |
| **3. Hợp nhất & nâng cấp** | 2–3 ngày | `consolidate.py`: gộp trùng, confidence, decay, đề xuất rule | Kho lesson không trùng; có đề xuất rule |
| **4. Đánh giá & kiểm soát** | 2–3 ngày | `evaluate.py`, so sánh phiên bản; cổng duyệt bởi người | Mỗi thay đổi playbook có điểm eval kèm theo |
| **5. Mở rộng** | tùy | Truy hồi bằng embedding, nhiều skill dùng chung kho lesson, dashboard theo dõi tiến bộ | — |

## 8. Chỉ số đo lường

- Tỉ lệ thành công ngay lần đầu (không cần sửa).
- Số lần người dùng phải can thiệp / sửa mỗi lần chạy.
- Thời gian hoàn thành trung bình.
- Điểm eval theo phiên bản playbook (phải tăng dần hoặc giữ nguyên).
- Số lesson đang hoạt động (tránh phình to).

## 9. Rủi ro & cách giảm thiểu

| Rủi ro | Giảm thiểu |
|--------|-----------|
| Học sai từ một lần chạy may/rủi | Ngưỡng `seen`, `confidence`; cần eval trước khi nâng cấp |
| Playbook phình to, mâu thuẫn | Hợp nhất định kỳ, decay, giới hạn số rule |
| Lesson trôi lệch so với thực tế (công cụ đổi phiên bản) | Ghi `last_seen`, kiểm chứng lại khi dùng; xóa khi sai |
| Rò rỉ dữ liệu nhạy cảm | Bộ lọc bí mật trước khi ghi log |

## 10. Câu hỏi cần chốt trước khi làm

1. Skill dùng cho **nhiệm vụ cụ thể nào** đầu tiên?
2. Chạy trên nền tảng nào: Claude Code skill, agent riêng (Claude API / Agent SDK), hay cả hai?
3. Tín hiệu "thành công" lấy từ đâu: test tự động, người dùng chấm điểm, hay cả hai?
4. Mức tự động mong muốn: agent tự cập nhật playbook, hay luôn chờ người duyệt?
