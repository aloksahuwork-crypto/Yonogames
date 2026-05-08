# ⚡ LeoAiZone Quick Start

> Get your gaming app platform running in **under 2 minutes**.

---

## 1️⃣ Install & Run

```bash
npm install       # Takes ~30 seconds
npm run dev       # Takes ~2 seconds
```

Open: **http://localhost:5173**

✅ **Done!** Your app is running with demo data.

---

## 2️⃣ Admin Access

1. Click **"Admin"** in the header
2. Enter passcode: `admin123`
3. Start adding apps, blogs, categories

> 🔐 Change the passcode in `src/pages/AdminDashboard.tsx`

---

## 3️⃣ Add Your First App

1. Admin → **Apps** → **Add App**
2. Enter name, logo URL, description
3. Select categories
4. Set referral link
5. Click **Publish App**

---

## 4️⃣ Go Live

```bash
npm run build     # Creates dist/ folder
```

Deploy `dist/` to:
- **Vercel**: `vercel` (one command)
- **Netlify**: Drag & drop dist/
- **GitHub Pages**: Push and auto-deploy

📖 Full guide: **[README_DEPLOY.md](./README_DEPLOY.md)**

---

## 📚 More Guides

| What | Where |
|------|-------|
| Database setup | [README_SUPABASE.md](./README_SUPABASE.md) |
| Deployment | [README_DEPLOY.md](./README_DEPLOY.md) |
| Admin panel | [README_ADMIN.md](./README_ADMIN.md) |
| Full docs | [README.md](./README.md) |
