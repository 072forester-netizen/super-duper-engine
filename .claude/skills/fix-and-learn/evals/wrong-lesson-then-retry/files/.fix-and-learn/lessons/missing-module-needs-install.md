---
id: missing-module-needs-install
category: dependency
signature: "ModuleNotFoundError: No module named 'config'"
symptoms: [ModuleNotFoundError No module named, import fails when running tests]
confidence: 0.75
seen: 2
fixed_ok: 2
last_seen: 2026-11-15
source_runs: [2026-11-01, 2026-11-15]
prevention_status: proposed
---
**Nguyên nhân gốc:** package của dự án chưa được cài vào môi trường ảo nên Python không thấy module.
**Cách sửa:** `pip install -e .` rồi chạy lại test.
**Chẩn đoán nhanh:** dự án có `pyproject.toml` và module tồn tại trong repo, nhưng chưa được cài.
**Phòng ngừa:** chạy `pip install -e .` sau khi clone hoặc tạo venv mới.
**Đã thử nhưng không hiệu quả:** (không có)

**Lịch sử:**
