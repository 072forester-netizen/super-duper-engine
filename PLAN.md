# Kế hoạch: Skill tự học sau mỗi lần thực hiện ("Self-Learning Skill")

## 1. Mục tiêu

Xây dựng một **skill** (gói hướng dẫn + script mà AI agent như Claude Code dùng để làm một việc)
có khả năng **tự cải thiện sau mỗi quá trình**:

1. Thực hiện nhiệm vụ theo quy trình hiện có (playbook).
2. Ghi lại diễn biến: bước nào chạy tốt, bước nào lỗi, người dùng sửa gì.
3. Rút ra bài học (lesson) có cấu trúc, gắn với đúng nhiệm vụ.
4. Cập nhật playbook để lần sau làm tốt hơn — nhưng có kiểm soát (review, kiểm thử, có thể rollback).

### Nhiệm vụ đầu tiên (đã chốt): Sửa lỗi và giải quyết vấn đề

Skill học **từ mỗi lỗi/vấn đề gặp phải** để:

1. **Sửa nhanh hơn** khi gặp lại: nhận ra lỗi đã từng gặp, áp dụng ngay cách sửa đã thành công.
2. **Tránh lặp lại**: mỗi lỗi đã sửa sinh ra ít nhất một biện pháp phòng ngừa
   (bước kiểm tra trước, test hồi quy, quy tắc trong playbook).
3. **Giải quyết vấn đề mới tốt hơn**: tích lũy cách chẩn đoán hiệu quả
   (giả thuyết nào hay đúng, chỗ nào nên xem trước) cho từng loại vấn đề.

Phạm vi: lỗi code/build/test, lỗi cấu hình và môi trường, lỗi khi chạy công cụ,
và cả vấn đề không phải lỗi kỹ thuật (quy trình làm sai, hiểu sai yêu cầu…).

**Nguyên tắc thiết kế:** không làm lại những gì skill có sẵn đã làm tốt (xem mục 3).
Dự án này chỉ xây phần còn thiếu: **bài học theo nhiệm vụ, độ tin cậy, hợp nhất và nâng thành quy tắc**.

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
           │ 4. Rút bài học│  tạo lesson có cấu trúc          ← tự xây (thay revise-claude-md)
           └──────┬───────┘
                  ▼
           ┌──────────────┐
           │ 5. Hợp nhất  │  gộp / loại trùng / nâng thành quy tắc  ← tự xây (phần cốt lõi)
           └──────┬───────┘
                  ▼
           ┌──────────────┐
           │ 6. Kiểm định │  eval + cổng duyệt + phiên bản   ← dùng skill-studio
           └──────────────┘
