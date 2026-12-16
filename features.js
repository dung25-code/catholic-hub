// =========================================================
// CATHOLIC HUB – CÁC TÍNH NĂNG "ĐỒNG HÀNH MỖI NGÀY" (features.js)
// Dùng các hàm có sẵn trong script.js: $, esc2, openSheet, toast, liturgy, feastsOf, easter, add, D, fmt, pad,
// WEEKDAY, COLORS, VERSES, saintsSorted, VN_MARTYRS, buildSaint, buildVn, viewDate, todayReal, sheet
// =========================================================
(() => {
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  const strip2 = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => norm(new Date());
  const seasonHex = () => (COLORS[liturgy(today()).color] || COLORS.trang).hex;
  const body = () => $("sheetBody");
  let tool = null; // công cụ đang mở trong bảng

  function openTool(name, build, init) {
    tool = name;
    openSheet([name], 0, () => Object.assign({ form: true, share: "" }, build()));
    const b = body(); b.dataset.tool = name;
    if (init) init(b);
  }
  // Khi bảng hiển thị nội dung khác (ví dụ mở hạnh thánh), bỏ công cụ hiện tại
  new MutationObserver(() => { if (!body().querySelector("[data-tool-root]")) { tool = null; delete body().dataset.tool; } })
    .observe(body(), { childList: true });

  // =======================================================
  // 8. NGHE ĐỌC (giọng tiếng Việt của máy) – đọc đúng chữ, ngắt nghỉ tự nhiên
  // =======================================================
  const BOOKS = {
    "St": "Sáng thế", "Xh": "Xuất hành", "Lv": "Lêvi", "Ds": "Dân số", "Đnl": "Đệ nhị luật", "Gs": "Giôsuê", "Tl": "Thủ lãnh",
    "Sm": "Samuen", "Sb": "Sử biên niên", "Er": "Étra", "Nkm": "Nơkhemia", "Tb": "Tôbia", "Gđt": "Giuđitha", "Et": "Étte",
    "Mcb": "Macabê", "Tv": "Thánh vịnh", "Cn": "Châm ngôn", "Gv": "Giảng viên", "Dc": "Diễm ca", "Kn": "Khôn ngoan", "Hc": "Huấn ca",
    "Is": "Isaia", "Gr": "Giêrêmia", "Ac": "Ai ca", "Br": "Barúc", "Ed": "Êdêkien", "Đn": "Đanien", "Hs": "Hôsê", "Ge": "Giôen",
    "Am": "Amốt", "Ov": "Ôvađia", "Gn": "Giôna", "Mk": "Mikha", "Nk": "Nakhum", "Kb": "Khabacúc", "Xp": "Xôphônia", "Kg": "Khácgai",
    "Dcr": "Dacaria", "Ml": "Malakhi", "Mt": "Mátthêu", "Mc": "Máccô", "Lc": "Luca", "Ga": "Gioan", "Cv": "Công vụ Tông đồ",
    "Rm": "Rôma", "Cr": "Côrintô", "Gl": "Galát", "Ep": "Êphêxô", "Pl": "Philípphê", "Cl": "Côlôxê", "Tx": "Thêxalônica",
    "Tm": "Timôthê", "Tt": "Titô", "Plm": "Philêmon", "Dt": "Do Thái", "Gc": "Giacôbê", "Pr": "Phêrô", "Gđ": "Giuđa", "Kh": "Khải huyền",
    "V": "Các Vua", "G": "Gióp", "R": "Rút"
  };
  const ORD = { 1: "thứ nhất", 2: "thứ hai", 3: "thứ ba" };
  const ABBR = [
    [/(?<![\p{L}\d])ĐGH(?![\p{L}\d])/gu, "Đức Giáo hoàng"], [/(?<![\p{L}\d])HĐGM(VN)?(?![\p{L}\d])/gu, (m, vn) => "Hội đồng Giám mục" + (vn ? " Việt Nam" : "")], [/(?<![\p{L}\d])TGP(?![\p{L}\d])/gu, "Tổng giáo phận"],
    [/(?<![\p{L}\d])GP(?![\p{L}\d])/gu, "giáo phận"], [/(?<![\p{L}\d])Gx\.?(?=\s)/gu, "giáo xứ"], [/(?<![\p{L}\d])Lm\.\s?/gu, "Linh mục "], [/(?<![\p{L}\d])Tgm\.?\s/gu, "Tổng giám mục "], [/(?<![\p{L}\d])Gm\.\s?/gu, "Giám mục "],
    [/(?<![\p{L}\d])Đc\.?\s/gu, "Đức cha "], [/(?<![\p{L}\d])ĐTC(?![\p{L}\d])/gu, "Đức Thánh Cha"], [/(?<![\p{L}\d])GLHTCG(?![\p{L}\d])/gu, "Giáo lý Hội Thánh Công giáo"], [/(?<![\p{L}\d])TCN(?![\p{L}\d])/gu, "trước Công nguyên"],
    [/(?<![\p{L}\d])CN(?![\p{L}\d])/gu, "Chúa Nhật"], [/(?<![\p{L}\d])Tp\.?\s/gu, "thành phố "], [/(?<![\p{L}\d])SN(?![\p{L}\d])/gu, "sinh nhật"], [/(?<![\p{L}\d])v\.v\.?/gu, "vân vân"], [/&/gu, " và "]
  ];
  function roman(t) {
    const v = { I: 1, V: 5, X: 10, L: 50 }; let n = 0;
    for (let i = 0; i < t.length; i++) { const a = v[t[i]], b = v[t[i + 1]] || 0; n += a < b ? -a : a; }
    return n;
  }
  function verses(v) { // "6b-8.18.21b-25" → "6 đến 8, 18, 21 đến 25"
    return v.replace(/(\d+)[a-e]+/g, "$1").replace(/\s*[-–]\s*/g, " đến ").replace(/\./g, ", ");
  }
  function normalizeVi(t) {
    t = t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, " ")
      .replace(/🔊 ?Nghe|⏹ ?Dừng/g, "");
    // Đáp ca: "Đ. x Is 45,8" → "Đáp: xem Isaia 45, 8"
    t = t.replace(/\(Đ\.?\s*(x\.?\s*)?/g, (m, x) => "(Đáp: " + (x ? "xem " : "")).replace(/(^|\n|\s)Đ\.\s/g, "$1Đáp. ").replace(/(^|\n)Đ:\s?/g, "$1Đáp: ");
    // Trích dẫn Kinh Thánh: "1 Cr 13,4-7" / "Ga 3,16"
    t = t.replace(/(?<![\p{L}\d])([123])\s?([A-ZĐ][a-zđ]{0,3})\s+(\d{1,3}),\s?([\dabcde.,\-–\s]*\d[a-e]*)/gu, (m, n, b, ch, vs) =>
      BOOKS[b] ? `thư ${ORD[n] || n} ${BOOKS[b]}, chương ${ch}, câu ${verses(vs.trim())}` : m);
    t = t.replace(/(?<![\p{L}\d])([A-ZĐ][a-zđ]{0,3})\s+(\d{1,3}),\s?([\dabcde.\-–]*\d[a-e]*(?:\s*và\s*[\dabcde.\-–]*\d[a-e]*)*)/gu, (m, b, ch, vs) =>
      BOOKS[b] ? (b === "Tv" ? `Thánh vịnh ${ch}, câu ${verses(vs)}` : `${BOOKS[b]}, chương ${ch}, câu ${verses(vs)}`) : m);
    for (const [re, rep] of ABBR) t = t.replace(re, rep);
    // Chữ IN HOA (tiêu đề) → chữ thường để máy không đánh vần
    t = t.replace(/(?<![\p{L}\d])\p{Lu}{2,}(?:[ \t]+\p{Lu}{2,})*(?![\p{L}\d])/gu, (m) => /^[IVXL]+$/.test(m) ? m : m.charAt(0) + m.slice(1).toLowerCase());
    // Số La Mã: "Tuần III" → "tuần 3", "Gioan Phaolô II" → "Gioan Phaolô đệ nhị"
    t = t.replace(/(?<![\p{L}\d])(?=[IVXL]{1,7}(?![\p{L}\d]))(L?X{0,3}(?:IX|IV|V?I{0,3}))(?![\p{L}\d])/gu, (m, r, off, str) => {
      if (!m) return m; const n = roman(m); const prev = str.slice(Math.max(0, off - 12), off);
      if (/(Gioan|Phaolô|Lêô|Piô|Bênêđictô|Grêgôriô|Clêmentê|Innocentê)\s$/.test(prev)) return n === 1 ? "đệ nhất" : n === 2 ? "đệ nhị" : n === 3 ? "đệ tam" : "thứ " + n;
      return m.length === 1 && m !== "V" && !/(Tuần|tuần|Chương|chương|Phần|phần|thế kỷ|Thế kỷ|Mùa|số)\s$/.test(prev) ? m : String(n);
    });
    // Ngày, giờ
    t = t.replace(/(ngày\s+)?\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, "ngày $2 tháng $3 năm $4").replace(/\b(\d{1,2})\/(\d{1,2})\b/g, "$1 tháng $2")
      .replace(/\b(\d{1,2})\s?[:hg](\d{2})\b/g, (m, h, mi) => `${+h} giờ${+mi ? " " + +mi : ""}`).replace(/\b(\d{1,2})\s?[hg]\b/g, "$1 giờ");
    t = t.replace(/(\d)\.(\d{3})\b/g, "$1$2"); // 1.500 → 1500
    t = t.replace(/\s[-–—]\s/g, ", ").replace(/[“”"«»]/g, "").replace(/…|\.{3}/g, ". ").replace(/[•·→►▸]/g, ". ").replace(/\s*\/\s*/g, " hoặc ")
      .replace(/[\[\]{}*_#|<>]/g, " ").replace(/\(\s*/g, ", ").replace(/\s*\)/g, ", ");
    return t;
  }
  // Chia thành từng câu / từng dòng để máy ngừng nghỉ đúng chỗ
  function chunks(text) {
    const out = [];
    normalizeVi(text).split(/\n+/).forEach((para) => {
      para = para.replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").replace(/([,.;:!?])\1+/g, "$1").replace(/^[,.;:\s]+/, "").trim();
      if (!para || !/[\p{L}\d]/u.test(para)) return;
      const sents = para.match(/[^.!?;:]+[.!?;:]*/g) || [para];
      sents.forEach((s) => {
        s = s.trim(); if (!/[\p{L}\d]/u.test(s)) return;
        while (s.length > 180) { // câu quá dài: ngắt ở dấu phẩy gần nhất
          let cut = s.lastIndexOf(",", 180); if (cut < 60) cut = s.lastIndexOf(" ", 180); if (cut < 40) cut = 180;
          out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1).trim();
        }
        if (s) out.push(/[.!?;:,]$/.test(s) ? s : s + ".");
      });
    });
    return out;
  }
  // Lấy chữ cần đọc: bỏ nút bấm, ô nhập, nhãn trang trí
  function readable(el) {
    const box = document.createElement("div");
    box.style.cssText = "position:absolute;left:-10000px;top:0;width:600px;white-space:normal";
    const c = el.cloneNode(true);
    c.querySelectorAll("button, input, select, textarea, svg, script, style, .listen-btn, .chip, .chips, [aria-hidden='true'], [data-no-read]").forEach((n) => n.remove());
    box.appendChild(c); document.body.appendChild(box);
    const t = c.innerText; box.remove(); return t;
  }
  let speakingBtn = null, speakSession = 0;
  function viVoice() {
    const vs = (speechSynthesis.getVoices() || []).filter((v) => /^vi/i.test(v.lang));
    const score = (v) => (/natural|neural|premium|enhanced|online/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 3 : 0) + (/linh|hoaimy|an\b/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1);
    return vs.sort((a, b) => score(b) - score(a))[0];
  }
  if ("speechSynthesis" in window) { speechSynthesis.getVoices(); speechSynthesis.addEventListener?.("voiceschanged", () => speechSynthesis.getVoices()); }
  function resetBtn(btn) { if (btn) { btn.classList.remove("is-speaking"); if (btn.dataset.label) btn.innerHTML = btn.dataset.label; } }
  function speak(text, btn) {
    if (!("speechSynthesis" in window)) return toast("Trình duyệt này chưa hỗ trợ đọc to");
    if (speakingBtn === btn && speechSynthesis.speaking) { stopSpeak(); return; }
    stopSpeak(); window.chPauseWord?.();
    const parts = chunks(text); if (!parts.length) return;
    const v = viVoice(); if (!v) toast("Máy chưa có giọng đọc tiếng Việt – có thể đọc chưa chuẩn");
    const id = ++speakSession;
    speakingBtn = btn || null;
    if (btn) { btn.dataset.label = btn.dataset.label || btn.innerHTML; btn.classList.add("is-speaking"); btn.innerHTML = "⏹ Dừng"; }
    // Xếp hàng tất cả câu ngay trong lúc bấm (iPhone chỉ cho phép đọc khi người dùng bấm)
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = "vi-VN"; if (v) u.voice = v;
      u.rate = 0.9; u.pitch = 1;
      if (i === parts.length - 1) u.onend = () => { if (id === speakSession) { resetBtn(btn); speakingBtn = null; } };
      u.onerror = (e) => { if (e.error !== "interrupted" && e.error !== "canceled" && id === speakSession) { resetBtn(btn); speakingBtn = null; } };
      speechSynthesis.speak(u);
    });
  }
  function stopSpeak() {
    speakSession++;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    resetBtn(speakingBtn); speakingBtn = null;
  }
  window.chSpeak = speak;
  window.chSpeakText = chunks; // để kiểm tra
  new MutationObserver(() => { if (sheet.hidden) stopSpeak(); }).observe(sheet, { attributes: true, attributeFilter: ["hidden"] });
  const listenBtn = (cls = "") => `<button type="button" class="listen-btn ${cls}" aria-label="Nghe đọc">🔊 Nghe</button>`;

  // Nút nghe cho các kinh căn bản
  document.querySelectorAll("#prayers .prayer").forEach((p) => {
    p.insertAdjacentHTML("afterbegin", listenBtn("listen-btn--float"));
    p.querySelector(".listen-btn").addEventListener("click", (e) => speak(readable(p), e.currentTarget));
  });
  // Nút nghe ở chân bảng chi tiết
  const foot = document.querySelector(".sheet__foot");
  if (foot) {
    foot.insertAdjacentHTML("afterbegin", `<button class="icon-btn listen-icon" id="sheetListen" aria-label="Nghe đọc nội dung">🔊</button>`);
    $("sheetListen").addEventListener("click", (e) => speak(`${$("sheetTitle").textContent}.\n${readable(body())}`, e.currentTarget));
  }

  // =======================================================
  // 2. TẠO ẢNH LỜI CHÚA ĐỂ CHIA SẺ
  // =======================================================
  function wrap(ctx, text, maxW) {
    const words = text.split(" "), lines = []; let line = "";
    for (const w of words) { const t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
    if (line) lines.push(line); return lines;
  }
  // Ngắt dòng cân đối: các dòng dài gần bằng nhau, không để 1–2 chữ lẻ cuối
  function balancedWrap(ctx, text, maxW) {
    const base = wrap(ctx, text, maxW); if (base.length < 2) return base;
    let lo = maxW * 0.45, hi = maxW, best = base;
    for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2, l = wrap(ctx, text, mid); if (l.length <= base.length) { best = l; hi = mid; } else lo = mid; }
    return best;
  }
  const hexRgb = (hex) => { const n = parseInt((hex || "#6b3fa0").slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (hex, k, to = [10, 7, 4]) => { const c = hexRgb(hex); return `rgb(${c.map((v, i) => Math.round(v * k + to[i] * (1 - k))).join(",")})`; };
  const shade = (hex, k) => mix(hex, k, [0, 0, 0]);
  const VI_DAYS = ["Chúa Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  function spaced(x, txt, cx, y, gap) { // chữ giãn đều, căn giữa
    const chars = [...txt], ws = chars.map((ch) => x.measureText(ch).width), total = ws.reduce((a, b) => a + b, 0) + gap * (chars.length - 1);
    let px = cx - total / 2; x.save(); x.textAlign = "left"; chars.forEach((ch, i) => { x.fillText(ch, px, y); px += ws[i] + gap; }); x.restore();
  }
  function ornament(x, cx, y, w) { // ── ◆ ──
    const g = x.createLinearGradient(cx - w, 0, cx + w, 0);
    g.addColorStop(0, "rgba(233,199,123,0)"); g.addColorStop(0.5, "rgba(233,199,123,.9)"); g.addColorStop(1, "rgba(233,199,123,0)");
    x.fillStyle = g; x.fillRect(cx - w, y - 1, w - 22, 2); x.fillRect(cx + 22, y - 1, w - 22, 2);
    x.save(); x.translate(cx, y); x.rotate(Math.PI / 4); x.fillStyle = "#e9c77b"; x.fillRect(-7, -7, 14, 14);
    x.strokeStyle = "rgba(233,199,123,.5)"; x.lineWidth = 2; x.strokeRect(-12, -12, 24, 24); x.restore();
  }
  function corner(x, px, py, sx, sy) { // hoa văn góc khung
    x.save(); x.translate(px, py); x.scale(sx, sy); x.strokeStyle = "rgba(233,199,123,.75)"; x.lineWidth = 2.5; x.lineCap = "round";
    x.beginPath(); x.moveTo(0, 70); x.lineTo(0, 12); x.quadraticCurveTo(0, 0, 12, 0); x.lineTo(70, 0); x.stroke();
    x.beginPath(); x.moveTo(18, 40); x.quadraticCurveTo(18, 18, 40, 18); x.stroke();
    x.fillStyle = "#e9c77b"; x.beginPath(); x.arc(18, 18, 4.5, 0, Math.PI * 2); x.fill(); x.restore();
  }
  async function verseImage({ label, text, ref, color }) {
    try { await Promise.all([document.fonts.load('italic 500 60px "Playfair Display"'), document.fonts.load('600 30px "Be Vietnam Pro"'), document.fonts.load('500 26px "Be Vietnam Pro"'), document.fonts.load('700 40px "Cinzel"')]); } catch {}
    const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
    const x = c.getContext("2d"), col = color || "#6b3fa0";
    // nền: màu mùa phụng vụ chuyển sang nâu đêm
    let g = x.createLinearGradient(0, 0, W * 0.3, H);
    g.addColorStop(0, mix(col, 0.62)); g.addColorStop(0.5, mix(col, 0.32)); g.addColorStop(1, "#0d0906");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    // vầng sáng trên cao
    g = x.createRadialGradient(W / 2, 250, 0, W / 2, 250, 640); g.addColorStop(0, "rgba(255,226,160,.42)"); g.addColorStop(0.45, "rgba(255,214,140,.12)"); g.addColorStop(1, "rgba(255,214,140,0)");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    // tia sáng mềm
    x.save(); x.translate(W / 2, 250); x.globalCompositeOperation = "lighter";
    for (let i = 0; i < 24; i++) {
      x.rotate((Math.PI * 2) / 24); const rg = x.createLinearGradient(0, 0, 0, -900);
      rg.addColorStop(0, "rgba(255,236,190,.07)"); rg.addColorStop(1, "rgba(255,236,190,0)");
      x.fillStyle = rg; x.beginPath(); x.moveTo(0, 0); x.lineTo(-38, -900); x.lineTo(38, -900); x.fill();
    }
    x.restore();
    // đốm sáng li ti (cố định để ảnh nào cũng giống nhau)
    let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    x.save(); x.globalCompositeOperation = "lighter";
    for (let i = 0; i < 70; i++) {
      const px = rnd() * W, py = rnd() * H * 0.75, r = 1 + rnd() * 3.2, a = 0.05 + rnd() * 0.22;
      const sg = x.createRadialGradient(px, py, 0, px, py, r * 3); sg.addColorStop(0, `rgba(255,240,200,${a})`); sg.addColorStop(1, "rgba(255,240,200,0)");
      x.fillStyle = sg; x.fillRect(px - r * 3, py - r * 3, r * 6, r * 6);
    }
    x.restore();
    // tối viền
    g = x.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.8); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.5)");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    // khung kép + hoa văn góc
    x.strokeStyle = "rgba(233,199,123,.35)"; x.lineWidth = 1.5; x.strokeRect(56, 56, W - 112, H - 112);
    x.strokeStyle = "rgba(233,199,123,.18)"; x.lineWidth = 1; x.strokeRect(70, 70, W - 140, H - 140);
    corner(x, 44, 44, 1, 1); corner(x, W - 44, 44, -1, 1); corner(x, 44, H - 44, 1, -1); corner(x, W - 44, H - 44, -1, -1);
    // thánh giá có quầng sáng
    const cx = W / 2, cy = 215;
    g = x.createRadialGradient(cx, cy, 0, cx, cy, 120); g.addColorStop(0, "rgba(255,230,170,.5)"); g.addColorStop(1, "rgba(255,230,170,0)");
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 120, 0, Math.PI * 2); x.fill();
    const cg = x.createLinearGradient(0, cy - 70, 0, cy + 70); cg.addColorStop(0, "#fff1c8"); cg.addColorStop(0.5, "#e9c77b"); cg.addColorStop(1, "#b8913f");
    x.fillStyle = cg; x.shadowColor = "rgba(255,214,140,.8)"; x.shadowBlur = 24;
    x.beginPath(); x.roundRect ? x.roundRect(cx - 8, cy - 70, 16, 140, 4) : x.rect(cx - 8, cy - 70, 16, 140); x.fill();
    x.beginPath(); x.roundRect ? x.roundRect(cx - 44, cy - 36, 88, 16, 4) : x.rect(cx - 44, cy - 36, 88, 16); x.fill();
    x.shadowBlur = 0;
    // nhãn
    x.textAlign = "center"; x.textBaseline = "alphabetic"; x.fillStyle = "#e9c77b"; x.font = '600 28px "Be Vietnam Pro", sans-serif';
    spaced(x, (label || "Lời Chúa").toUpperCase(), cx, 352, 9);
    // dấu ngoặc kép lớn mờ
    x.fillStyle = "rgba(233,199,123,.13)"; x.font = 'italic 700 230px "Playfair Display", Georgia, serif'; x.fillText("“", cx, 515);
    // câu Lời Chúa – tự chỉnh cỡ chữ, ngắt dòng cân đối
    const clean = String(text || "").replace(/\s+/g, " ").replace(/^[“"]+|[”"]+$/g, "").trim();
    const maxW = W - 260, areaTop = 450, areaH = 540;
    let size = 72, lines, lh;
    for (;;) {
      x.font = `italic 500 ${size}px "Playfair Display", Georgia, serif`;
      lines = balancedWrap(x, clean, maxW); lh = size * 1.42;
      if (lines.length * lh <= areaH || size <= 38) break; size -= 3;
    }
    const blockH = lines.length * lh, top = areaTop + (areaH - blockH) / 2 + size * 0.95;
    x.fillStyle = "#fff8e8"; x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 18; x.shadowOffsetY = 3;
    lines.forEach((l, i) => x.fillText(l, cx, top + i * lh));
    x.shadowBlur = 0; x.shadowOffsetY = 0;
    // trang trí + nguồn
    const after = top + (lines.length - 1) * lh + size * 0.55;
    ornament(x, cx, after + 58, 190);
    if (ref) {
      x.font = '700 36px "Cinzel", "Be Vietnam Pro", serif';
      const rg = x.createLinearGradient(cx - 200, 0, cx + 200, 0); rg.addColorStop(0, "#d9b25f"); rg.addColorStop(0.5, "#fff0c4"); rg.addColorStop(1, "#d9b25f");
      x.fillStyle = rg; x.fillText(ref, cx, after + 128);
    }
    // chân ảnh
    const d = new Date();
    x.fillStyle = "rgba(255,248,230,.6)"; x.font = '500 26px "Be Vietnam Pro", sans-serif';
    x.fillText(`${VI_DAYS[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`, cx, H - 150);
    x.fillStyle = "rgba(255,248,230,.92)"; x.font = '700 38px "Cinzel", serif'; spaced(x, "CATHOLIC HUB", cx, H - 100, 6);
    return new Promise((r) => c.toBlob(r, "image/png"));
  }
  async function shareVerse(opts, btn) {
    if (btn) { btn.disabled = true; }
    try {
      const blob = await verseImage(opts);
      const file = new File([blob], "loi-chua-catholic-hub.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: "Lời Chúa", text: `“${opts.text}” ${opts.ref || ""}` }); return; }
        catch (e) { if (e.name === "AbortError") return; }
      }
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast("Đã tải ảnh về máy – đăng lên Facebook, Zalo nhé!");
    } finally { if (btn) btn.disabled = false; }
  }
  window.chShareVerse = shareVerse;

  // Gắn vào thẻ Lộc Thánh
  const locAct = document.querySelector(".loc-card__actions");
  if (locAct) {
    locAct.insertAdjacentHTML("beforeend", `<button class="btn btn--outline btn--small" id="locImg">📷 Tạo ảnh</button>${listenBtn("btn btn--outline btn--small")}`);
    $("locImg").addEventListener("click", (e) => shareVerse({ label: "Lộc Thánh", text: $("locVerse").textContent.replace(/[“”]/g, ""), ref: $("locRef").textContent, color: seasonHex() }, e.currentTarget));
    locAct.querySelector(".listen-btn").addEventListener("click", (e) => speak(`${$("locVerse").textContent}. ${$("locRef").textContent.replace("x.", "xem")}. Nhân đức: ${$("locVirtue").textContent}. Việc làm: ${$("locAct").textContent}`, e.currentTarget));
  }

  // =======================================================
  // 1. LỜI CHÚA HÔM NAY (tóm tắt từ Vatican News)
  // =======================================================
  const picker = document.querySelector("#today .picker");
  if (picker) {
    picker.insertAdjacentHTML("beforebegin", `<div class="word" id="wordToday" data-fx-skip>
      <div class="word__head"><span class="word__icon">📖</span><div><p class="eyebrow">LỜI CHÚA HÔM NAY</p><h3 id="wDay">Đang tải…</h3></div></div>
      <ol class="word__list" id="wList"><li class="word__skel"></li><li class="word__skel"></li><li class="word__skel"></li></ol>
      <div class="word__actions">
        <a class="btn btn--gold btn--small" id="wOpen" target="_blank" rel="noopener">Đọc toàn văn <span class="btn__arrow">↗</span></a>
        <button class="btn btn--outline btn--small" id="wImg">📷 Tạo ảnh chia sẻ</button>
        <button type="button" class="btn btn--outline btn--small" id="wListen">🔊 Nghe Lời Chúa</button>
      </div>
      <div class="word__player" id="wPlayer" hidden>
        <button type="button" class="word__pp" id="wPP" aria-label="Phát / tạm dừng">⏸</button>
        <div class="word__track"><div class="word__bar" id="wBar"><span id="wProg"></span></div>
          <div class="word__meta"><span>Bản đọc chính thức · Vatican News</span><span id="wTime">0:00</span></div></div>
      </div>
      <p class="word__src">Tóm tắt từ <b>Vatican News tiếng Việt</b> · Bản dịch của Nhóm Phiên dịch Các Giờ Kinh Phụng vụ</p>
    </div>`);
    $("wordToday").insertAdjacentHTML("afterend", `<div class="patron-banner" id="patronBanner" hidden></div>`);
  }
  let wordData = null, wordDate = "";
  async function loadWord(d) {
    const key = iso(d); if (key === wordDate) return; wordDate = key;
    const [y, m, dd] = key.split("-"), url = `https://www.vaticannews.va/vi/loi-chua-hang-ngay/${y}/${m}/${dd}.html`;
    $("wOpen").href = url;
    $("wDay").textContent = `${WEEKDAY[d.getDay()]}, ${fmt(d)}`;
    $("wList").innerHTML = `<li class="word__skel"></li><li class="word__skel"></li><li class="word__skel"></li>`;
    wordData = null;
    try {
      const r = await fetch(`/api/readings?d=${key}`); if (!r.ok) throw 0;
      const j = await r.json(); if (key !== wordDate) return;
      wordData = j;
      $("wDay").textContent = j.day || `${WEEKDAY[d.getDay()]}, ${fmt(d)}`;
      $("wList").innerHTML = j.items.map((it) => `<li class="word__it ${it.label === "Tin Mừng" ? "is-gospel" : ""}">
        <span class="word__lb">${it.label === "Tin Mừng" ? "✠ Tin Mừng" : esc2(it.label)}</span><b class="word__ref">${esc2(it.ref)}</b>${it.theme ? `<i class="word__th">${esc2(it.theme)}</i>` : ""}</li>`).join("");
    } catch {
      if (key !== wordDate) return;
      const L = liturgy(d);
      $("wDay").textContent = L.title;
      $("wList").innerHTML = `<li class="word__empty">Chưa tải được tóm tắt các bài đọc. Bấm <b>“Đọc toàn văn”</b> để đọc Lời Chúa ngày ${fmt(d)} trên Vatican News.</li>`;
    }
  }
  if ($("wordToday")) {
    const sync = () => loadWord(typeof viewDate !== "undefined" ? viewDate : today());
    new MutationObserver(sync).observe($("tTitle"), { childList: true, characterData: true, subtree: true });
    sync();
    $("wImg").addEventListener("click", (e) => {
      const g = wordData && wordData.items.find((i) => i.label === "Tin Mừng" && i.theme);
      if (g) return shareVerse({ label: "Tin Mừng hôm nay", text: g.theme, ref: g.ref, color: seasonHex() }, e.currentTarget);
      const v = VERSES[(today().getDate() + today().getMonth() * 31) % VERSES.length];
      shareVerse({ label: "Lời Chúa", text: v[0], ref: v[1], color: seasonHex() }, e.currentTarget);
    });
    // Nghe bản đọc Lời Chúa chính thức của Vatican News (không đọc chữ trên màn hình)
    const au = new Audio(); au.preload = "none";
    const mmss = (t) => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "–:––";
    const ui = () => {
      const playing = !au.paused && !au.ended;
      $("wListen").innerHTML = playing ? "⏸ Tạm dừng" : (au.currentTime > 0 && !au.ended ? "▶ Nghe tiếp" : "🔊 Nghe Lời Chúa");
      $("wListen").classList.toggle("is-speaking", playing);
      $("wPP").textContent = playing ? "⏸" : "▶";
      $("wProg").style.width = au.duration ? `${(au.currentTime / au.duration) * 100}%` : "0";
      $("wTime").textContent = `${mmss(au.currentTime)} / ${mmss(au.duration)}`;
    };
    ["play", "pause", "ended", "timeupdate", "loadedmetadata"].forEach((ev) => au.addEventListener(ev, ui));
    au.addEventListener("waiting", () => { $("wListen").innerHTML = "⏳ Đang tải…"; });
    au.addEventListener("error", () => { if (!au.src) return; $("wPlayer").hidden = true; ui(); toast("Không phát được bản đọc – mở trang Vatican News để nghe"); });
    window.chPauseWord = () => { if (!au.paused) au.pause(); };
    const toggle = async () => {
      if (!wordData || !wordData.audio) {
        toast(wordData ? "Ngày này Vatican News chưa có bản đọc – mở trang toàn văn" : "Đang tải Lời Chúa, bạn thử lại sau giây lát");
        if (wordData) window.open($("wOpen").href, "_blank", "noopener");
        return;
      }
      if (au.src !== wordData.audio) { au.src = wordData.audio; au.currentTime = 0; }
      if (au.paused) {
        stopSpeak();
        $("wPlayer").hidden = false;
        if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: `Lời Chúa – ${wordData.day || $("wDay").textContent}`, artist: "Vatican News tiếng Việt", album: "Catholic Hub" });
        try { await au.play(); } catch (err) { if (err.name !== "AbortError") toast("Không phát được bản đọc – mở trang Vatican News để nghe"); }
      } else au.pause();
    };
    $("wListen").addEventListener("click", toggle);
    $("wPP").addEventListener("click", toggle);
    $("wBar").addEventListener("click", (e) => { if (!au.duration) return; const r = e.currentTarget.getBoundingClientRect(); au.currentTime = ((e.clientX - r.left) / r.width) * au.duration; });
    // Đổi ngày → dừng bản đọc cũ
    new MutationObserver(() => { if (au.src && wordData && au.src !== wordData.audio) { au.pause(); au.removeAttribute("src"); au.load(); $("wPlayer").hidden = true; ui(); } })
      .observe($("wDay"), { childList: true, characterData: true, subtree: true });
  }

  // =======================================================
  // 5. CHẾ ĐỘ TỐI
  // =======================================================
  const navInner = document.querySelector(".nav__inner");
  if (navInner) {
    $("navToggle").insertAdjacentHTML("beforebegin", `<button class="theme-btn" id="themeBtn" aria-label="Bật chế độ tối" title="Chế độ tối / sáng">🌙</button>`);
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      let t = null; try { t = localStorage.getItem("ch-theme"); } catch {}
      const dark = t ? t === "dark" : mq.matches;
      document.documentElement.classList.toggle("dark", dark);
      $("themeBtn").textContent = dark ? "☀️" : "🌙";
      $("themeBtn").setAttribute("aria-label", dark ? "Bật chế độ sáng" : "Bật chế độ tối");
      const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = dark ? "#14110c" : "#2b2418";
    };
    $("themeBtn").addEventListener("click", () => {
      const dark = !document.documentElement.classList.contains("dark");
      try { localStorage.setItem("ch-theme", dark ? "dark" : "light"); } catch {}
      apply(); toast(dark ? "Đã bật chế độ tối 🌙" : "Đã bật chế độ sáng ☀️");
    });
    mq.addEventListener && mq.addEventListener("change", apply);
    apply();
  }

  // =======================================================
  // 3. XÉT MÌNH TRƯỚC KHI XƯNG TỘI
  // =======================================================
  let exGroup = "gt";
  function examenHTML() {
    return `<div data-tool-root class="ex">
      <p class="tool-lead">Hãy cầu xin Chúa Thánh Thần soi sáng, rồi đọc chậm từng câu. Đánh dấu những điều bạn muốn xưng. <b>🔒 Không có gì được lưu hay gửi đi – đóng bảng là xóa hết.</b></p>
      <div class="seg seg--small ex__tabs">${Object.entries(EXAMEN_GROUPS).map(([k, v]) => `<button type="button" data-act="ex-group" data-g="${k}" class="${k === exGroup ? "active" : ""}">${v}</button>`).join("")}</div>
      <div class="ex__list">${EXAMEN.map((c, ci) => {
        const qs = c.q.map((q, qi) => [q, qi]).filter(([q]) => q[1].split(" ").includes(exGroup));
        if (!qs.length) return "";
        return `<section class="ex__sec"><h4>${esc2(c.t)}</h4><p class="ex__sub">${esc2(c.s)}</p>${qs.map(([q, qi]) =>
          `<label class="ex__q"><input type="checkbox" data-act="ex-check" data-k="${ci}-${qi}"><span>${esc2(q[0])}</span></label>`).join("")}</section>`;
      }).join("")}</div>
      <div class="ex__bar"><span id="exCount">Chưa đánh dấu điều nào</span><button type="button" class="btn btn--outline btn--small" data-act="ex-clear">Xóa hết</button></div>
      <details class="ex__how"><summary>Cách xưng tội</summary><ol>
        <li>Vào tòa giải tội, làm dấu Thánh giá: <i>“Thưa cha, con xưng tội lần trước cách đây … tuần/tháng.”</i></li>
        <li>Kể các tội đã nhớ, tội trọng nói rõ loại và số lần.</li>
        <li>Thưa: <i>“Con chỉ nhớ bấy nhiêu tội, xin cha thay mặt Chúa tha tội cho con.”</i></li>
        <li>Nghe lời khuyên, nhận việc đền tội và đọc kinh Ăn năn tội.</li>
        <li>Ra về, làm việc đền tội và tạ ơn Chúa vì lòng thương xót của Người. 🙏</li>
      </ol></details>
      <button type="button" class="btn btn--gold btn--small ex__ask" data-act="ask-chat" data-q="Xưng tội thế nào cho đúng?">💬 Hỏi thêm về xưng tội</button>
    </div>`;
  }
  const exChecked = new Set();
  function openExamen() {
    exChecked.clear();
    openTool("examen", () => ({ color: "#6b3fa0", icon: "🕊️", eyebrow: "CHUẨN BỊ XƯNG TỘI", title: "Xét mình", chips: ["Chọn lứa tuổi", "Không lưu dữ liệu"], body: examenHTML() }));
  }

  // =======================================================
  // 6a. CHUỖI LÒNG CHÚA THƯƠNG XÓT
  // =======================================================
  const MSTEPS = [
    ...MERCY.open.map(([t, p]) => ({ g: "Mở đầu", t, p, big: true })),
    ...Array.from({ length: 5 }, (_, d) => [{ g: `Chục thứ ${d + 1}`, t: "Hạt lớn", p: MERCY.big, big: true, d }, ...Array.from({ length: 10 }, (_, k) => ({ g: `Chục thứ ${d + 1}`, t: `Hạt ${k + 1}/10`, p: MERCY.small, d, k }))]).flat(),
    ...[1, 2, 3].map((n) => ({ g: "Kết thúc", t: `Lần ${n}/3`, p: MERCY.close, big: true })),
    { g: "Kết thúc", t: "Lời tín thác", p: MERCY.end, big: true },
  ];
  let mIdx = 0;
  function mercyHTML() {
    const s = MSTEPS[mIdx];
    const beads = Array.from({ length: 5 }, (_, d) => `<span class="mb__dec ${s.d === d ? "is-cur" : ""}"><i class="mb__big ${(s.d > d || (s.d === d && !s.big) || mIdx >= MSTEPS.length - 4) ? "on" : ""} ${s.d === d && s.big ? "now" : ""}"></i>${Array.from({ length: 10 }, (_, k) => {
      const done = s.d > d || mIdx >= MSTEPS.length - 4 || (s.d === d && s.k > k); const now = s.d === d && s.k === k;
      return `<i class="${done ? "on" : ""} ${now ? "now" : ""}"></i>`; }).join("")}</span>`).join("");
    return `<div data-tool-root class="mercy">
      <p class="tool-lead">Thường đọc lúc <b>3 giờ chiều</b>, giờ Chúa chết trên Thánh Giá. Có thể dùng tràng hạt Mân Côi.</p>
      <div class="mb">${beads}</div>
      <div class="mercy__card" data-act="m-next" role="button" tabindex="0" aria-label="Sang hạt tiếp theo">
        <p class="mercy__g">${esc2(s.g)} · ${esc2(s.t)}</p>
        <p class="mercy__p">${esc2(s.p)}</p>
        <p class="mercy__hint">Chạm để sang hạt tiếp theo</p>
      </div>
      <div class="tool-nav"><button type="button" class="btn btn--outline btn--small" data-act="m-prev" ${mIdx ? "" : "disabled"}>‹ Lùi</button>
        <span class="tool-nav__n">${mIdx + 1}/${MSTEPS.length}</span>
        <button type="button" class="btn btn--gold btn--small" data-act="m-next">${mIdx === MSTEPS.length - 1 ? "Hoàn tất 🙏" : "Tiếp ›"}</button></div>
      <div class="tool-row">${listenBtn("btn btn--outline btn--small")}<button type="button" class="btn btn--outline btn--small" data-act="m-reset">Bắt đầu lại</button></div>
    </div>`;
  }
  function openMercy() {
    openTool("mercy", () => ({ color: "#b3261e", icon: "❤️", eyebrow: "LÒNG CHÚA THƯƠNG XÓT", title: "Chuỗi Lòng Chúa Thương Xót", chips: ["Khoảng 10 phút", "3 giờ chiều"], body: mercyHTML() }));
  }
  const rerender = (html) => { const r = body().querySelector("[data-tool-root]"); if (r) r.outerHTML = html; };

  // =======================================================
  // 6b. ĐÀNG THÁNH GIÁ
  // =======================================================
  let sIdx = -1; // -1 = lời mở đầu, 14 = kết thúc
  function stationsHTML() {
    const dots = STATIONS.map((_, i) => `<button type="button" class="st__dot ${i === sIdx ? "now" : i < sIdx ? "on" : ""}" data-act="s-go" data-i="${i}" aria-label="Chặng ${i + 1}">${i + 1}</button>`).join("");
    let card;
    if (sIdx < 0) card = `<p class="st__no">Mở đầu</p><h4 class="st__t">Cùng đi với Chúa trên đường Thập Giá</h4><p class="st__r">Lạy Chúa Giêsu, chúng con muốn đi theo Chúa trên con đường yêu thương và hy sinh. Xin cho mỗi chặng đường hôm nay chạm đến trái tim chúng con.</p>`;
    else if (sIdx >= STATIONS.length) card = `<p class="st__no">Kết thúc</p><h4 class="st__t">Tạ ơn Chúa</h4><p class="st__r">Lạy Chúa Giêsu, cảm tạ Chúa đã yêu chúng con đến cùng. Xin cho chúng con biết sống tình yêu ấy mỗi ngày. Đọc 1 Kinh Lạy Cha, 1 Kinh Kính Mừng, 1 Kinh Sáng Danh theo ý Đức Thánh Cha.</p>`;
    else {
      const [t, ref, r, p] = STATIONS[sIdx];
      card = `<p class="st__no">Chặng thứ ${sIdx + 1}</p><h4 class="st__t">${esc2(t)}</h4>
        <p class="st__v"><b>℣.</b> Lạy Chúa Giêsu Kitô, chúng con thờ lạy và ngợi khen Chúa.<br><b>℟.</b> Vì Chúa đã dùng Thánh Giá thánh Chúa mà chuộc tội cho thiên hạ.</p>
        <p class="st__ref">Lời Chúa: ${esc2(ref)}</p><p class="st__r">${esc2(r)}</p><p class="st__p">🙏 ${esc2(p)}</p>`;
    }
    return `<div data-tool-root class="st">
      <div class="st__dots">${dots}</div>
      <div class="st__card">${card}</div>
      <div class="tool-nav"><button type="button" class="btn btn--outline btn--small" data-act="s-prev" ${sIdx < 0 ? "disabled" : ""}>‹ Chặng trước</button>
        <button type="button" class="btn btn--gold btn--small" data-act="s-next" ${sIdx >= STATIONS.length ? "disabled" : ""}>${sIdx < 0 ? "Bắt đầu" : sIdx === STATIONS.length - 1 ? "Kết thúc" : "Chặng sau ›"}</button></div>
      <div class="tool-row">${listenBtn("btn btn--outline btn--small")}</div>
      <p class="tool-note">Suy niệm ngắn do Catholic Hub soạn. Đặc biệt nên đi Đàng Thánh Giá vào các ngày thứ Sáu Mùa Chay.</p>
    </div>`;
  }
  function openStations() {
    openTool("stations", () => ({ color: "#7a1a12", icon: "✝️", eyebrow: "MÙA CHAY · THỨ SÁU", title: "Đàng Thánh Giá", chips: ["14 chặng", "Khoảng 20 phút"], body: stationsHTML() }));
  }

  // =======================================================
  // 9. SỔ Ý NGUYỆN
  // =======================================================
  let inTab = "open", delArm = null;
  function intentionsHTML() {
    const all = LS.get("ch-intentions", []), list = all.filter((x) => inTab === "open" ? !x.a : !!x.a);
    const nOpen = all.filter((x) => !x.a).length, nDone = all.length - nOpen;
    return `<div data-tool-root class="in">
      <p class="tool-lead">Ghi lại những ý cầu nguyện của bạn. Khi lời cầu được nhận lời, hãy đánh dấu để nhớ tạ ơn Chúa. <b>🔒 Chỉ lưu trên máy này.</b></p>
      <form class="in__form" data-act="in-add"><textarea name="t" rows="2" maxlength="400" placeholder="Ví dụ: Cầu cho bà nội mau khỏe…" required></textarea><button class="btn btn--gold btn--small" type="submit">Thêm ✚</button></form>
      <div class="seg seg--small"><button type="button" data-act="in-tab" data-t="open" class="${inTab === "open" ? "active" : ""}">🙏 Đang cầu nguyện (${nOpen})</button><button type="button" data-act="in-tab" data-t="done" class="${inTab === "done" ? "active" : ""}">✨ Chúa đã nhận lời (${nDone})</button></div>
      <ul class="in__list">${list.length ? list.slice().reverse().map((x) => `<li class="in__it ${x.a ? "is-done" : ""}">
        <p>${esc2(x.t)}</p><small>Từ ${x.d.split("-").reverse().join("/")}${x.a ? ` · Nhận lời ${x.a.split("-").reverse().join("/")}` : ""}</small>
        <div class="in__acts"><button type="button" data-act="in-done" data-id="${x.id}">${x.a ? "↺ Cầu tiếp" : "✨ Đã nhận lời"}</button><button type="button" data-act="in-del" data-id="${x.id}" class="${delArm === x.id ? "armed" : ""}">${delArm === x.id ? "Bấm lần nữa để xóa" : "🗑"}</button></div></li>`).join("")
        : `<li class="in__empty">${inTab === "open" ? "Chưa có ý nguyện nào. Hãy thêm ý cầu nguyện đầu tiên." : "Chưa có lời cầu nào được đánh dấu nhận lời."}</li>`}</ul>
    </div>`;
  }
  function openIntentions() {
    openTool("intentions", () => ({ color: "#2f6f8f", icon: "📓", eyebrow: "GÓC CẦU NGUYỆN RIÊNG", title: "Sổ ý nguyện", chips: ["Chỉ lưu trên máy"], body: intentionsHTML() }));
  }

  // =======================================================
  // 11. HÀNH TRÌNH 40 NGÀY
  // =======================================================
  function lentDays(y) { const E = easter(y), ash = add(E, -46), out = []; for (let d = ash; d < E; d = add(d, 1)) if (d.getDay() !== 0) out.push(d); return { ash, E, days: out }; }
  function journeyPlan() {
    const t = today(), st = LS.get("ch-j40", null);
    for (const y of [t.getFullYear(), t.getFullYear() + 1]) {
      const L = lentDays(y);
      if (t >= L.ash && t < L.E) return { mode: "lent", key: "lent-" + y, days: L.days, info: `Mùa Chay ${y}: từ Thứ Tư Lễ Tro ${fmt(L.ash)} đến Thứ Bảy Tuần Thánh.` };
    }
    if (st && st.key && st.key.startsWith("custom-")) {
      const s = new Date(st.key.slice(7) + "T12:00:00"); const days = Array.from({ length: 40 }, (_, i) => add(s, i));
      if (t <= add(days[39], 7)) return { mode: "custom", key: st.key, days, info: `Hành trình tự chọn bắt đầu ngày ${fmt(s)}.` };
    }
    const y = lentDays(t.getFullYear()).E > t ? t.getFullYear() : t.getFullYear() + 1, L = lentDays(y);
    return { mode: "wait", ash: L.ash, info: `Mùa Chay ${y} bắt đầu vào Thứ Tư Lễ Tro, ngày ${fmt(L.ash)} (còn ${diff(L.ash, t)} ngày).` };
  }
  let jView = null;
  function journeyHTML() {
    const P = journeyPlan(), t = today();
    if (P.mode === "wait") return `<div data-tool-root class="jr">
      <p class="tool-lead">Mỗi ngày một việc nhỏ trong 40 ngày, để lòng mình đổi mới. Đánh dấu mỗi ngày bạn hoàn thành để giữ <b>chuỗi ngày 🔥</b>.</p>
      <div class="jr__wait"><p>${esc2(P.info)}</p><p>Bạn có thể bắt đầu hành trình 40 ngày <b>ngay hôm nay</b> và tự chọn thời gian.</p>
      <button type="button" class="btn btn--gold" data-act="j-start">Bắt đầu 40 ngày từ hôm nay 🔥</button></div>
      <details class="jr__peek"><summary>Xem trước 40 việc nhỏ</summary><ol>${JOURNEY40.map((a) => `<li>${esc2(a)}</li>`).join("")}</ol></details>
    </div>`;
    const st = LS.get("ch-j40", { key: P.key, done: [] }); if (st.key !== P.key) { st.key = P.key; st.done = []; }
    const done = new Set(st.done);
    const ti = P.days.findIndex((d) => same(d, t));
    let streak = 0; { let i = ti >= 0 ? (done.has(ti) ? ti : ti - 1) : P.days.filter((d) => d < t).length - 1; while (i >= 0 && done.has(i)) { streak++; i--; } }
    const vi = jView != null ? jView : (ti >= 0 ? ti : Math.min(P.days.length - 1, P.days.filter((d) => d < t).length));
    const sunday = P.mode === "lent" && t.getDay() === 0;
    const cells = P.days.map((d, i) => `<button type="button" data-act="j-view" data-i="${i}" class="jr__c ${done.has(i) ? "on" : ""} ${i === ti ? "today" : ""} ${i === vi ? "view" : ""} ${d > t ? "fut" : ""} ${d < t && !done.has(i) ? "miss" : ""}" aria-label="Ngày ${i + 1}">${i + 1}</button>`).join("");
    const vd = P.days[vi];
    return `<div data-tool-root class="jr">
      <div class="jr__stats"><div><b>${streak}</b><span>🔥 chuỗi ngày</span></div><div><b>${done.size}</b><span>/40 việc đã làm</span></div><div><b>${ti >= 0 ? ti + 1 : "–"}</b><span>ngày thứ</span></div></div>
      <p class="tool-note">${esc2(P.info)}${sunday ? " Hôm nay là Chúa Nhật: ngày nghỉ của hành trình – hãy đi lễ và mừng vui!" : ""}</p>
      <div class="jr__card ${done.has(vi) ? "is-done" : ""}">
        <p class="jr__d">Ngày ${vi + 1} · ${WEEKDAY[vd.getDay()]} ${fmt(vd)}${vi === ti ? " · HÔM NAY" : ""}</p>
        <p class="jr__a">${esc2(JOURNEY40[vi])}</p>
        ${vd <= t ? `<button type="button" class="btn ${done.has(vi) ? "btn--outline" : "btn--gold"} btn--small" data-act="j-done" data-i="${vi}">${done.has(vi) ? "↺ Bỏ đánh dấu" : "✓ Tôi đã làm"}</button>` : `<p class="tool-note">Việc của ngày sắp tới – hãy chờ đến ngày nhé.</p>`}
      </div>
      <div class="jr__grid">${cells}</div>
      ${P.mode === "custom" ? `<button type="button" class="link-btn" data-act="j-stop">Dừng hành trình tự chọn</button>` : ""}
    </div>`;
  }
  function openJourney() {
    jView = null;
    openTool("journey", () => ({ color: "#a4502a", icon: "🔥", eyebrow: "MỖI NGÀY MỘT VIỆC NHỎ", title: "Hành trình 40 ngày", chips: ["Mùa Chay hoặc tự chọn"], body: journeyHTML() }));
  }

  // =======================================================
  // 4. TRA TÊN THÁNH · BỔN MẠNG
  // =======================================================
  const PSRC = [
    ...saintsSorted.map((s, i) => ({ n: s.n, d: s.d, k: strip2(s.n), src: "w", i, sub: s.t })),
    ...VN_MARTYRS.map((m, i) => ({ n: m.n, d: m.d, k: strip2(m.n), src: "v", i, sub: `Thánh Tử đạo Việt Nam · ${m.role}` })),
    ...PATRON_NAMES.map(([n, k, d, note], i) => ({ n, d, k: strip2(n) + " " + k, src: "p", i, sub: note })),
  ];
  function nextOf(dm) { const [d, m] = dm.split("/").map(Number), t = today(); let x = D(t.getFullYear(), m, d); if (x < t) x = D(t.getFullYear() + 1, m, d); return x; }
  function patronHTML(q = "") {
    const me = LS.get("ch-patron", null), qq = strip2(q.trim());
    let res = qq.length >= 2 ? PSRC.filter((x) => x.k.includes(qq)) : [];
    // ưu tiên tên thông dụng & thánh có tiểu sử
    const rank = (x) => { const n = strip2(x.n).replace(/^(thanh|duc|cac)\s+/, ""); return n === qq || n.startsWith(qq + " ") && x.src === "p" ? 0 : x.src === "p" ? 1 : x.src === "w" ? 2 : 3; };
    res = res.sort((a, b) => rank(a) - rank(b) || a.n.length - b.n.length).slice(0, 30);
    const meBox = me ? (() => { const nx = nextOf(me.d), n = diff(nx, today());
      return `<div class="pt__me"><span>⭐</span><div><b>${esc2(me.n)}</b><small>Lễ ${me.d} · ${n === 0 ? "HÔM NAY là lễ bổn mạng của bạn! 🎉" : `còn ${n} ngày`}</small></div><button type="button" class="link-btn" data-act="pt-unset">Bỏ chọn</button></div>`; })()
      : `<p class="tool-note">Gõ tên thánh của bạn (ví dụ: Giuse, Maria, Phêrô, Têrêsa…) rồi bấm ⭐ để chọn làm bổn mạng. Catholic Hub sẽ nhắc bạn khi gần đến ngày lễ.</p>`;
    return `<div data-tool-root class="pt">
      ${meBox}
      <input class="pt__q" type="search" placeholder="Nhập tên thánh…" value="${esc2(q)}" data-act="pt-q" autocomplete="off" aria-label="Tên thánh">
      <ul class="pt__list">${qq.length < 2 ? "" : res.length ? res.map((x) => `<li><button type="button" class="pt__open" data-act="pt-open" data-src="${x.src}" data-i="${x.i}" ${x.src === "p" ? "data-plain" : ""}>
          <span class="pt__d">${x.d}</span><span class="pt__n"><b>${esc2(x.n)}</b><small>${esc2(x.sub || "")}</small></span></button>
          <button type="button" class="pt__star ${me && me.n === x.n ? "on" : ""}" data-act="pt-set" data-n="${esc2(x.n)}" data-d="${x.d}" aria-label="Chọn làm bổn mạng">⭐</button></li>`).join("")
        : `<li class="pt__none">Chưa tìm thấy “${esc2(q)}”. Thử gõ tên ngắn hơn, ví dụ “Giuse”.</li>`}</ul>
    </div>`;
  }
  function openPatron() {
    openTool("patron", () => ({ color: "#c9a865", icon: "😇", eyebrow: "THÁNH QUAN THẦY", title: "Tên thánh của tôi", chips: [`${PSRC.length} vị thánh`], body: patronHTML() }),
      (b) => setTimeout(() => { const i = b.querySelector(".pt__q"); if (i && !matchMedia("(pointer: coarse)").matches) i.focus(); }, 120));
  }
  function patronBanner() {
    const el = $("patronBanner"); if (!el) return;
    const me = LS.get("ch-patron", null); if (!me) { el.hidden = true; return; }
    const n = diff(nextOf(me.d), today());
    if (n > 7) { el.hidden = true; return; }
    el.innerHTML = `<span>🎉</span><p>${n === 0 ? `Hôm nay là <b>lễ bổn mạng</b> của bạn: <b>${esc2(me.n)}</b>. Chúc mừng bổn mạng!` : `Còn <b>${n} ngày</b> nữa là lễ bổn mạng của bạn: <b>${esc2(me.n)}</b> (${me.d}).`}</p>`;
    el.hidden = false;
  }
  patronBanner();

  // =======================================================
  // 7 + 10. NHẮC GIỜ KINH · THÊM VÀO LỊCH
  // =======================================================
  const RMD = [
    { id: "am6", h: 6, m: 0, t: "Kinh Truyền Tin buổi sáng", b: "“Thiên Thần Chúa truyền tin cho Rất Thánh Đức Bà Maria…”" },
    { id: "word", h: 7, m: 0, t: "Đọc Lời Chúa hôm nay", b: "Dành 5 phút đọc Tin Mừng trong ngày trên Catholic Hub." },
    { id: "pm12", h: 12, m: 0, t: "Kinh Truyền Tin buổi trưa", b: "Dừng lại một phút, hướng lòng về Chúa." },
    { id: "mercy", h: 15, m: 0, t: "Giờ Lòng Chúa Thương Xót", b: "“Lạy Chúa Giêsu, con tín thác vào Chúa.”" },
    { id: "pm18", h: 18, m: 0, t: "Kinh Truyền Tin buổi chiều", b: "Tạ ơn Chúa vì một ngày đã qua." },
    { id: "night", h: 21, m: 30, t: "Xét mình tối", b: "Nhìn lại một ngày với Chúa trước khi ngủ." },
  ];
  function holyDays() {
    const t = today(), out = [];
    for (const y of [t.getFullYear(), t.getFullYear() + 1]) for (const f of feastsOf(y)) {
      if (["Lễ Chúa Giáng Sinh", "Lễ Chúa Thăng Thiên", "Đức Mẹ Hồn Xác Lên Trời", "Lễ Các Thánh Nam Nữ"].includes(f.name) && f.date >= t) out.push(f);
    }
    return out;
  }
  function icsFile(events, name) {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const esc = (s) => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
    const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Catholic Hub//VI", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:Catholic Hub",
      "BEGIN:VTIMEZONE", "TZID:Asia/Ho_Chi_Minh", "BEGIN:STANDARD", "DTSTART:19700101T000000", "TZOFFSETFROM:+0700", "TZOFFSETTO:+0700", "TZNAME:ICT", "END:STANDARD", "END:VTIMEZONE"];
    events.forEach((e, i) => {
      L.push("BEGIN:VEVENT", `UID:${e.uid || stamp + "-" + i}@catholic-hub`, `DTSTAMP:${stamp}`, ...e.lines, `SUMMARY:${esc(e.t)}`, `DESCRIPTION:${esc(e.b)}`,
        "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(e.t)}`, `TRIGGER:${e.trigger || "PT0M"}`, "END:VALARM", "END:VEVENT");
    });
    L.push("END:VCALENDAR");
    const blob = new Blob([L.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  function addDailyToCalendar(ids) {
    const t = today(), ymd = iso(t).replace(/-/g, "");
    const ev = RMD.filter((r) => ids.includes(r.id)).map((r) => ({ uid: "daily-" + r.id, t: "🙏 " + r.t, b: r.b + "\nCatholic Hub",
      lines: [`DTSTART;TZID=Asia/Ho_Chi_Minh:${ymd}T${pad(r.h)}${pad(r.m)}00`, `DTEND;TZID=Asia/Ho_Chi_Minh:${ymd}T${pad(r.h)}${pad(r.m + 10 >= 60 ? 59 : r.m + 10)}00`, "RRULE:FREQ=DAILY"] }));
    if (!ev.length) return toast("Hãy chọn ít nhất một giờ kinh");
    icsFile(ev, "catholic-hub-gio-kinh.ics");
    toast("Đã tải file lịch – mở file để thêm vào lịch điện thoại");
  }
  function addHolyDaysToCalendar() {
    const ev = holyDays().map((f) => { const d = iso(f.date).replace(/-/g, ""), n = iso(add(f.date, 1)).replace(/-/g, "");
      return { uid: "holy-" + d, t: "⛪ Lễ buộc: " + f.name, b: `Ngày lễ buộc – người Công giáo tham dự Thánh lễ.${f.name === "Lễ Chúa Thăng Thiên" ? " Lưu ý: có thể được dời sang Chúa Nhật theo quy định của giáo phận." : ""}\nCatholic Hub`,
        lines: [`DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${n}`], trigger: "-PT5H" }; });
    icsFile(ev, "catholic-hub-le-buoc.ics");
    toast(`Đã tạo lịch ${ev.length} ngày lễ buộc – mở file để thêm vào lịch`);
  }
  window.chAddHolyDays = addHolyDaysToCalendar;

  // Thông báo khi đang mở web / app đã cài
  let rTimers = [];
  function scheduleNotifs() {
    rTimers.forEach(clearTimeout); rTimers = [];
    const cfg = LS.get("ch-remind", { on: [], notify: false });
    if (!cfg.notify || !("Notification" in window) || Notification.permission !== "granted") return;
    const now = new Date();
    RMD.filter((r) => cfg.on.includes(r.id)).forEach((r) => {
      const at = new Date(now); at.setHours(r.h, r.m, 0, 0); if (at <= now) at.setDate(at.getDate() + 1);
      const ms = at - now; if (ms > 2147483647) return;
      rTimers.push(setTimeout(async () => {
        try { const reg = await navigator.serviceWorker?.getRegistration(); if (reg) reg.showNotification(r.t, { body: r.b, icon: "icons/icon-192.png", tag: r.id });
          else new Notification(r.t, { body: r.b, icon: "icons/icon-192.png" }); } catch {}
        scheduleNotifs();
      }, ms));
    });
  }
  scheduleNotifs();
  function remindHTML() {
    const cfg = LS.get("ch-remind", { on: ["am6", "pm12", "pm18"], notify: false });
    const perm = "Notification" in window ? Notification.permission : "unsupported";
    return `<div data-tool-root class="rm">
      <p class="tool-lead">Chọn những giờ bạn muốn được nhắc. Cách chắc chắn nhất là <b>thêm vào lịch điện thoại</b>: lịch sẽ báo đúng giờ mỗi ngày, kể cả khi không mở web.</p>
      <div class="rm__list">${RMD.map((r) => `<label class="rm__it"><input type="checkbox" data-act="rm-toggle" value="${r.id}" ${cfg.on.includes(r.id) ? "checked" : ""}><span class="rm__time">${pad(r.h)}:${pad(r.m)}</span><span><b>${esc2(r.t)}</b><small>${esc2(r.b)}</small></span></label>`).join("")}</div>
      <button type="button" class="btn btn--gold" data-act="rm-ics">📅 Thêm các giờ đã chọn vào lịch điện thoại</button>
      <div class="rm__box"><h4>⛪ Ngày lễ buộc</h4><p>Thêm ${holyDays().length} ngày lễ buộc sắp tới (Giáng Sinh, Thăng Thiên, Đức Mẹ Lên Trời, Các Thánh) vào lịch, nhắc từ tối hôm trước.</p>
        <button type="button" class="btn btn--outline btn--small" data-act="rm-holy">📅 Thêm lễ buộc vào lịch</button></div>
      <div class="rm__box"><h4>🔔 Thông báo trên web</h4>
        <p>${perm === "unsupported" ? "Trình duyệt này chưa hỗ trợ thông báo." : perm === "denied" ? "Bạn đã chặn thông báo cho trang này. Hãy mở lại trong cài đặt trình duyệt." : cfg.notify && perm === "granted" ? "✅ Đang bật. Thông báo hiện khi web hoặc app Catholic Hub đang mở." : "Hiện thông báo khi web hoặc app Catholic Hub (đã cài lên máy) đang mở."}</p>
        ${perm === "unsupported" || perm === "denied" ? "" : `<button type="button" class="btn btn--outline btn--small" data-act="rm-notify">${cfg.notify && perm === "granted" ? "Tắt thông báo" : "🔔 Bật thông báo"}</button>`}</div>
    </div>`;
  }
  function openRemind() {
    openTool("remind", () => ({ color: "#1f3a8a", icon: "🔔", eyebrow: "ĐỪNG QUÊN CẦU NGUYỆN", title: "Nhắc giờ kinh", chips: ["Thêm vào lịch điện thoại"], body: remindHTML() }));
  }

  // Nút "Thêm lễ buộc vào lịch" trong mục Lễ trọng
  const legend = $("rankLegend");
  if (legend) {
    legend.insertAdjacentHTML("afterend", `<div class="holy-cal"><button type="button" class="btn btn--outline btn--small" id="holyCal">📅 Thêm các ngày lễ buộc vào lịch điện thoại</button></div>`);
    $("holyCal").addEventListener("click", addHolyDaysToCalendar);
  }

  // =======================================================
  // MỤC "ĐỒNG HÀNH MỖI NGÀY" – thẻ công cụ
  // =======================================================
  const OPEN = { examen: openExamen, mercy: openMercy, stations: openStations, intentions: openIntentions, journey: openJourney, remind: openRemind, patron: openPatron };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tool]"); if (!b || b.id === "sheetBody") return;
    e.preventDefault(); (OPEN[b.dataset.tool] || (() => {}))();
  });
  function badges() {
    const set = (k, v) => { const el = document.querySelector(`[data-tool="${k}"] .tool__badge`); if (el) { el.textContent = v || ""; el.hidden = !v; } };
    const ins = LS.get("ch-intentions", []).filter((x) => !x.a).length; set("intentions", ins ? `${ins} ý nguyện` : "");
    const me = LS.get("ch-patron", null); set("patron", me ? `⭐ ${me.n.replace(/^Thánh /, "")}` : "");
    const P = journeyPlan(); if (P.mode !== "wait") { const st = LS.get("ch-j40", { done: [] }); set("journey", `${(st.key === P.key ? st.done.length : 0)}/40 việc`); } else set("journey", "");
    const h = new Date().getHours(); set("mercy", h === 15 ? "Đang là 3 giờ chiều" : "");
  }
  badges();

  // =======================================================
  // XỬ LÝ TƯƠNG TÁC TRONG BẢNG
  // =======================================================
  const bd = body();
  bd.addEventListener("click", (e) => {
    const a = e.target.closest("[data-act]"); if (!a || !tool) return;
    const act = a.dataset.act;
    if (act === "ask-chat") { $("sheet").querySelector(".sheet__close").click(); return window.openChat && openChat(a.dataset.q); }
    // Xét mình
    if (act === "ex-group") { exGroup = a.dataset.g; exChecked.clear(); rerender(examenHTML()); return; }
    if (act === "ex-clear") { exChecked.clear(); bd.querySelectorAll('[data-act="ex-check"]').forEach((c) => (c.checked = false)); $("exCount").textContent = "Chưa đánh dấu điều nào"; return; }
    // Lòng Thương Xót
    if (act === "m-next") { if (mIdx < MSTEPS.length - 1) { mIdx++; rerender(mercyHTML()); } else { toast("Tạ ơn Chúa! 🙏 Bạn đã hoàn tất chuỗi kinh"); mIdx = 0; rerender(mercyHTML()); } return; }
    if (act === "m-prev") { if (mIdx > 0) { mIdx--; rerender(mercyHTML()); } return; }
    if (act === "m-reset") { mIdx = 0; rerender(mercyHTML()); return; }
    // Đàng Thánh Giá
    if (act === "s-next") { sIdx = Math.min(STATIONS.length, sIdx + 1); rerender(stationsHTML()); bd.scrollTop = 0; return; }
    if (act === "s-prev") { sIdx = Math.max(-1, sIdx - 1); rerender(stationsHTML()); bd.scrollTop = 0; return; }
    if (act === "s-go") { sIdx = +a.dataset.i; rerender(stationsHTML()); return; }
    // Sổ ý nguyện
    if (act === "in-tab") { inTab = a.dataset.t; delArm = null; rerender(intentionsHTML()); return; }
    if (act === "in-done") { const all = LS.get("ch-intentions", []), x = all.find((i) => i.id === a.dataset.id); if (x) { x.a = x.a ? null : iso(today()); LS.set("ch-intentions", all); if (x.a) toast("Tạ ơn Chúa! ✨"); } rerender(intentionsHTML()); badges(); return; }
    if (act === "in-del") {
      if (delArm !== a.dataset.id) { delArm = a.dataset.id; rerender(intentionsHTML()); setTimeout(() => { if (delArm === a.dataset.id) { delArm = null; if (tool === "intentions") rerender(intentionsHTML()); } }, 3000); return; }
      LS.set("ch-intentions", LS.get("ch-intentions", []).filter((i) => i.id !== a.dataset.id)); delArm = null; rerender(intentionsHTML()); badges(); return;
    }
    // Hành trình 40 ngày
    if (act === "j-start") { LS.set("ch-j40", { key: "custom-" + iso(today()), done: [] }); rerender(journeyHTML()); badges(); toast("Bắt đầu hành trình 40 ngày! 🔥"); return; }
    if (act === "j-stop") { LS.set("ch-j40", null); rerender(journeyHTML()); badges(); return; }
    if (act === "j-view") { jView = +a.dataset.i; rerender(journeyHTML()); return; }
    if (act === "j-done") {
      const P = journeyPlan(), st = LS.get("ch-j40", { key: P.key, done: [] }); if (st.key !== P.key) { st.key = P.key; st.done = []; }
      const i = +a.dataset.i, s = new Set(st.done); if (s.has(i)) s.delete(i); else { s.add(i); toast("Tuyệt vời! Chúa chúc lành cho bạn 🔥"); }
      st.done = [...s]; LS.set("ch-j40", st); rerender(journeyHTML()); badges(); return;
    }
    // Tên thánh
    if (act === "pt-set") { LS.set("ch-patron", { n: a.dataset.n, d: a.dataset.d }); toast(`Đã chọn ${a.dataset.n} làm bổn mạng ⭐`); rerender(patronHTML(bd.querySelector(".pt__q").value)); patronBanner(); badges(); return; }
    if (act === "pt-unset") { LS.set("ch-patron", null); rerender(patronHTML(bd.querySelector(".pt__q").value)); patronBanner(); badges(); return; }
    if (act === "pt-open") {
      if (a.dataset.src === "w") return openSheet([saintsSorted[+a.dataset.i]], 0, buildSaint);
      if (a.dataset.src === "v") return openSheet([VN_MARTYRS[+a.dataset.i]], 0, buildVn);
      const p = PATRON_NAMES[+a.dataset.i]; toast(`${p[0]} – lễ ${p[2]}. ${p[3]}`); return;
    }
    // Nhắc giờ kinh
    if (act === "rm-ics") { addDailyToCalendar([...bd.querySelectorAll('[data-act="rm-toggle"]:checked')].map((c) => c.value)); return; }
    if (act === "rm-holy") { addHolyDaysToCalendar(); return; }
    if (act === "rm-notify") {
      const cfg = LS.get("ch-remind", { on: ["am6", "pm12", "pm18"], notify: false });
      if (cfg.notify && Notification.permission === "granted") { cfg.notify = false; LS.set("ch-remind", cfg); scheduleNotifs(); rerender(remindHTML()); return; }
      Notification.requestPermission().then((p) => { cfg.notify = p === "granted"; LS.set("ch-remind", cfg); scheduleNotifs(); rerender(remindHTML()); if (p === "granted") toast("Đã bật thông báo 🔔"); });
      return;
    }
    // Nghe trong công cụ
    if (a.classList.contains("listen-btn")) return;
  });
  bd.addEventListener("click", (e) => {
    const b = e.target.closest(".listen-btn"); if (!b || !tool) return;
    if (tool === "mercy") return speak(MSTEPS[mIdx].p, b);
    if (tool === "stations") return speak(bd.querySelector(".st__card").innerText.replace(/℣\.|℟\./g, ""), b);
  });
  bd.addEventListener("keydown", (e) => { if (tool === "mercy" && (e.key === " " || e.key === "Enter") && e.target.closest(".mercy__card")) { e.preventDefault(); e.target.closest(".mercy__card").click(); } });
  bd.addEventListener("change", (e) => {
    const a = e.target.closest("[data-act]"); if (!a || !tool) return;
    if (a.dataset.act === "ex-check") { a.checked ? exChecked.add(a.dataset.k) : exChecked.delete(a.dataset.k); $("exCount").textContent = exChecked.size ? `Đã đánh dấu ${exChecked.size} điều để xưng` : "Chưa đánh dấu điều nào"; }
    if (a.dataset.act === "rm-toggle") { const cfg = LS.get("ch-remind", { on: ["am6", "pm12", "pm18"], notify: false }); cfg.on = [...bd.querySelectorAll('[data-act="rm-toggle"]:checked')].map((c) => c.value); LS.set("ch-remind", cfg); scheduleNotifs(); }
  });
  let ptT;
  bd.addEventListener("input", (e) => {
    if (tool !== "patron" || !e.target.matches(".pt__q")) return;
    clearTimeout(ptT); const v = e.target.value;
    ptT = setTimeout(() => { const list = bd.querySelector(".pt__list"); const tmp = document.createElement("div"); tmp.innerHTML = patronHTML(v); list.replaceWith(tmp.querySelector(".pt__list")); }, 150);
  });
  bd.addEventListener("submit", (e) => {
    const f = e.target.closest('[data-act="in-add"]'); if (!f || tool !== "intentions") return;
    e.preventDefault(); const t = f.t.value.trim(); if (!t) return;
    const all = LS.get("ch-intentions", []); all.push({ id: Date.now().toString(36), t, d: iso(today()), a: null }); LS.set("ch-intentions", all);
    inTab = "open"; rerender(intentionsHTML()); badges(); toast("Đã thêm ý nguyện 🙏");
  });
})();
