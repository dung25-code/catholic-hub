/* =========================================================
   ĐỨC TIN HẰNG NGÀY – script
   ========================================================= */

// ---------- Tiện ích ngày tháng ----------
const D = (y, m, d) => new Date(y, m - 1, d, 12); // 12h trưa để tránh lệch giờ
const add = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n, 12);
const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const diff = (a, b) => Math.round((D(a.getFullYear(), a.getMonth() + 1, a.getDate()) - D(b.getFullYear(), b.getMonth() + 1, b.getDate())) / 864e5);
const norm = (d) => D(d.getFullYear(), d.getMonth() + 1, d.getDate());
const WEEKDAY = ["Chúa Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const pad = (n) => String(n).padStart(2, "0");
const fmt = (d) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;

// Số thứ tự tiếng Việt: 1 → "Nhất", 4 → "Tư", 21 → "Hai Mươi Mốt"…
function ord(n) {
  const u = ["", "Một", "Hai", "Ba", "Bốn", "Năm", "Sáu", "Bảy", "Tám", "Chín"];
  if (n === 1) return "Nhất";
  if (n === 4) return "Tư";
  if (n < 10) return u[n];
  if (n === 10) return "Mười";
  const t = Math.floor(n / 10), r = n % 10;
  const head = t === 1 ? "Mười" : u[t] + " Mươi";
  if (r === 0) return head;
  const tail = r === 1 && t > 1 ? "Mốt" : r === 5 ? "Lăm" : r === 4 && t > 1 ? "Tư" : u[r];
  return head + " " + tail;
}

// ---------- Tính các mốc của năm phụng vụ ----------
function easter(y) { // Thuật toán Gregory (Meeus/Jones/Butcher)
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return D(y, month, day);
}
function advent1(y) { // Chúa Nhật thứ Nhất Mùa Vọng
  const xmas = D(y, 12, 25), w = xmas.getDay();
  return add(xmas, -(w === 0 ? 7 : w) - 21);
}
function epiphany(y) { // Việt Nam: Chúa Nhật từ 2 đến 8/1
  const j2 = D(y, 1, 2);
  return add(j2, (7 - j2.getDay()) % 7);
}
function baptism(y) {
  const ep = epiphany(y);
  return ep.getDate() >= 7 ? add(ep, 1) : add(ep, 7);
}
function holyFamily(y) { // Chúa Nhật trong Tuần Bát Nhật Giáng Sinh, nếu không có thì 30/12
  for (let d = 26; d <= 31; d++) if (D(y, 12, d).getDay() === 0) return D(y, 12, d);
  return D(y, 12, 30);
}

const COLORS = {
  tim: { name: "Tím", hex: "#6b3fa0" },
  hong: { name: "Tím hoặc Hồng", hex: "#c0598a" },
  trang: { name: "Trắng", hex: "#c9a865" },
  do: { name: "Đỏ", hex: "#b3261e" },
  xanh: { name: "Xanh lá", hex: "#2e7d4f" },
};

// Các lễ trọng / lễ kính trong năm
function feastsOf(y) {
  const E = easter(y), A1 = advent1(y), P = add(E, 49);
  return [
    ["Thánh Maria, Đức Mẹ Chúa Trời", D(y, 1, 1), "trang"],
    ["Lễ Chúa Hiển Linh", epiphany(y), "trang"],
    ["Lễ Chúa Giêsu chịu Phép Rửa", baptism(y), "trang"],
    ["Dâng Chúa Giêsu trong Đền Thánh", D(y, 2, 2), "trang"],
    ["Thứ Tư Lễ Tro", add(E, -46), "tim"],
    ["Thánh Giuse, Bạn Trăm Năm Đức Maria", D(y, 3, 19), "trang"],
    ["Lễ Truyền Tin", D(y, 3, 25), "trang"],
    ["Chúa Nhật Lễ Lá", add(E, -7), "do"],
    ["Thứ Năm Tuần Thánh", add(E, -3), "trang"],
    ["Thứ Sáu Tuần Thánh", add(E, -2), "do"],
    ["Chúa Nhật Phục Sinh", E, "trang"],
    ["Chúa Nhật Lòng Thương Xót Chúa", add(E, 7), "trang"],
    ["Lễ Chúa Thăng Thiên", add(E, 39), "trang"],
    ["Lễ Chúa Thánh Thần Hiện Xuống", P, "do"],
    ["Lễ Chúa Ba Ngôi", add(P, 7), "trang"],
    ["Lễ Mình Máu Thánh Chúa", add(P, 14), "trang"],
    ["Lễ Thánh Tâm Chúa Giêsu", add(P, 19), "trang"],
    ["Thánh Phêrô và Thánh Phaolô", D(y, 6, 29), "do"],
    ["Chúa Hiển Dung", D(y, 8, 6), "trang"],
    ["Đức Mẹ Hồn Xác Lên Trời", D(y, 8, 15), "trang"],
    ["Suy Tôn Thánh Giá", D(y, 9, 14), "do"],
    ["Lễ Các Thánh Nam Nữ", D(y, 11, 1), "trang"],
    ["Cầu cho các Tín hữu đã qua đời", D(y, 11, 2), "tim"],
    ["Lễ Chúa Kitô Vua", add(A1, -7), "trang"],
    ["Các Thánh Tử Đạo Việt Nam", D(y, 11, 24), "do"],
    ["Chúa Nhật thứ Nhất Mùa Vọng", A1, "tim"],
    ["Đức Mẹ Vô Nhiễm Nguyên Tội", D(y, 12, 8), "trang"],
    ["Lễ Chúa Giáng Sinh", D(y, 12, 25), "trang"],
  ].map(([name, date, color]) => ({ name, date, color })).sort((a, b) => a.date - b.date);
}

// Thông tin phụng vụ của một ngày
function liturgy(date) {
  const d = norm(date), y = d.getFullYear(), w = d.getDay(), wd = WEEKDAY[w];
  const E = easter(y), ash = add(E, -46), A1 = advent1(y), bap = baptism(y), P = add(E, 49), CK = add(A1, -7);
  let season, title, color, note = "";

  if (d >= A1 && d <= D(y, 12, 24)) {
    season = "Mùa Vọng"; color = "tim";
    const wk = Math.floor(diff(d, A1) / 7) + 1;
    title = w === 0 ? `Chúa Nhật thứ ${ord(wk)} Mùa Vọng` : `${wd} tuần thứ ${ord(wk)} Mùa Vọng`;
    if (w === 0 && wk === 3) { color = "hong"; note = "Chúa Nhật Gaudete – Chúa Nhật của niềm vui."; }
    if (d.getDate() >= 17) note = note || "Tuần cuối cùng chuẩn bị đón mừng Chúa Giáng Sinh.";
  } else if (d >= D(y, 12, 25) || d <= bap) {
    season = "Mùa Giáng Sinh"; color = "trang";
    const hf = holyFamily(d.getMonth() === 11 ? y : y - 1);
    if (d.getMonth() === 11 && d.getDate() === 25) title = "Lễ Chúa Giáng Sinh";
    else if (same(d, hf)) title = "Lễ Thánh Gia Thất";
    else if (d.getMonth() === 11) title = `${wd} trong tuần Bát Nhật Giáng Sinh`;
    else if (d.getMonth() === 0 && d.getDate() === 1) title = "Thánh Maria, Đức Mẹ Chúa Trời";
    else if (same(d, epiphany(y))) title = "Lễ Chúa Hiển Linh";
    else if (same(d, bap)) { title = "Lễ Chúa Giêsu chịu Phép Rửa"; note = "Kết thúc Mùa Giáng Sinh."; }
    else title = d < epiphany(y) ? `${wd} trước Lễ Hiển Linh` : `${wd} sau Lễ Hiển Linh`;
  } else if (d >= ash && d < E) {
    season = "Mùa Chay"; color = "tim";
    const sun1 = add(ash, 4), toE = diff(E, d);
    if (same(d, ash)) { title = "Thứ Tư Lễ Tro"; note = "Ngày ăn chay và kiêng thịt."; }
    else if (d < sun1) title = `${wd} sau Thứ Tư Lễ Tro`;
    else if (toE === 7) { title = "Chúa Nhật Lễ Lá"; color = "do"; note = "Khai mạc Tuần Thánh."; }
    else if (toE < 7) {
      season = "Tuần Thánh";
      title = `${wd} Tuần Thánh`;
      if (toE === 3) { color = "trang"; note = "Chiều nay bắt đầu Tam Nhật Vượt Qua – Thánh lễ Tiệc Ly."; }
      if (toE === 2) { color = "do"; note = "Ngày ăn chay và kiêng thịt. Tưởng niệm Cuộc Thương Khó của Chúa."; }
      if (toE === 1) { color = "trang"; note = "Đêm nay cử hành Canh thức Vượt Qua."; }
    } else {
      const wk = Math.floor(diff(d, sun1) / 7) + 1;
      title = w === 0 ? `Chúa Nhật thứ ${ord(wk)} Mùa Chay` : `${wd} tuần thứ ${ord(wk)} Mùa Chay`;
      if (w === 0 && wk === 4) { color = "hong"; note = "Chúa Nhật Laetare – hãy vui lên."; }
    }
  } else if (d >= E && d <= P) {
    season = "Mùa Phục Sinh"; color = "trang";
    const k = diff(d, E), wk = Math.floor(k / 7) + 1;
    if (k === 0) { title = "Chúa Nhật Phục Sinh"; note = "Alleluia! Chúa đã sống lại thật."; }
    else if (k < 7) title = `${wd} trong tuần Bát Nhật Phục Sinh`;
    else if (k === 7) title = "Chúa Nhật thứ Hai Phục Sinh – Lòng Thương Xót Chúa";
    else if (k === 39) title = "Lễ Chúa Thăng Thiên";
    else if (k === 49) { title = "Lễ Chúa Thánh Thần Hiện Xuống"; color = "do"; note = "Kết thúc Mùa Phục Sinh."; }
    else title = w === 0 ? `Chúa Nhật thứ ${ord(wk)} Mùa Phục Sinh` : `${wd} tuần thứ ${ord(wk)} Mùa Phục Sinh`;
  } else {
    season = "Mùa Thường Niên"; color = "xanh";
    let wk;
    if (d < ash) {
      const s0 = bap.getDay() === 0 ? bap : add(bap, -1);
      wk = Math.floor(diff(d, s0) / 7) + 1;
    } else {
      const sun = add(d, -w);
      wk = 34 - diff(CK, sun) / 7;
    }
    title = w === 0 ? `Chúa Nhật thứ ${ord(wk)} Mùa Thường Niên` : `${wd} tuần thứ ${ord(wk)} Mùa Thường Niên`;
    if (same(d, add(P, 7))) { title = "Lễ Chúa Ba Ngôi"; color = "trang"; }
    else if (same(d, add(P, 14))) { title = "Lễ Mình Máu Thánh Chúa"; color = "trang"; }
    else if (same(d, add(P, 19))) { title = "Lễ Thánh Tâm Chúa Giêsu"; color = "trang"; }
    else if (same(d, CK)) { title = "Lễ Chúa Giêsu Kitô, Vua Vũ Trụ"; color = "trang"; note = "Chúa Nhật cuối cùng của năm phụng vụ."; }
  }

  // Lễ có ngày cố định (không áp dụng trong Tuần Thánh và Tuần Bát Nhật Phục Sinh)
  const inHoly = d >= add(E, -7) && d <= add(E, 7);
  const fixed = {
    "2-2": ["Dâng Chúa Giêsu trong Đền Thánh", "trang"],
    "3-19": ["Thánh Giuse, Bạn Trăm Năm Đức Maria", "trang"],
    "3-25": ["Lễ Truyền Tin", "trang"],
    "6-29": ["Thánh Phêrô và Thánh Phaolô, Tông đồ", "do"],
    "8-6": ["Chúa Hiển Dung", "trang"],
    "8-15": ["Đức Mẹ Hồn Xác Lên Trời", "trang"],
    "9-14": ["Suy Tôn Thánh Giá", "do"],
    "11-1": ["Lễ Các Thánh Nam Nữ", "trang"],
    "11-2": ["Cầu cho các Tín hữu đã qua đời", "tim"],
    "11-24": ["Các Thánh Tử Đạo Việt Nam", "do"],
    "12-8": ["Đức Mẹ Vô Nhiễm Nguyên Tội", "trang"],
  }[`${d.getMonth() + 1}-${d.getDate()}`];
  if (fixed && !inHoly) {
    note = `Hôm nay: ${title}.` + (w === 0 ? " Lễ có thể được dời theo quy định phụng vụ." : "");
    [title, color] = fixed;
  }
  return { season, title, color, note };
}

// ---------- Hiển thị "Hôm nay" ----------
const $ = (id) => document.getElementById(id);
const todayReal = norm(new Date());
let viewDate = todayReal;

function showDay(date) {
  const L = liturgy(date), c = COLORS[L.color];
  document.documentElement.style.setProperty("--season", c.hex);
  $("tWeekday").textContent = WEEKDAY[date.getDay()];
  $("tDay").textContent = date.getDate();
  $("tMonth").textContent = `Tháng ${date.getMonth() + 1}, ${date.getFullYear()}`;
  $("tSeason").textContent = L.season;
  $("tTitle").textContent = L.title;
  $("tColor").textContent = c.name;
  $("tNote").textContent = L.note;
  $("datePick").value = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

  // Đếm ngược đến lễ trọng kế tiếp
  const pool = [...feastsOf(date.getFullYear()), ...feastsOf(date.getFullYear() + 1)];
  const next = pool.find((f) => f.date > date);
  $("cdDays").textContent = diff(next.date, date);
  $("cdName").textContent = next.name;
  $("cdDate").textContent = `${WEEKDAY[next.date.getDay()]}, ${fmt(next.date)}`;
  if (window.__extrasReady) updateTodayExtras(date);
  $("todayCard").animate([{ opacity: 0.4, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 400, easing: "ease-out" });
}
$("datePick").addEventListener("change", (e) => {
  if (!e.target.value) return;
  const [y, m, d] = e.target.value.split("-").map(Number);
  viewDate = D(y, m, d);
  showDay(viewDate);
});
$("btnToday").addEventListener("click", () => { viewDate = todayReal; showDay(viewDate); });
showDay(viewDate);

// ---------- Danh sách lễ trọng ----------
let feastYear = todayReal.getFullYear();
function showFeasts() {
  $("yearShow").textContent = feastYear;
  $("feastYearLabel").textContent = feastYear;
  const list = feastsOf(feastYear);
  const nextF = [...list, ...feastsOf(feastYear + 1)].find((f) => f.date >= todayReal);
  $("feastList").innerHTML = list.map((f, i) => {
    const cls = f.date < todayReal ? "past" : nextF && same(f.date, nextF.date) && f.name === nextF.name ? "next" : "";
    const rk = (FEAST_INFO[f.name] || {}).rank || "";
    return `<div class="feast ${cls}" data-i="${i}" tabindex="0" role="button" style="--fc:${COLORS[f.color].hex};--rk:${RANK_COLOR[rk] || "#b08d57"};animation-delay:${i * 25}ms">
      <div class="feast__date"><b>${pad(f.date.getDate())}</b><small>Th ${f.date.getMonth() + 1}</small></div>
      <div><p class="feast__name">${f.name}</p><p class="feast__dow">${WEEKDAY[f.date.getDay()]}${cls === "next" ? " · sắp tới" : ""}</p>${rk ? `<span class="feast__rank">${rk}</span>` : ""}</div>
    </div>`;
  }).join("");
  addGlow($("feastList").querySelectorAll(".feast"));
}
$("yearPrev").addEventListener("click", () => { feastYear--; showFeasts(); });
$("yearNext").addEventListener("click", () => { feastYear++; showFeasts(); });

// ---------- Kinh nguyện ----------
document.querySelectorAll(".tab").forEach((t) =>
  t.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((x) => x.classList.remove("active"));
    document.querySelectorAll(".prayer").forEach((x) => x.classList.remove("active"));
    t.classList.add("active");
    $(t.dataset.tab).classList.add("active");
    t.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  })
);
// Mở sẵn Kinh Sáng (trước 12 giờ) hoặc Kinh Tối (từ 12 giờ trưa)
{ const h = new Date().getHours(), id = h >= 12 || h < 4 ? "pToi" : "pSang", tb = document.querySelector(`#prayers .tab[data-tab="${id}"]`);
  if (tb && $(id)) { document.querySelectorAll("#prayers .tab").forEach((x) => x.classList.toggle("active", x === tb)); document.querySelectorAll("#prayers .prayer").forEach((x) => x.classList.toggle("active", x.id === id)); } }
{ const at = document.querySelector("#prayers .tab.active"); if (at) { const box = at.parentElement; requestAnimationFrame(() => { box.scrollLeft = at.offsetLeft - box.offsetLeft - (box.clientWidth - at.offsetWidth) / 2; }); } }
$("copyPrayer").addEventListener("click", async () => {
  const p = document.querySelector("#prayers .prayer.active"); if (!p) return;
  const c = p.cloneNode(true); c.querySelectorAll(".kn-toc, .listen-btn").forEach((n) => n.remove());
  c.querySelectorAll("details").forEach((d) => d.setAttribute("open", ""));
  c.querySelectorAll(".kn h4").forEach((h) => { h.style.display = "block"; const n = h.querySelector(".kn__no"); if (n) n.textContent = n.textContent + ". "; });
  const box = document.createElement("div"); box.style.cssText = "position:absolute;left:-10000px;top:0;width:600px"; box.appendChild(c); document.body.appendChild(box);
  const text = c.innerText.replace(/\n{3,}/g, "\n\n").trim(); box.remove();
  try { await navigator.clipboard.writeText(text); toast("Đã sao chép lời kinh"); }
  catch { toast("Không sao chép được – hãy bôi đen để chép"); }
});

