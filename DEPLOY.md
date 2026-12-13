# Đưa Catholic Hub lên mạng cho mọi người dùng

Web đã được chuẩn bị sẵn: ảnh chia sẻ Facebook/Zalo, biểu tượng app, **cài được lên điện thoại như app**,
mở được khi mất mạng, trang *Giới thiệu* & *Quyền riêng tư*, cấu hình bảo mật cho Vercel.
Bạn chỉ cần làm các bước dưới đây (khoảng 20–30 phút).

---

## Bước 0 – Kiểm tra nội dung (rất nên làm)
- Nhờ một cha hoặc thầy giáo lý đọc lại: phần hỏi đáp (`chat-data.js`), hạnh các thánh (`data.js`, `data-vn.js`),
  lịch sử giáo phận. Sửa trực tiếp trong các file đó nếu cần.
- Bổn mạng Giáo phận Vinh đang để trống – bổ sung nếu bạn biết (`data-vn.js`, dòng `id: "vinh"`).

## Bước 1 – Đẩy code lên GitHub
1. Vào **github.com** → **New repository** → tên: `catholic-hub` → chọn **Public** → *không* tích “Add a README” → **Create**.
2. Mở thư mục `D:\WEBSITE_CA_NHAN\web-cong-giao`, bấm vào thanh địa chỉ, gõ `cmd`, Enter. Chạy lần lượt:
   ```bash
   git init
   git add .
   git commit -m "Catholic Hub - phien ban dau tien"
   git branch -M main
   git remote add origin https://github.com/dung25-code/catholic-hub.git
   git push -u origin main
   ```
   Lần đầu sẽ hiện cửa sổ đăng nhập GitHub → chọn *Sign in with your browser*.

## Bước 2 – Đưa lên mạng bằng Vercel (miễn phí)
1. Vào **vercel.com** → **Sign Up** → **Continue with GitHub**.
2. **Add New… → Project** → tìm `catholic-hub` → **Import**.
3. *Project Name*: `catholic-hub` · *Framework Preset*: **Other** · không cần đổi gì khác → **Deploy**.
4. Khoảng 1 phút sau, web có địa chỉ dạng **https://catholic-hub.vercel.app** 🎉

> Nếu Vercel cho địa chỉ khác (vì tên đã có người dùng), mở `index.html`, tìm `catholic-hub.vercel.app`
> (2 chỗ trong phần `og:url`, `og:image`) và thay bằng địa chỉ thật, rồi làm *Bước 5* để cập nhật.

## Bước 3 – (Tùy chọn) Bật Trợ lý AI
Không bật thì chatbot vẫn chạy với **bộ hỏi đáp có sẵn**, miễn phí.
1. Vào **console.anthropic.com** → đăng ký → *API Keys* → **Create Key** → sao chép khóa.
2. Trong trang quản lý của Anthropic, **nạp tiền và đặt giới hạn chi tiêu hằng tháng** (ví dụ mức nhỏ để thử).
   Mỗi câu hỏi tốn một khoản phí nhỏ; web đã giới hạn 30 câu / 10 phút / người để tránh lạm dụng.
3. Trên Vercel: **Project → Settings → Environment Variables** → *Key*: `ANTHROPIC_API_KEY`, *Value*: khóa vừa chép → **Save**.
4. **Deployments** → bấm **⋯** ở bản mới nhất → **Redeploy**.
5. Mở web → bấm 💬 → hỏi thử. Dòng dưới tên trợ lý đổi thành “✨ Trợ lý AI” là đã bật thành công.

⚠️ Không bao giờ dán khóa API vào bất kỳ file nào trong code hay gửi cho người khác.

## Bước 4 – Kiểm tra sau khi lên mạng
- [ ] Mở web trên **điện thoại** và máy tính, cuộn qua mọi mục.
- [ ] Mục **Tin tức**: danh sách “Tin mới nhất” của Vatican News hiện ra.
- [ ] **Bản đồ giáo xứ** hiện, bấm “Nhà thờ gần tôi” → cho phép vị trí.
- [ ] Chatbot trả lời được.
- [ ] Điện thoại Android/Chrome: thấy nút **“📲 Cài app lên máy”** ở chân trang.
      iPhone: Safari → nút Chia sẻ → **Thêm vào MH chính**.
- [ ] Dán link vào Facebook/Zalo xem ảnh xem trước. Nếu Facebook chưa hiện ảnh, vào
      *developers.facebook.com/tools/debug* → dán link → **Scrape Again**.

## Bước 5 – Cập nhật web về sau
Sửa file → trong cửa sổ lệnh ở thư mục `web-cong-giao`:
```bash
git add .
git commit -m "Cap nhat noi dung"
git push
```
Vercel tự cập nhật sau khoảng 1 phút.
Khi sửa nội dung, hãy **tăng số phiên bản** trong `sw.js` (vd. `catholic-hub-v1` → `catholic-hub-v2`)
để người đã cài app nhận được bản mới.

## (Tùy chọn) Cho Google tìm thấy web
Vào **search.google.com/search-console** → thêm địa chỉ web → làm theo hướng dẫn xác minh
(Vercel hỗ trợ thêm bản ghi DNS hoặc file xác minh) → *Yêu cầu lập chỉ mục*.

## (Tùy chọn) Tên miền riêng
Mua tên miền (vd. `catholichub.vn`) → Vercel: **Settings → Domains → Add** → làm theo hướng dẫn trỏ DNS.

## Nhận Góp ý · Báo lỗi (tùy chọn)

Nút **Góp ý · Báo lỗi** ở chân trang mở một bảng điền. Mỗi góp ý được tạo thành một **Issue** trong kho GitHub riêng tư của bạn.
Chưa cài đặt thì góp ý được gửi qua ứng dụng email của người dùng tới anhdung260405@gmail.com.

1. Tạo kho GitHub **Private** tên `catholic-hub-feedback`.
2. GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token:
   - Repository access: **Only select repositories** → chọn `catholic-hub-feedback`
   - Permissions → Repository permissions → **Issues: Read and write**
3. Vercel → dự án catholic-hub → Settings → Environment Variables, thêm:
   - `FEEDBACK_GITHUB_TOKEN` = token vừa tạo
   - `FEEDBACK_REPO` = `dung25-code/catholic-hub-feedback`
4. Deployments → Redeploy. Bật **Watch** cho kho góp ý để nhận email khi có góp ý mới.

## Thống kê truy cập (Vercel Web Analytics)

Vercel → dự án catholic-hub → tab **Analytics** → **Enable**. Sau lần triển khai kế tiếp, bạn xem được số lượt xem, trang được xem nhiều, quốc gia, thiết bị… (ẩn danh, không cookie).

## Lời Chúa hằng ngày

`api/readings.js` lấy tên ngày phụng vụ, số chương câu và câu chủ đề của các bài đọc từ trang *Lời Chúa hằng ngày* của Vatican News tiếng Việt. Toàn văn mở trực tiếp trên Vatican News. Không cần cấu hình gì thêm.
