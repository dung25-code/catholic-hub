// =========================================================
// Catholic Hub – Nhận góp ý & báo lỗi (Vercel Serverless Function)
// Mỗi góp ý được tạo thành một Issue trong kho GitHub (nên dùng kho RIÊNG TƯ).
// Biến môi trường cần có trên Vercel:
//   FEEDBACK_GITHUB_TOKEN  – token GitHub (fine-grained, chỉ quyền Issues: Read and write cho kho góp ý)
//   FEEDBACK_REPO          – tên kho, ví dụ: dung25-code/catholic-hub-feedback
// Chưa cấu hình thì trả 503 để trang web tự chuyển sang gửi bằng email.
// =========================================================
const TYPES = { bug: "🐞 Báo lỗi", idea: "💡 Góp ý tính năng", content: "📖 Sai nội dung", other: "✉️ Khác" };
const hits = new Map(); // tối đa 5 góp ý / 10 phút / địa chỉ IP
function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 600000);
  list.push(now); hits.set(ip, list);
  return list.length > 5;
}
const clean = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, n);

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Chỉ hỗ trợ POST" });
  const token = process.env.FEEDBACK_GITHUB_TOKEN, repo = process.env.FEEDBACK_REPO;
  if (!token || !repo || !/^[\w.-]+\/[\w.-]+$/.test(repo)) return res.status(503).json({ error: "Chưa cấu hình nơi nhận góp ý" });

  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  if (b.website) return res.status(200).json({ ok: true }); // bẫy chống spam (ô ẩn)
  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0] || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "Bạn gửi hơi nhanh, xin thử lại sau ít phút." });

  const type = TYPES[b.type] ? b.type : "other";
  const message = clean(b.message, 4000);
  if (message.length < 10) return res.status(400).json({ error: "Nội dung quá ngắn" });
  const area = clean(b.area, 60) || "Không rõ";
  const name = clean(b.name, 80), contact = clean(b.contact, 120);
  const page = clean(b.page, 300), ua = clean(b.ua, 300), screen = clean(b.screen, 40), when = clean(b.when, 60);

  const firstLine = message.split("\n")[0].replace(/\s+/g, " ");
  const title = `[${TYPES[type].replace(/^\S+\s/, "")}] ${area}: ${firstLine.slice(0, 70)}${firstLine.length > 70 ? "…" : ""}`;
  const body = [
    `**Loại:** ${TYPES[type]}`,
    `**Mục liên quan:** ${area}`,
    name ? `**Người gửi:** ${name}` : null,
    contact ? `**Liên hệ:** ${contact}` : null,
    "", "### Nội dung", "", message.split("\n").map((l) => "> " + l).join("\n"), "",
    "<details><summary>Thông tin thiết bị</summary>", "",
    `- Trang: ${page || "-"}`, `- Màn hình: ${screen || "-"}`, `- Thời gian (máy người gửi): ${when || "-"}`, `- Trình duyệt: ${ua || "-"}`,
    "", "</details>", "", "_Gửi từ nút Góp ý · Báo lỗi trên Catholic Hub_"
  ].filter((l) => l !== null).join("\n");

  try {
    const r = await fetch(`https://api.github.com/repos/${repo}/issues`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "catholic-hub-feedback", "Content-Type": "application/json" },
      body: JSON.stringify({ title, body })
    });
    if (!r.ok) { console.error("GitHub", r.status, (await r.text()).slice(0, 300)); return res.status(502).json({ error: "Không gửi được, xin thử lại sau." }); }
    const j = await r.json();
    return res.status(200).json({ ok: true, id: j.number });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Không gửi được, xin thử lại sau." });
  }
};