// ---------- Chuỗi Mân Côi ----------
const MYSTERIES = {
  "Năm Sự Vui": [
    "Thiên Thần truyền tin cho Đức Bà chịu thai",
    "Đức Bà đi viếng bà thánh Isave",
    "Đức Bà sinh Đức Chúa Giêsu nơi hang đá",
    "Đức Bà dâng Đức Chúa Giêsu trong đền thánh",
    "Đức Bà tìm được Đức Chúa Giêsu trong đền thánh",
  ],
  "Năm Sự Sáng": [
    "Đức Chúa Giêsu chịu phép rửa tại sông Giođan",
    "Đức Chúa Giêsu dự tiệc cưới Cana",
    "Đức Chúa Giêsu rao giảng Nước Trời và kêu gọi sám hối",
    "Đức Chúa Giêsu biến hình trên núi",
    "Đức Chúa Giêsu lập Bí tích Thánh Thể",
  ],
  "Năm Sự Thương": [
    "Đức Chúa Giêsu lo buồn đổ mồ hôi máu",
    "Đức Chúa Giêsu chịu đánh đòn",
    "Đức Chúa Giêsu chịu đội mão gai",
    "Đức Chúa Giêsu vác cây Thánh Giá",
    "Đức Chúa Giêsu chịu chết trên cây Thánh Giá",
  ],
  "Năm Sự Mừng": [
    "Đức Chúa Giêsu sống lại",
    "Đức Chúa Giêsu lên trời",
    "Đức Chúa Thánh Thần hiện xuống",
    "Đức Chúa Trời cho Đức Bà lên trời",
    "Đức Chúa Trời thưởng Đức Mẹ trên trời",
  ],
};
// CN: Mừng · T2: Vui · T3: Thương · T4: Mừng · T5: Sáng · T6: Thương · T7: Vui
const BY_DAY = ["Năm Sự Mừng", "Năm Sự Vui", "Năm Sự Thương", "Năm Sự Mừng", "Năm Sự Sáng", "Năm Sự Thương", "Năm Sự Vui"];
// Lần hạt trong Kinh Tối: đánh dấu và mở sẵn mầu nhiệm của hôm nay
(() => {
  const set = BY_DAY[todayReal.getDay()], box = document.querySelector(`.kn-mys[data-set="${set}"]`);
  if (!box) return;
  box.open = true; box.classList.add("is-today");
  box.querySelector("summary b").insertAdjacentHTML("afterend", ' <span class="mys-set__tag">Hôm nay</span>');
  if ($("mysToday")) $("mysToday").innerHTML = `Hôm nay (${WEEKDAY[todayReal.getDay()]}) suy ngắm <b>${set}</b>.`;
})();
// Bảng các mầu nhiệm trong mục Kinh căn bản
(() => {
  const grid = $("mysGrid"); if (!grid) return;
  const DAYS = { "Năm Sự Vui": "Thứ Hai, Thứ Bảy", "Năm Sự Sáng": "Thứ Năm", "Năm Sự Thương": "Thứ Ba, Thứ Sáu", "Năm Sự Mừng": "Thứ Tư, Chúa Nhật" };
  const todaySet = BY_DAY[todayReal.getDay()];
  $("mysToday").innerHTML = `Hôm nay (${WEEKDAY[todayReal.getDay()]}) suy ngắm <b>${todaySet}</b>.`;
  const ORD = ["Thứ nhất", "Thứ hai", "Thứ ba", "Thứ bốn", "Thứ năm"];
  grid.innerHTML = Object.entries(MYSTERIES).map(([k, list]) => `<section class="mys-set ${k === todaySet ? "is-today" : ""}">
    <h4>${k}${k === todaySet ? ' <span class="mys-set__tag">Hôm nay</span>' : ""}</h4><small>${DAYS[k]}</small>
    <ol>${list.map((m, i) => `<li><i>${ORD[i]} thì ngắm:</i> ${m}</li>`).join("")}</ol></section>`).join("");
})();

// ---------- Giao diện chung ----------
$("year").textContent = new Date().getFullYear();
const nav = $("nav"), toTop = $("toTop"), progress = $("progress");
addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", scrollY > 20);
  toTop.classList.toggle("show", scrollY > 600);
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
}, { passive: true });
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

const navToggle = $("navToggle"), navMenu = $("navMenu");
navToggle.addEventListener("click", () => { navMenu.classList.toggle("open"); navToggle.classList.toggle("open"); });
navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { navMenu.classList.remove("open"); navToggle.classList.remove("open"); }));
const links = [...navMenu.querySelectorAll("a")];
const secObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => secObs.observe(s));

const revObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); revObs.unobserve(e.target); }
}), { threshold: 0, rootMargin: "0px 0px -8% 0px" }); // khối dài (như các kinh) vẫn hiện ngay khi lọt vào màn hình
document.querySelectorAll(".reveal").forEach((el) => revObs.observe(el));

// Gợn sóng khi bấm nút
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  if (!btn || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = btn.getBoundingClientRect(), s = Math.max(r.width, r.height);
  const dot = document.createElement("span");
  dot.className = "ripple";
  dot.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  btn.appendChild(dot);
  setTimeout(() => dot.remove(), 650);
});

// Ánh sáng theo chuột
function addGlow(nodes) {
  nodes.forEach((c) => {
    c.classList.add("glow");
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - r.left + "px");
      c.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });
}
addGlow(document.querySelectorAll(".season, .link-card, .today__card"));
showFeasts();

// Thông báo nhỏ
let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

