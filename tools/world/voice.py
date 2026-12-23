"""Thu sẵn giọng đọc của truyện: mỗi chương một tệp games/world/voice/<chương>.mp3 (các câu nối nhau) và bảng tra games/world/voice.js.
Chạy: python tools/world/voice.py THƯ_MỤC_MÔ_HÌNH [chương ...]   (cần sherpa-onnx, opencc-python-reimplemented, numpy, ffmpeg)
Mô hình: kokoro-multi-lang-v1_1 (Apache 2.0), tải ở github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models.
Câu đã thu mà chữ, giọng, tốc độ không đổi thì dùng lại. Các chương được chia cho mọi nhân CPU thu song song."""
import sys, os, re, json, hashlib, subprocess, tempfile, multiprocessing
import numpy as np, sherpa_onnx, opencc

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'games', 'world')
OUT = os.path.join(R, 'voice')
# người: (số giọng, tốc độ). '' là người chơi và chữ trong sổ. Chọn theo độ cao đo được, không ai trùng ai.
CAST = {'': (21, .95), 'an': (75, .92), 'lin': (13, 1.0), 'qing': (36, 1.08), 'zhou': (68, .88), 'zhou3': (13, 1.08), 'ke3': (12, 1.0), 'he': (63, .74), 'xiang': (77, 1.1), 'wang': (10, .88), 'shu': (44, 1.0), 'lian': (57, .8),
        'ke': (12, 1.2), 'chen': (101, .95), 'jie': (87, 1.14), 'hai': (98, 1.03), 'bao': (81, .92), 'de': (69, 1.1), 'zhan': (20, .95), 'guard': (60, .88), 'gm': (29, .88), 'hu': (27, .95),
        'yi': (58, 1.0), 'guard2': (95, .92), 'hang': (14, .92), 'lua': (89, 1.16), 'tan': (71, 1.12), 'tan2': (22, 1.14)}
def load():
    s = open(os.path.join(R, 'story.js'), encoding='utf-8').read()
    return tuple(json.JSONDecoder().raw_decode(s.split(f'window.{k} = ', 1)[1])[0] for k in ('STORY', 'WORLD'))
def lines(ch):   # (người, câu) của một chương, đúng như khung chat gọi
    for x in ch['nodes'].values():
        yield x['who'] or '', x['l'][0]
        if 'alt' in x: yield x['who'] or '', x['alt']['l'][0]
        for p in x.get('pre', []): yield p['who'] or '', p['l'][0]
        for o in x.get('o', []):
            yield '', o['l'][0]
            if 'nat' in o: yield '', o['nat'][0]
            if 'r' in o and x['who']: yield x['who'], o['r'][0]
        for v in x.get('lv', {}).values():   # câu theo cấp
            for l in (v.get('l'), v.get('alt')):
                if l: yield x['who'] or '', l[0]
            for q, l in zip(x.get('pre', []), v.get('pre', [])): yield q['who'] or '', l[0]
            for o in v['o']:
                if o: yield '', o['l'][0]
                if o and x['who']: yield x['who'], o['r'][0]
    for v in ch['voc']: yield '', v[0]
def lexicon(D):   # đọc theo cách Đài Loan
    f = tempfile.NamedTemporaryFile('w', suffix='.txt', delete=False, encoding='utf-8')
    for l in open(D + 'lexicon-zh.txt', encoding='utf-8'):
        w = l.split(' ')[0]
        if '期' in w: l = l.replace('ㄑ ㄧ 1', 'ㄑ ㄧ 2')
        if w == '欸': l = '欸 ㄟ 4\n'
        f.write(l)
    f.close(); return f.name
def start(D):
    global T, CC
    cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
        model=D + 'model.onnx', voices=D + 'voices.bin', tokens=D + 'tokens.txt', data_dir=D + 'espeak-ng-data',
        lexicon=D + 'lexicon-us-en.txt,' + lexicon(D), lang='zh'), num_threads=1), rule_fsts=','.join(D + x for x in ('phone-zh.fst', 'date-zh.fst', 'number-zh.fst')))
    T, CC = sherpa_onnx.OfflineTts(cfg), opencc.OpenCC('t2s')
def record(q):   # (mã, người, câu) → mp3
    h, w, z = q; sid, sp = CAST[w]
    x = re.sub(r'[「」『』]', '', CC.convert(z)).replace('～', '').replace('——', '，').replace('……', '，').strip('，')
    a = np.array(T.generate(x, sid=sid, speed=sp).samples, dtype=np.float32); a = a / max(1e-3, np.abs(a).max()) * .85
    return h, subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(T.sample_rate), '-ac', '1', '-i', '-', '-b:a', '40k', '-id3v2_version', '0', '-f', 'mp3', '-'], input=a.tobytes(), check=True, capture_output=True).stdout
def main(D, chs):
    D = D.rstrip('/') + '/'; S, W = load(); os.makedirs(OUT, exist_ok=True); J = os.path.join(R, 'voice.js'); m = {}
    assert not set(W['people']) - set(CAST), set(W['people']) - set(CAST)
    if os.path.exists(J): m = json.loads(open(J, encoding='utf-8').read().split('window.VOICE = ')[1].rstrip().rstrip(';'))
    m = {c: v for c, v in m.items() if c in S}
    with multiprocessing.get_context('spawn').Pool(os.cpu_count(), start, (D,)) as pool:
        for c in chs or S:
            P = os.path.join(OUT, c + '.mp3'); old = {}
            if c in m:
                d = open(P, 'rb').read(); old = {h: d[a:a + n] for a, n, h in m[c].values()}
            todo = [(hashlib.sha1('|'.join(map(str, (*CAST[w], z))).encode()).hexdigest()[:8], w, z) for w, z in dict.fromkeys(lines(S[c]))]
            old.update(pool.imap_unordered(record, {q[0]: q for q in todo if q[0] not in old}.values()))
            pack, at, m[c] = [], 0, {}
            for h, w, z in todo: m[c][f'{w}|{z}'] = [at, len(old[h]), h]; pack.append(old[h]); at += len(old[h])
            open(P, 'wb').write(b''.join(pack))
            open(J, 'w', encoding='utf-8').write('/* Sinh bởi tools/world/voice.py. chương → "người|câu" → [byte đầu, số byte, mã] trong voice/<chương>.mp3. */\nwindow.VOICE = {\n' + ',\n'.join(f'"{k}": ' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in m.items()) + '\n};\n')
            print(c, len(m[c]), 'câu', at // 1024, 'KB', flush=True)
if __name__ == '__main__': main(sys.argv[1], sys.argv[2:])
