---
id: stale-generated-version
category: build
signature: "AssertionError: '1.2.0' != '1.3.0'"
symptoms: [AssertionError version != VERSION, test_version_matches_file fails, mylib _version.py stale after bumping VERSION]
confidence: 0.50
seen: 2
fixed_ok: 1
last_seen: 2026-11-20
source_runs: [2026-11-02, 2026-11-20]
prevention_status: proposed
---
**Nguyên nhân gốc:** `mylib/_version.py` là file sinh ra từ `VERSION` bởi `build.py`. Sửa VERSION mà quên chạy build.py thì file sinh ra bị cũ.
**Cách sửa:** chạy `python build.py` rồi chạy lại test. Không sửa tay `_version.py`.
**Chẩn đoán nhanh:** nội dung `VERSION` khác giá trị trong `mylib/_version.py`.
**Phòng ngừa:** chạy `python build.py` trước khi chạy test, nhất là sau khi đổi VERSION.
**Đã thử nhưng không hiệu quả:** xóa `__pycache__` (không giúp gì).

**Lịch sử:**
