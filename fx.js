// =========================================================
// CATHOLIC HUB – LỚP HIỆU ỨNG CHIỀU SÂU (fx.js)
// Gỡ bỏ: xóa 2 dòng <link href="fx.css"> và <script src="fx.js"> trong index.html
// =========================================================
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;
  root.classList.add("fx-ready");

  // Hạt giấy + thanh tiến trình
  document.body.insertAdjacentHTML("afterbegin", '<div class="fx-grain" aria-hidden="true"></div><div class="fx-progress" aria-hidden="true"></div>');
  const bar = document.querySelector(".fx-progress");

  // Đốm sáng trong từng mục
  const sections = [...document.querySelectorAll("main > .section")];
  sections.forEach((s, i) => { if (i % 2 === 0 || s.classList.contains("section--alt")) s.insertAdjacentHTML("afterbegin", '<div class="fx-orbs" aria-hidden="true"><i></i><i></i><i></i></div>'); });

  // Cuộn: tiến trình, tách lớp màn hình đầu, đốm sáng trôi ngược
  const hero = document.querySelector(".hero");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const max = root.scrollHeight - innerHeight;
      bar.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
      if (!reduce && hero && scrollY < innerHeight * 1.2) hero.style.setProperty("--hs", Math.round(scrollY));
      if (!reduce) sections.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) s.style.setProperty("--sy", Math.round((r.top + r.height / 2 - innerHeight / 2) * -0.12));
      });
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Thẻ hiện dần so le + nghiêng 3D
  const CARD = ".tool, .word, .today__card, .feast, .saint, .season, .link-card, .dio, .guide, .hour, .counter, .vn-numbers > div, .era-panel, .saint-today, .anre, .news-item, .parish";
  const TILT = ".tool, .today__card, .feast, .saint, .season, .link-card, .dio, .guide, .hour, .vn-numbers > div, .news-item";
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, sib = [...el.parentElement.children].filter((c) => c.classList.contains("fx-item") && !c.classList.contains("fx-in"));
    el.style.setProperty("--fd", Math.min(sib.indexOf(el), 8) * 70 + "ms");
    el.classList.add("fx-in"); io.unobserve(el);
    setTimeout(() => el.style.removeProperty("--fd"), 1500);
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  const prep = (el) => {
    if (el.dataset.fx || el.closest("#sheet, #chat, #reader, [hidden]")) return;
    el.dataset.fx = "1";
    if (!reduce) {
      const r = el.getBoundingClientRect();
      if (r.top > innerHeight * 0.95) { el.classList.add("fx-item"); io.observe(el); }
    }
    if (fine && !reduce && el.matches(TILT)) {
      el.classList.add("fx-tilt");
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.insertAdjacentHTML("beforeend", '<span class="fx-glare" aria-hidden="true"></span>');
    }
  };
  const scan = (node = document) => node.querySelectorAll && node.querySelectorAll(CARD).forEach(prep);
  scan();
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.matches(CARD)) prep(n); scan(n); } })))
    .observe(document.querySelector("main"), { childList: true, subtree: true });

  if (fine && !reduce) {
    let cur = null;
    document.addEventListener("pointermove", (e) => {
      const el = e.target.closest && e.target.closest(".fx-tilt");
      if (cur && cur !== el) leave(cur);
      if (!el) return;
      cur = el;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const amp = r.width > 500 ? 3 : 8;
      el.classList.remove("fx-leaving"); el.classList.add("fx-tilting");
      el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * amp).toFixed(2)}deg) rotateY(${((x - 0.5) * amp).toFixed(2)}deg) translateY(-4px) translateZ(0)`;
      el.style.setProperty("--gx", x * 100 + "%"); el.style.setProperty("--gy", y * 100 + "%");
    }, { passive: true });
    const leave = (el) => {
      el.classList.remove("fx-tilting"); el.classList.add("fx-leaving"); el.style.transform = "";
      setTimeout(() => el.classList.remove("fx-leaving"), 650); if (cur === el) cur = null;
    };
    document.addEventListener("pointerleave", () => cur && leave(cur));

    // Nút vàng hút nhẹ theo chuột
    document.querySelectorAll(".btn--gold.btn--lg, .hero__actions .btn").forEach((b) => {
      b.classList.add("fx-magnet");
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--mx2", ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px");
        b.style.setProperty("--my2", ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + "px");
      });
      b.addEventListener("pointerleave", () => { b.style.setProperty("--mx2", "0px"); b.style.setProperty("--my2", "0px"); });
    });
  }

  // Đếm số chạy lên khi cuộn tới
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count; if (!to || reduce) return;
    const t0 = performance.now(), dur = 1400 + Math.min(to, 200) * 4;
    const step = (now) => { const k = Math.min(1, (now - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 4))); el.textContent = v; if (k < 1) requestAnimationFrame(step); };
    el.textContent = "0"; requestAnimationFrame(step);
  }), { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((el) => { el.classList.add("fx-count"); cio.observe(el); });
})();
