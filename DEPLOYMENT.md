# 🚀 LeoAiZone — Deployment Guide

Complete guide to deploying LeoAiZone to production on Vercel, Netlify, or your own server.

---

## ▲ Deploy to Vercel (Recommended)

Vercel is free, fast, and provides automatic HTTPS.

### Step 1: Push Code to GitHub

If you haven't already, create a GitHub repository:

```bash
# Initialize git
git init

# Add all files
git add .

# Make first commit
git commit -m "Initial LeoAiZone deployment"

# Create repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/leoaizone.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to **https://vercel.com**
2. Click **"Sign Up"** (use GitHub for easy integration)
3. After signing up, click **"Add New Project"**
4. Click **"Import Git Repository"**
5. Select your `leoaizone` repository
6. Vercel auto-detects these settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### Step 3: Add Environment Variables (If Using Supabase)

If you connected Supabase, add these environment variables in Vercel:

1. In your project settings, go to **"Environment Variables"**
2. Add:
   - **Name**: `VITE_SUPABASE_URL`
   - **Value**: `https://your-project.supabase.co`
   - **Name**: `VITE_SUPABASE_ANON_KEY`
   - **Value**: `your-supabase-anon-key`

### Step 4: Deploy

Click **"Deploy"**. Vercel will:
1. Install dependencies
2. Build the project
3. Deploy to a live URL (e.g., `leoaizone.vercel.app`)

### Step 5: Custom Domain (Optional)

1. In Vercel → Your Project → **Settings** → **Domains**
2. Add your domain (e.g., `leoaizone.com`)
3. Update your DNS records:
   - **Type**: A
   - **Name**: @
   - **Value**: 76.76.21.21
   - **Type**: CNAME
   - **Name**: www
   - **Value**: cname.vercel-dns.com
4. Wait for DNS propagation (up to 24 hours, usually faster)
5. Vercel automatically issues an SSL certificate

### Step 6: Auto-Deployments

Every time you push to `main`, Vercel automatically redeploys:

```bash
# Make changes to your code
git add .
git commit -m "Added new app listing"
git push
# Vercel automatically rebuilds and deploys!
```

---

## 🟢 Deploy to Netlify

### Option A: Drag and Drop (Fastest)

1. Run `npm run build` locally
2. Go to **https://app.netlify.com/drop**
3. Drag the `dist/` folder onto the page
4. Your site is live!

### Option B: Connect to Git

1. Go to **https://netlify.com** and sign up
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub repository
4. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **"Deploy site"**

### Netlify Environment Variables

If using Supabase:
1. Go to Site Settings → **"Environment Variables"**
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

---

## 🖥️ Deploy to Your Own Server

### Prerequisites
- A web server (Apache, Nginx, or any hosting)
- Node.js 18+ on the server (for building) OR build locally

### Option A: Build Locally, Upload dist/

1. Run `npm run build` on your computer
2. Upload the `dist/` folder to your web server
3. Point your domain to the `dist/` folder

### Option B: Build on Server

1. Upload the entire project to your server
2. SSH into your server and run:
```bash
cd /path/to/leoaizone
npm install
npm run build
```
3. Configure your web server to serve from `dist/`

### Nginx Configuration

Create `/etc/nginx/sites-available/leoaizone`:

```nginx
server {
    listen 80;
    server_name leoaizone.com www.leoaizone.com;
    root /var/www/leoaizone/dist;
    index index.html;

    # Enable gzip
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA routing (all routes serve index.html)
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/leoaizone /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Apache Configuration

Create `.htaccess` in the `dist/` folder:

```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>

# Enable gzip
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>
```

---

## 📊 Performance Optimization

### Before Deployment Checklist

1. **Run build and check bundle size**:
```bash
npm run build
# Check dist/ folder size (should be under 1MB)
```

2. **Optimize images**:
- Use WebP format when possible
- Compress images with tools like TinyPNG
- Use CDN for images (Unsplash, Cloudinary)

3. **Enable caching**:
- Vercel/Netlify do this automatically
- For your own server, follow Nginx/Apache configs above

4. **Set up CDN** (for own server):
- Use Cloudflare (free plan works great)
- Point your domain to Cloudflare
- Cloudflare provides CDN, SSL, and DDoS protection

---

## 🔒 Security Considerations

### Admin Passcode

Change the default admin passcode `admin123` to something secure:

```typescript
// src/pages/AdminDashboard.tsx
if (passcode === 'YOUR_SECURE_PASSCODE_HERE') {
```

### Supabase RLS Policies

When using Supabase, enable Row Level Security:

```sql
-- Only allow public read on approved comments
CREATE POLICY "Public read approved" ON comments 
FOR SELECT USING (status = 'approved');

-- Only allow inserts (no public updates/deletes)
CREATE POLICY "Public insert" ON comments 
FOR INSERT WITH CHECK (true);
```

### Environment Variables

Never commit `.env.local` to Git. Add it to `.gitignore`:

```
.env.local
.env
```

---

## 📈 SEO Setup

### Google Search Console

1. Go to https://search.google.com/search-console
2. Add your property (your domain)
3. Verify ownership (DNS or HTML file method)
4. Submit your sitemap

### Create Sitemap

Create `public/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://leoaizone.com/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>
  <url><loc>https://leoaizone.com/about</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
  <url><loc>https://leoaizone.com/faq</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>
</urlset>
```

### Create robots.txt

Create `public/robots.txt`:

```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /redirect

Sitemap: https://leoaizone.com/sitemap.xml
```

---

## ✅ Post-Deployment Checklist

- [ ] Site loads at your domain
- [ ] All pages work (navigation)
- [ ] Admin portal accessible with passcode
- [ ] Images load correctly
- [ ] Search works
- [ ] App detail pages load
- [ ] Download redirect works
- [ ] Blog posts load
- [ ] Contact form submits
- [ ] Promo popup appears
- [ ] Mobile responsive (test on phone)
- [ ] Fast loading (under 3 seconds)
- [ ] SSL certificate active (https://)
- [ ] Google Analytics tracking
- [ ] Sitemap submitted to Google

---

**Your LeoAiZone is now live! 🎉**