// =========================================================
// LỘC THÁNH
// =========================================================
// Mỗi dòng: [câu Lời Chúa (trích ý ngắn), chỗ Kinh Thánh]. Có thể thêm/bớt tuỳ ý.
const VERSES = [
  ["Đừng sợ, vì Ta ở với ngươi.", "x. Is 41,10"],
  ["Bình an cho anh em.", "x. Ga 20,19"],
  ["Hãy yêu thương nhau như Thầy đã yêu thương anh em.", "x. Ga 15,12"],
  ["Thầy là đường, là sự thật và là sự sống.", "x. Ga 14,6"],
  ["Thầy ở cùng anh em mọi ngày cho đến tận thế.", "x. Mt 28,20"],
  ["Hãy xin thì sẽ được, hãy tìm thì sẽ thấy, hãy gõ cửa thì sẽ mở cho.", "x. Mt 7,7"],
  ["Phúc cho ai xây dựng hoà bình.", "x. Mt 5,9"],
  ["Anh em là muối cho đời, là ánh sáng cho trần gian.", "x. Mt 5,13-14"],
  ["Hãy tìm kiếm Nước Thiên Chúa trước đã.", "x. Mt 6,33"],
  ["Hãy đến với Ta, hỡi những ai vất vả mang gánh nặng.", "x. Mt 11,28"],
  ["Chúa là mục tử chăn dắt tôi, tôi chẳng thiếu thốn gì.", "x. Tv 23,1"],
  ["Hãy nếm thử và cảm nghiệm Chúa tốt lành biết bao.", "x. Tv 34,9"],
  ["Lời Chúa là ngọn đèn soi bước con đi.", "x. Tv 119,105"],
  ["Hãy phó thác đường đời cho Chúa.", "x. Tv 37,5"],
  ["Tình yêu thì nhẫn nại, tình yêu thì nhân hậu.", "x. 1 Cr 13,4"],
  ["Hãy vui luôn trong Chúa.", "x. Pl 4,4"],
  ["Với Đấng ban sức mạnh cho tôi, tôi chịu được hết.", "x. Pl 4,13"],
  ["Thiên Chúa là tình yêu.", "x. 1 Ga 4,8"],
  ["Hãy mang gánh nặng cho nhau.", "x. Gl 6,2"],
  ["Ơn Thầy đã đủ cho con.", "x. 2 Cr 12,9"],
  ["Ai muốn làm lớn thì hãy làm người phục vụ.", "x. Mc 10,43"],
  ["Hãy can đảm lên, chính Thầy đây, đừng sợ!", "x. Mc 6,50"],
  ["Hãy có lòng nhân từ như Cha anh em là Đấng nhân từ.", "x. Lc 6,36"],
  ["Đối với Thiên Chúa, không có gì là không thể làm được.", "x. Lc 1,37"],
  ["Xin Chúa cứ làm cho tôi như lời sứ thần nói.", "x. Lc 1,38"],
  ["Cho thì có phúc hơn nhận.", "x. Cv 20,35"],
  ["Mọi sự đều sinh ích cho những ai yêu mến Thiên Chúa.", "x. Rm 8,28"],
  ["Hãy lấy thiện mà thắng ác.", "x. Rm 12,21"],
  ["Hãy tạ ơn trong mọi hoàn cảnh.", "x. 1 Tx 5,18"],
  ["Hãy ở lại trong tình yêu của Thầy.", "x. Ga 15,9"],
  ["Ta là bánh hằng sống.", "x. Ga 6,35"],
  ["Ta là ánh sáng thế gian.", "x. Ga 8,12"],
  ["Hãy cầu nguyện luôn, đừng nản chí.", "x. Lc 18,1"],
  ["Hãy trao phó mọi âu lo cho Chúa, vì Người chăm sóc anh em.", "x. 1 Pr 5,7"],
  ["Hãy hết lòng cậy trông vào Chúa.", "x. Cn 3,5"],
  ["Hãy can đảm lên! Thầy đã thắng thế gian.", "x. Ga 16,33"],
];
const VIRTUES = [
  ["Khiêm nhường", "Nói một lời cảm ơn chân thành với người giúp đỡ bạn."],
  ["Bác ái", "Làm một việc tốt âm thầm cho một người trong gia đình."],
  ["Kiên nhẫn", "Lắng nghe trọn vẹn khi người khác nói, không ngắt lời."],
  ["Hiền hoà", "Trả lời nhẹ nhàng trong một tình huống dễ nổi nóng."],
  ["Tha thứ", "Cầu nguyện cho một người đã làm bạn buồn."],
  ["Biết ơn", "Viết ra ba điều bạn muốn tạ ơn Chúa hôm nay."],
  ["Cầu nguyện", "Dành mười phút thinh lặng trước Chúa mỗi ngày trong tuần này."],
  ["Quảng đại", "Chia sẻ thời gian hoặc của cải cho người đang cần."],
  ["Trung thực", "Giữ lời hứa trong một việc nhỏ."],
  ["Hy vọng", "Gửi một lời động viên đến người đang gặp khó khăn."],
  ["Hiếu thảo", "Gọi điện hỏi thăm ông bà, cha mẹ."],
  ["Phục vụ", "Nhận một công việc chung mà ít ai muốn làm."],
  ["Đơn sơ", "Tắt điện thoại một giờ để ở bên người thân."],
  ["Siêng năng", "Hoàn thành một việc bạn đã trì hoãn lâu nay."],
  ["Hoà giải", "Chủ động làm lành với một người."],
];
const envWrap = $("envelopes"), locCard = $("locCard");
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
function drawEnvelopes() {
  envWrap.classList.remove("fade");
  envWrap.innerHTML = Array.from({ length: 6 }, (_, i) =>
    `<button class="envelope" aria-label="Bao lì xì ${i + 1}"><span>✝</span><b>Lộc Thánh</b></button>`).join("");
  envWrap.hidden = false;
  locCard.hidden = true;
}
envWrap.addEventListener("click", (e) => {
  const env = e.target.closest(".envelope");
  if (!env || envWrap.classList.contains("fade")) return;
  const [verse, ref] = pick(VERSES), [virtue, act] = pick(VIRTUES);
  env.classList.add("picked");
  envWrap.classList.add("fade");
  setTimeout(() => {
    $("locVerse").textContent = `“${verse}”`;
    $("locRef").textContent = ref;
    $("locVirtue").textContent = virtue;
    $("locAct").textContent = act;
    envWrap.hidden = true;
    locCard.hidden = false;
    locCard.style.animation = "none"; void locCard.offsetWidth; locCard.style.animation = "";
    locCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 550);
});
$("locAgain").addEventListener("click", () => { drawEnvelopes(); envWrap.scrollIntoView({ behavior: "smooth", block: "center" }); });
$("locCopy").addEventListener("click", async () => {
  const t = `Lộc Thánh\n${$("locVerse").textContent} (${$("locRef").textContent})\nNhân đức: ${$("locVirtue").textContent}\nViệc làm: ${$("locAct").textContent}`;
  try { await navigator.clipboard.writeText(t); toast("Đã sao chép Lộc Thánh"); } catch { toast("Không sao chép được"); }
});
drawEnvelopes();

// =========================================================
// BẢN ĐỒ CÁC GIÁO XỨ – Giáo phận Đà Nẵng
// =========================================================
// Danh sách theo danh bạ UCA News; có thể thêm/bớt. Vị trí do Google Maps tìm theo tên.
const PARISHES = [
  "Chính Tòa", "Ái Nghĩa", "An Hải", "An Hòa", "An Ngãi", "An Ngãi Đông", "An Sơn", "An Thượng", "Bình Phong",
  "Cẩm Lệ", "Cồn Dầu", "Đông Vinh", "Gia Phước", "Hà Lam", "Hà Tân", "Hòa Cường", "Hòa Khánh", "Hòa Ninh",
  "Hòa Thuận", "Hoàng Phước", "Hội An", "Hội Yên", "Khánh Thọ", "Lệ Sơn", "Ngọc Quang", "Nhượng Nghĩa", "Nội Hà",
  "Phú Hà", "Phú Hương", "Phú Thượng", "Phước Kiều", "Phước Tường", "Sơn Trà", "Tam Kỳ", "Tam Thanh", "Tam Tòa",
  "Thạch Nham", "Thanh Bình", "Thanh Đức", "Thuận Yên", "Tiên Phước", "Trà Kiệu", "Trung Phước", "Vân Đõa",
  "Việt An", "Xuân Thạnh",
];
const mapFrame = $("parishMap"), parishList = $("parishList");
const queryOf = (name) => name === "Chính Tòa" ? "Nhà thờ Chính Tòa Đà Nẵng" : `Nhà thờ Giáo xứ ${name}, Đà Nẵng`;
const embed = (q, extra = "") => `https://maps.google.com/maps?q=${encodeURIComponent(q)}${extra}&z=15&output=embed`;
const strip = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();

function renderParishes(filter = "") {
  const f = strip(filter.trim());
  const list = PARISHES.filter((p) => strip(p).includes(f));
  parishList.innerHTML = list.map((p) => `<li data-name="${p}"><b>Giáo xứ ${p}</b><small>Chỉ đường ↗</small></li>`).join("")
    || `<li><b>Không tìm thấy giáo xứ</b></li>`;
  $("parishCount").textContent = `${list.length}/${PARISHES.length} giáo xứ`;
}
function showParish(name) {
  const q = queryOf(name);
  mapFrame.src = embed(q);
  $("parishNow").textContent = `Đang xem: Giáo xứ ${name}`;
  $("parishDir").href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
  $("parishDir").firstChild.textContent = "Chỉ đường ";
  parishList.querySelectorAll("li").forEach((li) => li.classList.toggle("active", li.dataset.name === name));
}
parishList.addEventListener("click", (e) => {
  const li = e.target.closest("li[data-name]"); if (!li) return;
  if (e.target.closest("small")) {
    open(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(queryOf(li.dataset.name))}`, "_blank", "noopener");
    return;
  }
  showParish(li.dataset.name);
});
$("parishSearch").addEventListener("input", (e) => renderParishes(e.target.value));
$("nearMe").addEventListener("click", () => {
  if (!navigator.geolocation) return toast("Trình duyệt không hỗ trợ định vị");
  toast("Đang tìm vị trí của bạn…");
  navigator.geolocation.getCurrentPosition(
    ({ coords: { latitude: la, longitude: lo } }) => {
      mapFrame.src = embed("nhà thờ công giáo", `&ll=${la},${lo}`);
      $("parishNow").textContent = "Đang xem: nhà thờ gần bạn";
      $("parishDir").href = `https://www.google.com/maps/search/${encodeURIComponent("nhà thờ công giáo")}/@${la},${lo},15z`;
      $("parishDir").firstChild.textContent = "Mở Google Maps ";
      parishList.querySelectorAll("li").forEach((li) => li.classList.remove("active"));
    },
    () => toast("Bạn chưa cho phép định vị – hãy chọn giáo xứ trong danh sách"),
    { timeout: 10000 }
  );
});
renderParishes();
addGlow(document.querySelectorAll(".parish, .loc-card__inner"));

// =========================================================
// CATHOLIC HUB – PHẦN MỞ ĐẦU ẤN TƯỢNG
// =========================================================
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Màn hình chờ
(() => {
  const pre = $("preloader");
  const start = performance.now();
  const hide = () => setTimeout(() => pre.classList.add("done"), Math.max(0, 1000 - (performance.now() - start)));
  if (document.readyState === "complete") hide(); else addEventListener("load", hide);
  setTimeout(() => pre.classList.add("done"), 2500); // phòng khi mạng chậm
})();

// Ô "hôm nay" trên trang chủ
(() => {
  const L = liturgy(todayReal);
  $("hSeason").textContent = L.season;
  $("hTitle").textContent = L.title;
  const next = [...feastsOf(todayReal.getFullYear()), ...feastsOf(todayReal.getFullYear() + 1)].find((f) => f.date > todayReal);
  $("hDays").textContent = diff(next.date, todayReal);
  $("hFeast").textContent = next.name.replace(/^Lễ (Chúa )?/, "");
})();

// Cửa sổ kính màu hoa hồng (vẽ bằng SVG)
(() => {
  const svg = $("rose"), NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
  const LEAD = "#1a1208";
  const GLASS = { ruby: ["#ff6b6b", "#9b1c31"], sapphire: ["#6fa8ff", "#1f3a8a"], emerald: ["#5fe0a8", "#1f6f54"], amber: ["#ffe08a", "#c8902c"], violet: ["#c59bff", "#5b3a8c"] };
  const defs = el("defs", {});
  for (const [k, [c1, c2]] of Object.entries(GLASS)) {
    const g = el("radialGradient", { id: "g-" + k, cx: "50%", cy: "45%", r: "65%" }, defs);
    el("stop", { offset: "0%", "stop-color": c1 }, g);
    el("stop", { offset: "100%", "stop-color": c2 }, g);
  }
  const P = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  const glass = (d, color, i) => {
    const p = el("path", { d, fill: `url(#g-${color})`, stroke: LEAD, "stroke-width": 2.5, "stroke-linejoin": "round", class: "rose-glass", opacity: 0.92 });
    p.style.animationDelay = `${(i * 0.37) % 6}s`;
    return p;
  };
  // Viền ngoài
  el("circle", { r: 204, fill: "none", stroke: "#8a6a3a", "stroke-width": 8 });
  el("circle", { r: 196, fill: "#120d12", stroke: LEAD, "stroke-width": 3 });
  // Vòng 24 hạt kính nhỏ
  for (let i = 0; i < 24; i++) {
    const [x, y] = P(182, (i / 24) * Math.PI * 2);
    el("circle", { cx: x, cy: y, r: 11, fill: `url(#g-${i % 2 ? "amber" : "ruby"})`, stroke: LEAD, "stroke-width": 2.5, class: "rose-glass" }).style.animationDelay = `${i * 0.25}s`;
  }
  // 12 cánh hoa lớn
  const N = 12, colors = ["sapphire", "ruby"];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, w = Math.PI / N * 0.82;
    const [x1, y1] = P(74, a), [x2, y2] = P(166, a);
    const [c1x, c1y] = P(128, a - w), [c2x, c2y] = P(128, a + w);
    glass(`M${x1},${y1} Q${c1x},${c1y} ${x2},${y2} Q${c2x},${c2y} ${x1},${y1}Z`, colors[i % 2], i);
    // gân giữa cánh
    el("line", { x1, y1, x2, y2, stroke: LEAD, "stroke-width": 1.6, opacity: 0.8 });
    // vòng nhỏ giữa các cánh
    const [tx, ty] = P(148, a + Math.PI / N);
    el("circle", { cx: tx, cy: ty, r: 17, fill: `url(#g-${i % 2 ? "emerald" : "violet"})`, stroke: LEAD, "stroke-width": 2.5, class: "rose-glass" }).style.animationDelay = `${i * 0.5}s`;
    const [sx, sy] = P(108, a + Math.PI / N);
    el("circle", { cx: sx, cy: sy, r: 9, fill: "url(#g-amber)", stroke: LEAD, "stroke-width": 2 });
  }
  // Vòng trong 12 ô
  for (let i = 0; i < N; i++) {
    const a1 = (i / N) * Math.PI * 2, a2 = ((i + 1) / N) * Math.PI * 2;
    const [ax, ay] = P(44, a1), [bx, by] = P(72, a1), [cx, cy] = P(72, a2), [dx, dy] = P(44, a2);
    glass(`M${ax},${ay} L${bx},${by} A72,72 0 0 1 ${cx},${cy} L${dx},${dy} A44,44 0 0 0 ${ax},${ay}Z`, i % 2 ? "violet" : "amber", i + 3);
  }
  // Tâm: Thánh giá vàng
  el("circle", { r: 44, fill: "url(#g-amber)", stroke: LEAD, "stroke-width": 3 });
  el("path", { d: "M-6,-30 H6 V-8 H28 V6 H6 V32 H-6 V6 H-28 V-8 H-6Z", fill: "#fff3cc", stroke: LEAD, "stroke-width": 2.5 });
})();

