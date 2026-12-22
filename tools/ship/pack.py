"""Nén ảnh dựng của bridge.py thành games/ship/*.webp. python pack.py <thư mục chứa {pc,ph}-{hull,desk}-{base,glow}.png> <thư mục ra>"""
import sys, os
from PIL import Image
src, out = sys.argv[1:3]
for k in ('pc', 'ph'):
    for l in ('hull', 'desk'):
        base = Image.open(os.path.join(src, f'{k}-{l}-base.png')).convert('RGBA'); glow = Image.open(os.path.join(src, f'{k}-{l}-glow.png')).convert('RGBA')
        base.save(os.path.join(out, f'{k}-{l}.webp'), quality=82, alpha_quality=90, method=6)
        flat = Image.new('RGB', glow.size); flat.paste(glow, (0, 0), glow); flat.convert('L').save(os.path.join(out, f'{k}-{l}-glow.webp'), quality=76, method=6)
