# 🎰 LeoAiZone

> Premium Gaming App Discovery & Referral Platform

A modern, responsive web application for discovering, reviewing, and downloading gaming apps (Rummy, Slots, Casino, Yono Games). Built with **React + Vite + Tailwind CSS**.

---

## ⚡ Quick Start

```bash
npm install        # Install dependencies
npm run dev        # Start development server
npm run build      # Build for production
```

Open **http://localhost:5173** in your browser.

---

## 🚀 Deploy to Production

See **[README_DEPLOY.md](./README_DEPLOY.md)** for step-by-step guides for:
- Vercel (recommended)
- Netlify
- Your own server (Nginx / Apache)

---

## 🗄️ Database Setup (Supabase)

The app works out-of-the-box with demo data. To add real database persistence:

See **[README_SUPABASE.md](./README_SUPABASE.md)** for a beginner-friendly setup guide.

> No database needed for demo mode — the app runs perfectly with built-in mock data.

---

## 👑 Admin Panel

Click **"Admin"** in the header → Passcode: `admin123`

See **[README_ADMIN.md](./README_ADMIN.md)** for a complete guide to:
- Adding/editing apps
- Writing blog posts
- Managing comments
- Placing ads
- Editing site settings

---

## 📁 Project Structure

```
leoaizone/
├── src/
│   ├── components/     # Reusable UI (AppCard, SearchBar, AdBanner, etc.)
│   ├── context/        # Global state management (AppContext)
│   ├── lib/            # Database helpers (supabase.ts, db.ts)
│   ├── pages/          # Page components (Home, AppDetails, Blog, etc.)
│   └── App.tsx         # Main app with routing
├── public/             # Static assets (sitemap.xml, robots.txt)
├── README.md           # ← You are here
├── README_SUPABASE.md  # Database setup guide
├── README_DEPLOY.md    # Deployment guide
└── README_ADMIN.md     # Admin panel guide
```

---

## ✨ Features

- 🎮 **Gaming App Discovery** — Browse, search, and filter gaming apps
- 📱 **Compact Card UI** — Mobile-first horizontal cards with Download + Telegram buttons
- 🔍 **Smart Search** — Instant suggestions with trending keywords
- 📝 **SEO Blog** — Articles with Open Graph, JSON-LD, and internal linking
- 💬 **Comment Moderation** — Manual approval system to prevent spam
- 📢 **Ads Manager** — 7 ad positions with multiple ad types
- 🌐 **Multi-Category** — Apps can belong to multiple categories
- 🎨 **Premium Dark Green Theme** — Casino-style UI with glassmorphism
- 📊 **Analytics** — Search keywords and conversion tracking
- 🔄 **Supabase Ready** — Optional database with automatic fallback

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Database (optional) | Supabase |
| Deployment | Vercel / Netlify |

---

## 📄 Documentation

| File | What It Covers |
|------|---------------|
| [README_SUPABASE.md](./README_SUPABASE.md) | Database setup (7 min) |
| [README_DEPLOY.md](./README_DEPLOY.md) | Deploy to Vercel, Netlify, etc. |
| [README_ADMIN.md](./README_ADMIN.md) | Admin panel complete guide |

---

## 🎨 Color System

| Role | Color | Hex |
|------|-------|-----|
| Primary Green | 🟢 | `#22c55e` |
| Dark Green | 🟩 | `#003b2f` |
| Emerald | 🌿 | `#16a34a` |
| Gold Accent | 🟡 | `#ffd700` |
| Background | ⚫ | `#021b16` |
| Card Gradient | 🎴 | `#041d14 → #0a3d2b` |

---

## 🆘 Need Help?

- Check the documentation files above
- Search for similar issues
- Open a new issue on GitHub