// Bụi sáng vàng bay lên + rose window nghiêng theo chuột
(() => {
  const cv = $("heroDust"), hero = $("home");
  if (!cv || reduceMotion) return;
  const ctx = cv.getContext("2d");
  let w, h, dpr, parts = [], running = true;
  const make = (fresh) => ({ x: Math.random() * w, y: fresh ? h + 10 : Math.random() * h, r: Math.random() * 1.8 + 0.4,
    vy: Math.random() * 0.35 + 0.12, sway: Math.random() * Math.PI * 2, tw: Math.random() * Math.PI * 2 });
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); w = cv.offsetWidth; h = cv.offsetHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    parts = Array.from({ length: Math.min(110, Math.floor(w * h / 12000)) }, () => make(false));
  };
  resize(); addEventListener("resize", resize);
  new IntersectionObserver(([e]) => { running = e.isIntersecting; if (running) requestAnimationFrame(tick); }).observe(hero);
  function tick(t) {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.y -= p.vy; p.sway += 0.01; p.x += Math.sin(p.sway) * 0.25;
      if (p.y < -10) Object.assign(p, make(true));
      const a = 0.35 + Math.sin(t / 600 + p.tw) * 0.3;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      g.addColorStop(0, `rgba(255,226,150,${a})`); g.addColorStop(1, "rgba(255,226,150,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  const rose = $("heroRose");
  if (matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      rose.style.transform = `translate(calc(-50% + ${x * -24}px), calc(-50% + ${y * -24}px))`;
    });
  }
  addEventListener("scroll", () => {
    if (scrollY < innerHeight) rose.style.opacity = String(0.55 * (1 - scrollY / innerHeight) + 0.05);
  }, { passive: true });
})();

// =========================================================
// KHUNG "TÌM HIỂU" – mùa, lễ, bậc lễ, hạnh các thánh
// =========================================================
const SEASON_ORDER = Object.keys(SEASON_INFO);
const esc2 = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sec = (title, text, delay = 0) => text ? `<section class="sheet__sec" style="animation-delay:${delay}ms"><h4>${title}</h4><p>${esc2(text)}</p></section>` : "";
const fact = (text, delay) => text ? `<section class="sheet__sec" style="animation-delay:${delay}ms"><div class="sheet__fact"><b>💡</b><div><h4 style="margin-bottom:.2rem">BẠN CÓ BIẾT?</h4><p>${esc2(text)}</p></div></div></section>` : "";
const saintDate = (s, y) => { const [d, m] = s.d.split("/").map(Number); return D(y, m, d); };
const saintInitial = (n) => /Đức Mẹ|Đức Trinh Nữ/.test(n) ? "M" : /Thiên thần/.test(n) ? "✦" : n.replace(/^(Sinh nhật |Lập Tông Tòa )?(Các )?(Thánh )?/, "").charAt(0);
const seasonOfDate = (d) => {
  const L = liturgy(d);
  if (L.season !== "Tuần Thánh") return L.season;
  return diff(easter(d.getFullYear()), d) <= 3 ? "Tam Nhật Vượt Qua" : "Mùa Chay";
};

function buildSeason(name) {
  const x = SEASON_INFO[name];
  return { color: x.color, icon: x.icon, eyebrow: "Mùa phụng vụ", title: name, chips: [x.sub],
    body: sec("Ý NGHĨA", x.y) + sec("THỜI GIAN & NGUỒN GỐC", x.g, 60) + sec("SỐNG MÙA NÀY THẾ NÀO?", x.s, 120) + sec("BIỂU TƯỢNG", x.sym, 180) + fact(x.f, 240),
    share: `${name}\n${x.y}\n${x.s}` };
}
function buildRank(name) {
  const x = RANK_INFO[name];
  return { color: x.color, icon: x.icon, eyebrow: "Bậc lễ", title: name, chips: [x.sub],
    body: sec("LÀ GÌ?", x.y) + sec("CỬ HÀNH THẾ NÀO?", x.g, 60) + sec("VÍ DỤ", x.s, 120), share: `${name}: ${x.y}` };
}
function buildFeast(f) {
  const x = FEAST_INFO[f.name] || {}, c = COLORS[f.color], season = seasonOfDate(f.date);
  return { color: c.hex, icon: x.icon || "✝", eyebrow: `${WEEKDAY[f.date.getDay()]}, ${fmt(f.date)}`, title: f.name,
    chips: [x.rank, "Màu " + c.name.toLowerCase(), season].filter(Boolean),
    body: sec("Ý NGHĨA", x.y) + sec("NGUỒN GỐC", x.g, 60) + sec("SỐNG NGÀY LỄ NÀY", x.s, 120) + fact(x.f, 180) +
      (x.rank ? `<section class="sheet__sec" style="animation-delay:220ms"><button class="sheet__more" data-open-rank="${x.rank}">Bậc “${x.rank}” là gì? →</button> <button class="sheet__more" data-open-season="${season}">Về ${season} →</button></section>` : ""),
    share: `${f.name} – ${fmt(f.date)}\n${x.y || ""}\n${x.s || ""}` };
}
function buildSaint(sn) {
  const y = todayReal.getFullYear();
  let dt = saintDate(sn, y); if (dt < todayReal) dt = saintDate(sn, y + 1);
  return { color: RANK_COLOR[sn.r] || "#b08d57", icon: saintInitial(sn.n), eyebrow: `Ngày ${sn.d} · ${sn.r}`, title: sn.n,
    chips: [sn.t, sn.y, `Lần tới: ${WEEKDAY[dt.getDay()]} ${fmt(dt)}`].filter(Boolean),
    body: sec("CUỘC ĐỜI", sn.b) +
      (sn.l ? `<section class="sheet__sec" style="animation-delay:60ms"><h4>BÀI HỌC CHO HÔM NAY</h4><p class="sheet__quote">${esc2(sn.l)}</p></section>` : "") +
      sec("BỔN MẠNG", sn.p, 120) +
      `<section class="sheet__sec" style="animation-delay:160ms"><button class="sheet__more" data-open-rank="${sn.r.startsWith("Lễ nhớ") ? "Lễ nhớ" : sn.r}">Bậc “${sn.r}” là gì? →</button></section>`,
    share: `${sn.n} (${sn.d})\n${sn.b}\nBài học: ${sn.l || ""}` };
}

const sheet = $("sheet");
let sheetCtx = null, lastFocus = null;
function openSheet(list, i, builder) {
  sheetCtx = { list, i, builder };
  renderSheet();
  if (sheet.hidden) {
    lastFocus = document.activeElement;
    sheet.hidden = false; sheet.classList.remove("closing");
    document.body.classList.add("no-scroll");
    setTimeout(() => sheet.querySelector(".sheet__close").focus(), 50);
  }
}
function renderSheet() {
  const { list, i, builder } = sheetCtx, x = builder(list[i]);
  sheet.style.setProperty("--sc", x.color);
  $("sheetIcon").textContent = x.icon;
  $("sheetEyebrow").textContent = x.eyebrow;
  $("sheetTitle").textContent = x.title;
  $("sheetChips").innerHTML = x.chips.map((c) => `<span>${esc2(c)}</span>`).join("");
  $("sheetBody").innerHTML = x.body;
  if (window.fillCatPhotos) fillCatPhotos($("sheetBody"));
  $("sheetBody").scrollTop = 0;
  $("sheetPrev").disabled = i <= 0;
  $("sheetNext").disabled = i >= list.length - 1;
  sheet.dataset.share = x.share || "";
  sheet.classList.toggle("sheet--form", !!x.form);
}
function closeSheet() {
  if (sheet.hidden) return;
  sheet.classList.add("closing");
  setTimeout(() => { sheet.hidden = true; sheet.classList.remove("closing"); document.body.classList.remove("no-scroll"); lastFocus && lastFocus.focus && lastFocus.focus(); }, 240);
}
sheet.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) return closeSheet();
  const r = e.target.closest("[data-open-rank]");
  if (r) return openSheet(Object.keys(RANK_INFO), Object.keys(RANK_INFO).indexOf(r.dataset.openRank), buildRank);
  const s = e.target.closest("[data-open-season]");
  if (s) return openSheet(SEASON_ORDER, SEASON_ORDER.indexOf(s.dataset.openSeason), buildSeason);
});
$("sheetPrev").addEventListener("click", () => { if (sheetCtx.i > 0) { sheetCtx.i--; renderSheet(); } });
$("sheetNext").addEventListener("click", () => { if (sheetCtx.i < sheetCtx.list.length - 1) { sheetCtx.i++; renderSheet(); } });
$("sheetShare").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(sheet.dataset.share + "\n— Catholic Hub"); toast("Đã sao chép – dán để chia sẻ"); }
  catch { toast("Không sao chép được"); }
});
document.addEventListener("keydown", (e) => {
  if (sheet.hidden) return;
  if (e.key === "Escape") closeSheet();
  if (e.key === "ArrowLeft") $("sheetPrev").click();
  if (e.key === "ArrowRight") $("sheetNext").click();
});
const onActivate = (el, fn) => {
  el.addEventListener("click", fn);
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(e); } });
};

// Mùa phụng vụ
document.querySelectorAll(".season").forEach((card) => {
  const name = card.querySelector("h3").textContent.trim();
  onActivate(card, () => openSheet(SEASON_ORDER, SEASON_ORDER.indexOf(name), buildSeason));
});
// Bậc lễ
$("rankLegend").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-rank]"); if (!b) return;
  openSheet(Object.keys(RANK_INFO), Object.keys(RANK_INFO).indexOf(b.dataset.rank), buildRank);
});
// Các lễ trong năm
const openFeastAt = (e) => {
  const card = e.target.closest(".feast[data-i]"); if (!card) return;
  openSheet(feastsOf(feastYear), +card.dataset.i, buildFeast);
};
$("feastList").addEventListener("click", openFeastAt);
$("feastList").addEventListener("keydown", (e) => { if (e.key === "Enter") openFeastAt(e); });

// ---------- Hạnh các thánh ----------
const saintsSorted = [...SAINTS].sort((a, b) => saintDate(a, 2000) - saintDate(b, 2000));
let saintMonth = todayReal.getMonth() + 1;
function saintCard(sn, i) {
  const isToday = same(saintDate(sn, todayReal.getFullYear()), todayReal);
  return `<button class="saint ${isToday ? "is-today" : ""}" data-i="${saintsSorted.indexOf(sn)}" style="animation-delay:${i * 30}ms">
    <span class="medal medal--sm">${saintInitial(sn.n)}</span>
    <span><span class="saint__date">${sn.d}${isToday ? " · HÔM NAY" : ""}</span><span class="saint__name" style="display:block">${sn.n}</span><span class="saint__title">${sn.t}</span></span>
  </button>`;
}
function renderSaints() {
  const q = strip($("saintSearch").value.trim());
  const list = saintsSorted.filter((sn) => q ? strip(sn.n + " " + sn.t + " " + (sn.p || "")).includes(q) : saintMonth === 0 || +sn.d.split("/")[1] === saintMonth);
  $("saintGrid").innerHTML = list.map(saintCard).join("") || `<p class="saints__empty">Chưa có vị thánh nào trong mục này – bạn có thể bổ sung trong file data.js.</p>`;
  $("saintMonths").querySelectorAll("button").forEach((b) => b.classList.toggle("active", !q && +b.dataset.m === saintMonth));
  addGlow($("saintGrid").querySelectorAll(".saint"));
}
$("saintMonths").innerHTML = `<button data-m="0">Tất cả</button>` + Array.from({ length: 12 }, (_, k) => `<button data-m="${k + 1}">Th ${k + 1}</button>`).join("");
$("saintMonths").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  saintMonth = +b.dataset.m; $("saintSearch").value = ""; renderSaints();
});
$("saintSearch").addEventListener("input", renderSaints);
$("saintGrid").addEventListener("click", (e) => {
  const b = e.target.closest(".saint"); if (!b) return;
  openSheet(saintsSorted, +b.dataset.i, buildSaint);
});
// Thánh trong ngày (hoặc sắp tới)
(() => {
  const y = todayReal.getFullYear();
  const upcoming = saintsSorted.map((sn) => { let dt = saintDate(sn, y); if (dt < todayReal) dt = saintDate(sn, y + 1); return { sn, dt }; }).sort((a, b) => a.dt - b.dt);
  const pickS = upcoming[0], isToday = same(pickS.dt, todayReal);
  const sn = pickS.sn, box = $("saintToday");
  box.innerHTML = `<div class="medal">${saintInitial(sn.n)}</div>
    <div><span class="saint-today__tag">${isToday ? "THÁNH TRONG NGÀY" : "SẮP MỪNG KÍNH · " + fmt(pickS.dt)}</span>
      <h3>${sn.n}</h3><p class="saint-today__meta">${sn.t}${sn.y ? " · " + sn.y : ""}</p>
      <p class="bio">${sn.b}</p>
      <span class="learn-btn">Đọc hạnh thánh <span>→</span></span></div>`;
  box.addEventListener("click", () => openSheet(saintsSorted, saintsSorted.indexOf(sn), buildSaint));
})();
renderSaints();

