# 🚀 LeoAiZone — Quick Setup Guide

This guide walks you through setting up, running, and customizing the LeoAiZone platform from scratch.

---

## 📦 Step 1: Prerequisites

Make sure you have these installed on your computer:

| Software | Version | Download Link |
|----------|---------|---------------|
| Node.js  | 18+     | https://nodejs.org |
| npm      | 9+      | Comes with Node.js |
| Git      | Any     | https://git-scm.com |
| Code Editor | Any  | https://code.visualstudio.com |

### Verify Installation

Open your terminal/command prompt and run:

```bash
node --version    # Should show v18.x.x or higher
npm --version     # Should show 9.x.x or higher
git --version     # Should show git version 2.x.x
```

---

## 📂 Step 2: Get the Project

### Option A: From ZIP File
1. Download the ZIP file
2. Extract it to a folder on your computer
3. Open the folder in your code editor (VS Code recommended)

### Option B: From Git Repository
```bash
git clone https://github.com/your-username/leoaizone.git
cd leoaizone
code .    # Opens in VS Code
```

---

## 📥 Step 3: Install Dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

This will install:
- **React 19** — UI framework
- **Vite 7** — Build tool
- **Tailwind CSS 4** — Utility-first CSS framework
- **Lucide React** — Beautiful icon library
- **TypeScript** — Type safety

Wait for it to finish (usually 30-60 seconds).

---

## ▶️ Step 4: Start Development Server

```bash
npm run dev
```

You should see:

```
  VITE v7.x.x  ready in 500ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

Open **http://localhost:5173** in your browser. You should see the LeoAiZone homepage with a clean green SaaS design.

---

## 🎨 Step 5: Customize Your Site

### 5.1 Change the Site Name

**Option A: Via Admin Panel**
1. Click "Admin Portal" in the header
2. Enter passcode: `admin123`
3. Go to "Site Settings"
4. Change "Brand Logo Text" to your name
5. Click save — it updates immediately

**Option B: Via Code**
Open `src/context/AppContext.tsx` and find:
```typescript
logoText: 'LEOAIZONE',
```
Change `'LEOAIZONE'` to your brand name.

### 5.2 Change the Telegram Link

In Admin Panel → Site Settings → Telegram URL:
```
https://t.me/YourChannel
```

### 5.3 Change the Contact Email

In Admin Panel → Site Settings → Support Email:
```
your@email.com
```

### 5.4 Add Your Own Apps

1. Admin Portal → App Management → Add New
2. Fill in all the fields:
   - Name, slug, logo URL, screenshots
   - Description, features, pros, cons
   - Category, tags, keywords
   - Rating, referral link
   - Toggles (featured, trending, etc.)
3. Click "Publish Resource"

### 5.5 Change Categories

1. Admin Portal → Categories Hub
2. Edit existing categories or add new ones
3. Each category has:
   - Name (displayed on the site)
   - Slug (URL-friendly identifier)
   - Description
   - Icon (Lucide icon name)

### 5.6 Edit Footer

Admin Portal → Site Settings → change "Footer Copyright Text"

---

## 🏗️ Step 6: Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized production files:
- Minified JavaScript
- Inlined CSS
- Compressed assets

To preview the production build locally:
```bash
npm run preview
```

---

## 🌐 Step 7: Deploy Online

### Option A: Vercel (Recommended — Free)

1. Go to https://vercel.com and sign up
2. Click "Add New Project"
3. Import your GitHub repository (push code first)
4. Vercel auto-detects Vite settings
5. Click "Deploy"
6. Your site is live in ~30 seconds!

**Push code to GitHub:**
```bash
git init
git add .
git commit -m "My LeoAiZone site"
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

### Option B: Netlify

1. Go to https://netlify.com and sign up
2. Drag and drop your `dist/` folder onto Netlify
3. Done!

### Option C: Your Own Server

1. Run `npm run build`
2. Upload the `dist/` folder to your web server
3. Point your domain to the `dist/` folder

---

## 🔐 Step 8: Change Admin Passcode

**In AdminDashboard.tsx**, find:
```typescript
if (passcode === 'admin123') {
```

Change `'admin123'` to your secure passcode:
```typescript
if (passcode === 'YourSecurePasscode2026!') {
```

---

## 💾 Step 9: Data Persistence

### Current State (Demo Mode)
Data is stored in React Context (in-memory). It resets when you refresh the page. This is perfect for:
- Prototyping and demos
- Testing features
- Learning the codebase

### Production Mode (Supabase)
For real data persistence, connect to Supabase (see README.md → "How to Setup Supabase").

---

## 🎯 Step 10: Common Customizations

### Change Hero Text

In `src/pages/Home.tsx`, find:
```typescript
<h1>Unleash Premium <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">AI & Creator</span> Apps</h1>
```

Change the text to match your brand.

### Change Hero Background

In `src/pages/Home.tsx`, find the hero section:
```typescript
<section className="... bg-gradient-to-b from-green-50/80 via-white to-white">
```

Change `from-green-50` to any color you prefer.

### Add Google Analytics

In `index.html`, add before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

Replace `GA_MEASUREMENT_ID` with your actual Google Analytics ID (e.g., `G-XXXXXXXXXX`).

### Change Fonts

In `index.html`, find the Google Fonts link and change it:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

Then update the font family in the `<style>` block.

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Homepage loads with green theme
- [ ] Navigation links work (Latest, Trending, Top Rated, Blog, Request)
- [ ] Search bar shows instant suggestions
- [ ] App cards are clickable and go to detail pages
- [ ] Download button shows the redirect page
- [ ] Categories are clickable
- [ ] Admin Portal opens with passcode `admin123`
- [ ] Can add/edit/delete apps in admin
- [ ] Can approve/delete comments in admin
- [ ] Promo popup appears at the bottom after delay
- [ ] Blog posts load correctly
- [ ] All static pages work (About, Contact, Privacy, FAQ, Terms, Request)
- [ ] Footer links work
- [ ] Newsletter form submits

---

## 🆘 Need Help?

Check the full README.md for detailed guides on every feature, or contact support:

- **Email**: support@leoaizone.com
- **Telegram**: https://t.me/LeoAiZoneOfficial

---

**Happy building! 🎉**
