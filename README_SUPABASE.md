# Supabase Setup For LeoAiZone

This guide is written for beginners. The website works without Supabase in **Demo Mode**, but connecting Supabase makes apps, blogs, comments, ads, and settings save permanently.

## What Is Already Built

The project now includes:

- `src/lib/supabase.ts` — one central Supabase client with env validation and connection testing
- `src/lib/db.ts` — reusable CRUD helpers like `fetchApps()`, `addApp()`, `updateApp()`, `deleteApp()`, `fetchCategories()`, `fetchBlogs()`
- `supabase/schema.sql` — one copy-paste SQL setup file
- `.env.example` — environment variable template
- Safe fallback mode — the site still works if Supabase is missing
- Status UI — shows `Connected to Supabase`, `Using Demo Mode`, or `Connection Failed`

## Step 1: Create A Supabase Project

1. Go to `https://supabase.com`.
2. Click **Start your project**.
3. Sign in with GitHub or email.
4. Click **New project**.
5. Fill in:
   - Project name: `leoaizone`
   - Database password: save this somewhere safe
   - Region: choose the region closest to your users
6. Click **Create new project**.
7. Wait until Supabase finishes creating the project.

Screenshot placeholder:

```text
[Screenshot: Supabase dashboard with New Project button]
```

## Step 2: Get Your API Keys

1. In Supabase, open your project.
2. Click **Project Settings** in the left sidebar.
3. Click **API**.
4. Copy:
   - **Project URL**
   - **anon public key**

Screenshot placeholder:

```text
[Screenshot: Project Settings > API showing Project URL and anon key]
```

## Step 3: Install Supabase Package

Run this command in your project folder:

```bash
npm install @supabase/supabase-js
```

## Step 4: Create `.env.local`

Create a file named `.env.local` in the project root, next to `package.json`.

Recommended for this Vite project:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

The code also supports Next-style names if you already have them:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

Important:

- Restart `npm run dev` after changing `.env.local`.
- Do not commit `.env.local` to GitHub.
- Use `.env.example` as the template.

## Step 5: Create Database Tables

1. In Supabase, click **SQL Editor**.
2. Click **New query**.
3. Open this file in your project:

```text
supabase/schema.sql
```

4. Copy the full SQL file.
5. Paste it into Supabase SQL Editor.
6. Click **Run**.

This creates:

- `apps`
- `categories`
- `blog_posts`
- `comments`
- `site_settings`
- `page_content`
- `search_keywords`
- `ad_slots`
- Storage buckets for app images, screenshots, blog images, and favicon/site assets
- RLS policies for SELECT, INSERT, UPDATE, DELETE

Screenshot placeholder:

```text
[Screenshot: SQL Editor with schema.sql pasted]
```

## Step 6: Verify Tables

1. Click **Table Editor** in Supabase.
2. Confirm you see tables like `apps`, `categories`, and `blog_posts`.
3. Open `categories` and confirm the default categories were inserted.

Screenshot placeholder:

```text
[Screenshot: Table Editor showing categories table]
```

## Step 7: Run Locally

```bash
npm run dev
```

Open the website. Look at the bottom-left status badge:

- `Connected to Supabase ✅` means setup is working.
- `Using Demo Mode ⚠️` means env variables are missing.
- `Connection Failed ❌` means env variables exist, but tables/RLS/API keys need fixing.

## Step 8: Test Saving Data

1. Open the site.
2. Go to **Admin**.
3. Enter passcode: `admin123`.
4. Add a new app.
5. Go to Supabase **Table Editor > apps**.
6. Confirm the new app row appears.
7. Return to the homepage and confirm the app appears instantly.

## Vercel Setup

1. Push your project to GitHub.
2. Import it into Vercel.
3. Go to **Project Settings > Environment Variables**.
4. Add:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

5. Click **Save**.
6. Click **Redeploy**.

Screenshot placeholder:

```text
[Screenshot: Vercel Environment Variables page]
```

## RLS Notes

The `supabase/schema.sql` file creates development-friendly policies so the admin panel works immediately.

For production with real auth, replace public write policies with authenticated-only policies.

Beginner-safe development policies:

- public SELECT for website pages
- public INSERT/UPDATE/DELETE for admin testing

Production recommendation:

- keep public SELECT
- restrict INSERT/UPDATE/DELETE to authenticated admins

## Common Errors And Fixes

### Error: Using Demo Mode

Cause: env variables are missing.

Fix:

- Create `.env.local`.
- Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- Restart the dev server.

### Error: Table does not exist

Cause: SQL setup was not run.

Fix:

- Run `supabase/schema.sql` in Supabase SQL Editor.

### Error: Permission denied / RLS

Cause: RLS policies are blocking writes.

Fix:

- Re-run the RLS section in `supabase/schema.sql`.

### Error: Invalid API key

Cause: wrong anon key.

Fix:

- Copy the **anon public key** from Supabase Project Settings > API.

### Error: Data saves but does not appear

Cause: schema mismatch or app missing required fields.

Fix:

- Use the latest `supabase/schema.sql`.
- Ensure `slug`, `name`, `logo`, and `download_url/referral_link` are filled.

## Developer Notes

Use these helper functions from `src/lib/db.ts`:

```ts
fetchApps();
addApp(app);
updateApp(id, updates);
deleteApp(id);
fetchCategories();
fetchBlogs();
```

All helpers return:

```ts
{
  data,
  error,
  fromSupabase
}
```

This means the UI can show helpful errors instead of failing silently.