// ---------- Ô "Hôm nay": thánh trong ngày & nút tìm hiểu ----------
function updateTodayExtras(date) {
  const saintsToday = allSaintsOn(date);
  const btn = $("tSaint");
  if (saintsToday.length) {
    const sn = saintsToday[0];
    btn.hidden = false;
    btn.innerHTML = `<span class="medal medal--sm" style="width:34px;height:34px;font-size:.95rem">${saintInitial(sn.n)}</span>
      <span>Kính nhớ: <b>${sn.n}</b>${saintsToday.length > 1 ? ` <small>và ${saintsToday.length - 1} vị khác</small>` : ""}${date.getDay() === 0 && sn.r !== "Lễ trọng" ? " <small>(năm nay trùng Chúa Nhật nên không cử hành)</small>" : ""}</span>`;
    btn.onclick = () => sn.vn ? openSheet(VN_MARTYRS, VN_MARTYRS.indexOf(sn), buildVn) : openSheet(saintsSorted, saintsSorted.indexOf(sn), buildSaint);
  } else btn.hidden = true;
  $("tLearn").onclick = () => {
    const list = feastsOf(date.getFullYear()), k = list.findIndex((f) => same(f.date, date));
    if (k >= 0) return openSheet(list, k, buildFeast);
    const sName = seasonOfDate(date);
    openSheet(SEASON_ORDER, SEASON_ORDER.indexOf(sName), buildSeason);
  };
}

// Gợi ý lần đầu
(() => {
  let shown = false;
  try { shown = localStorage.getItem("hintShown") === "1"; } catch {}
  if (shown) return;
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    toast("💡 Bấm vào mỗi thẻ để tìm hiểu thêm");
    try { localStorage.setItem("hintShown", "1"); } catch {}
    o.disconnect();
  }, { threshold: 0.3 }).observe($("feasts"));
})();

// =========================================================
// GIÁO HỘI VIỆT NAM – Thánh Tử đạo, giáo phận, lịch sử, đời sống đức tin
// =========================================================
const PERIOD = (dt) => {
  const y = dt.getFullYear();
  if (y < 1770) return "Chúa Trịnh Doanh";
  if (y < 1790) return "Chúa Trịnh Sâm";
  if (y < 1802) return "Vua Cảnh Thịnh (Tây Sơn)";
  if (dt < D(1841, 1, 20)) return "Vua Minh Mạng";
  if (dt < D(1847, 11, 4)) return "Vua Thiệu Trị";
  return "Vua Tự Đức";
};
const VN_MARTYRS = VN_MARTYRS_RAW.trim().split("\n").map((line) => {
  const [no, name, role, born, death, place, form, nat] = line.split("|");
  const [dd, mm, yy] = death.split("/").map(Number);
  const dt = D(yy, mm, dd);
  const short = name.replace(/\s*\(.*?\)/g, "").trim().split(" ").pop();
  return { vn: true, no: +no, n: "Thánh " + name, name, role, born, death, place, form, nat: nat || "Việt Nam",
    d: `${dd}/${mm}`, dt, period: PERIOD(dt), ini: short.charAt(0), ...(VN_MARTYR_BIOS[+no] || {}) };
});
const vnGroup = (m) => /Giám mục/.test(m.role) ? "Giám mục" : /Linh mục/.test(m.role) ? "Linh mục" : /Thầy giảng|Chủng sinh/.test(m.role) ? "Thầy giảng" : "Giáo dân";
function allSaintsOn(date) {
  const w = saintsSorted.filter((sn) => same(saintDate(sn, date.getFullYear()), date));
  const v = VN_MARTYRS.filter((m) => m.dt.getDate() === date.getDate() && m.dt.getMonth() === date.getMonth());
  return [...w, ...v];
}

function buildVn(m) {
  const bio = m.b || `Thánh ${m.name}, ${m.role.toLowerCase()}, sinh năm ${m.born}. Ngài đã trung thành làm chứng cho đức tin đến cùng và chịu tử đạo (${m.form.toLowerCase()}) ngày ${m.death} tại ${m.place}, dưới thời ${m.period}.`;
  const facts = [["Sinh", m.born], ["Tử đạo", `${m.death} · ${m.place}`], ["Hình thức", m.form], ["Thời kỳ", m.period], ["Quốc tịch", m.nat], ["Ngày kính", `24/11 (chung) · ${m.d} (riêng)`]];
  return { color: m.nat === "Việt Nam" ? "#b3261e" : "#1f3a8a", icon: m.ini, eyebrow: `Thánh Tử đạo Việt Nam · ${m.no}/117`, title: m.n,
    chips: [m.role, m.nat !== "Việt Nam" ? "Thừa sai " + m.nat : "Người Việt"],
    body: sec("CUỘC ĐỜI", bio) +
      `<section class="sheet__sec" style="animation-delay:60ms"><h4>THÔNG TIN</h4><div class="sheet__facts">${facts.map(([k, v]) => `<div><small>${k}</small><b>${esc2(v)}</b></div>`).join("")}</div></section>` +
      `<section class="sheet__sec" style="animation-delay:120ms"><h4>BÀI HỌC CHO HÔM NAY</h4><p class="sheet__quote">${esc2(m.l || "Trung thành với Chúa cho đến cùng.")}</p></section>` +
      sec("BỔN MẠNG", m.p, 160),
    share: `${m.n} (${m.role}) – tử đạo ${m.death} tại ${m.place}.\n${bio}` };
}
function buildAnre() {
  const x = ANRE_PHU_YEN;
  return { color: "#b3261e", icon: "A", eyebrow: `Ngày ${x.d} · ${x.r}`, title: x.n, chips: [x.t, x.y],
    body: sec("CUỘC ĐỜI", x.b) + `<section class="sheet__sec" style="animation-delay:60ms"><h4>BÀI HỌC CHO HÔM NAY</h4><p class="sheet__quote">${esc2(x.l)}</p></section>` + sec("BỔN MẠNG", x.p, 120),
    share: `${x.n}\n${x.b}` };
}

// --- Thẻ Thánh VN / thế giới ---
function moveGlider(seg) {
  const g = seg.querySelector(".seg__glider"), a = seg.querySelector("button.active");
  if (!g || !a) return;
  g.style.width = a.offsetWidth + "px";
  g.style.transform = `translateX(${a.offsetLeft - 5}px)`;
}
$("saintTabs").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $("saintTabs").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
  $("panel-vn").hidden = b.dataset.tab !== "vn";
  $("panel-world").hidden = b.dataset.tab !== "world";
  moveGlider($("saintTabs"));
});
addEventListener("resize", () => moveGlider($("saintTabs")));
setTimeout(() => moveGlider($("saintTabs")), 50);

// Thống kê 117 vị
$("vnStats").innerHTML = [["96", "Người Việt"], ["11", "Tây Ban Nha"], ["10", "Pháp"], ["8", "Giám mục"], ["50", "Linh mục"], ["59", "Giáo dân"]]
  .map(([b, t]) => `<div class="vn-stat"><b>${b}</b><span>${t}</span></div>`).join("");
onActivate($("anrePhuYen"), () => openSheet([ANRE_PHU_YEN], 0, buildAnre));

let vnFilter = "Tất cả", vnList = VN_MARTYRS, vnShow = 18;
const VN_FILTERS = ["Tất cả", "Giám mục", "Linh mục", "Thầy giảng", "Giáo dân", "Thừa sai nước ngoài"];
$("vnFilters").innerHTML = VN_FILTERS.map((f) => `<button data-f="${f}">${f}</button>`).join("");
function renderVn() {
  const q = strip($("vnSearch").value.trim());
  vnList = VN_MARTYRS.filter((m) => {
    if (q) return strip(`${m.name} ${m.role} ${m.born} ${m.place}`).includes(q);
    if (vnFilter === "Tất cả") return true;
    if (vnFilter === "Thừa sai nước ngoài") return m.nat !== "Việt Nam";
    return vnGroup(m) === vnFilter;
  });
  $("vnFilters").querySelectorAll("button").forEach((b) => b.classList.toggle("active", !q && b.dataset.f === vnFilter));
  const today = todayReal;
  $("vnGrid").innerHTML = vnList.slice(0, q ? vnList.length : vnShow).map((m, i) => {
    const isToday = m.dt.getDate() === today.getDate() && m.dt.getMonth() === today.getMonth();
    return `<button class="saint ${isToday ? "is-today" : ""}" data-i="${i}" style="animation-delay:${Math.min(i, 20) * 25}ms">
      <span class="medal medal--sm ${m.nat === "Việt Nam" ? "medal--red" : "medal--blue"}">${m.ini}</span>
      <span><span class="saint__date">${m.death}${isToday ? " · HÔM NAY" : ""}${m.b ? " · ★" : ""}</span><span class="saint__name" style="display:block">${m.n}</span><span class="saint__title">${m.role} · ${m.place}</span></span>
    </button>`;
  }).join("") || `<p class="saints__empty">Không tìm thấy vị thánh nào.</p>`;
  const rest = q ? 0 : vnList.length - vnShow;
  if (rest > 0) $("vnGrid").insertAdjacentHTML("beforeend", `<button class="btn btn--outline more-btn" id="vnMore" style="grid-column:1/-1">Xem thêm ${rest} vị thánh ↓</button>`);
  addGlow($("vnGrid").querySelectorAll(".saint"));
}
$("vnFilters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; vnFilter = b.dataset.f; vnShow = 18; $("vnSearch").value = ""; renderVn(); });
$("vnSearch").addEventListener("input", renderVn);
$("vnGrid").addEventListener("click", (e) => {
  if (e.target.closest("#vnMore")) { vnShow += 30; renderVn(); return; }
  const b = e.target.closest(".saint"); if (!b) return; openSheet(vnList, +b.dataset.i, buildVn);
});
renderVn();

// Thánh trong ngày (gồm cả Thánh Tử đạo Việt Nam)
(() => {
  const old = $("saintToday"), box = old.cloneNode(false); old.replaceWith(box);
  const y = todayReal.getFullYear();
  const pool = [
    ...saintsSorted.map((sn) => ({ sn, dt: saintDate(sn, y) })),
    ...VN_MARTYRS.map((m) => ({ sn: m, dt: D(y, m.dt.getMonth() + 1, m.dt.getDate()) })),
  ].map((x) => (x.dt < todayReal ? { ...x, dt: D(y + 1, x.dt.getMonth() + 1, x.dt.getDate()) } : x)).sort((a, b) => a.dt - b.dt);
  const first = pool[0], isToday = same(first.dt, todayReal), sn = first.sn;
  const meta = sn.vn ? `${sn.role} · Tử đạo ${sn.death}` : `${sn.t}${sn.y ? " · " + sn.y : ""}`;
  const bio = sn.vn ? (sn.b || `Thánh Tử đạo Việt Nam, chịu tử đạo ngày ${sn.death} tại ${sn.place}.`) : sn.b;
  box.innerHTML = `<div class="medal ${sn.vn ? "medal--red" : ""}">${sn.vn ? sn.ini : saintInitial(sn.n)}</div>
    <div><span class="saint-today__tag">${isToday ? "THÁNH TRONG NGÀY" : "SẮP MỪNG KÍNH · " + fmt(first.dt)}</span>
      <h3>${sn.n}</h3><p class="saint-today__meta">${meta}</p><p class="bio">${bio}</p>
      <span class="learn-btn">Đọc hạnh thánh <span>→</span></span></div>`;
  box.addEventListener("click", () => sn.vn ? openSheet(VN_MARTYRS, VN_MARTYRS.indexOf(sn), buildVn) : openSheet(saintsSorted, saintsSorted.indexOf(sn), buildSaint));
})();

// --- Lịch sử hình thành ---
let eraIdx = VN_HISTORY.length - 1;
$("eraTabs").innerHTML = VN_HISTORY.map((e, i) => `<button class="era-btn" data-i="${i}" style="--ec:${e.color}"><i>${i + 1}</i><b>${e.title}</b><small>${e.years}</small></button>`).join("");
function renderEra() {
  const e = VN_HISTORY[eraIdx];
  $("eraTabs").querySelectorAll(".era-btn").forEach((b, i) => b.classList.toggle("active", i === eraIdx));
  const p = $("eraPanel");
  p.style.setProperty("--ec", e.color);
  p.innerHTML = `<div class="era-panel__head"><span class="era-panel__years">${e.era.toUpperCase()} · ${e.years}</span><h4>${e.title}</h4><p>${e.intro}</p></div>
    <ol class="events-tl">${e.events.map(([y, t], i) => `<li style="animation-delay:${i * 80}ms"><b>${y}</b> <span>${t}</span></li>`).join("")}</ol>`;
  p.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 400, easing: "ease-out" });
}
$("eraTabs").addEventListener("click", (e) => { const b = e.target.closest(".era-btn"); if (!b) return; eraIdx = +b.dataset.i; renderEra(); });
renderEra();

