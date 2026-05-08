# Construction-nguyen-minh-khang-website 🏗️

Website thiết kế & xây dựng **Nguyễn Minh Khang Architects** — được tái cấu trúc từ dự án gốc.

## ⚡ Quick Start (Chạy nhanh 5 phút)

```bash
# 1. Clone dự án
git clone https://github.com/[username]/Construction-nguyen-minh-khang-website.git
cd Construction-nguyen-minh-khang-website

# 2. Cài dependencies
npm install

# 3. Tạo file môi trường
cp .env.example .env.local
# → Mở .env.local và điền DATABASE_URL, NEXTAUTH_SECRET, GOOGLE_CLIENT_ID/SECRET, SUPABASE keys

# 4. Đồng bộ database schema
npx prisma db push

# 5. (Tùy chọn) Import dữ liệu mẫu
# Đặt backup_database.json vào thư mục backup/ trước
npm run db:seed

# 6. Chạy server
npm run dev
# → http://localhost:3000
# → http://localhost:3000/login (Admin)
```

---

## 🛠️ Tech Stack

| Công nghệ | Phiên bản | Vai trò |
|-----------|-----------|---------|
| Next.js | 16.0.8 | Framework (App Router + API Routes) |
| React | 19.2.1 | UI Library |
| TypeScript | 5.x | Ngôn ngữ |
| Tailwind CSS | 4.x | Styling |
| Prisma | 6.x | ORM — kết nối database |
| PostgreSQL | 16 | Database (qua Supabase) |
| NextAuth | 4.x | Authentication (Google OAuth) |
| Supabase | - | Database + File Storage |
| TinyMCE | 6.x | Rich Text Editor |

---

## 📁 Cấu trúc thư mục

```
Construction-nguyen-minh-khang-website/
├── app/
│   ├── layout.tsx          # Root layout + SEO
│   ├── page.tsx            # Trang chủ
│   ├── admin/              # Khu vực quản trị (protected)
│   │   ├── layout.tsx      # Sidebar navigation
│   │   ├── dashboard/      # Tổng quan thống kê
│   │   ├── projects/       # Quản lý dự án
│   │   ├── news/           # Quản lý tin tức
│   │   ├── hero-slides/    # Quản lý banner
│   │   ├── company-info/   # Thông tin công ty
│   │   └── ...
│   ├── api/                # REST API endpoints
│   │   ├── auth/           # NextAuth OAuth
│   │   ├── projects/       # CRUD dự án
│   │   ├── news/           # CRUD tin tức
│   │   ├── upload/         # Upload ảnh → Supabase
│   │   └── contact/        # Form liên hệ
│   ├── projects/           # Trang danh sách dự án
│   ├── news/               # Trang tin tức
│   ├── construction/       # Trang kiến trúc
│   ├── furniture/          # Trang nội thất
│   ├── introduction/       # Giới thiệu
│   ├── contact/            # Liên hệ
│   └── login/              # Đăng nhập admin
├── components/             # React components
├── contexts/               # React Context (global state)
├── hooks/                  # Custom hooks
├── lib/                    # Utilities & services
├── prisma/                 # Database schema
├── types/                  # TypeScript types
└── public/                 # Static assets
```

---

## 🔐 Thiết lập Authentication

### 1. Tạo Google OAuth App

1. Vào [console.cloud.google.com](https://console.cloud.google.com)
2. Tạo project mới → APIs & Services → Credentials
3. Create Credentials → OAuth 2.0 Client ID
4. Application type: **Web application**
5. Authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (development)
   - `https://your-domain.com/api/auth/callback/google` (production)
6. Copy Client ID và Client Secret → Dán vào `.env.local`

### 2. Thêm Gmail admin

Mở `lib/auth.ts` và thêm email của bạn:

```typescript
const ALLOWED_ADMIN_EMAILS = [
  'your-email@gmail.com', // ← Thêm vào đây
  // ...existing emails
];
```

---

## 🗄️ Thiết lập Database (Supabase)

1. Vào [supabase.com](https://supabase.com) → Tạo project
2. Settings → Database → Copy connection strings
3. Storage → Tạo bucket `images` (public)
4. Dán connection strings vào `.env.local`

```bash
# Tạo bảng trong database
npx prisma db push

# Xem database GUI
npx prisma studio
```

---

## 📜 Scripts

| Lệnh | Chức năng |
|------|-----------|
| `npm run dev` | Chạy development server (port 3000) |
| `npm run build` | Build production |
| `npm run start` | Chạy production server |
| `npx prisma studio` | Mở GUI quản lý database |
| `npx prisma db push` | Đồng bộ schema → database |
| `npm run db:seed` | Import dữ liệu từ backup |

---

## 🚀 Deploy lên Vercel

1. Push code lên GitHub
2. Vào [vercel.com](https://vercel.com) → Import project từ GitHub
3. Thêm Environment Variables (copy từ `.env.local`)
4. Cập nhật `NEXTAUTH_URL` thành domain Vercel
5. Cập nhật Google OAuth redirect URI thành domain Vercel

---

## 📊 Database Backup

File `backup/backup_database.json` chứa:
- **50 dự án** với đầy đủ thông tin
- **17 bài tin tức**
- **10 hero slides**
- **10 phong cách nội thất**
- **15 kiểu kiến trúc**
- **12 danh mục dự án**

Chạy `npm run db:seed` để import toàn bộ.

---

## 👥 Cộng tác viên

- **nguyen-phan-duc-minh** — Developer

---

*Được xây dựng với ❤️ bằng Next.js 16 + TypeScript + Prisma*
