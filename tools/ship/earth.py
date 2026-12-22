"""Ảnh Trái Đất cho games/ship.js: tải từ NASA GIBS (ảnh công cộng của NASA) vùng 100–148°Đ, 4–40°B rồi nén.
python earth.py <thư mục tạm> <thư mục ra>   (cần numpy, pillow)"""
import sys, os, urllib.request
import numpy as np
from PIL import Image
tmp, out = sys.argv[1:3]
URL = ('https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.1.1&SRS=EPSG:4326&FORMAT=image/jpeg&STYLES='
       '&BBOX=100,4,148,40&WIDTH={w}&HEIGHT={h}&LAYERS={l}')
def get(name, w, h, layer):
    p = os.path.join(tmp, name + '.jpg')
    if not os.path.exists(p): urllib.request.urlretrieve(URL.format(w=w, h=h, l=layer), p)
    return Image.open(p).convert('RGB')
day = get('day', 2048, 1536, 'BlueMarble_ShadedRelief_Bathymetry')
night = np.asarray(get('night', 3072, 2304, 'VIIRS_Black_Marble&TIME=2016-01-01')).astype(np.float32) / 255
cloud = np.asarray(get('cloud', 2048, 1536, 'VIIRS_SNPP_CorrectedReflectance_TrueColor&TIME=2022-11-20').resize((1536, 1152), 3)).astype(np.float32) / 255
day.resize((1024, 768), 3).save(os.path.join(out, 'day.webp'), quality=70, method=6)
Image.fromarray((np.clip((night[..., 0] - .09) / .91, 0, 1) * 255).astype(np.uint8)).save(os.path.join(out, 'night.webp'), quality=60, method=6)
t = np.clip((cloud.min(2) - .24) / .6, 0, 1)   # mây = chỗ trắng, ít màu
Image.fromarray((t * t * (3 - 2 * t) * 255).astype(np.uint8)).save(os.path.join(out, 'cloud.webp'), quality=48, method=6)
