"""Mã hóa dữ liệu riêng của chủ web (từ chat với Claude, bài test) thành data/rieng.enc.

    python3 -I tools/build_private.py <file-khoa-chu> <rieng.json> data/rieng.enc

File ra = iv (12 byte) + AES-GCM(khóa chủ K, JSON). Chỉ máy đã nạp khóa chủ (Cài đặt) mới giải được.
File khóa chủ và rieng.json KHÔNG để trong repo.
"""
import sys, os, json, base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

keyfile, src, dst = sys.argv[1:4]
K = base64.urlsafe_b64decode(open(keyfile).read().strip().split('KC-')[1].split()[0] + '==')
data = json.dumps(json.load(open(src, encoding='utf-8')), ensure_ascii=False, separators=(',', ':')).encode()
iv = os.urandom(12)
open(dst, 'wb').write(iv + AESGCM(K).encrypt(iv, data, None))
print(dst, os.path.getsize(dst))