// --- 27 giáo phận ---
const PROV_COLOR = { "Hà Nội": "#b3261e", "Huế": "#6b3fa0", "TP. Hồ Chí Minh": "#1f3a8a" };
const dioById = Object.fromEntries(DIOCESES.map((d) => [d.id, d]));
const childrenOf = (id) => DIOCESES.filter((d) => d.parent === id).sort((a, b) => a.y - b.y);
let dioProv = "all", dioList = DIOCESES;
function buildDiocese(d) {
  const parent = d.parent && dioById[d.parent], kids = childrenOf(d.id);
  const type = d.tgp ? "Tổng Giáo phận" : "Giáo phận";
  let story = `Thành lập năm ${d.y}${d.date ? ` (ngày ${d.date})` : ""}${d.old ? `, tên gọi xưa: ${d.old}` : ""}. `;
  if (parent) story += `Được tách ra từ ${parent.tgp ? "Tổng Giáo phận" : "Giáo phận"} ${parent.n}. `;
  else if (d.from) story += `Được tách ra từ ${d.from}. `;
  if (d.y < 1960) story += `Ngày 24/11/1960, khi Hàng Giáo phẩm Việt Nam được thiết lập, ${d.tgp ? `trở thành Tổng Giáo phận, đứng đầu Giáo tỉnh ${d.prov}` : "được nâng lên hàng giáo phận chính tòa"}. `;
  const facts = [["Giáo tỉnh", d.prov], ["Nhà thờ chính tòa", d.cat], ["Bổn mạng giáo phận", d.pat || "Đang cập nhật"], ["Khu vực", d.area], ["Thành lập", d.date || String(d.y)]];
  return { color: PROV_COLOR[d.prov], icon: "⛪", eyebrow: `${type} · Giáo tỉnh ${d.prov}`, title: `${type} ${d.n}`,
    chips: [`Thành lập ${d.y}`, `${new Date().getFullYear() - d.y} năm`].concat(kids.length ? [`${kids.length} giáo phận con`] : []),
    body: (window.catPhotoHTML ? catPhotoHTML(d) : "") + sec("LỊCH SỬ HÌNH THÀNH", story) + (window.bishopsHTML ? bishopsHTML(d) : "") + sec("ĐIỂM ĐẶC BIỆT", d.note, 60) +
      (d.pat ? `<section class="sheet__sec" style="animation-delay:90ms"><h4>BỔN MẠNG GIÁO PHẬN</h4><div class="patron-box"><span>🙏</span><div><b>${esc2(d.pat)}</b>${PATRON_LINK[d.pat] ? `<button class="sheet__more" data-patron="${esc2(d.pat)}">${PATRON_LINK[d.pat].info ? "Đọc về bổn mạng" : "Tìm hiểu về bổn mạng"} →</button>` : ""}</div></div></section>` : "") +
      `<section class="sheet__sec" style="animation-delay:120ms"><h4>THÔNG TIN</h4><div class="sheet__facts">${facts.map(([k, v]) => `<div><small>${k}</small><b>${esc2(v)}</b></div>`).join("")}</div></section>` +
      (parent ? `<section class="sheet__sec" style="animation-delay:160ms"><h4>GIÁO PHẬN MẸ</h4><div class="sheet__chipline"><button data-dio="${parent.id}">⬆ ${parent.n} (${parent.y})</button></div></section>` : "") +
      (kids.length ? `<section class="sheet__sec" style="animation-delay:200ms"><h4>CÁC GIÁO PHẬN CON</h4><div class="sheet__chipline">${kids.map((k) => `<button data-dio="${k.id}">${k.n} (${k.y})</button>`).join("")}</div></section>` : ""),
    share: `${type} ${d.n} – thành lập ${d.date || d.y}. ${story}` };
}
function renderDioceses() {
  dioList = DIOCESES.filter((d) => dioProv === "all" || d.prov === dioProv).sort((a, b) => (b.tgp - a.tgp) || a.y - b.y);
  $("dioGrid").innerHTML = dioList.map((d, i) => `<button class="dio" data-i="${i}" style="--pc:${PROV_COLOR[d.prov]};animation-delay:${i * 25}ms">
    <span class="dio__year">${d.y}</span><span class="dio__type">${d.tgp ? "Tổng Giáo phận" : "Giáo phận"} · ${d.prov}</span>
    <span class="dio__name">${d.n}</span><span class="dio__cat">⛪ ${d.cat}</span>${d.pat ? `<span class="dio__pat">🙏 Bổn mạng: <b>${d.pat}</b></span>` : ""}${d.old ? `<span class="dio__old">Xưa: ${d.old}</span>` : ""}</button>`).join("");
  addGlow($("dioGrid").querySelectorAll(".dio"));
}
function treeNode(d) {
  const kids = childrenOf(d.id);
  return `<li><button class="tree-node" data-dio="${d.id}" style="--pc:${PROV_COLOR[d.prov]}"><i></i><b>${d.n}</b><small>${d.y}</small></button>${kids.length ? `<ul>${kids.map(treeNode).join("")}</ul>` : ""}</li>`;
}
function renderTree() {
  const others = DIOCESES.filter((d) => !d.parent && !["hanoi", "quinhon"].includes(d.id));
  $("dioTree").innerHTML = `
    <div class="tree-root">Giáo phận Đàng Ngoài · 1659</div><ul class="tree">${treeNode(dioById.hanoi)}</ul>
    <div class="tree-root" style="margin-top:1.2rem">Giáo phận Đàng Trong · 1659</div><ul class="tree">${treeNode(dioById.quinhon)}</ul>
    <div class="tree-root" style="margin-top:1.2rem">Hình thành từ nơi khác</div><ul class="tree">${others.map((d) => `<li><button class="tree-node" data-dio="${d.id}" style="--pc:${PROV_COLOR[d.prov]}"><i></i><b>${d.n}</b><small>${d.y}</small></button>${childrenOf(d.id).length ? `<ul>${childrenOf(d.id).map(treeNode).join("")}</ul>` : ""}</li>`).join("")}</ul>
    <p class="tree-note">Màu chấm: <span style="color:#b3261e">● Giáo tỉnh Hà Nội</span> · <span style="color:#6b3fa0">● Giáo tỉnh Huế</span> · <span style="color:#1f3a8a">● Giáo tỉnh TP.HCM</span>. Cần Thơ tách từ Nam Vang (Campuchia).</p>`;
}
$("provTabs").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $("provTabs").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
  dioProv = b.dataset.prov;
  if (!$("dioTree").hidden) $("dioView").querySelector('[data-view="grid"]').click();
  renderDioceses();
  if (window.mapFilterProv) mapFilterProv(dioProv);
});
$("dioView").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $("dioView").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
  const v = b.dataset.view;
  $("dioTree").hidden = v !== "tree"; $("dioGrid").hidden = v !== "grid"; $("vnMap").hidden = v !== "map";
  if (v === "tree") renderTree();
});
$("dioGrid").addEventListener("click", (e) => { const b = e.target.closest(".dio"); if (!b) return; openSheet(dioList, +b.dataset.i, buildDiocese); });
const openDioById = (id) => { const all = [...DIOCESES].sort((a, b) => a.y - b.y); openSheet(all, all.findIndex((d) => d.id === id), buildDiocese); };
$("dioTree").addEventListener("click", (e) => { const b = e.target.closest("[data-dio]"); if (b) openDioById(b.dataset.dio); });
sheet.addEventListener("click", (e) => { const b = e.target.closest("[data-dio]"); if (b) openDioById(b.dataset.dio); });
renderDioceses();

// --- Đời sống đức tin (hướng dẫn ngay trong app) ---
function buildGuide(g) {
  return { color: g.color, icon: g.icon, eyebrow: "Đời sống đức tin", title: g.t, chips: [g.sub],
    body: `<section class="sheet__sec"><p>${esc2(g.intro)}</p></section>` +
      `<section class="sheet__sec" style="animation-delay:60ms"><ol class="sheet__steps">${g.steps.map(([b, t]) => `<li><b>${esc2(b)}</b><span>${esc2(t)}</span></li>`).join("")}</ol></section>` +
      fact(g.tip, 120) +
      (g.id === "loichua" ? `<section class="sheet__sec" style="animation-delay:160ms"><a class="sheet__ext" href="https://www.vaticannews.va/vi/loi-chua-hang-ngay.html" target="_blank" rel="noopener">Xem bài đọc chính thức hôm nay ↗</a></section>` : ""),
    share: `${g.t}\n${g.intro}\n` + g.steps.map(([b, t], i) => `${i + 1}. ${b}: ${t}`).join("\n") };
}
$("guideGrid").innerHTML = GUIDES.map((g, i) => `<button class="guide" data-i="${i}" style="--gc:${g.color};animation-delay:${i * 60}ms"><span>${g.icon}</span><b>${g.t}</b><small>${g.sub}</small><em>Xem hướng dẫn →</em></button>`).join("");
$("guideGrid").addEventListener("click", (e) => { const b = e.target.closest(".guide"); if (!b) return; openSheet(GUIDES, +b.dataset.i, buildGuide); });
$("tWord").addEventListener("click", () => openSheet(GUIDES, 0, buildGuide));

// Hoàn tất: cập nhật ô "Hôm nay"
window.__extrasReady = true;
updateTodayExtras(viewDate);

// =========================================================
// BỔN MẠNG · KINH PHỤNG VỤ · TIN TỨC · KHUNG ĐỌC TRONG APP
// =========================================================
// Bấm vào bổn mạng giáo phận → mở lễ / vị thánh tương ứng
sheet.addEventListener("click", (e) => {
  const b = e.target.closest("[data-patron]"); if (!b) return;
  const name = b.dataset.patron, link = PATRON_LINK[name];
  if (link.feast) { const list = feastsOf(todayReal.getFullYear()); return openSheet(list, list.findIndex((f) => f.name === link.feast), buildFeast); }
  if (link.saint) return openSheet(saintsSorted, saintsSorted.findIndex((sn) => sn.d === link.saint), buildSaint);
  if (link.vn) return openSheet(VN_MARTYRS, VN_MARTYRS.findIndex((m) => m.no === link.vn), buildVn);
  if (link.info) return openSheet([{ name, info: link.info }], 0, (x) => ({ color: "#2b6cb0", icon: "🌹", eyebrow: "Bổn mạng Tổng Giáo phận Huế", title: x.name, chips: ["Quảng Trị"], body: sec("NGUỒN GỐC", x.info), share: `${x.name}\n${x.info}` }));
});

// --- Tuần Thánh vịnh (chu kỳ 4 tuần) ---
function psalterWeek(date) {
  const d = norm(date), y = d.getFullYear(), w = d.getDay();
  const E = easter(y), ash = add(E, -46), A1 = advent1(y), bap = baptism(y), P = add(E, 49), CK = add(A1, -7);
  let wk;
  if (d >= A1 && d <= D(y, 12, 24)) wk = Math.floor(diff(d, A1) / 7) + 1;
  else if (d >= D(y, 12, 25) || d <= bap) return null;
  else if (d >= ash && d < E) wk = d < add(ash, 4) ? 4 : Math.floor(diff(d, add(ash, 4)) / 7) + 1;
  else if (d >= E && d <= P) wk = Math.floor(diff(d, E) / 7) + 1;
  else if (d < ash) { const s0 = bap.getDay() === 0 ? bap : add(bap, -1); wk = Math.floor(diff(d, s0) / 7) + 1; }
  else wk = 34 - diff(CK, add(d, -w)) / 7;
  return ["I", "II", "III", "IV"][(wk - 1) % 4];
}

