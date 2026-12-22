"""Nén ảnh dựng của bridge.py và station.py thành games/ship/*.webp.
python pack.py <thư mục chứa {pc,ph}-{hull,desk}-{base,glow,depth}.png và station.png> <thư mục ra>"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1:3]
def spread(im):
    """độ gần: lan êm ra khỏi mép vật, để khi web xê dịch theo góc nhìn thì mép không bị rách"""
    a = np.asarray(im.convert('RGBA').resize((im.width // 2, im.height // 2), 2)).astype(np.float32) / 255; al = a[..., 3]; d = a[..., 0]; done = np.zeros_like(d); w = np.zeros_like(d)
    for r in (6, 24, 90):
        blur = lambda x: np.asarray(Image.fromarray((x * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255
        n, k = blur(d * al), blur(al); ok = np.clip(k * 6, 0, 1) * (1 - w); done += ok * n / np.maximum(k, 1e-3); w += ok
    return Image.fromarray((np.clip(done, 0, 1) * 255).astype(np.uint8))
for k in ('pc', 'ph'):
    for l in ('hull', 'desk'):
        p = os.path.join(src, f'{k}-{l}-'); base = Image.open(p + 'base.png').convert('RGBA'); glow = Image.open(p + 'glow.png').convert('RGBA')
        base.save(os.path.join(out, f'{k}-{l}.webp'), quality=82, alpha_quality=90, method=6)
        flat = Image.new('RGB', glow.size); flat.paste(glow, (0, 0), glow); flat.convert('L').save(os.path.join(out, f'{k}-{l}-glow.webp'), quality=76, method=6)
        spread(Image.open(p + 'depth.png')).save(os.path.join(out, f'{k}-{l}-depth.webp'), quality=80, method=6)
Image.open(os.path.join(src, 'station.png')).convert('RGBA').resize((750, 600), 3).save(os.path.join(out, 'station.webp'), quality=84, alpha_quality=90, method=6)
