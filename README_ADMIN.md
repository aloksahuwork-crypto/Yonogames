# 👑 Admin Panel Guide — LeoAiZone

> Complete guide to managing your LeoAiZone platform.

---

## 🔐 Accessing the Admin Panel

1. Go to your website
2. Click **"Admin"** in the header
3. Enter passcode: `admin123` *(change this in the code!)*

### Change Passcode
Open `src/pages/AdminDashboard.tsx` and find:
```typescript
if (passcode === 'admin123') {
```
Change `'admin123'` to your own secure passcode.

---

## 📊 Dashboard Overview

The dashboard shows:
- **Total Apps** — Number of games listed
- **Blog Posts** — Articles published
- **Downloads** — Total download clicks
- **Conversion Rate** — % of clicks that led to downloads

---

## 🎮 Managing Apps

### Add a New App
1. Click **"Apps"** in the admin sidebar
2. Click **"Add App"**
3. Fill in the form:
   - **Name**: App name (e.g., "Yono Rummy Pro")
   - **Slug**: URL-friendly name (auto-generated)
   - **Logo URL**: Direct link to app icon image
   - **Screenshots**: Comma-separated URLs
   - **Description**: Full review text
   - **Short Description**: 1-line summary
   - **Features**: Comma-separated list
   - **Pros / Cons**: Comma-separated lists
   - **Categories**: Select from checkboxes (multi-select)
   - **Rating**: 1.0 – 5.0
   - **Referral Link**: Your affiliate/download URL
   - **Telegram Text**: Custom Telegram CTA text
   - **Toggles**: Featured, Trending, Most Rated, Popup Eligible
4. Click **"Publish App"**

### Edit an App
1. Find the app in the list
2. Click the ✏️ **Edit** button
3. Modify fields and click **"Save Changes"**

### Delete an App
1. Find the app in the list
2. Click the 🗑️ **Delete** button
3. Confirm deletion

---

## 📝 Managing Blog Posts

### Create a Blog Post
1. Click **"Blogs"** in the sidebar
2. Click **"New Post"**
3. Fill in:
   - **Title**: Post title
   - **Type**: Review, Comparison, Tutorial, Alternatives, Tips
   - **Content**: Markdown text (use `###` for headings)
   - **Featured Image**: URL to cover image
   - **SEO Title / Description**: For search engines
   - **Published**: Toggle to make live
4. Click **"Publish"**

### Markdown Tips
```
### This is a heading

Normal paragraph text.

- Bullet point
- Another bullet point

[Link text](https://example.com)
```

---

## 🏷️ Managing Categories

### Add Category
1. Click **"Categories"**
2. Click **"Add Category"**
3. Enter: Name, Slug, Description, Icon name
4. Available icons: Star, Spade, Cherry, RotateCw, Crown, Dices, Gift, Gamepad2, Trophy

### Delete Category
⚠️ Apps assigned to this category will still exist but won't appear in that category listing.

---

## 💬 Managing Comments

All user-submitted reviews start as **pending**.

1. Click **"Comments"**
2. Review each comment
3. **Approve** → Shows on the app page
4. **Delete** → Removes permanently

---

## 📢 Managing Ads

### Add an Ad
1. Click **"Ads Manager"**
2. Click **"Add Ad Slot"**
3. Configure:
   - **Name**: Internal label (e.g., "Homepage Banner")
   - **Position**: Where the ad appears
   - **Type**: AdSense, Banner, Native, Custom HTML
   - **Content**: Ad code or image URL
   - **Link URL**: For banner ads
4. Toggle **enabled** to show the ad

### Ad Positions
| Position | Where It Appears |
|----------|------------------|
| Homepage Top | Below hero section |
| Between Apps | Between app cards in grid |
| Sidebar | Right sidebar on detail pages |
| App Detail | Between hero and content |
| Blog | Inside blog post |
| Sticky Mobile | Fixed bottom banner (mobile) |

---

## ⚙️ Site Settings

- **Telegram URL**: Your Telegram channel link
- **Contact Email**: Support email address
- **Logo Text**: Brand name in header
- **Hero Title**: Homepage main heading
- **Hero Subtitle**: Homepage subtitle text
- **Favicon URL**: Tab icon (PNG recommended)
- **Footer Text**: Bottom copyright text
- **Popup Settings**: Enable/disable promo popup

---

## 📄 Page Editor

Edit the content of static pages:
- **About Us**
- **Privacy Policy**
- **Disclaimer**
- **Terms & Conditions**

Changes save immediately and appear on the live site.

---

## 📈 Analytics

View:
- **Search Keywords**: What users are searching for
- **Conversion Stats**: Click-to-download ratio per app

---

## 🛡️ Security Tips

1. **Change the admin passcode** immediately
2. **Don't share** your passcode publicly
3. **Review comments** before approving
4. **Monitor analytics** for unusual activity
5. **Back up your data** regularly (export from Supabase)
