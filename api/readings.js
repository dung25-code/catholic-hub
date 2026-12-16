// =========================================================
// Catholic Hub – Lời Chúa hằng ngày (Vercel Serverless Function)
// Lấy từ trang "Lời Chúa hằng ngày" của Vatican News tiếng Việt CHỈ các thông tin tham chiếu:
// tên ngày phụng vụ, số chương câu và câu chủ đề của từng bài đọc. Toàn văn đọc tại Vatican News.
// GET /api/readings?d=YYYY-MM-DD   (mặc định: hôm nay theo giờ Việt Nam)
// =========================================================
const ENT = { nbsp: " ", amp: "&", quot: '"', lt: "<", gt: ">", apos: "'", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", ndash: "–", mdash: "—", hellip: "…",
  agrave: "à", aacute: "á", acirc: "â", atilde: "ã", egrave: "è", eacute: "é", ecirc: "ê", igrave: "ì", iacute: "í", ograve: "ò", oacute: "ó", ocirc: "ô", otilde: "õ",
  ugrave: "ù", uacute: "ú", yacute: "ý", Agrave: "À", Aacute: "Á", Acirc: "Â", Atilde: "Ã", Egrave: "È", Eacute: "É", Ecirc: "Ê", Igrave: "Ì", Iacute: "Í",
  Ograve: "Ò", Oacute: "Ó", Ocirc: "Ô", Otilde: "Õ", Ugrave: "Ù", Uacute: "Ú", Yacute: "Ý" };
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e] ?? m));
const text = (s) => decode(String(s || "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

const decodeKeepTags = (s) => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => (/^(lt|gt|amp)$/i.test(e) || /^#(60|62|38|x3c|x3e|x26)$/i.test(e)) ? m : decode(m));
function parse(html) {
  html = decodeKeepTags(html);
  const out = { day: "", items: [] };
  const day = html.match(/<p[^>]*text-align:\s*center[^>]*>\s*<b>([\s\S]*?)<\/b>/i);
  if (day) out.day = text(day[1]);
  const re = /<p>\s*<b>\s*(Bài đọc 1|Bài đọc 2|Bài đọc 3|Đáp ca|Tung hô Tin Mừng)[\s\S]*?<\/b>([\s\S]*?)<\/p>/gi;
  let m;
  while ((m = re.exec(html))) {
    const label = text(m[1]), ref = text(m[2]);
    const after = html.slice(re.lastIndex, re.lastIndex + 600);
    const it = after.match(/^\s*<p>\s*<i>([\s\S]*?)<\/i>\s*<\/p>/i);
    out.items.push({ label, ref, theme: label.startsWith("Bài đọc") && it ? text(it[1]).slice(0, 160) : "" });
  }
  const g = html.match(/<b>\s*✠\s*(Tin Mừng[\s\S]*?)<\/b>([\s\S]*?)<\/p>/i);
  if (g) {
    const before = html.slice(Math.max(0, g.index - 600), g.index);
    const its = [...before.matchAll(/<p>\s*<i>([\s\S]*?)<\/i>\s*<\/p>/gi)];
    out.items.push({ label: "Tin Mừng", book: text(g[1]).replace(/\.$/, ""), ref: text(g[2]), theme: its.length ? text(its[its.length - 1][1]).slice(0, 160) : "" });
  }
  return out;
}

const cache = new Map(); // ngày -> { t, data }
module.exports = async (req, res) => {
  const now = new Date(Date.now() + 7 * 3600e3); // giờ Việt Nam
  let d = String((req.query && req.query.d) || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) d = now.toISOString().slice(0, 10);
  const dt = new Date(d + "T00:00:00Z");
  if (isNaN(dt) || Math.abs(dt - now) > 400 * 864e5) return res.status(400).json({ error: "Ngày không hợp lệ" });
  const [y, mo, da] = d.split("-");
  const url = `https://www.vaticannews.va/vi/loi-chua-hang-ngay/${y}/${mo}/${da}.html`;

  const hit = cache.get(d);
  if (hit && Date.now() - hit.t < 6 * 3600e3) { res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400"); return res.status(200).json(hit.data); }
  try {
    const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (CatholicHub)" } });
    if (!r.ok) return res.status(404).json({ error: "Chưa có Lời Chúa cho ngày này", url });
    const raw = await r.text();
    const p = parse(raw);
    // Bản âm thanh chính thức đọc Lời Chúa của ngày (phát trực tiếp từ máy chủ Vatican News)
    const au = raw.match(/https:\/\/media\.vaticannews\.va\/media\d*\/audio\/[A-Za-z0-9_\/.-]+\.mp3/);
    if (au) p.audio = au[0];
    if (!p.items.length) return res.status(502).json({ error: "Không đọc được trang nguồn", url });
    const data = { date: d, ...p, url, source: "Vatican News tiếng Việt" };
    cache.set(d, { t: Date.now(), data });
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json(data);
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Không kết nối được nguồn", url });
  }
};
module.exports.parse = parse;
