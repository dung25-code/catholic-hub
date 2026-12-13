# Catholic Hub

👉 **Hướng dẫn đưa web lên mạng: xem [DEPLOY.md](DEPLOY.md).**

Website cho người Công giáo (HTML/CSS/JavaScript thuần, không cần cài đặt). Nhấp đúp `index.html` để mở.

## Chức năng
- **Hôm nay**: mùa phụng vụ, tên ngày lễ (vd. "Chúa Nhật thứ Ba Mùa Vọng"), màu phẩm phục; chọn xem ngày bất kỳ.
- **Đếm ngược** đến lễ trọng kế tiếp.
- **Các lễ trọng** của mọi năm (tự tính theo ngày Phục Sinh), chuyển năm bằng nút ‹ ›.
- **Kinh căn bản**: Lạy Cha, Kính Mừng, Sáng Danh, Dấu Thánh Giá, có nút sao chép.
- **Chuỗi Mân Côi**: tự chọn mầu nhiệm theo thứ trong tuần, bộ đếm 10 hạt, nhớ tiến độ trong ngày.
- **Bốc Lộc Thánh**: chọn bao lì xì → nhận một câu Lời Chúa + nhân đức + việc làm. Sửa danh sách trong `VERSES`, `VIRTUES` (script.js).
- **Bản đồ giáo xứ** Giáo phận Đà Nẵng (Google Maps): tìm giáo xứ, xem vị trí, chỉ đường, nút "Nhà thờ gần tôi".
  Danh sách 46 giáo xứ nằm trong `PARISHES` (script.js) – có thể thêm/bớt. Cần mạng Internet để hiện bản đồ.
- **Hạnh các thánh**: Thánh trong ngày, 57 vị thánh/lễ nhớ theo tháng, tìm kiếm.
- **Bấm để tìm hiểu**: mỗi mùa phụng vụ, ngày lễ, bậc lễ và vị thánh đều mở ra khung giới thiệu
  (ý nghĩa, nguồn gốc, cách sống, “Bạn có biết?”), có nút trước/sau và sao chép để chia sẻ.
  Toàn bộ nội dung nằm trong `data.js` – sửa hoặc thêm thánh ngay trong file này.
- **Thánh Việt Nam**: đủ 117 Thánh Tử đạo (lọc theo giám mục/linh mục/thầy giảng/giáo dân/thừa sai, tìm kiếm),
  Chân phước Anrê Phú Yên, tiểu sử chi tiết các vị tiêu biểu. Dữ liệu trong `data-vn.js`.
- **Giáo hội Việt Nam**: 5 giai đoạn hình thành (1533 → nay), 27 giáo phận theo 3 giáo tỉnh,
  cây phả hệ giáo phận mẹ – con; bấm mỗi giáo phận để xem lịch sử hình thành.
- **Kinh Phụng Vụ**: gợi ý giờ kinh theo giờ hiện tại, tuần Thánh vịnh (I–IV), 7 giờ kinh; nút đọc bản văn chính thức.
- **Tin tức Công giáo**: Vatican News (Lời Chúa hằng ngày, Đức Giáo Hoàng, Giáo hội, Thế giới) và HĐGMVN,
  mở trong khung đọc ngay trong app (nếu trang không cho hiển thị lồng, bấm “Mở tab mới”).
- **Bổn mạng 27 giáo phận** (Vinh: đang cập nhật), bấm vào để mở hạnh thánh / ý nghĩa lễ tương ứng.
- **Đời sống đức tin** (ngay trong app): đọc Lời Chúa, Các Giờ Kinh Phụng vụ, xưng tội, Thánh lễ, Bảy Bí tích.
- **Các mùa phụng vụ**.

## Lưu ý về lịch
Lịch được tính theo lịch phụng vụ chung tại Việt Nam (Hiển Linh vào Chúa Nhật 2–8/1, Mình Máu Thánh vào Chúa Nhật).
Đã đối chiếu với lịch Việt Nam trên gcatholic.org cho các năm 2026–2029.
Một số lễ có thể được giáo phận dời ngày; lễ nhớ các thánh hằng ngày chưa được đưa vào.

## Đưa lên mạng
Giống website cá nhân: tạo repo trên GitHub (vd. `duc-tin-hang-ngay`), đẩy code lên rồi bật **Settings → Pages**.
Trang sẽ có địa chỉ `https://dung25-code.github.io/duc-tin-hang-ngay`.


## Trợ lý hỏi đáp (chatbot)
Nút **“💬 Hỏi đáp đức tin”** ở góc phải màn hình. Có 2 chế độ, tự chuyển:
- **Hỏi đáp có sẵn** (mặc định, miễn phí): ~30 câu về hôn nhân Công giáo & đời sống đức tin trong `chat-data.js`.
  Thêm câu hỏi mới theo mẫu `{ cat, q, k, a }` (k = từ khóa viết không dấu).
- **Trợ lý AI (Claude)**: trả lời mọi câu hỏi theo giáo huấn Công giáo. Cần chạy web trên Vercel + khóa API (bên dưới).

## Bật Trợ lý AI và tin tức tự động (Vercel – miễn phí)
GitHub Pages chỉ chạy được trang tĩnh, nên Trợ lý AI và danh sách tin mới cần **Vercel** (có máy chủ nhỏ trong thư mục `api/`).
1. Đẩy thư mục `web-cong-giao` lên GitHub (vd. repo `catholic-hub`).
2. Vào **vercel.com** → đăng nhập bằng GitHub → **Add New → Project** → chọn repo → **Deploy** (không cần chỉnh gì).
3. Lấy khóa API tại **console.anthropic.com** → *API Keys* → *Create Key*.
   Khóa này tính phí theo lượng câu hỏi – nên đặt giới hạn chi tiêu trong trang quản lý.
4. Trên Vercel: **Project → Settings → Environment Variables** → thêm
   - `ANTHROPIC_API_KEY` = khóa vừa tạo
   - (tùy chọn) `CLAUDE_MODEL` = tên model muốn dùng (mặc định `claude-haiku-5-5`)
5. Vào tab **Deployments → Redeploy**. Mở web: khung chat hiện “✨ Trợ lý AI”.

⚠️ **Tuyệt đối không dán khóa API vào file trong repo** – chỉ đặt trong Environment Variables của Vercel.

Máy chủ có sẵn:
- `api/chat.js` – gửi câu hỏi tới Claude với hướng dẫn trả lời theo giáo huấn Công giáo (giới hạn 30 câu / 10 phút / người).
- `api/rss.js` – đọc nguồn tin RSS chính thức của Vatican News để hiện **tin mới nhất ngay trong app**
  (tiêu đề, ảnh, tóm tắt). Thêm nguồn khác vào danh sách `FEEDS` nếu trang đó có RSS.

## Về việc mở trang tin bên trong web
Các nút Vatican News / HĐGMVN / Kinh Phụng Vụ mở trang trong **khung đọc** của app. Một số trang chủ động chặn việc
hiển thị bên trong web khác (vì lý do bảo mật) – khi đó khung trống và bạn bấm **“Mở tab mới”**. Điều này do trang
nguồn quyết định, web của mình không thể (và không nên) vượt qua. Danh sách tin mới (qua RSS) thì luôn hiện trong app.
