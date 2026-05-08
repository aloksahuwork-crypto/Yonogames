# 🚀 Deployment Guide — LeoAiZone

> Deploy your gaming app discovery platform to production in minutes.

---

## 🌐 Option 1: Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free at vercel.com)

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "LeoAiZone initial deploy"
   git remote add origin https://github.com/YOUR_USERNAME/leoaizone.git
   git push -u origin main
   ```

2. **Import on Vercel**
   - Go to https://vercel.com → "Add New Project"
   - Import your repository
   - Vercel auto-detects Vite settings

3. **Add Environment Variables** (if using Supabase)
   - Go to: Settings → Environment Variables
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

4. **Deploy** — Click "Deploy" (takes ~30 seconds)

5. **Custom Domain** (optional)
   - Settings → Domains → Add your domain
   - Update DNS as instructed by Vercel

### Auto-Deploy
Every `git push` to `main` automatically triggers a new deployment.

---

## 🟢 Option 2: Netlify

### Drag & Drop (Fastest)
1. Run `npm run build` locally
2. Go to https://app.netlify.com/drop
3. Drag your `dist/` folder onto the page

### Git Integration
1. Connect your GitHub repo to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

---

## 🖥️ Option 3: Your Own Server

### Using Nginx
1. Upload `dist/` folder to `/var/www/leoaizone/`
2. Create `/etc/nginx/sites-available/leoaizone`:
   ```nginx
   server {
       listen 80;
       server_name leoaizone.com;
       root /var/www/leoaizone/dist;
       index index.html;
       location / { try_files $uri $uri/ /index.html; }
       location ~* \.(js|css|png|jpg|svg|ico)$ { expires 1y; }
   }
   ```
3. Enable: `sudo ln -s /etc/nginx/sites-available/leoaizone /etc/nginx/sites-enabled/`
4. Reload: `sudo systemctl reload nginx`

### Using Apache
Create `.htaccess` in `dist/`:
```apache
RewriteEngine On
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

---

## ✅ Pre-Deploy Checklist

- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors: `npx tsc --noEmit`
- [ ] `.env.local` is NOT committed (check `.gitignore`)
- [ ] Admin passcode is changed from default
- [ ] Supabase env vars added (if using Supabase)
- [ ] Custom domain configured
- [ ] SSL/HTTPS is active

---

## 📊 Post-Deploy

1. **Submit to Google Search Console** — Add your domain, submit sitemap
2. **Monitor performance** — Check Core Web Vitals
3. **Test all pages** — Home, categories, app details, blog, admin

---

## 🔧 Common Issues

| Issue | Fix |
|-------|-----|
| Blank page after deploy | Check `base` in vite.config.ts is set to `/` |
| API calls failing | Check CORS settings in Supabase dashboard |
| Build fails | Ensure all dependencies are in `package.json` |
| 404 on page refresh | Configure SPA routing (see Nginx/Apache configs above) |
