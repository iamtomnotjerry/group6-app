# Group 6 — Minimal Next.js app (CMP6210 D2)

Ứng dụng **tối giản** đủ yếu tố đề bài:

| Yếu tố | Thực hiện |
|--------|-----------|
| Client | Trình duyệt mở trang chủ |
| Server | `app/api/todos/route.ts` (GET/POST), `app/api/todos/[id]/route.ts` (PATCH/DELETE) |
| Database | MySQL qua Prisma — bảng `todo_item` |
| Static | `public/static/group6-banner.svg` (sau D2: copy lên S3 + CloudFront) |

## Cần có

- Node.js **18+**
- MySQL hoặc MariaDB (local hoặc RDS)

## Chạy local

1. Tạo database (ví dụ `group6_guestbook`).
2. Copy env:

   ```bash
   copy .env.example .env
   ```

   Sửa `DATABASE_URL` cho đúng user/password/host.

3. Cài dependency và tạo bảng:

   ```bash
   npm install
   npx prisma db push
   ```

   Lần đầu sau khi đổi từ guestbook sang todo, Prisma tạo bảng **`todo_item`**. Bảng cũ `guestbook_entry` (nếu có) có thể xóa trong phpMyAdmin cho gọn.

4. Dev server:

   ```bash
   npm run dev
   ```

   Mở [http://localhost:3000](http://localhost:3000).

## Build production (chuẩn bị EC2)

```bash
npm run build
npm start
```

Trên EC2 cần biến môi trường `DATABASE_URL` trỏ **RDS** (cùng VPC/security group đã cấu hình cho phép port 3306 từ SG của EC2). Dùng process manager (ví dụ `pm2`) hoặc `systemd` — ghi lại trong báo cáo + screenshot.

## Liên quan coursework

- **Báo cáo D2 (draft):** [`../docs/REPORT-D2-GROUP6.md`](../docs/REPORT-D2-GROUP6.md)
- Checklist & rubric: [`../docs/D2-CHECKLIST.md`](../docs/D2-CHECKLIST.md)
- Nhật ký ảnh báo cáo: [`../docs/REPORT-D2-EVIDENCE-LOG.md`](../docs/REPORT-D2-EVIDENCE-LOG.md)
- Cursor: [`../AGENTS.md`](../AGENTS.md)

## Lưu ý

- **Không** dùng Elastic Beanstalk (theo đề).
- Đặt tên mọi tài nguyên AWS mới có prefix **Group6**.