// --- Kinh Phụng Vụ: mở thẳng đúng giờ kinh, đúng ngày trên kpv.vn (Nhóm Phiên dịch Các Giờ Kinh Phụng vụ) ---
const KPV_HOUR = { sach: "office_of_readings", sang: "lauds", ba: "terce", sau: "sext", chin: "none", chieu: "vespers", toi: "compline" };
function kpvUrl(x, date) {
  const d = date ? new Date(date) : new Date();
  if (!date && x.id === "toi" && d.getHours() < 4) d.setDate(d.getDate() - 1); // Kinh Tối sau nửa đêm vẫn là của ngày hôm trước
  const ds = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return `https://kpv.vn/liturgy/hours?date=${ds}&hour=${KPV_HOUR[x.id] || "lauds"}`;
}
const KPV_URL = "https://kpv.vn/liturgy/hours";
function openHour(x) { openReader(kpvUrl(x), `${x.n} hôm nay`); }
function currentHour() {
  const now = new Date(), h = now.getHours() + now.getMinutes() / 60;
  const hh = h < 5 ? h + 24 : h;
  return HOURS.find((x) => x.from >= 0 && hh >= x.from && hh < x.to) || HOURS[6];
}
function buildHour(x) {
  return { color: "#6b3fa0", icon: x.icon, eyebrow: "Các Giờ Kinh Phụng vụ", title: x.n, chips: [x.t],
    body: sec("Ý NGHĨA", x.y) + sec("CẤU TRÚC GIỜ KINH", x.parts, 60) +
      `<section class="sheet__sec" style="animation-delay:120ms"><button class="sheet__more" data-read="${kpvUrl(x)}" data-title="${x.n} hôm nay">Đọc ${x.n} hôm nay →</button></section>`,
    share: `${x.n} (${x.t})\n${x.y}\n${x.parts}` };
}
(() => {
  const L = liturgy(todayReal), cur = currentHour(), pw = psalterWeek(todayReal);
  $("hoursNow").innerHTML = `<span class="hours-now__icon">${cur.icon}</span>
    <div><small>Giờ kinh lúc này</small><b>${cur.n}</b><p>${L.title}${pw ? ` · Thánh vịnh tuần ${pw}` : ""}</p><span class="chip">${cur.y}</span>
    <span class="hours-now__go">Đọc ngay ${cur.n} →</span></div>`;
  $("hoursNow").setAttribute("role", "button"); $("hoursNow").tabIndex = 0; $("hoursNow").classList.add("is-link");
  $("hoursNow").addEventListener("click", () => openHour(currentHour()));
  $("hoursNow").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openHour(currentHour()); } });
  $("hoursGrid").innerHTML = HOURS.map((x, i) => `<button class="hour ${x === cur ? "now" : ""}" data-i="${i}" style="animation-delay:${i * 50}ms" aria-label="Đọc ${x.n} hôm nay"><span>${x.icon}</span><b>${x.n}</b><small>${x.t}</small><em class="hour__go">Đọc →</em></button>`).join("");
  $("hoursGrid").addEventListener("click", (e) => { const b = e.target.closest(".hour"); if (b) openHour(HOURS[+b.dataset.i]); });
  $("kpvGuide").addEventListener("click", () => openSheet(GUIDES, GUIDES.findIndex((g) => g.id === "kinhphungvu"), buildGuide));
  $("openKpv").addEventListener("click", () => openHour(currentHour()));
})();

// --- Khung đọc trang ngay trong app ---
const reader = $("reader"), readerFrame = $("readerFrame");
function openReader(url, title) {
  if (!sheet.hidden) closeSheet();
  $("readerTitle").textContent = title || "Đang tải…";
  $("readerHost").textContent = new URL(url).hostname.replace(/^www\./, "");
  $("readerExt").href = url;
  readerFrame.src = url;
  reader.hidden = false;
  document.body.classList.add("no-scroll");
}
function closeReader() {
  reader.hidden = true; readerFrame.src = "about:blank";
  document.body.classList.remove("no-scroll");
}
$("readerClose").addEventListener("click", closeReader);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !reader.hidden) closeReader(); });
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-read]"); if (!b) return;
  e.preventDefault();
  openReader(b.dataset.read, b.dataset.title || b.textContent.trim());
});

// --- Tin mới từ Vatican News: qua máy chủ /api/rss (Vercel), nếu không có thì thử đọc trực tiếp ---
let NEWS = [];
async function loadNews() {
  const parseXml = (txt) => [...new DOMParser().parseFromString(txt, "text/xml").querySelectorAll("item")].slice(0, 12).map((it) => {
    const g = (t) => it.querySelector(t)?.textContent || "";
    const tmp = document.createElement("div"); tmp.innerHTML = g("description");
    const img = it.querySelector("enclosure")?.getAttribute("url") || tmp.querySelector("img")?.src || "";
    return { title: g("title"), link: g("link"), date: g("pubDate"), summary: tmp.textContent.trim().slice(0, 400), image: img };
  });
  const tryFetch = async (url, asJson) => {
    const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 8000);
    try { const r = await fetch(url, { signal: ctrl.signal }); if (!r.ok) return null; return asJson ? (await r.json()).items : parseXml(await r.text()); }
    catch { return null; } finally { clearTimeout(t); }
  };
  NEWS = (location.protocol.startsWith("http") && await tryFetch("/api/rss?src=vatican", true)) || await tryFetch("https://www.vaticannews.va/vi.rss.xml", false) || [];
  const box = $("vaticanFeed");
  if (!NEWS.length) {
    box.innerHTML = `<p class="feed__status">Danh sách tin mới sẽ tự hiện khi web chạy trên máy chủ (xem README – mục Vercel). Hiện bạn vẫn đọc được tin qua các nút ở trên.</p>`;
    return;
  }
  box.innerHTML = `<p class="feed__label">📰 TIN MỚI NHẤT</p>` + NEWS.slice(0, 6).map((n, i) => {
    const dt = new Date(n.date);
    return `<button class="feed__item" data-news="${i}">${n.image ? `<img src="${esc2(n.image)}" alt="" loading="lazy" />` : `<span class="feed__ph">🕊</span>`}
      <span><b>${esc2(n.title)}</b>${isNaN(dt) ? "" : `<small>${fmt(dt)}</small>`}</span></button>`;
  }).join("");
}
function buildNews(n) {
  const dt = new Date(n.date);
  return { color: "#8a6a3a", icon: "📰", eyebrow: "Vatican News" + (isNaN(dt) ? "" : " · " + fmt(dt)), title: n.title, chips: ["Tin Giáo hội"],
    body: (n.image ? `<section class="sheet__sec"><img class="sheet__img" src="${esc2(n.image)}" alt="" /></section>` : "") +
      sec("TÓM TẮT", n.summary || "Bấm nút bên dưới để đọc toàn bài.", 60) +
      `<section class="sheet__sec" style="animation-delay:120ms"><div class="sheet__chipline"><button data-read="${esc2(n.link)}" data-title="${esc2(n.title)}">📖 Đọc toàn bài trong app</button><a class="sheet__ext" href="${esc2(n.link)}" target="_blank" rel="noopener">Mở tab mới ↗</a></div></section>`,
    share: `${n.title}\n${n.link}` };
}
$("vaticanFeed").addEventListener("click", (e) => { const b = e.target.closest("[data-news]"); if (b) openSheet(NEWS, +b.dataset.news, buildNews); });
loadNews();

// =========================================================
// TRỢ LÝ HỎI ĐÁP CÔNG GIÁO
// =========================================================
const chat = $("chat"), chatBody = $("chatBody"), chatInput = $("chatInput");
let chatHistory = [], aiMode = null; // null = chưa thử, true = có AI, false = dùng hỏi đáp có sẵn
const md = (t) => esc2(t)
  .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>")
  .split("\n").map((l) => /^\s*[-•]\s+/.test(l) ? `<li>${l.replace(/^\s*[-•]\s+/, "")}</li>` : /^\s*\d+\.\s+/.test(l) ? `<li class="num">${l}</li>` : l ? `<p>${l}</p>` : "").join("")
  .replace(/(<li(?: class="num")?>.*?<\/li>)+/g, (m) => `<ul>${m}</ul>`);
function addMsg(role, text, extra = "") {
  const el = document.createElement("div");
  el.className = `msg msg--${role}`;
  el.innerHTML = `<div class="msg__bubble">${role === "bot" ? md(text) : esc2(text)}</div>${extra}`;
  chatBody.appendChild(el);
  chatBody.scrollTop = chatBody.scrollHeight;
  return el;
}
function setChips(list, topics = true) {
  $("chatChips").innerHTML = (topics ? `<button type="button" class="chip--topics" data-topics="1">📚 Chủ đề</button>` : "") +
    list.map((q) => `<button type="button">${esc2(q)}</button>`).join("");
  $("chatChips").scrollLeft = 0;
}
function showTopics() {
  $("chatChips").innerHTML = FAQ_CATS.map((c) => `<button type="button" class="chip--cat" data-cat="${esc2(c.cat)}" style="--cc:${c.c}">${c.icon} ${esc2(c.cat)} <small>${FAQ.filter((f) => f.cat === c.cat).length}</small></button>`).join("");
  $("chatChips").scrollLeft = 0;
}
function showCat(cat) {
  const c = FAQ_CATS.find((x) => x.cat === cat);
  const list = FAQ.filter((f) => f.cat === cat);
  addMsg("bot", `${c ? c.icon : "📚"} **${cat}** — chọn một câu hỏi bên dưới:`, `<div class="msg__qs">${list.map((f) => `<button type="button" data-q="${esc2(f.q)}">${esc2(f.q)}</button>`).join("")}</div>`);
  setChips([]);
}
function welcome() {
  chatBody.innerHTML = ""; chatHistory = [];
  addMsg("bot", `Xin chào! 🙏 Mình là **Trợ lý Catholic Hub**.\nMình có sẵn **${FAQ.length} câu hỏi** về ${FAQ_CATS.length} chủ đề: hôn nhân, bí tích, Thánh lễ, giáo lý, Đức Mẹ, Kinh Thánh, luân lý, ma chay, ơn gọi, đời sống đạo…\nBạn cứ gõ câu hỏi, hoặc bấm **📚 Chủ đề** bên dưới.`);
  addMsg("bot", "📚 **Chọn chủ đề** để xem các câu hỏi:", `<div class="msg__cats">${FAQ_CATS.map((c) => `<button type="button" data-cat="${esc2(c.cat)}" style="--cc:${c.c}"><span>${c.icon}</span><b>${esc2(c.cat)}</b><small>${FAQ.filter((f) => f.cat === c.cat).length} câu</small></button>`).join("")}</div>`);
  setChips(FAQ_SUGGEST);
}
// Tìm câu trả lời trong bộ hỏi đáp có sẵn
function faqSearch(q) {
  const words = strip(q).replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 1);
  const text = " " + words.join(" ") + " ";
  return FAQ.map((f) => {
    let score = 0;
    f.k.split(",").map((k) => k.trim()).forEach((k) => { if (k && text.includes(" " + k + " ")) score += k.split(" ").length * 2; });
    const qw = strip(f.q).replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
    words.forEach((w) => { if (w.length > 2 && qw.includes(w)) score += 0.5; });
    return { f, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
}
function offlineAnswer(q) {
  const res = faqSearch(q);
  if (res.length && res[0].score >= 2) {
    addMsg("bot", res[0].f.a);
    setChips(res.slice(1, 4).map((x) => x.f.q).concat(res.length < 2 ? FAQ_SUGGEST.slice(0, 2) : []).slice(0, 3));
  } else {
    addMsg("bot", "Mình chưa có câu trả lời sẵn cho câu hỏi này. 🙏\nBạn thử diễn đạt khác, chọn một **chủ đề** bên dưới, hoặc hỏi trực tiếp cha xứ nhé.\n\n*Khi Trợ lý AI được bật (xem README), mình sẽ trả lời được mọi câu hỏi.*");
    showTopics();
  }
}
async function ask(q) {
  q = q.trim(); if (!q) return;
  addMsg("user", q); chatHistory.push({ role: "user", content: q });
  chatInput.value = ""; chatInput.style.height = "";
  setChips([]);
  const typing = addMsg("bot", "", ""); typing.querySelector(".msg__bubble").innerHTML = `<span class="typing"><i></i><i></i><i></i></span>`;
  if (aiMode !== false && location.protocol.startsWith("http")) {
    try {
      const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 30000);
      const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: chatHistory }), signal: ctrl.signal });
      clearTimeout(t);
      if (r.ok) {
        const { reply } = await r.json();
        typing.remove(); aiMode = true;
        $("chatMode").textContent = "✨ Trợ lý AI · trả lời theo giáo huấn Công giáo";
        addMsg("bot", reply); chatHistory.push({ role: "assistant", content: reply });
        return;
      }
      if (r.status === 429) { typing.remove(); addMsg("bot", "Bạn hỏi hơi nhanh, xin đợi ít phút rồi hỏi tiếp nhé. 🙏"); return; }
    } catch { /* chuyển sang hỏi đáp có sẵn */ }
    aiMode = false;
  }
  aiMode = false;
  $("chatMode").textContent = `Hỏi đáp có sẵn · ${FAQ.length} câu hỏi về đức tin`;
  await new Promise((r) => setTimeout(r, 450));
  typing.remove();
  offlineAnswer(q);
  chatHistory.push({ role: "assistant", content: "(đã trả lời từ bộ hỏi đáp)" });
}
function openChat(question, cat) {
  chat.hidden = false; $("chatFab").classList.add("hide"); hideNudge(true);
  if (!chatBody.children.length) welcome();
  if (question) ask(question); else if (cat) showCat(cat);
  else if (!matchMedia("(pointer: coarse)").matches) setTimeout(() => chatInput.focus(), 100);
}
window.openChat = openChat;
function closeChat() { chat.hidden = true; $("chatFab").classList.remove("hide"); }
$("chatFab").addEventListener("click", () => openChat());
$("chatClose").addEventListener("click", closeChat);
$("chatClear").addEventListener("click", welcome);
$("chatChips").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.topics) showTopics(); else if (b.dataset.cat) showCat(b.dataset.cat); else ask(b.textContent.replace(/^🔎\s*/, ""));
});
chatBody.addEventListener("click", (e) => {
  const b = e.target.closest("[data-q], [data-cat]"); if (!b) return;
  if (b.dataset.q) ask(b.dataset.q); else showCat(b.dataset.cat);
});
// Gợi ý câu hỏi ngay khi đang gõ
chatInput.addEventListener("input", () => {
  const v = chatInput.value.trim();
  if (v.length < 2) { if (!v) setChips(FAQ_SUGGEST); return; }
  const res = faqSearch(v).slice(0, 4);
  if (res.length) $("chatChips").innerHTML = res.map((r) => `<button type="button" class="chip--sug">🔎 ${esc2(r.f.q)}</button>`).join("");
});
// Mở trợ lý từ menu / màn hình đầu
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-open-chat]"); if (!a) return;
  e.preventDefault();
  const menu = $("navMenu"); if (menu && menu.classList.contains("open")) $("navToggle").click();
  openChat();
});
$("chatForm").addEventListener("submit", (e) => { e.preventDefault(); ask(chatInput.value); });
chatInput.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(chatInput.value); } });
chatInput.addEventListener("input", () => { chatInput.style.height = "auto"; chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + "px"; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !chat.hidden && sheet.hidden && reader.hidden) closeChat(); });

