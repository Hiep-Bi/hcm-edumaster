# HCM-EduMaster — Nền tảng Học tập, Luyện thi & Chấm AI (Lớp 6–12 · TP.HCM)

Nền tảng học tập, luyện thi trực tuyến và chấm bài tự luận AI dành cho học sinh **Lớp 6 đến Lớp 12** tại TP.HCM — tuân thủ trọn vẹn cấu trúc đề thi **2026–2027** của Bộ GD&ĐT, Sở GD&ĐT TP.HCM và ĐHQG-HCM.

## Tính năng cốt lõi

- **Giao diện Aceternity UI & Mobile-First:** Tối giản chữ, trực quan cho học sinh, hỗ trợ **Light / Dark mode** và thanh điều hướng nổi dưới đáy trên điện thoại.
- **4 Preset Cấu Trúc Đề 2026–2027:**
  1. `PERIODIC_7991` — Kiểm tra định kỳ chuẩn Công văn 7991 (4 phần: 3đ MCQ + 2đ Đúng/Sai + 2đ Trả lời ngắn + 3đ Tự luận).
  2. `HCM_GRADE_10_2027` — Tuyển sinh 10 TP.HCM (Toán đủ 7 bài tự luận; Ngữ văn 100% ngữ liệu ngoài SGK ≤ 1.300 chữ).
  3. `THPT_2027` — Tốt nghiệp THPT GDPT 2018 (Chấm **lũy tiến Phần II Đúng/Sai**: `0.1 / 0.25 / 0.5 / 1.0đ`).
  4. `VACT_HCM` — ĐGNL ĐHQG-HCM (3 phần, mô phỏng chấm quy đổi **IRT thang 1.200 điểm**).
- **Module 1 (`/learn`):** Tóm tắt 3 phút (KaTeX + `mhchem`), **phát âm Danh pháp IUPAC** chuẩn tiếng Anh, so sánh **Cách thường (5 phút) vs Mẹo đỉnh cao (45 giây)** (*Ghép trục, Sơ đồ cây Bayes, Phổ IR/MS, Đồ thị khí lí tưởng 3 giây, Bóc vỏ hành Phả hệ, 7 mô hình Hình 9 TP.HCM, Khung NLXH P-A-S-R*), và kiểm tra nhanh tương tác.
- **Module 2 (`/exam`):** Phòng thi Split-screen (Desktop & Mobile), đồng hồ đếm ngược, gắn cờ, khóa chuyển tab, **Auto-Grader** chính xác + biểu đồ phân tích lỗ hổng (`Biết / Hiểu / Vận dụng`) + **5 bộ đề Seed Data chuẩn 2027**.
- **Module 3 (`/writing-lab` & `/api/grade-essay`):** Xưởng viết Văn đếm chữ real-time (200 / 600 chữ) + Tự luận Toán hỗ trợ **chụp ảnh bài giải viết tay**, chấm chuẩn Rubric Sở GD-ĐT TP.HCM bằng **Gemini API** (kèm bản nâng cấp Band 8.5–9.5).
- **Module 4 (`/admin`):** Import đề JSON/LaTeX hàng loạt & AI sinh đề tương đương đổi bối cảnh TP.HCM (Metro số 1, Cầu Ba Son, Hóa đơn nước SAWACO).
- **Database Schema:** Full PostgreSQL + RLS + Storage bucket cho ảnh viết tay tại `supabase/schema.sql`.

## Chạy cục bộ (Local Development)

```bash
npm install
cp .env.example .env.local
# (Tùy chọn) Thêm GEMINI_API_KEY & Supabase keys vào .env.local
npm run dev
```

Mở **http://127.0.0.1:3000/** trên trình duyệt.

## Tech Stack

- **Frontend:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion (Aceternity UI) · KaTeX (`mhchem`) · Recharts · Lucide Icons
- **Backend / AI / DB:** Next.js Route Handlers · Google Gemini API (Structured JSON + Multimodal Vision) · Supabase (PostgreSQL + Auth + Storage)