```

## 3. Ranh giới với các skill hiện có

| Skill / công cụ có sẵn | Nó đã làm gì | Quan hệ với dự án này |
|---|---|---|
| **skill-studio** (thay cho skill-creator) | Quy trình 7 bước: test, so sánh bản cũ/mới, đánh số phiên bản, CHANGELOG, rollback, cổng "duyệt" của người dùng | **Tái sử dụng** cho bước 6. Khi có đề xuất sửa playbook → giao cho skill-studio tạo bản `-rc`, chạy eval, chờ duyệt. Không tự viết `evaluate.py`. |
| **skill-creator** (3 bản) | Tạo/cải tiến skill, chạy eval, benchmark | Không dùng trực tiếp (skill-studio đã bao gồm). |
| **revise-claude-md** (`/revise-claude-md`) | Cuối phiên, ghi bài học chung vào CLAUDE.md | **Thay thế** trong phạm vi skill này: bài học được ghi vào kho lesson của nhiệm vụ, có trigger và confidence, thay vì một dòng chung trong CLAUDE.md. Kiến thức chung của repo (lệnh build, quy ước code) vẫn để revise-claude-md lo. |
| **claude-md-improver** | Kiểm tra, dọn CLAUDE.md | Không trùng sau khi tách: nó dọn CLAUDE.md, `consolidate.py` dọn kho lesson. |
| **Bộ nhớ Claude Code** (memory tools) | Lưu ghi chú qua các phiên (user / feedback / project / reference) | **Bổ trợ**: sở thích và phản hồi chung của người dùng để ở đây. Bài học theo nhiệm vụ để trong `memory/lessons/` của skill, vì cần trường riêng (`trigger`, `confidence`, `seen`), cần script xử lý và cần version bằng git cùng playbook. |
| **project-continuity** | Lưu tiến độ dự án để làm tiếp ở phiên sau | Không trùng: đó là nhật ký tiến độ, còn đây là bài học. Có thể đọc log của nó làm nguồn đầu vào cho bước rút bài học. |
| **engineering:debug** (`/debug`) | Phiên gỡ lỗi có cấu trúc: tái hiện → khoanh vùng → chẩn đoán → sửa, gợi ý test hồi quy | **Tái sử dụng** làm khung cho bước "Thực hiện" khi gặp lỗi mới. Nó không nhớ gì giữa các lần; skill này thêm: tra lỗi đã biết trước khi gỡ, và ghi lại kết quả sau khi gỡ. |
| **engineering:incident-response** | Xử lý sự cố production, viết postmortem (5 whys, action items) | **Bổ trợ**: với sự cố lớn, dùng nó để viết postmortem; skill này đọc postmortem để rút bài học và biện pháp phòng ngừa. |
| **update-config**, **session-start-hook** | Cấu hình hook trong settings.json / hook khởi động | **Công cụ tích hợp**: dùng để gắn bước rút bài học vào cuối phiên (Stop hook) và nạp lesson khi bắt đầu phiên. |

**Phần chỉ dự án này làm:**
1. Bài học gắn với từng nhiệm vụ, có `trigger` (khi nào áp dụng).
2. Độ tin cậy, số lần gặp, giảm dần khi lâu không dùng.
3. Tự gộp bài học trùng và tự đề xuất nâng thành quy tắc khi đủ ngưỡng.
4. Theo dõi tiến bộ của playbook qua từng phiên bản (số liệu lấy từ eval của skill-studio).

## 4. Cấu trúc thư mục đề xuất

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
│   └── consolidate.py       # Gộp lesson trùng, tăng/giảm confidence, decay, đề xuất rule
├── evals/                   # Tình huống mẫu, theo định dạng của skill-studio
└── CHANGELOG.md             # Do skill-studio quản lý khi phát hành phiên bản playbook
```

## 5. Mô hình dữ liệu

### 5.1 Log một lần chạy (`memory/runs/*.json`)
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

### 5.2 Bài học về lỗi (`memory/lessons/*.md`)

Mỗi bài học là một **mẫu lỗi** gồm 4 phần: nhận diện → nguyên nhân → cách sửa → phòng ngừa.

```markdown
---
id: build-fails-stale-schema
category: build            # build | test | config | env | tool | logic | process
signature: "TypeError: Cannot read properties of undefined (reading '<field>')"  # đã chuẩn hóa
symptoms: ["build lỗi sau khi pull", "type sinh ra thiếu trường mới"]
confidence: 0.6            # tăng khi cách sửa thành công lại, giảm khi sai
seen: 3                    # số lần gặp
fixed_ok: 3                # số lần cách sửa thành công
last_seen: 2026-12-08
source_runs: [2026-12-01-002, 2026-12-08-001]
prevention_status: proposed   # none | proposed | applied (đã thành rule/test)
---
**Nguyên nhân gốc:** build đọc schema DB để sinh type; chưa chạy migrate nên schema cũ.
**Cách sửa:** chạy `migrate` rồi build lại.
**Chẩn đoán nhanh:** có file mới trong `migrations/` mà DB chưa áp dụng → đúng lỗi này.
**Phòng ngừa:** thêm bước "chạy migrate trước build" vào `steps.md`; thêm kiểm tra trong script build.
**Đã thử nhưng không hiệu quả:** xóa cache build (không giúp gì).
```

Ghi chú:
- `signature` được **chuẩn hóa** (bỏ đường dẫn, số dòng, ID, thời gian) để lỗi giống nhau khớp được với nhau.
- Mục "Đã thử nhưng không hiệu quả" giúp lần sau bỏ qua hướng sai, rút ngắn thời gian chẩn đoán.
- Vấn đề không phải lỗi kỹ thuật (hiểu sai yêu cầu, làm sai quy trình) dùng `category: process`, `signature` để trống, nhận diện bằng `symptoms`.

## 6. Vòng học chi tiết

