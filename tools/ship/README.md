# Khoang lái 3D của /choi

Cảnh nền của `games/ship.js` gồm hai phần dựng sẵn trong `games/ship/`:

- `day`, `night`, `cloud`: ảnh vệ tinh vùng Đông Á, lấy từ NASA GIBS (NASA EOSDIS). Làm lại: `python earth.py <tạm> ../../games/ship`.
- `pc-*`, `ph-*`: vỏ khoang và bàn điều khiển, dựng bằng Blender (`pip install bpy`, đã dùng 5.3.1), máy tính và điện thoại riêng.
  Mỗi phần có ảnh nền và ảnh đèn viền (`-glow`) để web tô theo màu bậc hạng, thêm ảnh độ gần (`-depth`) để web xê dịch từng điểm theo góc nhìn.
- `station`: trạm vũ trụ ở xa, dựng bằng `station.py`.

```
for k in pc ph; do for l in hull desk; do for p in base glow; do python bridge.py $k $l $p 100 24 <tạm>/$k-$l-$p.png; done; python bridge.py $k $l depth 50 1 <tạm>/$k-$l-depth.png; done; done
python station.py 100 48 <tạm>/station.png
python pack.py <tạm> ../../games/ship
```

Đổi góc máy hay chiều cao bàn trong `bridge.py` thì phải sửa bảng `PLATE` ở đầu `games/ship.js` cho khớp.
