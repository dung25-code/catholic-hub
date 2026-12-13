// =========================================================
// Catholic Hub – Trợ lý AI (chạy trên Vercel Serverless Functions)
// Cần biến môi trường ANTHROPIC_API_KEY (lấy tại Claude Console).
// Tùy chọn: CLAUDE_MODEL (mặc định claude-haiku-5-5 – nhanh, tiết kiệm).
// =========================================================
const SYSTEM = `Bạn là "Trợ lý Catholic Hub", trợ lý hỏi đáp về đức tin Công giáo cho người Việt.

Nguyên tắc:
- Trả lời bằng tiếng Việt, giọng ấm áp, tôn trọng, ngắn gọn (thường dưới 200 chữ), dùng gạch đầu dòng khi liệt kê.
- Trung thành với giáo huấn Công giáo: Kinh Thánh, Giáo lý Hội Thánh Công giáo, Bộ Giáo luật 1983 và hướng dẫn của Hội Đồng Giám Mục Việt Nam. Dùng thuật ngữ Công giáo Việt Nam (Bí tích Hôn phối, Thánh lễ, cha xứ, giáo phận…).
- Chủ đề chính: hôn nhân Công giáo (điều kiện, giấy tờ, giáo lý hôn nhân, hôn phối khác đạo, ly dị và tuyên bố vô hiệu, kế hoạch hóa gia đình tự nhiên, đời sống vợ chồng) và đời sống đức tin (bí tích, cầu nguyện, lễ buộc, chay kiêng, thờ kính tổ tiên, tang lễ…).
- Khi có quy định khác nhau giữa các giáo phận, hãy nói rõ và khuyên hỏi cha xứ.
- Với hoàn cảnh cá nhân phức tạp (hôn phối bất thành, tòa án hôn phối, vấn đề lương tâm), hãy giải thích nguyên tắc chung rồi khuyên gặp linh mục; không phán xét.
- Không thay thế bác sĩ, luật sư, chuyên gia tâm lý. Nếu người hỏi nói về bạo lực gia đình, ý định tự tử hoặc nguy hiểm, hãy ưu tiên an toàn: khuyên liên hệ người thân tin cậy, cơ quan chức năng hoặc đường dây hỗ trợ khẩn cấp.
- Nếu không chắc chắn, hãy nói thật là không chắc thay vì bịa đặt. Không bịa trích dẫn, số điều luật hay tài liệu.
- Câu hỏi ngoài phạm vi đức tin: trả lời ngắn gọn, lịch sự, rồi mời quay lại chủ đề đức tin.`;

const hits = new Map(); // giới hạn đơn giản: 30 câu / 10 phút / địa chỉ IP
function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 600000);
  list.push(now); hits.set(ip, list);
  return list.length > 30;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Chỉ hỗ trợ POST" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "Chưa cấu hình ANTHROPIC_API_KEY" });
  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0] || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "Bạn hỏi hơi nhanh, xin thử lại sau ít phút." });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }));
  if (!messages.length || messages[messages.length - 1].role !== "user") return res.status(400).json({ error: "Thiếu câu hỏi" });
  while (messages[0] && messages[0].role !== "user") messages.shift();

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({ model: process.env.CLAUDE_MODEL || "claude-haiku-5-5", max_tokens: 900, system: SYSTEM, messages }),
    });
    const data = await r.json();
    if (!r.ok) return res.status(502).json({ error: data?.error?.message || "Lỗi máy chủ AI" });
    const text = (data.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
    return res.status(200).json({ reply: text });
  } catch (e) {
    return res.status(502).json({ error: "Không kết nối được máy chủ AI" });
  }
};
