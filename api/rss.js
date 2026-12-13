// =========================================================
// Catholic Hub – lấy tin từ nguồn RSS chính thức và trả về JSON
// để trang web hiển thị danh sách tin ngay trong app.
// Chỉ đọc các nguồn trong danh sách cho phép bên dưới.
// =========================================================
const FEEDS = {
  vatican: "https://www.vaticannews.va/vi.rss.xml",
  // Thêm nguồn khác (nếu có RSS) theo mẫu: ten: "https://.../rss.xml",
};

const pick = (block, tag) => {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return m ? m[1].replace(/^<!\[CDATA\[|\]\]>$/g, "").trim() : "";
};
const strip = (html) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();

module.exports = async (req, res) => {
  const src = (req.query && req.query.src) || "vatican";
  const url = FEEDS[src];
  if (!url) return res.status(400).json({ error: "Nguồn không hợp lệ" });
  try {
    const r = await fetch(url, { headers: { "user-agent": "CatholicHub/1.0 (+RSS reader)" } });
    if (!r.ok) return res.status(502).json({ error: "Không đọc được nguồn tin" });
    const xml = await r.text();
    const items = [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)].slice(0, 12).map(([b]) => {
      const desc = pick(b, "description");
      const img = (b.match(/<(?:media:content|enclosure)[^>]+url="([^"]+)"/i) || desc.match(/<img[^>]+src="([^"]+)"/i) || [])[1] || "";
      return { title: strip(pick(b, "title")), link: pick(b, "link"), date: pick(b, "pubDate"), summary: strip(desc).slice(0, 400), image: img };
    });
    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600"); // lưu đệm 15 phút
    return res.status(200).json({ source: src, items });
  } catch (e) {
    return res.status(502).json({ error: "Không đọc được nguồn tin" });
  }
};