// =========================================================
// GIỚI THIỆU · QUYỀN RIÊNG TƯ · CÀI APP · CHẠY OFFLINE
// =========================================================
const PAGES = {
  about: { color: "#8a6a3a", icon: "✝", eyebrow: "Catholic Hub", title: "Giới thiệu", chips: ["Miễn phí", "Không quảng cáo"],
    body: `<section class="sheet__sec"><p><b>Catholic Hub</b> là trang web giúp người Công giáo Việt Nam sống đức tin mỗi ngày: xem lịch phụng vụ, đọc kinh và các kinh lần chuỗi Mân Côi, tìm hiểu hạnh các thánh, lịch sử Giáo hội Việt Nam, Kinh Phụng Vụ, tin tức và hỏi đáp về hôn nhân, đời sống đức tin.</p></section>
      <section class="sheet__sec"><h4>NGƯỜI THỰC HIỆN</h4><p>Hoàng Anh Dũng – sinh viên Kỹ thuật Máy tính, Đại học Đông Á (Đà Nẵng).</p></section>
      <section class="sheet__sec"><h4>NGUỒN THAM KHẢO</h4><ul class="sheet__list"><li>Lịch phụng vụ Việt Nam, Giáo lý Hội Thánh Công giáo, Bộ Giáo luật 1983</li><li>Danh sách 117 Thánh Tử đạo của Tòa Thánh; Hội Đồng Giám Mục Việt Nam; trang web các giáo phận</li><li>Vatican News tiếng Việt, GCatholic</li></ul></section>
      <section class="sheet__sec"><div class="sheet__fact"><b>🙏</b><p>Nội dung mang tính tham khảo và có thể còn sai sót. Nếu bạn phát hiện lỗi, xin góp ý qua email <b>anhdung260405@gmail.com</b>. Mọi trường hợp cụ thể (hôn phối, bí tích…) xin hỏi ý kiến cha xứ.</p></div></section>`,
    share: "Catholic Hub – Mỗi ngày một bước gần Chúa hơn" },
  privacy: { color: "#2e7d4f", icon: "🔒", eyebrow: "Catholic Hub", title: "Quyền riêng tư", chips: ["Không cần đăng ký"],
    body: `<section class="sheet__sec"><ul class="sheet__list">
      <li><b>Không cần tài khoản</b>, không thu thập họ tên, email hay số điện thoại của bạn.</li>
      <li>Một vài tùy chọn được lưu <b>ngay trên thiết bị của bạn</b>, không gửi đi đâu.</li>
      <li>Sổ ý nguyện, hành trình 40 ngày, thánh bổn mạng và giờ nhắc cũng chỉ lưu <b>trên thiết bị của bạn</b>. Trang Xét mình không lưu gì cả.</li>
      <li>Web dùng <b>Vercel Web Analytics</b> để đếm lượt xem trang một cách ẩn danh (không dùng cookie, không nhận diện cá nhân), giúp biết mục nào hữu ích để phát triển tiếp.</li>
      <li><b>Vị trí</b> chỉ được dùng khi bạn bấm “Nhà thờ gần tôi”, để Google Maps hiển thị bản đồ; web không lưu vị trí.</li>
      <li><b>Trợ lý AI</b>: câu hỏi bạn gõ được gửi tới máy chủ của web và dịch vụ AI (Anthropic) để tạo câu trả lời; web không lưu lại lịch sử trò chuyện. Xin đừng nhập thông tin cá nhân nhạy cảm.</li>
      <li>Bản đồ (Google Maps), phông chữ (Google Fonts) và tin tức (Vatican News, HĐGMVN, i-catholic), các giờ kinh (kpv.vn) do các bên đó cung cấp; khi dùng, chính sách riêng tư của họ được áp dụng.</li>
      <li>Web không dùng quảng cáo và không theo dõi người dùng.</li></ul></section>
      <section class="sheet__sec"><p>Mọi thắc mắc xin liên hệ: <b>anhdung260405@gmail.com</b></p></section>`,
    share: "Chính sách quyền riêng tư – Catholic Hub" },
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-page]"); if (!b) return;
  const keys = Object.keys(PAGES);
  openSheet(keys, keys.indexOf(b.dataset.page), (k) => PAGES[k]);
});

// Cài app lên điện thoại / máy tính (trình duyệt hỗ trợ)
let installEvt = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; $("installBtn").hidden = false; });
$("installBtn").addEventListener("click", async () => {
  if (!installEvt) return;
  installEvt.prompt(); await installEvt.userChoice; installEvt = null; $("installBtn").hidden = true;
});

// Cho phép mở app khi mất mạng (chỉ hoạt động khi web chạy qua https)
if ("serviceWorker" in navigator && location.protocol === "https:") {
  addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

// ---------- Lời mời từ nút trợ lý ----------
const nudge = $("chatNudge");
function hideNudge(forever) { nudge.hidden = true; if (forever) try { sessionStorage.setItem("ch-nudge", "1"); } catch (e) {} }
try { if (!sessionStorage.getItem("ch-nudge")) setTimeout(() => { if (chat.hidden && sheet.hidden) { nudge.hidden = false; setTimeout(() => hideNudge(), 12000); } }, 9000); } catch (e) {}
nudge.addEventListener("click", (e) => { if (e.target.closest(".nudge__x")) hideNudge(true); else openChat(); });



// =========================================================
// GÓP Ý · BÁO LỖI
// =========================================================
const FB_MAIL = "anhdung260405@gmail.com";
const FB_AREAS = ["Hôm nay", "Lễ trọng", "Các thánh", "Bản đồ giáo phận", "Phụng vụ", "Kinh nguyện", "Lộc Thánh", "Giáo xứ", "Tin tức", "Trợ lý hỏi đáp", "Giao diện chung", "Khác"];
function buildFeedback() {
  return {
    color: "#8a6a3a", icon: "✉️", eyebrow: "CÙNG XÂY DỰNG CATHOLIC HUB", title: "Góp ý · Báo lỗi", chips: ["Mất khoảng 1 phút"], form: true,
    body: `<form class="fb" id="fbForm" novalidate>
      <p class="fb__lead">Bạn gặp lỗi, thấy nội dung chưa đúng hay có ý tưởng giúp web tốt hơn? Hãy cho mình biết nhé 🙏</p>
      <fieldset class="fb__types"><legend>Bạn muốn gửi</legend>
        <label><input type="radio" name="type" value="bug" checked><span>🐞 Báo lỗi</span></label>
        <label><input type="radio" name="type" value="idea"><span>💡 Góp ý tính năng</span></label>
        <label><input type="radio" name="type" value="content"><span>📖 Sai nội dung</span></label>
        <label><input type="radio" name="type" value="other"><span>✉️ Khác</span></label>
      </fieldset>
      <label class="fb__field"><span>Mục liên quan</span>
        <select name="area">${FB_AREAS.map((a) => `<option>${a}</option>`).join("")}</select></label>
      <label class="fb__field"><span>Nội dung <b>*</b></span>
        <textarea name="message" rows="5" maxlength="4000" required placeholder="Ví dụ: Ở mục Lễ trọng, bấm vào lễ Phục Sinh thì bảng không mở được trên điện thoại Samsung…"></textarea>
        <small class="fb__hint" id="fbCount">Tối thiểu 10 ký tự</small></label>
      <div class="fb__row">
        <label class="fb__field"><span>Tên của bạn</span><input name="name" maxlength="80" autocomplete="name" placeholder="Không bắt buộc"></label>
        <label class="fb__field"><span>Email / SĐT để phản hồi</span><input name="contact" maxlength="120" autocomplete="email" placeholder="Không bắt buộc"></label>
      </div>
      <label class="fb__check"><input type="checkbox" name="device" checked> Gửi kèm thông tin thiết bị (trình duyệt, kích thước màn hình) để dễ tìm lỗi</label>
      <input class="fb__hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="fb__err" id="fbErr" role="alert" hidden></p>
      <button type="submit" class="btn btn--gold fb__send">Gửi góp ý <span class="btn__arrow">➤</span></button>
      <p class="fb__note">Thông tin chỉ dùng để cải thiện Catholic Hub, không chia sẻ cho ai khác.</p>
    </form>`
  };
}
function openFeedback() { openSheet(["feedback"], 0, buildFeedback); }
document.addEventListener("click", (e) => { if (e.target.closest("[data-feedback]")) { e.preventDefault(); openFeedback(); } });
$("sheetBody").addEventListener("input", (e) => {
  if (e.target.name === "message") { const n = e.target.value.trim().length; $("fbCount").textContent = n < 10 ? `Tối thiểu 10 ký tự (${n}/10)` : `${n}/4000 ký tự`; }
});
$("sheetBody").addEventListener("submit", async (e) => {
  const f = e.target.closest("#fbForm"); if (!f) return;
  e.preventDefault();
  const fd = new FormData(f), err = $("fbErr"), btn = f.querySelector(".fb__send");
  const data = Object.fromEntries(fd.entries());
  data.message = (data.message || "").trim();
  if (data.message.length < 10) { err.textContent = "Bạn viết thêm một chút nội dung nhé (ít nhất 10 ký tự)."; err.hidden = false; f.message.focus(); return; }
  if (data.device) Object.assign(data, { page: location.href, ua: navigator.userAgent, screen: `${screen.width}×${screen.height} (cửa sổ ${innerWidth}×${innerHeight})`, when: new Date().toLocaleString("vi-VN") });
  delete data.device;
  err.hidden = true; btn.disabled = true; btn.innerHTML = 'Đang gửi… <span class="btn__arrow">⏳</span>';
  const done = (html) => { f.outerHTML = `<div class="fb-done">${html}<button type="button" class="btn btn--outline btn--small" data-close>Đóng</button></div>`; };
  try {
    const r = await fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (r.ok) return done(`<div class="fb-done__icon">🙏</div><h4>Cảm ơn bạn rất nhiều!</h4><p>Góp ý đã được gửi tới nhóm phát triển. Chúc bạn một ngày bình an trong Chúa.</p>`);
    if (r.status === 429 || r.status === 400) { const j = await r.json().catch(() => ({})); throw Object.assign(new Error(j.error || "Không gửi được"), { show: true }); }
    throw new Error("fallback");
  } catch (ex) {
    if (ex.show) { err.textContent = ex.message; err.hidden = false; btn.disabled = false; btn.innerHTML = 'Gửi góp ý <span class="btn__arrow">➤</span>'; return; }
    // Chưa có máy chủ nhận góp ý (hoặc lỗi mạng): mở ứng dụng email với nội dung đã điền
    const t = { bug: "Báo lỗi", idea: "Góp ý tính năng", content: "Sai nội dung", other: "Khác" }[data.type] || "Góp ý";
    const lines = [`Loại: ${t}`, `Mục: ${data.area}`, data.name ? `Tên: ${data.name}` : "", data.contact ? `Liên hệ: ${data.contact}` : "", "", data.message, "", data.ua ? `— Thiết bị: ${data.screen} · ${data.ua}` : ""].filter((l, i, a) => l || a[i - 1]);
    const url = `mailto:${FB_MAIL}?subject=${encodeURIComponent(`[Catholic Hub] ${t} – ${data.area}`)}&body=${encodeURIComponent(lines.join("\n").slice(0, 1800))}`;
    location.href = url;
    done(`<div class="fb-done__icon">✉️</div><h4>Gửi qua email</h4><p>Ứng dụng email đã được mở với nội dung bạn vừa điền. Bạn chỉ cần bấm <b>Gửi</b>.</p><p class="fb__note">Nếu email không tự mở, hãy gửi tới <a href="mailto:${FB_MAIL}">${FB_MAIL}</a>.</p>`);
  }
});
