# Hướng Dẫn Demo Thực Tế Triển Khai Ứng Dụng Lên Vercel (Trên Lớp)

Thư mục `demo-vercel-app` này là một ứng dụng web nhỏ (**HUTECH Cloud Lab**) gồm:
- **Frontend tĩnh**: `index.html`, `styles.css`, `app.js` (chạy trên Global Edge CDN của Vercel).
- **Backend Serverless API**: `api/status.js` (tự động trở thành endpoint `https://<ten-app>.vercel.app/api/status`, trả về Region Edge thực tế như `sin1` Singapore, phiên bản Node.js, nhánh Git và độ trễ tính bằng ms).
- **Không cần `npm install` nặng nề**: Thời gian build & deploy lên Vercel chỉ khoảng **10–15 giây**, rất an toàn khi demo trực tiếp bằng mạng phòng học!

---

## Chuẩn bị trước buổi thuyết trình (ở nhà — mất 5 phút)

1. Tạo tài khoản miễn phí tại [https://github.com](https://github.com) và [https://vercel.com](https://vercel.com) (chọn **Continue with GitHub**).
2. File `index.html` đã được điền sẵn thông tin **Nhóm 7** cùng đầy đủ 6 thành viên (Lê Minh Đạt, Phan Quốc Minh, Lê Hoàng Huy, Cao Minh Tiến, Nguyễn Minh Tiến, Đoàn Tuấn Minh).
3. Tạo một repository mới trên GitHub (ví dụ: `hutech-vercel-demo`) và đẩy toàn bộ nội dung trong thư mục `demo-vercel-app` lên đó:
   ```bash
   cd "f:\bai tap lap trinh\CongCu_MoiTruongPhatTrienPhanMem\demo-vercel-app"
   git init
   git add .
   git commit -m "init: HUTECH Cloud Lab demo v1.0"
   git branch -M main
   git remote add origin https://github.com/<username>/hutech-vercel-demo.git
   git push -u origin main
   ```

---

## Cách 1: Deploy qua GitHub + Vercel Web Dashboard (Khuyên dùng khi thuyết trình!)

> Cách này trực quan nhất để cả lớp và giảng viên thấy rõ mô hình **Zero-Config PaaS** và **Git CI/CD**.

1. Đăng nhập [https://vercel.com/dashboard](https://vercel.com/dashboard) → Nhấn **Add New... → Project**.
2. Chọn repository `hutech-vercel-demo` → Nhấn **Import**.
3. Chỉ cho cả lớp thấy: Vercel tự nhận diện dự án mà **không cần cấu hình server, Nginx hay Docker** → Nhấn **Deploy**.
4. Chờ ~10–15 giây → Hiện màn hình chúc mừng kèm **URL Production có sẵn HTTPS** (`https://hutech-vercel-demo.vercel.app`).
5. Mở link web trực tiếp và nhấn nút **"⚡ Kiểm tra Serverless API (`/api/status`)"**:
   - Chỉ cho thầy và cả lớp thấy **Region (`sin1` Singapore)**, **Độ trễ (ms)**, **Node.js Runtime** và **Branch `main`** — chứng minh Vercel chạy cả Frontend CDN lẫn Serverless Backend!

### Màn "ghi điểm tuyệt đối" — Chứng minh Auto CI/CD trực tiếp (45 giây)
1. Mở nhanh VS Code (hoặc chỉnh trực tiếp trên web GitHub.com) sửa file `index.html`:
   - Đổi `Phiên bản Demo v1.0` → `Phiên bản Demo v2.0 — Live tại lớp HUTECH!`
2. Chạy lệnh (hoặc nhấn *Commit changes* trên GitHub):
   ```bash
   git add index.html
   git commit -m "demo: cap nhat phien ban v2.0 tren lop"
   git push
   ```
3. Mở lại tab **Vercel Dashboard → Deployments**: Cả lớp sẽ thấy Vercel **tự động phát hiện commit và bắt đầu Building** ngay lập tức.
4. Sau ~15 giây báo **Ready**, nhấn `F5` trên trang web → giao diện đã đổi sang **v2.0** mà không hề thao tác deploy thủ công!

---

## Cách 2: Deploy siêu nhanh qua Terminal (Vercel CLI)

Nếu muốn trình diễn phong cách lập trình viên chuyên nghiệp bằng dòng lệnh:
```bash
cd "f:\bai tap lap trinh\CongCu_MoiTruongPhatTrienPhanMem\demo-vercel-app"
npx vercel login
npx vercel          # Tạo link Preview Deployment để kiểm thử
npx vercel --prod   # Phát hành chính thức lên Production
```

---

## Chạy thử trên máy cá nhân trước khi lên lớp (tùy chọn)
- Để chạy đầy đủ cả Serverless API `/api/status` tại máy:
  ```bash
  npx vercel dev
  ```
- Hoặc mở nhanh bản giao diện tĩnh (không cần mạng):
  ```bash
  python -m http.server 3000
  ```
  Sau đó mở trình duyệt vào `http://localhost:3000`.

---

## Mẹo dự phòng sự cố (Checklist 1 phút trước khi lên bảng)
- [ ] Đã deploy sẵn 1 bản chạy ổn định ở nhà để lấy link dự phòng (dán link vào Slide 16 trước khi thuyết trình).
- [ ] Đã đăng nhập sẵn tài khoản GitHub & Vercel trên trình duyệt (tránh mất thời gian nhập OTP 2FA trên lớp).
- [ ] Zoom trình duyệt lên `125%` để các bạn ngồi cuối lớp nhìn rõ chữ và thông số Region/API.
- [ ] Có thể chiếu QR Code link `.vercel.app` để các bạn trong lớp mở bằng điện thoại và bấm chơi phần **Trắc nghiệm IaaS/PaaS/SaaS** ngay trên trang demo!
