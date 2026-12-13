// ===================== BẢN ĐỒ GIÁO PHẬN VIỆT NAM =====================
// Cần: map-data.js (MAP_VIEW, MAP_VN, MAP_ISLANDS), data-vn.js (DIOCESES, DIO_GEO, DIO_BISHOPS)
// và các hàm trong script.js (buildDiocese, openDioById, PROV_COLOR, dioById, esc2).
(() => {
  const svg = document.getElementById("vnSvg");
  if (!svg || typeof MAP_VN === "undefined") return;
  const NS = "http://www.w3.org/2000/svg";
  const stage = svg.parentElement, tip = document.getElementById("mapTip"), panel = document.getElementById("mapPanel");
  const yearIn = document.getElementById("mapYear"), yearLb = document.getElementById("mapYearLabel"), yearInfo = document.getElementById("mapYearInfo");
  const playBtn = document.getElementById("mapPlay");
  const NOW = new Date().getFullYear();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const proj = (lat, lon) => [(lon - MAP_VIEW.lon0) * MAP_VIEW.c * MAP_VIEW.s, (MAP_VIEW.lat0 - lat) * MAP_VIEW.s];
  const DIOS = DIOCESES.filter((d) => DIO_GEO[d.id]).map((d) => { const [x, y] = proj(...DIO_GEO[d.id]); return Object.assign(d, { mx: x, my: y }); });
  const BASE = { x: 0, y: 0, w: MAP_VIEW.w, h: MAP_VIEW.h };
  const el = (tag, attrs = {}, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; };

  // ---------- Vẽ nền ----------
  svg.innerHTML = `<defs>
    <linearGradient id="mSea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eaf2f1"/><stop offset="1" stop-color="#d6e5e6"/></linearGradient>
    <linearGradient id="mLand" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".55" stop-color="#f7ebcf"/><stop offset="1" stop-color="#efdcb3"/></linearGradient>
    <filter id="mShadow" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#8a6a3a" flood-opacity=".35"/></filter>
    <pattern id="mWave" width="26" height="14" patternUnits="userSpaceOnUse"><path d="M0 7 q6.5 -5 13 0 t13 0" fill="none" stroke="#b9cfd1" stroke-width=".7" opacity=".55"/></pattern>
    <radialGradient id="mGlow"><stop offset="0" stop-color="#fff3d1" stop-opacity=".9"/><stop offset="1" stop-color="#fff3d1" stop-opacity="0"/></radialGradient>
  </defs>`;
  const world = el("g", { class: "m-world" }, svg);
  // lưới kinh vĩ tuyến
  const grat = el("g", { class: "m-grat" }, world);
  for (let lon = 102; lon <= 116; lon += 2) { const [x] = proj(0, lon); el("line", { x1: x, y1: -50, x2: x, y2: BASE.h + 50 }, grat); }
  for (let lat = 8; lat <= 24; lat += 2) { const [, y] = proj(lat, 0); el("line", { x1: -50, y1: y, x2: BASE.w + 50, y2: y }, grat); }
  el("path", { d: MAP_VN, class: "m-vn-glow" }, world);
  el("path", { d: MAP_VN, class: "m-vn", filter: "url(#mShadow)" }, world);
  // nhãn biển
  const seaLb = (t, lat, lon, cls = "m-sea") => { const [x, y] = proj(lat, lon); const n = el("text", { x, y, class: cls }, world); n.textContent = t; return n; };
  seaLb("BIỂN ĐÔNG", 13.3, 112.9, "m-sea m-sea--big");
  seaLb("Vịnh Bắc Bộ", 19.9, 107.5);
  seaLb("Vịnh Thái Lan", 9.6, 103.4);
  // Hoàng Sa – Trường Sa
  for (const k in MAP_ISLANDS) {
    const g = MAP_ISLANDS[k], pts = g.pts.map(([a, b]) => proj(a, b)), grp = el("g", { class: "m-isl" }, world);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x0 = Math.min(...xs) - 12, x1 = Math.max(...xs) + 12, y0 = Math.min(...ys) - 12, y1 = Math.max(...ys) + 12;
    el("rect", { x: x0, y: y0, width: x1 - x0, height: y1 - y0, rx: 18, class: "m-isl__box" }, grp);
    pts.forEach(([x, y], i) => el("circle", { cx: x, cy: y, r: i % 3 ? 1.6 : 2.3, class: "m-isl__dot" }, grp));
    const t = el("text", { x: (x0 + x1) / 2, y: y1 + 17, class: "m-isl__name" }, grp); t.textContent = g.name;
    const s = el("text", { x: (x0 + x1) / 2, y: y1 + 31, class: "m-isl__sub" }, grp); s.textContent = `(${g.sub})`;
  }

  const arcs = el("g", { class: "m-arcs" }, world);
  const marks = el("g", { class: "m-marks" }, world);
  const labels = el("g", { class: "m-labels" }, world);

  // ---------- Điểm giáo phận ----------
  DIOS.forEach((d) => {
    const g = el("g", { class: "m-dio" + (d.tgp ? " m-dio--tgp" : ""), tabindex: 0, role: "button", "data-id": d.id,
      "aria-label": `${d.tgp ? "Tổng Giáo phận" : "Giáo phận"} ${d.n}, thành lập ${d.y}` }, marks);
    g.style.setProperty("--pc", PROV_COLOR[d.prov]);
    el("circle", { class: "m-dio__pulse", r: 8 }, g);
    el("circle", { class: "m-dio__ring", r: d.tgp ? 13 : 10 }, g);
    el("circle", { class: "m-dio__dot", r: d.tgp ? 7.5 : 6 }, g);
    if (d.tgp) el("path", { class: "m-dio__cross", d: "M0 -4.2 V4.2 M-3 -1.2 H3" }, g);
    d.g = g;
    const t = el("text", { class: "m-lb" }, labels); t.textContent = d.n; d.t = t;
  });

  // ---------- Khung nhìn & thu phóng ----------
  let view = { ...BASE }, k = 1, anim = null;
  const size = () => { const r = stage.getBoundingClientRect(); return [r.width || 600, r.height || 700]; };
  function fit(b, pad = 0.08) {
    const [cw, ch] = size(), a = ch / cw;
    let w = b.w * (1 + pad * 2), h = b.h * (1 + pad * 2);
    if (h / w > a) w = h / a; else h = w * a;
    return { x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, w, h };
  }
  function clampView(v) {
    const maxW = BASE.w * 1.35, minW = 90;
    if (v.w > maxW) { const s = maxW / v.w, cx = v.x + v.w / 2, cy = v.y + v.h / 2; v = { w: maxW, h: v.h * s, x: cx - maxW / 2, y: cy - v.h * s / 2 }; }
    if (v.w < minW) { const s = minW / v.w, cx = v.x + v.w / 2, cy = v.y + v.h / 2; v = { w: minW, h: v.h * s, x: cx - minW / 2, y: cy - v.h * s / 2 }; }
    v.x = Math.min(Math.max(v.x, -v.w * 0.5), BASE.w - v.w * 0.5);
    v.y = Math.min(Math.max(v.y, -v.h * 0.5), BASE.h - v.h * 0.5);
    return v;
  }
  function apply() {
    const [cw] = size(); k = cw / view.w;
    svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    const u = 1 / k;
    DIOS.forEach((d) => {
      const s = d.tgp ? 1.25 : 1, sel = d.id === selId ? 1.3 : 1;
      d.g.setAttribute("transform", `translate(${d.mx},${d.my}) scale(${u * s * sel})`);
    });
    world.style.setProperty("--u", u);
    svg.classList.toggle("zoomed", view.w < BASE.w * 0.9);
    stage.style.touchAction = view.w < BASE.w * 0.9 ? "none" : "pan-y";
    placeLabels(); drawArcs(); moveTip();
  }
  function go(target, ms = reduce ? 0 : 650) {
    target = clampView(target);
    cancelAnimationFrame(anim);
    if (!ms) { view = target; apply(); return; }
    const from = { ...view }, t0 = performance.now(), ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const step = (now) => {
      const t = Math.min(1, (now - t0) / ms), e = ease(t);
      view = { x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, w: from.w + (target.w - from.w) * e, h: from.h + (target.h - from.h) * e };
      apply(); if (t < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }
  const bbox = (list) => { const xs = list.map((d) => d.mx), ys = list.map((d) => d.my); const x = Math.min(...xs), y = Math.min(...ys); return { x, y, w: Math.max(40, Math.max(...xs) - x), h: Math.max(40, Math.max(...ys) - y) }; };
  const geoBox = (lat0, lon0, lat1, lon1) => { const [x0, y0] = proj(lat1, lon0), [x1, y1] = proj(lat0, lon1); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
  const REGIONS = {
    all: () => fit(geoBox(7.3, 102.0, 23.45, 116.4), 0.01),
    bac: () => fit(geoBox(17.9, 103.4, 22.9, 107.9), 0.02),
    trung: () => fit(geoBox(10.9, 105.2, 17.4, 110.0), 0.02),
    nam: () => fit(geoBox(8.5, 104.3, 12.2, 109.5), 0.02),
    bien: () => fit(geoBox(7.4, 107.6, 17.6, 116.3), 0.02)
  };
  function zoomAt(f, px, py) {
    const [cw, ch] = size(); const ux = view.x + (px / cw) * view.w, uy = view.y + (py / ch) * view.h;
    const w = view.w / f, h = view.h / f;
    view = clampView({ x: ux - (px / cw) * w, y: uy - (py / ch) * h, w, h }); apply();
  }

  // ---------- Nhãn chống chồng chéo ----------
  function placeLabels() {
    const boxes = [], u = 1 / k, fs = 12.5;
    const vis = DIOS.filter((d) => d.y <= curYear);
    vis.forEach((d) => boxes.push({ x: d.mx - 7 * u, y: d.my - 7 * u, w: 14 * u, h: 14 * u }));
    const order = [...vis].sort((a, b) => (b.id === selId) - (a.id === selId) || (b.id === hovId) - (a.id === hovId) || b.tgp - a.tgp || a.y - b.y);
    const hit = (b) => boxes.some((o) => b.x < o.x + o.w && b.x + b.w > o.x && b.y < o.y + o.h && b.y + b.h > o.y);
    DIOS.forEach((d) => { if (d.y > curYear) d.t.style.display = "none"; });
    order.forEach((d) => {
      const w = (d.n.length * 7.3 + 6) * u, h = 15 * u, r = (d.tgp ? 11 : 9) * u;
      const cand = [
        { x: d.mx + r, y: d.my - h / 2, a: "start", tx: d.mx + r + 2 * u, ty: d.my + 4.5 * u },
        { x: d.mx - r - w, y: d.my - h / 2, a: "end", tx: d.mx - r - 2 * u, ty: d.my + 4.5 * u },
        { x: d.mx - w / 2, y: d.my - r - h, a: "middle", tx: d.mx, ty: d.my - r - 3 * u },
        { x: d.mx - w / 2, y: d.my + r, a: "middle", tx: d.mx, ty: d.my + r + 12 * u }
      ];
      const force = d.id === selId || d.id === hovId;
      const c = cand.find((b) => !hit({ ...b, w, h })) || (force ? cand[0] : null);
      if (!c) { d.t.style.display = "none"; return; }
      boxes.push({ x: c.x, y: c.y, w, h });
      Object.assign(d.t.style, { display: "", fontSize: fs * u + "px", strokeWidth: 3.2 * u + "px" });
      d.t.setAttribute("x", c.tx); d.t.setAttribute("y", c.ty); d.t.setAttribute("text-anchor", c.a);
      d.t.classList.toggle("is-sel", d.id === selId);
      d.t.classList.toggle("is-tgp", !!d.tgp);
    });
  }

  // ---------- Cung nối giáo phận mẹ – con ----------
  function arcPath(a, b) {
    const mx = (a.mx + b.mx) / 2, my = (a.my + b.my) / 2, dx = b.mx - a.mx, dy = b.my - a.my, len = Math.hypot(dx, dy) || 1;
    const bend = Math.min(160, len * 0.28);
    return `M${a.mx},${a.my} Q${mx + (-dy / len) * bend},${my + (dx / len) * bend} ${b.mx},${b.my}`;
  }
  function drawArcs() {
    arcs.innerHTML = "";
    const d = selId && dioById[selId]; if (!d) return;
    const u = 1 / k, p = d.parent && dioById[d.parent];
    if (p && p.mx != null && p.y <= curYear) { const a = el("path", { d: arcPath(p, d), class: "m-arc m-arc--parent" }, arcs); a.style.strokeWidth = 2.6 * u; a.style.strokeDasharray = `${8 * u} ${6 * u}`; }
    DIOS.filter((c) => c.parent === d.id && c.y <= curYear).forEach((c) => { const a = el("path", { d: arcPath(d, c), class: "m-arc m-arc--child" }, arcs); a.style.strokeWidth = 1.8 * u; a.style.strokeDasharray = `${5 * u} ${5 * u}`; });
  }

  // ---------- Tooltip ----------
  let hovId = null;
  const ordinary = (id) => (DIO_BISHOPS[id] || []).find((b) => ["tgm", "gm", "gqtt"].includes(b.r));
  function moveTip() {
    if (!hovId || tip.hidden) return;
    const d = dioById[hovId], [cw, ch] = size();
    let px = (d.mx - view.x) * k, py = (d.my - view.y) * k;
    tip.style.left = Math.min(Math.max(px, 110), cw - 110) + "px";
    tip.style.top = py + "px";
    tip.classList.toggle("below", py < 120);
  }
  function showTip(id) {
    hovId = id; const d = dioById[id], o = ordinary(id);
    tip.style.setProperty("--pc", PROV_COLOR[d.prov]);
    tip.innerHTML = `<small>${d.tgp ? "TỔNG GIÁO PHẬN" : "GIÁO PHẬN"} · ${d.y}</small><b>${esc2(d.n)}</b>
      <span>⛪ ${esc2(d.cat)}</span>${o ? `<span>✠ ${o.r === "gqtt" ? "Giám quản: " : ""}${bishopTitle(o)} ${esc2(o.n)}</span>` : ""}`;
    tip.hidden = false; moveTip(); placeLabels();
  }
  function hideTip() { hovId = null; tip.hidden = true; placeLabels(); }

  // ---------- Chủ chăn ----------
  const ROLE = { tgm: "Tổng Giám mục chính tòa", gm: "Giám mục chính tòa", pho: "Giám mục phó (kế vị)", pt: "Giám mục phụ tá", gqtt: "Giám quản Tông tòa", hu: "Nghỉ hưu", hy: "Hồng y · nguyên Tổng Giám mục" };
  const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/,.*$/, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");
  function bishopTitle(b) { return b.r === "hy" ? "Đức Hồng y" : (b.r === "tgm" || b.tgm) ? "Đức TGM" : "Đức cha"; }
  function roleText(b) { return b.r === "hu" ? (b.tgm ? "Tổng Giám mục nghỉ hưu" : "Giám mục nghỉ hưu") : ROLE[b.r]; }
  function bishopCard(b, color, i = 0) {
    const name = b.n.replace(/,.*$/, ""), init = name.split(" ").pop()[0];
    return `<div class="bishop bishop--${b.r}" style="--pc:${color};animation-delay:${i * 70}ms">
      <span class="bishop__ph"><i>${init}</i><img src="icons/bishops/${slug(b.n)}.jpg" alt="" loading="lazy" onload="this.parentNode.classList.add('has-img')" onerror="this.remove()"><em>✠</em></span>
      <div class="bishop__txt"><b>${bishopTitle(b)} ${esc2(b.n)}</b><small>${roleText(b)}</small></div></div>`;
  }
  window.bishopsHTML = (d) => {
    const list = DIO_BISHOPS[d.id]; if (!list) return "";
    const active = list.filter((b) => !["hu", "hy"].includes(b.r)), emer = list.filter((b) => ["hu", "hy"].includes(b.r));
    return `<section class="sheet__sec" style="animation-delay:100ms"><h4>CHỦ CHĂN HIỆN NAY</h4>
      ${DIO_NOTE[d.id] ? `<p class="bishops__note">${esc2(DIO_NOTE[d.id])}</p>` : ""}
      <div class="bishops">${active.map((b, i) => bishopCard(b, PROV_COLOR[d.prov], i)).join("")}</div>
      ${emer.length ? `<h5 class="bishops__sub">Các vị nghỉ hưu</h5><div class="bishops bishops--emer">${emer.map((b, i) => bishopCard(b, PROV_COLOR[d.prov], i + 2)).join("")}</div>` : ""}
      <p class="bishops__src">Theo GCatholic.org · cập nhật ${BISHOPS_UPDATED}</p></section>`;
  };

  // ---------- Ảnh nhà thờ chính tòa (Wikipedia / Wikimedia Commons) ----------
  const CAT_Q = {
    hanoi: "Nhà thờ Lớn Hà Nội", haiphong: "Nhà thờ chính tòa Hải Phòng", bacninh: "Nhà thờ chính tòa Bắc Ninh", langson: "Nhà thờ chính tòa Lạng Sơn",
    hunghoa: "Nhà thờ chính tòa Sơn Lộc", buichu: "Nhà thờ chính tòa Bùi Chu", thaibinh: "Nhà thờ chính tòa Thái Bình", phatdiem: "Nhà thờ chính tòa Phát Diệm",
    thanhhoa: "Nhà thờ chính tòa Thanh Hóa", vinh: "Nhà thờ chính tòa Xã Đoài", hatinh: "Nhà thờ chính tòa Văn Hạnh", hue: "Nhà thờ chính tòa Phủ Cam",
    danang: "Nhà thờ chính tòa Đà Nẵng", quinhon: "Nhà thờ chính tòa Qui Nhơn", kontum: "Nhà thờ chính tòa Kon Tum", banmethuot: "Nhà thờ chính tòa Ban Mê Thuột",
    nhatrang: "Nhà thờ chính tòa Nha Trang", dalat: "Nhà thờ chính tòa Đà Lạt", phanthiet: "Nhà thờ chính tòa Phan Thiết", xuanloc: "Nhà thờ chính tòa Xuân Lộc",
    baria: "Nhà thờ chính tòa Bà Rịa", phucuong: "Nhà thờ chính tòa Phú Cường", saigon: "Nhà thờ Đức Bà Sài Gòn", mytho: "Nhà thờ chính tòa Mỹ Tho",
    vinhlong: "Nhà thờ chính tòa Vĩnh Long", cantho: "Nhà thờ chính tòa Cần Thơ", longxuyen: "Nhà thờ chính tòa Long Xuyên"
  };
  const catCache = {};
  try { Object.assign(catCache, JSON.parse(localStorage.getItem("ch-cat-img2") || "{}")); } catch (e) {}
  async function catImage(id) {
    if (id in catCache) return catCache[id];
    const q = CAT_Q[id]; if (!q) return null;
    const url = "https://vi.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=4&prop=pageimages|info&inprop=url&piprop=thumbnail&pithumbsize=900&gsrsearch=" + encodeURIComponent(q);
    try {
      const r = await fetch(url); const j = await r.json();
      const pages = Object.values((j.query && j.query.pages) || {}).sort((a, b) => a.index - b.index);
      const norm = (t) => t.normalize("NFC").toLowerCase(), key = norm(q.split(" ").slice(-2).join(" "));
      const p = pages.find((x) => x.thumbnail && /nhà thờ|vương cung/i.test(x.title) && norm(x.title).includes(key));
      catCache[id] = p ? { src: p.thumbnail.source, title: p.title, page: p.fullurl } : null;
    } catch (e) { return null; } // lỗi mạng: không lưu, lần sau thử lại
    try { localStorage.setItem("ch-cat-img2", JSON.stringify(catCache)); } catch (e) {}
    return catCache[id];
  }
  window.catPhotoHTML = (d) => `<figure class="cat-photo is-loading" data-cat="${d.id}"><div class="cat-photo__ph">⛪<span>${esc2(d.cat)}</span></div><figcaption></figcaption></figure>`;
  window.fillCatPhotos = (root) => root.querySelectorAll("figure[data-cat]").forEach(async (f) => {
    const info = await catImage(f.dataset.cat);
    f.classList.remove("is-loading");
    if (!info) { f.classList.add("is-empty"); return; }
    const img = new Image(); img.alt = info.title; img.loading = "lazy"; img.decoding = "async";
    img.onload = () => f.classList.add("has-img");
    img.onerror = () => f.classList.add("is-empty");
    img.src = info.src;
    f.insertBefore(img, f.firstChild);
    f.querySelector("figcaption").innerHTML = `${esc2(info.title)} · Ảnh: Wikimedia Commons (<button type="button" data-read="${esc2(info.page)}" data-title="${esc2(info.title)}">xem nguồn</button>)`;
  });

  // ---------- Bảng thông tin bên cạnh ----------
  let selId = null;
  const provCount = (p) => DIOS.filter((d) => d.prov === p && d.y <= curYear).length;
  function renderPanel() {
    const d = selId && dioById[selId];
    if (!d) {
      const groups = ["Hà Nội", "Huế", "TP. Hồ Chí Minh"];
      panel.style.setProperty("--pc", "var(--gold)");
      panel.innerHTML = `<p class="mp__eyebrow">${curYear < NOW ? `NĂM ${curYear}` : "HÔM NAY"}</p>
        <h3 class="mp__title">${DIOS.filter((x) => x.y <= curYear).length} giáo phận</h3>
        <p class="mp__lead">Bấm vào một điểm sáng trên bản đồ, hoặc chọn tên bên dưới, để xem nhà thờ chính tòa, các vị chủ chăn và lịch sử hình thành.</p>
        ${groups.map((p) => `<div class="mp__grp" style="--pc:${PROV_COLOR[p]}"><h4><i></i>Giáo tỉnh ${p} <small>${provCount(p)}</small></h4>
          <div class="mp__chips">${DIOS.filter((x) => x.prov === p).sort((a, b) => b.tgp - a.tgp || a.n.localeCompare(b.n, "vi")).map((x) =>
            `<button data-pick="${x.id}" ${x.y > curYear ? "disabled" : ""}>${x.tgp ? "★ " : ""}${x.n}</button>`).join("")}</div></div>`).join("")}`;
      return;
    }
    const list = DIO_BISHOPS[d.id] || [], act = list.filter((b) => !["hu", "hy"].includes(b.r));
    const p = d.parent && dioById[d.parent], kids = DIOS.filter((c) => c.parent === d.id);
    panel.style.setProperty("--pc", PROV_COLOR[d.prov]);
    panel.innerHTML = `<button class="mp__back" data-pick="">← Tất cả giáo phận</button>
      ${catPhotoHTML(d)}
      <p class="mp__eyebrow">${d.tgp ? "TỔNG GIÁO PHẬN" : "GIÁO PHẬN"} · GIÁO TỈNH ${d.prov.toUpperCase()}</p>
      <h3 class="mp__title">${esc2(d.n)}</h3>
      <div class="mp__facts"><span>📅 ${d.date || d.y}</span><span>⛪ ${esc2(d.cat)}</span>${d.pat ? `<span>🙏 ${esc2(d.pat)}</span>` : ""}</div>
      <h4 class="mp__h">Chủ chăn</h4>
      ${DIO_NOTE[d.id] ? `<p class="bishops__note">${esc2(DIO_NOTE[d.id])}</p>` : ""}
      <div class="bishops bishops--compact">${act.map((b, i) => bishopCard(b, PROV_COLOR[d.prov], i)).join("")}</div>
      ${p || kids.length ? `<h4 class="mp__h">Phả hệ</h4><div class="mp__chips">${p ? `<button data-pick="${p.id}">⬆ ${p.n}</button>` : ""}${kids.map((c) => `<button data-pick="${c.id}" ${c.y > curYear ? "disabled" : ""}>⬇ ${c.n}</button>`).join("")}</div>` : ""}
      <button class="btn btn--gold btn--small mp__more" data-open="${d.id}">📖 Lịch sử & chi tiết <span class="btn__arrow">→</span></button>`;
    fillCatPhotos(panel);
  }
  function select(id, zoom = true) {
    selId = id || null;
    DIOS.forEach((d) => d.g.classList.toggle("is-sel", d.id === selId));
    marks.classList.toggle("has-sel", !!selId);
    renderPanel(); apply();
    if (selId && zoom) {
      const d = dioById[selId], fam = [d, dioById[d.parent], ...DIOS.filter((c) => c.parent === d.id)].filter((x) => x && x.mx != null && x.y <= curYear);
      const target = fam.length > 1 ? fit(bbox(fam), 0.25) : null;
      if (target && target.w < view.w * 1.05) go(target);
      else if (view.w > BASE.w * 0.6) go(fit({ x: d.mx - 110, y: d.my - 110, w: 220, h: 220 }));
    }
    if (selId && matchMedia("(max-width: 900px)").matches) panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  }
  panel.addEventListener("click", (e) => {
    const p = e.target.closest("[data-pick]"); if (p) { select(p.dataset.pick); if (!p.dataset.pick) go(REGIONS.all()); return; }
    const o = e.target.closest("[data-open]"); if (o) openDioById(o.dataset.open);
  });

  // ---------- Dòng thời gian ----------
  let curYear = NOW;
  const years = [...new Set(DIOS.map((d) => d.y))].sort((a, b) => a - b);
  yearIn.min = 1659; yearIn.max = NOW; yearIn.value = NOW;
  const ticks = document.getElementById("mapTicks");
  ticks.innerHTML = years.map((y) => `<i style="left:${((y - 1659) / (NOW - 1659)) * 100}%" title="${y}"></i>`).join("") +
    [1659, 1800, 1900, 1960, NOW].map((y) => `<b style="left:${((y - 1659) / (NOW - 1659)) * 100}%">${y}</b>`).join("");
  function phase(y) {
    if (y < 1679) return "Hai Giáo phận Tông tòa đầu tiên: Đàng Ngoài & Đàng Trong";
    if (y < 1960) return "Thời kỳ các Giáo phận Đại diện Tông tòa";
    if (y === 1960) return "24/11/1960 – Thiết lập Hàng Giáo phẩm Việt Nam";
    return "Hàng Giáo phẩm Việt Nam · 3 giáo tỉnh";
  }
  function setYear(y, burst = false) {
    const prev = curYear; curYear = y;
    yearIn.value = y; yearLb.textContent = y;
    const born = DIOS.filter((d) => d.y === y);
    const count = DIOS.filter((d) => d.y <= y).length;
    yearInfo.innerHTML = `<b>${count}</b> giáo phận · ${phase(y)}${born.length ? `<span class="mt__new">✨ Mới: ${born.map((d) => d.n).join(", ")}</span>` : ""}`;
    yearIn.style.setProperty("--p", ((y - 1659) / (NOW - 1659)) * 100 + "%");
    DIOS.forEach((d) => {
      const vis = d.y <= y; d.g.classList.toggle("is-off", !vis);
      if (burst && vis && d.y > prev && d.y <= y) { d.g.classList.remove("is-born"); void d.g.getBBox; d.g.classList.add("is-born"); setTimeout(() => d.g.classList.remove("is-born"), 1400); }
    });
    if (selId && dioById[selId].y > y) select(null, false);
    else { if (!selId) renderPanel(); placeLabels(); drawArcs(); }
  }
  yearIn.addEventListener("input", () => { stop(); setYear(+yearIn.value, true); });
  let playing = null;
  function stop() { clearTimeout(playing); playing = null; playBtn.classList.remove("is-playing"); playBtn.setAttribute("aria-label", "Phát dòng thời gian"); playBtn.textContent = "▶"; }
  playBtn.addEventListener("click", () => {
    if (playing) return stop();
    select(null, false); go(REGIONS.all());
    playBtn.classList.add("is-playing"); playBtn.textContent = "❚❚"; playBtn.setAttribute("aria-label", "Tạm dừng");
    let y = curYear >= NOW ? 1659 : curYear;
    setYear(y, true);
    const tick = () => {
      if (y >= NOW) return stop();
      y = Math.min(NOW, y + (y < 1840 ? 3 : 1)); // năm có sự kiện thì dừng lâu hơn
      const ev = years.some((x) => x > y - (y < 1843 ? 3 : 1) && x <= y);
      setYear(y, true);
      playing = setTimeout(tick, ev ? 650 : 20);
    };
    playing = setTimeout(tick, 700);
  });

  // ---------- Tương tác chuột / cảm ứng ----------
  const pts = new Map(); let drag = null, moved = 0, pinch = null;
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".vnmap__zoom, .vnmap__regions, .vnmap__legend")) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0;
    if (pts.size === 1) drag = { x: e.clientX, y: e.clientY, v: { ...view } };
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), v: { ...view }, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }; drag = null; }
  });
  stage.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const r = stage.getBoundingClientRect();
    if (pinch && pts.size === 2) {
      const [a, b] = [...pts.values()], f = Math.hypot(a.x - b.x, a.y - b.y) / pinch.d;
      view = { ...pinch.v }; zoomAt(f, pinch.cx - r.left, pinch.cy - r.top); moved = 99; return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; moved = Math.max(moved, Math.hypot(dx, dy));
    if (moved < 4 || stage.style.touchAction !== "none" && e.pointerType === "touch") return;
    if (!stage.hasPointerCapture(e.pointerId)) try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    stage.classList.add("dragging");
    view = clampView({ ...drag.v, x: drag.v.x - dx / k, y: drag.v.y - dy / k }); apply();
  });
  const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) { drag = null; stage.classList.remove("dragging"); } };
  stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  let hintT;
  stage.addEventListener("wheel", (e) => {
    if (!(e.ctrlKey || e.metaKey)) { stage.classList.add("show-hint"); clearTimeout(hintT); hintT = setTimeout(() => stage.classList.remove("show-hint"), 1300); return; }
    e.preventDefault(); const r = stage.getBoundingClientRect();
    zoomAt(Math.exp(-e.deltaY * 0.0022), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  svg.addEventListener("click", (e) => {
    if (moved > 6) return;
    const g = e.target.closest(".m-dio");
    if (g && !g.classList.contains("is-off")) select(g.dataset.id === selId ? null : g.dataset.id);
    else if (!g && selId) select(null, false);
  });
  svg.addEventListener("dblclick", (e) => { const g = e.target.closest(".m-dio"); if (g) openDioById(g.dataset.id); else { const r = stage.getBoundingClientRect(); zoomAt(1.8, e.clientX - r.left, e.clientY - r.top); } });
  svg.addEventListener("keydown", (e) => {
    const g = e.target.closest(".m-dio"); if (!g) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (selId === g.dataset.id) openDioById(g.dataset.id); else select(g.dataset.id); }
  });
  svg.addEventListener("pointerover", (e) => { const g = e.target.closest(".m-dio"); if (g && !g.classList.contains("is-off") && e.pointerType !== "touch") showTip(g.dataset.id); });
  svg.addEventListener("pointerout", (e) => { const g = e.target.closest(".m-dio"); if (g && !g.contains(e.relatedTarget)) hideTip(); });
  svg.addEventListener("focusin", (e) => { const g = e.target.closest(".m-dio"); if (g) showTip(g.dataset.id); });
  svg.addEventListener("focusout", hideTip);

  document.querySelector(".vnmap__zoom").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return; const [cw, ch] = size();
    if (b.dataset.z === "in") { const t = clampView({ x: view.x + view.w * .2, y: view.y + view.h * .2, w: view.w * .6, h: view.h * .6 }); go(t, 300); }
    else if (b.dataset.z === "out") go({ x: view.x - view.w * .3, y: view.y - view.h * .3, w: view.w * 1.6, h: view.h * 1.6 }, 300);
    else go(REGIONS.all());
  });
  const regBar = document.getElementById("mapRegions");
  regBar.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    regBar.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    go(REGIONS[b.dataset.r]());
  });

  // Lọc theo giáo tỉnh (từ các nút "Tất cả / Giáo tỉnh …")
  window.mapFilterProv = (prov) => {
    marks.dataset.prov = prov;
    DIOS.forEach((d) => d.g.classList.toggle("is-dim", prov !== "all" && d.prov !== prov));
    if (prov === "all") go(REGIONS.all()); else go(fit(bbox(DIOS.filter((d) => d.prov === prov)), 0.15));
  };

  // Khởi tạo
  const init = () => { view = REGIONS.all(); apply(); };
  new ResizeObserver(() => { const c = { x: view.x + view.w / 2, y: view.y + view.h / 2 }; const [cw, ch] = size(); view.h = view.w * ch / cw; view.x = c.x - view.w / 2; view.y = c.y - view.h / 2; apply(); }).observe(stage);
  init(); setYear(NOW); renderPanel();
  // Hiệu ứng xuất hiện khi cuộn tới
  new IntersectionObserver((es, ob) => es.forEach((en) => { if (en.isIntersecting) { stage.classList.add("is-in"); ob.disconnect(); } }), { threshold: .2 }).observe(stage);
})();
