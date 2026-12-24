/* =====================================================================
   Thử nói bằng micro (2.40.0; ForesterX 2026-12-24 chọn "Bản thử luyện nói"): một trang nhỏ để biết điện thoại nhận giọng tiếng Trung tốt tới đâu,
   rồi mới quyết có làm Phòng luyện nói trong truyện Giao tiếp hay không. Không điểm, không xếp hạng, không vào G nên không đồng bộ.
   Nhận giọng là của trình duyệt (Web Speech API, zh-TW). Web này không ghi âm; kết quả bằng chữ chỉ lưu trên máy ('<ns>.mic').
   games.js gọi Mic(K) và đưa sang các hàm dùng chung.
   ===================================================================== */
window.Mic = (K) => {
  'use strict';
  const { $, app, esc, back, sayBtn } = K, SR = window.SpeechRecognition || window.webkitSpeechRecognition, KEY = K.ns + '.mic';
  // năm câu đọc theo, rồi ba lượt tự chọn câu đáp (đúng kiểu sẽ dùng trong truyện Giao tiếp)
  const READ = [
    ['你好，我想點餐。', 'Nǐ hǎo, wǒ xiǎng diǎncān.', 'Chào bạn, tôi muốn gọi món.'],
    ['請問，洗手間在哪裡？', 'Qǐngwèn, xǐshǒujiān zài nǎlǐ?', 'Cho hỏi, nhà vệ sinh ở đâu?'],
    ['我今天有點累，想早點回家。', 'Wǒ jīntiān yǒudiǎn lèi, xiǎng zǎodiǎn huí jiā.', 'Hôm nay tôi hơi mệt, muốn về nhà sớm.'],
    ['這件衣服可以便宜一點嗎？', 'Zhè jiàn yīfú kěyǐ piányí yìdiǎn ma?', 'Cái áo này bớt chút được không?'],
    ['因為下雨，所以我坐捷運去上班。', 'Yīnwèi xiàyǔ, suǒyǐ wǒ zuò jiéyùn qù shàngbān.', 'Vì trời mưa nên tôi đi làm bằng tàu điện.']
  ].map(([zh, py, vi]) => ({ zh, py, vi }));
  const PICK = [
    { zh: '你週末想做什麼？', py: 'Nǐ zhōumò xiǎng zuò shénme?', vi: 'Cuối tuần bạn muốn làm gì?', o: [
      ['我想在家休息。', 'Wǒ xiǎng zài jiā xiūxí.', 'Tôi muốn nghỉ ở nhà.'], ['我想去看電影。', 'Wǒ xiǎng qù kàn diànyǐng.', 'Tôi muốn đi coi phim.'], ['我想跟你去吃飯。', 'Wǒ xiǎng gēn nǐ qù chīfàn.', 'Tôi muốn đi ăn với bạn.']] },
    { zh: '你要喝什麼？', py: 'Nǐ yào hē shénme?', vi: 'Bạn muốn uống gì?', o: [
      ['我要一杯冰紅茶。', 'Wǒ yào yì bēi bīng hóngchá.', 'Cho tôi một ly hồng trà đá.'], ['我要一杯熱咖啡。', 'Wǒ yào yì bēi rè kāfēi.', 'Cho tôi một ly cà phê nóng.'], ['我不渴，謝謝。', 'Wǒ bù kě, xièxie.', 'Tôi không khát, cảm ơn.']] },
    { zh: '你怎麼遲到了？', py: 'Nǐ zěnme chídào le?', vi: 'Sao bạn tới trễ vậy?', o: [
      ['對不起，我睡過頭了。', 'Duìbùqǐ, wǒ shuì guòtóu le.', 'Xin lỗi, tôi ngủ quên.'], ['因為公車太慢了。', 'Yīnwèi gōngchē tài màn le.', 'Tại xe buýt chạy chậm quá.'], ['我忘了帶手機，又回家拿。', 'Wǒ wàng le dài shǒujī, yòu huí jiā ná.', 'Tôi quên mang điện thoại nên quay về nhà lấy.']] }
  ];
  const ALL = READ.concat(PICK), N = ALL.length;

  /* ---------- so chữ ----------
     Âm (kèm thanh) của những chữ có thể bị nghe lẫn với các câu trên. Khác chữ mà cùng âm cùng thanh (他, 她) là máy nghe đúng. */
  const SND = 'yi1一依漪衣醫 qi1七妻悽戚期棲欺淒漆蹊 shang4上尚 xia4下嚇夏 bu4不布怖步部 bing4並併病 qi3乞企啟豈起 le5了 yu3予宇嶼羽與語雨 yun2云勻耘雲 xie1些歇 wang2亡王 yi4亦奕屹役意憶抑易毅溢異疫益繹義翌翼臆藝裔詣誼譯議軼逸 xiang3享想響 shen2什神甚 jin1今巾斤津矜筋襟金 jie4介借屆戒界芥誡 zai3仔宰 fu4付傅副咐婦富復父縛腹複覆負賦赴附 dai4代帶待怠戴殆袋貸 yi3以倚已椅 jian4件健劍建漸濺箭艦薦見賤踐鍵鑑 ji4伎劑季寂寄忌悸技既暨濟祭稷紀繼覬計記際 fu2伏俘幅弗彿扶拂服浮福符袱輻 xiu1休修羞 ban4伴半扮拌瓣絆辦 shen1伸呻深申紳身 wei4位味喂尉慰未為畏胃蔚衛謂餵 zuo3佐左 you4佑又右幼誘 he2何劾合和核河涸盒荷 zuo4作做坐座 ni3你妳擬 jia1佳傢加嘉夾家枷浹茄 kan3侃坎檻砍 chi3侈尺恥齒 li4例俐利力勵厲吏慄戾曆歷立粒蒞隸靂麗 gong1供公功宮工弓恭攻躬 xi4係戲系細繫隙 xia2俠峽暇狹瑕轄遐 fu3俯府撫斧腐腑輔 bei4倍備憊狽背被貝輩 dao4倒到悼盜稻道 ni2倪泥 jia3假甲 wei3偉偽委娓尾諉 wei1偎危威巍微萎 pian1偏篇翩 tou1偷 jie2傑劫截拮捷潔睫竭節結 shang1傷商 qing1傾清輕青 jin3僅儘盡緊謹錦 xiang4像向嚮巷象項 jia4價嫁架駕 yi2儀咦夷姨宜怡疑移遺 jian3儉剪揀撿檢減簡繭鹼 lei3儡壘 you1優幽悠憂攸 yun3允 ke4克刻客課 dui4兌對懟隊 xi1兮吸嘻夕奚嬉希息悉惜昔晰曦析溪熄犀犧皙稀膝西 gong4共貢 bing1兵冰 qi2其奇崎旗棋歧淇祇祈騎齊 dian3典踮點 jian1兼堅奸姦尖殲煎監緘肩艱間 zai4再在載 ji3几己幾擠 fan2凡煩繁 dao1刀叨 kan1刊堪 jin4勁晉浸燼禁近進 lei1勒 bei3北 fei3匪斐誹 hui4匯卉彙惠慧晦會穢繪誨諱賄 ni4匿暱溺膩逆 qu1區屈嶇曲趨軀驅 bei1卑悲杯盃碑 xie2協挾攜斜脅諧邪鞋 ka3卡 yin4印 ji2即及吉嫉岌急棘極汲疾瘠籍級脊藉輯集 xie4卸屑懈械洩瀉褻謝邂 qu4去覷趣 can1參餐 cha1叉插 you3友有黝 fan3反返 qu3取娶 shou4受售壽授狩獸瘦 ke3可坷渴 tai2台抬檯臺颱 chi1吃嗤痴 yao1吆夭妖腰邀 yin2吟淫銀 na4吶捺納那 wen3吻穩紊 dai1呆 zhou1周州洲粥舟週 he1呵喝 zhou4咒宙晝皺驟 ka1咖 yao3咬舀 ke2咳殼 hong3哄 zai1哉栽災 li1哩 na3哪 zhe2哲折摺輒轍 bu3哺捕補 wei2唯圍維違 wen4問 fei1啡非飛 xi3喜徙洗 yu4喻域寓御愈慾欲浴獄玉癒禦籲育裕譽豫遇郁預馭鬱 xiu4嗅秀繡袖 ma5嗎嘛 suo5嗦 qi4器契憩棄氣汽泣砌迄 zao4噪灶燥皂躁造 hao2嚎毫豪 hui2回迴 yin1因姻殷蔭陰音 guo2國 ji1圾基擊機激畸稽積緝績羈肌譏跡蹟躋雞飢饑 dui1堆 tian2填甜田 dian4墊奠店惦殿澱電 mo4墨寞末沫漠莫陌驀默 tian1天添 tai4太態汰泰 fu1夫敷膚 hao3好 wang4妄忘旺望 jie3姐解 yu2娛愉愚揄於渝漁虞覦諛輿逾餘魚 xi2媳席習襲 ma1媽嬤 ying1嬰應膺英 yun4孕蘊運醞韻 shou3守手首 hong2宏洪紅虹鴻 cha2察查茶 shen3審 xie3寫 dao3導島搗禱蹈 you2尤油游猶由遊郵 dian1巔甸癲顛 cha4差詫 fan1帆番翻藩 xiang1廂相箱鄉鑲香 fei4廢沸肺費 yin3引癮隱飲 chi2弛持池遲馳 ying3影穎 wang3往惘枉網 che4徹撤澈 zen3怎 hui1恢揮灰詼輝麾 hui3悔毀 qing2情擎晴 re3惹 shen4慎滲甚腎 can3慘 can2慚殘 man4慢漫蔓 qing4慶 wo3我 suo3所瑣索鎖 che3扯 ban1扳搬斑班般頒 tou2投頭 mo3抹 gong3拱鞏 na2拿 jie1接揭皆街階 wo4握沃渥臥 yao2搖謠遙餚 bing3摒柄秉稟餅 mo2摩模磨膜魔 mo1摸 can4摻燦璨 shou1收 wen2文紋聞蚊 chi4斥熾翅赤 zao3早澡 ying4映硬 zuo2昨琢 yun1暈 xiu3朽 li3李理禮裏裡里 ban3板版闆 guo3果裹 gen1根跟 li2梨漓璃籬罹釐離黎 suo1梭縮 ke1棵瞌磕科窠苛顆 le4樂 dai3歹逮 shui3水 fan4氾泛犯範販飯 wang1汪 hao4浩耗號 lei4淚累類 qu2渠 wo1渦窩 wen1溫瘟 man3滿 re4熱 ying2營瑩盈縈螢贏迎 pian4片騙 kan4看瞰 shui4睡稅 xia1瞎蝦 man2瞞蠻謾饅 ma3碼馬 xiang2祥翔詳 zao1糟遭 ma4罵 yao4耀藥要鑰 zhe3者 zhou3肘 fei2肥 tai1胎 tian3腆舔靦 shui2誰 qing3請頃 he4賀赫 shang3賞 che1車 zhou2軸 hong1轟 yu1迂 tou4透 zhe4這 guo4過 zhe1遮 guo1鍋 zao2鑿 lei2雷 jia2頰 ma2麻 me5麼';
  const PY = {}; SND.split(' ').forEach((g) => { const [, p, z] = /^([a-z]+\d)(.+)$/.exec(g); for (const c of z) PY[c] = p; });
  const NUM = { 0: '零', 1: '一', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六', 7: '七', 8: '八', 9: '九' };
  const han = (s) => Array.from(s.replace(/\d/g, (d) => NUM[d])).filter((c) => /[\u3400-\u9fff]/.test(c));
  const near = (a, b) => (a === b ? 1 : !PY[a] || !PY[b] ? 0 : PY[a] === PY[b] ? 1 : PY[a].slice(0, -1) === PY[b].slice(0, -1) ? .5 : 0);
  // căn hai chuỗi chữ theo thứ tự: 1 = nghe đúng, .5 = đúng âm nhưng lệch thanh, 0 = không nghe ra
  function align(want, heard) {
    const T = han(want), H = han(heard), n = T.length, m = H.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0)), mk = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) { const e = near(T[i], H[j]); d[i][j] = Math.max(d[i + 1][j], d[i][j + 1], e && e + d[i + 1][j + 1]); }
    for (let i = 0, j = 0; i < n && j < m;) {
      const e = near(T[i], H[j]);
      if (e && d[i][j] === e + d[i + 1][j + 1]) { mk[i] = e; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++;
    }
    return { T, mk, pct: n ? Math.round(d[0][0] / n * 100) : 0, sim: n + m ? 2 * d[0][0] / (n + m) : 0 };
  }
  // câu đáp nào giống lời vừa nghe nhất; giống dưới một nửa hoặc hai câu ngang nhau thì coi như không đoán được
  function guess(q, heard) {
    const s = q.o.map((x, i) => [align(x[0], heard).sim, i]).sort((a, b) => b[0] - a[0]);
    return s[0][0] >= .5 && s[0][0] - s[1][0] > .05 ? s[0][1] : -1;
  }

  /* ---------- lưu ---------- */
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && Array.isArray(v.r) ? v : null; } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* máy không cho lưu thì thôi */ } };

  /* ---------- micro ---------- */
  const ERR = {
    'not-allowed': 'Trình duyệt chưa được dùng micro. Chạm biểu tượng bên trái địa chỉ web, cho phép Micro rồi thử lại. Nếu vẫn không được, mở Cài đặt của điện thoại, phần Ứng dụng, cho trình duyệt dùng Micro.',
    'service-not-allowed': 'Trình duyệt này không cho web dùng phần nhận giọng nói. Thử mở trang bằng Chrome.',
    'no-speech': 'Máy không nghe thấy tiếng nói. Đưa điện thoại lại gần rồi nói lại.',
    'audio-capture': 'Không mở được micro. Có thể ứng dụng khác đang dùng micro.',
    network: 'Phần nhận giọng không nối được mạng. Kiểm tra mạng rồi thử lại.',
    'language-not-supported': 'Phần nhận giọng trên máy này không có tiếng Trung Đài Loan.',
    aborted: 'Micro đã bị ngắt giữa chừng. Bấm để nói lại.',
    stuck: 'Micro không phản hồi. Thử bấm lại lần nữa.'
  };
  // nghe một lượt; cb: live(chữ đang nghe), state('on' | 'wait'), end({ text, ms } hoặc { err })
  function listen(cb) {
    const rec = new SR(); let text = '', err = '', tEnd = 0, done = false, tm = 0;
    const arm = (ms, f) => { clearTimeout(tm); tm = setTimeout(f, ms); };
    const finish = () => { if (done) return; done = true; clearTimeout(tm); cb.end(text ? { text, ms: tEnd ? Math.round(performance.now() - tEnd) : 0 } : { err: err || 'no-speech' }); };
    const halt = () => { if (done) return; tEnd = tEnd || performance.now(); cb.state('wait'); try { rec.stop(); } catch (e) { /* đã dừng */ } arm(6000, () => { try { rec.abort(); } catch (e) { /* đã dừng */ } err = err || 'stuck'; finish(); }); };
    rec.lang = 'zh-TW'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
    rec.onstart = () => { if (!done) { cb.state('on'); arm(15000, halt); } };
    rec.onspeechend = () => { if (!done) { tEnd = performance.now(); cb.state('wait'); arm(6000, halt); } };
    rec.onresult = (e) => { if (done) return; const s = Array.from(e.results, (r) => r[0].transcript).join('').trim(); if (s) { text = s; cb.live(s); } };
    rec.onerror = (e) => { err = e.error; };
    rec.onend = finish;
    arm(60000, () => { try { rec.abort(); } catch (e) { /* chưa chạy */ } err = 'stuck'; finish(); });   // chờ người dùng trả lời hộp xin quyền
    try { rec.start(); } catch (e) { err = 'stuck'; finish(); }
    return { stop: halt, kill() { done = true; clearTimeout(tm); try { rec.abort(); } catch (e) { /* đã dừng */ } } };
  }

  /* ---------- trang ---------- */
  const MIC = '<svg class="mc-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>';
  const line = (x) => `<p class="mc-zh zh">${esc(x.zh)}${sayBtn(x.zh)}</p><p class="py">${esc(x.py)}</p><p class="note">${esc(x.vi)}</p>`;
  const wrap = (h) => { app.innerHTML = `${back('#/sync', 'Trang Tôi')}<div class="pg pg-mic">${h}</div>`; };
  const marks = (a) => `<span class="mc-mk zh no-tone">${a.T.map((c, i) => `<i class="${a.mk[i] === 1 ? 'ok' : a.mk[i] ? 'mid' : 'bad'}">${esc(c)}</i>`).join('')}</span>`;

  function view() {
    K.quiet();   // nhạc nền làm micro nghe lẫn
    const old = load();
    if (!SR) {
      wrap(`<section class="card pg-card"><h1>Thử nói bằng micro</h1><p>Trình duyệt này không có phần nhận giọng nói, nên không thử được ở đây.</p>
        <p>Mở trang này bằng <b>Chrome</b> trên điện thoại rồi thử lại.</p><button class="btn primary" id="mc-link">Chép link trang này</button><p class="note" id="mc-msg" role="status"></p></section>`);
      $('#mc-link').addEventListener('click', () => copy(location.href.split('#')[0] + '#/mic', 'Đã chép link. Mở Chrome rồi dán vào.'));
      return;
    }
    wrap(`<section class="card pg-card"><h1>Thử nói bằng micro</h1>
      <p>Bạn nói ${N} câu, web cho coi máy nghe ra chữ gì. Mất khoảng ba phút. Nên ngồi chỗ yên, nói với tốc độ bình thường.</p>
      <div class="mc-priv"><b>Tiếng nói của bạn đi đâu?</b><p>Phần nhận giọng là của trình duyệt. Khi bạn bấm micro, trình duyệt có thể gửi tiếng nói ra máy chủ bên ngoài để đổi thành chữ, với Chrome thường là Google. Web này không ghi âm và không gửi tiếng nói về máy chủ của mình.</p></div>
      <button class="btn primary" id="mc-go">Bắt đầu thử</button>${old && old.r.some(Boolean) ? '<button class="btn" id="mc-old">Xem kết quả lần trước</button>' : ''}</section>`);
    $('#mc-go').addEventListener('click', run);
    if ($('#mc-old')) $('#mc-old').addEventListener('click', () => result(old));
  }

  function run() {
    const S = { at: Date.now(), r: new Array(N).fill(null) }; let i = 0, job = null;
    K.onLeave(() => { if (job) job.kill(); job = null; });
    const next = () => { if (++i < N) step(); else { K.onLeave(null); result(S); } };
    function step() {
      const q = ALL[i], pick = !!q.o; let phase = '';
      wrap(`<section class="card pg-card mc-card${pick ? ' pick' : ''}"><div class="mc-top"><h1>${pick ? 'Chọn một câu để đáp' : 'Đọc câu này'}</h1><span class="note">${i + 1}/${N}</span></div>
        <div class="mc-q">${line(q)}</div>
        ${pick ? `<p class="note">Nói một câu dưới đây, web sẽ đoán là câu nào.</p><ol class="mc-o">${q.o.map(([zh, py, vi]) => `<li><span class="zh">${esc(zh)}</span><span class="py">${esc(py)}</span><small>${esc(vi)}</small></li>`).join('')}</ol>` : ''}
        <button class="mc-btn" id="mc-mic">${MIC}<span id="mc-lb">Bấm để nói</span></button>
        <div class="mc-out" id="mc-out" role="status"></div><div class="mc-acts" id="mc-acts"><button class="btn" id="mc-skip">Bỏ qua câu này</button></div></section>`);
      const mic = $('#mc-mic'), lb = $('#mc-lb'), out = $('#mc-out'), acts = $('#mc-acts');
      const set = (p) => { phase = p; mic.className = 'mc-btn ' + p; lb.textContent = { '': S.r[i] ? 'Nói lại' : 'Bấm để nói', ask: 'Đang mở micro…', on: 'Đang nghe, nói xong thì bấm', wait: 'Đang đổi thành chữ…' }[p]; };
      const acting = (h) => { acts.innerHTML = h; const s = $('#mc-skip'), n = $('#mc-next'); if (s) s.addEventListener('click', next); if (n) n.addEventListener('click', next); if (h) requestAnimationFrame(() => acts.scrollIntoView({ block: 'nearest' })); };
      $('#mc-skip').addEventListener('click', next); window.scrollTo(0, 0);
      mic.addEventListener('click', () => {
        if (phase === 'on') { job.stop(); return; }
        if (phase) return;
        if (window.speechSynthesis) speechSynthesis.cancel();
        out.innerHTML = ''; acts.innerHTML = ''; $('.mc-card').querySelectorAll('.mc-o li').forEach((l) => l.classList.remove('on')); set('ask');
        job = listen({ state: set, live: (t) => { out.innerHTML = `<p class="note">Máy đang nghe ra</p><p class="mc-h zh no-tone">${esc(t)}</p>`; }, end });
      });
      function end(x) {
        job = null;
        const r = S.r[i] || { n: 0, e: [] };
        if (x.err) {
          r.e.push(x.err); if (x.err !== 'aborted') S.r[i] = r; save(S); set('');
          out.innerHTML = `<p>${esc(ERR[x.err] || 'Phần nhận giọng báo lỗi "' + x.err + '". Thử lại sau.')}</p>`;
          acting(`<button class="btn" id="mc-skip">${r.h ? 'Câu tiếp' : 'Bỏ qua câu này'}</button>`); return;
        }
        r.n++; const first = r.h == null; let html;
        if (pick) {
          const g = guess(q, x.text); if (first) Object.assign(r, { h: x.text, ms: x.ms, g });
          if (g >= 0) $('.mc-card').querySelectorAll('.mc-o li')[g].classList.add('on');
          html = `<p class="note">Máy nghe ra</p><p class="mc-h zh no-tone">${esc(x.text)}</p><p>${g >= 0 ? 'Web đoán bạn nói câu <b>' + (g + 1) + '</b>. Đúng không?' : 'Web không đoán được bạn nói câu nào.'}</p>`;
        } else {
          const a = align(q.zh, x.text); if (first) Object.assign(r, { h: x.text, ms: x.ms, p: a.pct }); r.b = Math.max(r.b || 0, a.pct);
          html = `<p class="note">Máy nghe ra</p><p class="mc-h zh no-tone">${esc(x.text)}</p><p class="note">So với câu mẫu: đúng ${a.pct}%</p>${marks(a)}`;
        }
        S.r[i] = r; save(S); set(''); out.innerHTML = html;
        const ask = pick && guess(q, x.text) >= 0;
        acting(ask ? '<button class="btn primary" data-y="1">Đúng</button><button class="btn" data-y="0">Không phải</button>' : `<button class="btn primary" id="mc-next">${i + 1 < N ? 'Câu tiếp' : 'Xem kết quả'}</button>`);
        if (ask) acts.querySelectorAll('[data-y]').forEach((b) => b.addEventListener('click', () => { if (first || r.y == null) r.y = first ? +b.dataset.y : 0; save(S); next(); }));
      }
      set('');
    }
    step();
  }

  /* ---------- kết quả: lấy lần nói đầu của mỗi câu ---------- */
  function sum(S) {
    const rd = S.r.slice(0, READ.length).filter((r) => r && r.h != null), pk = S.r.slice(READ.length).filter((r) => r && r.h != null), ms = rd.concat(pk).map((r) => r.ms).filter(Boolean).sort((a, b) => a - b);
    return { rd, pk, avg: rd.length ? Math.round(rd.reduce((a, r) => a + r.p, 0) / rd.length) : null, yes: pk.filter((r) => r.y === 1).length, wait: ms.length ? (ms[ms.length >> 1] / 1000).toFixed(1).replace('.', ',') : '', errs: S.r.flatMap((r) => (r ? r.e : [])) };
  }
  function verdict(R) {
    if (R.rd.length + R.pk.length < 4 || !R.rd.length || !R.pk.length) return ['Chưa đủ để kết luận', 'Máy mới nhận được vài câu. Thử lại, nói đủ cả hai phần thì kết quả mới đáng tin.'];
    const all = R.yes === R.pk.length;
    if (R.avg >= 80 && all) return ['Máy bạn nhận giọng tốt', 'Đủ để trả lời bằng micro trong truyện.'];
    if (R.avg >= 55 || R.yes * 2 > R.pk.length) return ['Máy bạn nhận giọng tạm được', 'Máy còn nghe lẫn vài chỗ. Nếu làm trong truyện thì nên cho chạm chọn câu khi máy nghe sai.'];
    return ['Máy chưa nghe đúng lời bạn', 'Có thể do máy, do chỗ ồn, hoặc do cách phát âm. Thử lại ở chỗ yên, gần điện thoại, trước khi kết luận.'];
  }
  async function report(S, R, V) {
    const u = navigator.userAgent, b = (/SamsungBrowser\/\d+/.exec(u) || /EdgA?\/\d+/.exec(u) || /OPR\/\d+/.exec(u) || /Chrome\/\d+/.exec(u) || /Version\/\d+.*Safari/.exec(u) || ['không rõ'])[0], os = (/Android \d+|iPhone OS \d+|Windows|Mac OS X/.exec(u) || ['không rõ'])[0];
    let local = 'không rõ'; try { if (SR.available) local = await SR.available({ langs: ['zh-TW'], processLocally: true }); } catch (e) { /* trình duyệt cũ */ }
    return ['Kết quả thử micro: ' + V[0], `Đọc theo: ${R.avg == null ? 'chưa có' : R.avg + '% (' + R.rd.length + '/' + READ.length + ' câu)'}. Đoán câu đáp: ${R.yes}/${R.pk.length}. Chờ ra chữ: ${R.wait ? R.wait + ' giây' : 'không đo được'}.`,
      `Trình duyệt: ${b}, ${os}, ${matchMedia('(display-mode: browser)').matches ? 'mở trong trình duyệt' : 'bản đã cài'}. Nhận giọng ngay trên máy: ${local}.`]
      .concat(R.errs.length ? ['Lỗi gặp: ' + R.errs.join(', ')] : [], S.r.map((r, i) => `${i + 1}. ${ALL[i].zh} → ${r && r.h != null ? r.h + (i < READ.length ? ` (${r.p}%${r.n > 1 ? `, nói ${r.n} lần, cao nhất ${r.b}%` : ''})` : r.g < 0 ? ' (không đoán được)' : ` (đoán câu ${r.g + 1}, ${r.y === 1 ? 'đúng' : r.y === 0 ? 'sai' : 'chưa xác nhận'})`) : 'chưa có'}`)).join('\n');
  }
  function copy(t, ok) {
    const say = (m) => { const el = $('#mc-msg'); if (el) el.textContent = m; };
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject(new Error('không chép được'))).then(() => say(ok), () => {
      const el = $('#mc-msg'); if (!el) return; el.innerHTML = 'Máy không cho chép tự động. Nhấn giữ vào ô này để chép:<textarea class="mc-ta" rows="6" readonly></textarea>'; const a = el.querySelector('textarea'); a.value = t; a.select();
    });
  }
  function result(S) {
    const R = sum(S), V = verdict(R);
    wrap(`<section class="card pg-card"><h1>${V[0]}</h1><p>${V[1]}</p>
      <div class="pg-rec"><span><b>${R.avg == null ? '–' : R.avg + '%'}</b><br>chữ nghe đúng</span><span><b>${R.yes}/${R.pk.length}</b><br>đoán đúng câu đáp</span>${R.wait ? `<span><b>${R.wait}</b><br>giây chờ ra chữ</span>` : ''}</div>
      <button class="btn primary" id="mc-copy">Chép kết quả</button><p class="note" id="mc-msg" role="status">Chép xong, dán vào khung chat với Claude để quyết có làm tiếp hay không.</p><button class="btn" id="mc-again">Thử lại từ đầu</button></section>
      <section class="card pg-card"><h2>Từng câu</h2><p class="note">Tính lần nói đầu tiên. Màu cam là đúng âm nhưng lệch thanh.</p><ol class="mc-ls">${S.r.map((r, i) => `<li><span class="zh">${esc(ALL[i].zh)}</span>${r && r.h != null
        ? `<span class="note">Máy nghe ra: <span class="zh no-tone">${esc(r.h)}</span></span>${i < READ.length ? marks(align(ALL[i].zh, r.h)) : `<span class="note">${r.g < 0 ? 'Không đoán được câu nào' : `Đoán câu ${r.g + 1}${r.y === 1 ? ', đúng' : r.y === 0 ? ', sai' : ''}`}</span>`}`
        : '<span class="note">Chưa nhận được chữ nào</span>'}</li>`).join('')}</ol>
      <details class="gm-how"><summary>Kết quả này tin được tới đâu</summary><p class="note gm-note">Trang này đo việc máy có nghe ra lời bạn không, không chấm phát âm hay thanh điệu. Phần nhận giọng tự đoán chữ theo ngữ cảnh, nên có khi bạn nói lệch thanh mà máy vẫn ra đúng chữ. Các mức tốt, tạm được là do Claude tự đặt.</p></details></section>`);
    window.scrollTo(0, 0);
    let txt = ''; report(S, R, V).then((t) => { txt = t; });   // soạn sẵn để lúc bấm chép được ngay
    $('#mc-copy').addEventListener('click', () => copy(txt, 'Đã chép. Dán vào khung chat với Claude nha.'));
    $('#mc-again').addEventListener('click', run);
  }
  return { view, align, guess, READ, PICK };
};
