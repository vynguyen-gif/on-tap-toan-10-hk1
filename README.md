# Ôn tập Cuối Học kì I – Toán 10 (Tương tác + Tài khoản Học sinh & Giáo viên)

Website luyện thi tương tác cho **4 đề ôn tập Cuối Học kì I môn Toán lớp 10** (88 câu hỏi + 45 hình vẽ SVG), có hệ thống **tài khoản & mật khẩu riêng tư cho từng học sinh** và **giao diện Giáo viên** quản lý lớp học.

## Hai giao diện tách biệt

- **Giao diện Học sinh**:
  - Đăng nhập bằng tài khoản & mật khẩu riêng do giáo viên cấp, bảo mật toàn bộ điểm số và lịch sử cá nhân.
  - Chọn luyện tập tự do hoặc thi thử 90 phút trên 4 đề (`Đề số 01` – `Đề số 04`), trộn đáp án A/B/C/D, ôn lại câu sai, tự chấm Tự luận Phần IV theo barem.
- **Giao diện Giáo viên**:
  - **Tài khoản học sinh**: Cấp từng tài khoản hoặc **tạo hàng loạt cả lớp** (xuất CSV danh sách tài khoản + mật khẩu), đặt lại mật khẩu, khóa/mở khóa tài khoản.
  - **Kết quả & Thống kê lớp**: Lọc theo lớp/đề, xem điểm TB, thống kê câu hay sai nhất, mở chi tiết bài làm của từng học sinh và chấm lại điểm Phần IV.
  - **Xem đề & Giảng dạy**: Trình chiếu 4 đề kèm hình vẽ SVG (`Hình giải`) và đáp án chi tiết ngay trên lớp.

## Cấu trúc kỹ thuật

- **Frontend**: React 19 + TypeScript + Tailwind CSS v4 + KaTeX (`src/`).
- **Backend API**: Vercel Functions (`api/auth.ts`, `api/attempts.ts`, `api/drafts.ts`, `api/teacher.ts`) dùng chung logic từ `server/` + **Neon Postgres** (`@neondatabase/serverless`), băm mật khẩu bằng `scrypt` và phiên đăng nhập qua cookie `HttpOnly` ký HMAC-SHA256 (`AUTH_SECRET`).
- **Phát triển cục bộ**: `npm install && npm run dev` (middleware trong `server/viteApiPlugin.ts` tự dùng lưu trữ cục bộ `.vercel/local-dev-db.json` khi không có `DATABASE_URL`).