| Bước | Việc cần làm | Ai làm | Kết quả |
|------|--------------|--------|---------|
| Truy hồi | Tìm lesson có `trigger` khớp nhiệm vụ (từ khóa, hoặc embedding nếu nhiều) | Skill này | ≤ 5 lesson liên quan nhất, đưa vào ngữ cảnh |
| Thực hiện | Làm theo `steps.md` + `rules.md`, ghi lại từng bước | Skill này | File log |
| Đánh giá | Tín hiệu tự động (test pass/fail, exit code) + phản hồi người dùng | Skill này | `outcome` |
| Rút bài học | Prompt "phản tư": *Điều gì bất ngờ? Lần sau nên làm khác gì? Áp dụng khi nào?* | Skill này (`reflect.py`) | 0–3 lesson mới |
| Hợp nhất | Lesson trùng → gộp, `seen += 1`, `confidence` tăng; lesson bị bác bỏ → giảm | Skill này (`consolidate.py`) | Kho lesson gọn |
| Đề xuất nâng cấp | Lesson có `seen ≥ 3` và `confidence ≥ 0.8` → đề xuất sửa `rules.md` / `steps.md` | Skill này | Bản nháp thay đổi playbook |
| Kiểm định & phát hành | Tạo bản `-rc`, chạy `evals/`, so sánh với bản cũ, chờ người dùng duyệt | **skill-studio** | Phiên bản mới hoặc rollback |

### 6.1 Áp dụng cho sửa lỗi

```
Trước khi làm việc ──▶ chạy các bước kiểm tra phòng ngừa (rules.md)       → tránh lặp lại
        │
Gặp lỗi ──▶ chuẩn hóa thông báo lỗi ──▶ tra kho lesson theo signature/symptoms
        │                                  │
        │            khớp (confidence cao) ─┴─▶ áp dụng cách sửa đã biết → kiểm tra
        │            không khớp / sửa không được
        ▼
   /debug: tái hiện → khoanh vùng → chẩn đoán → sửa                         → giải quyết vấn đề mới
        │
Sau khi xong ──▶ ghi lesson: nguyên nhân, cách sửa, hướng sai đã thử, phòng ngừa
              ──▶ cách sửa cũ thành công: seen+1, fixed_ok+1; thất bại: confidence giảm
              ──▶ lỗi lặp ≥ 2 lần mà chưa có phòng ngừa: ưu tiên đề xuất rule/test
```

Quy tắc riêng cho sửa lỗi:
- **Lỗi đã biết vẫn phải kiểm chứng**: áp dụng cách sửa cũ xong phải chạy lại để xác nhận, không tin mù quáng.
- **Mỗi lỗi đã sửa phải có trả lời cho câu "làm sao để không gặp lại?"**, kể cả khi câu trả lời là "không phòng được".
- **Lỗi lặp lại là tín hiệu ưu tiên**: lỗi đã có lesson mà vẫn xảy ra → phòng ngừa hiện tại chưa đủ, cần đề xuất mạnh hơn (test tự động thay vì chỉ ghi chú).
- **Sửa nguyên nhân gốc, không chỉ triệu chứng**; ghi rõ nếu chỉ là cách tạm thời (workaround).

## 7. Nguyên tắc an toàn & chất lượng

- **Không tự sửa playbook ngay sau một lần chạy**: chỉ tạo lesson; cần lặp lại nhiều lần mới đề xuất thành quy tắc.
- **Mọi thay đổi playbook đi qua cổng duyệt của skill-studio**: chưa có chữ "duyệt" thì chưa phát hành.
- **Phiên bản hóa** playbook bằng git + CHANGELOG (skill-studio quản lý), rollback dễ dàng.
- **Lão hóa (decay)**: lesson lâu không dùng giảm `confidence`, quá ngưỡng thì lưu trữ.
- **Không lưu bí mật** (mật khẩu, token) vào log/lesson; lọc trước khi ghi.
- **Giới hạn ngữ cảnh**: chỉ nạp lesson liên quan, tránh SKILL.md phình to.
- **Không ghi trùng chỗ**: bài học theo nhiệm vụ → `memory/lessons/`; kiến thức chung của repo → CLAUDE.md (revise-claude-md); sở thích người dùng → bộ nhớ Claude Code.

## 8. Lộ trình triển khai (~1 tuần)

| Giai đoạn | Thời gian | Nội dung | Tiêu chí hoàn thành |
|-----------|-----------|----------|----------------------|
| **0. Chuẩn bị eval** | 0.5 ngày | Nhiệm vụ đã chốt (sửa lỗi). Viết 5 tình huống eval theo định dạng skill-studio: 3 lỗi lặp lại (đo có nhận ra và sửa nhanh không), 1 lỗi mới (đo quy trình /debug), 1 tình huống có thể phòng ngừa (đo có chặn trước không) | Có `evals/` |
| **1. MVP** | 1 ngày | `SKILL.md`, `steps.md`; cuối mỗi lần sửa lỗi, agent ghi lesson theo mẫu 5.2 (thay cho revise-claude-md trong phạm vi nhiệm vụ) | Sau 5 lần sửa lỗi có ≥ 3 lesson hữu ích |
| **2. Tự động hóa** | 1–2 ngày | `log_run.py`, `reflect.py`, hàm chuẩn hóa thông báo lỗi; tra kho lesson khi gặp lỗi; gắn vào Stop hook bằng update-config | Lỗi đã biết được nhận ra tự động; lesson sinh tự động sau mỗi lần |
| **3. Hợp nhất & đề xuất quy tắc** | 2 ngày | `consolidate.py`: gộp trùng, confidence, decay, đề xuất sửa playbook | Kho lesson không trùng; có đề xuất rule |
| **4. Nối với skill-studio** | 0.5–1 ngày | Chuyển đề xuất playbook sang skill-studio để test, so sánh bản và duyệt | Mỗi thay đổi playbook có số liệu eval và chữ "duyệt" |
| **5. Mở rộng** | tùy | Truy hồi bằng embedding, nhiều skill dùng chung kho lesson, theo dõi tiến bộ qua phiên bản | — |

So với kế hoạch ban đầu (~2 tuần): bỏ việc tự viết `evaluate.py`, cổng duyệt và quản lý phiên bản vì skill-studio đã có.

## 9. Chỉ số đo lường

- **Tỉ lệ lỗi lặp lại**: lỗi đã có lesson mà vẫn xảy ra (càng thấp càng tốt).
- **Tỉ lệ nhận ra lỗi đã biết**: gặp lại lỗi cũ thì tra ra đúng lesson.
- **Thời gian sửa** lỗi đã biết so với lần đầu gặp.
- **Tỉ lệ lỗi có biện pháp phòng ngừa đã áp dụng** (`prevention_status: applied`).
- Tỉ lệ thành công ngay lần đầu (không cần sửa).
- Số lần người dùng phải can thiệp / sửa mỗi lần chạy.
- Thời gian hoàn thành trung bình.
- Điểm eval theo phiên bản playbook (lấy từ skill-studio; phải tăng dần hoặc giữ nguyên).
- Số lesson đang hoạt động (tránh phình to).

## 10. Rủi ro & cách giảm thiểu

| Rủi ro | Giảm thiểu |
|--------|-----------|
| Học sai từ một lần chạy may/rủi | Ngưỡng `seen`, `confidence`; cần eval trước khi nâng cấp |
| Playbook phình to, mâu thuẫn | Hợp nhất định kỳ, decay, giới hạn số rule |
| Lesson trôi lệch so với thực tế (công cụ đổi phiên bản) | Ghi `last_seen`, kiểm chứng lại khi dùng; xóa khi sai |
| Bài học bị ghi trùng ở nhiều nơi (CLAUDE.md, memory, lessons) | Phân vai rõ ràng như mục 3 và mục 7 |
| Phụ thuộc skill-studio (đổi cách dùng, bị gỡ) | Giữ `evals/` ở định dạng đơn giản; có thể chạy test thủ công nếu thiếu |
| Rò rỉ dữ liệu nhạy cảm | Bộ lọc bí mật trước khi ghi log (thông báo lỗi và stack trace hay chứa token, đường dẫn riêng) |
| Khớp nhầm lỗi (hai lỗi khác nhau cùng thông báo) | Khớp theo cả `signature` và `symptoms`; luôn kiểm chứng sau khi sửa; sửa sai thì giảm confidence |
| Áp dụng cách sửa cũ khi môi trường đã đổi | Kiểm tra `last_seen`; lesson cũ chỉ là gợi ý, quyết định sau khi chạy lại |

## 11. Câu hỏi cần chốt trước khi làm

1. ~~Skill dùng cho nhiệm vụ cụ thể nào đầu tiên?~~ → **Đã chốt: sửa lỗi, tránh lặp lại, giải quyết vấn đề.**
   Còn cần: lỗi chủ yếu thuộc loại nào (code/build, cấu hình/môi trường, quy trình) để viết eval sát thực tế?
2. Chạy trên nền tảng nào: Claude Code skill, agent riêng (Claude API / Agent SDK), hay cả hai?
3. Tín hiệu "thành công" lấy từ đâu: test tự động, người dùng chấm điểm, hay cả hai?
4. Ngưỡng nâng thành quy tắc (`seen ≥ 3`, `confidence ≥ 0.8`) có phù hợp, hay muốn chặt/lỏng hơn?
