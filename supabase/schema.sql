-- ============================================================
-- LeoAiZone Supabase Setup
-- Copy this full file into Supabase Dashboard > SQL Editor > Run
-- ============================================================

create extension if not exists pgcrypto;

-- Apps: includes the exact requested columns plus compatibility columns
create table if not exists public.apps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  logo text default '',
  screenshots text[] default '{}',
  description text default '',
  short_description text default '',
  category text default '',
  download_url text default '',
  website_url text default '',
  featured boolean default false,
  rating numeric(2,1) default 4.0,
  created_at timestamp with time zone default now(),

  -- LeoAiZone extended fields
  categories text[] default '{}',
  features text[] default '{}',
  pros text[] default '{}',
  cons text[] default '{}',
  tags text[] default '{}',
  keywords text[] default '{}',
  rating_breakdown jsonb default '{"features":4,"performance":4,"pricing":4,"support":4}'::jsonb,
  referral_link text default '',
  telegram_text text default '',
  show_in_latest_popup boolean default false,
  is_featured boolean default false,
  is_trending boolean default false,
  is_most_rated boolean default false,
  seo_title text default '',
  seo_description text default '',
  index_status text default 'index',
  clicks integer default 0,
  downloads integer default 0
);

create index if not exists apps_slug_idx on public.apps (slug);
create index if not exists apps_category_idx on public.apps (category);
create index if not exists apps_featured_idx on public.apps (featured);
create index if not exists apps_created_at_idx on public.apps (created_at desc);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text default '',
  icon_name text default 'Star',
  created_at timestamp with time zone default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  content text default '',
  excerpt text default '',
  featured_image text default '',
  app_slug text default '',
  type text default 'review',
  category text default '',
  views integer default 0,
  author text default '',
  date date default current_date,
  read_time text default '5 min',
  seo_title text default '',
  seo_description text default '',
  published boolean default true,
  created_at timestamp with time zone default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  app_slug text not null,
  author text not null,
  rating integer default 5,
  text text not null,
  date date default current_date,
  status text default 'pending',
  created_at timestamp with time zone default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  telegram_link text default '',
  contact_email text default '',
  logo_text text default 'LEOAIZONE',
  footer_text text default '',
  promo_enabled boolean default true,
  promo_app_id text default '',
  promo_custom_text text default '',
  promo_timing integer default 5,
  favicon_url text default '',
  hero_title text default 'Download Trending Rummy Apps',
  hero_subtitle text default 'Discover trusted Rummy apps with smooth gameplay, instant withdrawals, and rewarding contests.',
  site_url text default 'https://leoaizone.com',
  google_analytics_id text default '',
  updated_at timestamp with time zone default now()
);

create table if not exists public.page_content (
  id uuid primary key default gen_random_uuid(),
  about_us text default '',
  privacy_policy text default '',
  disclaimer text default '',
  terms_and_conditions text default '',
  faq_list jsonb default '[]'::jsonb,
  updated_at timestamp with time zone default now()
);

create table if not exists public.search_keywords (
  id uuid primary key default gen_random_uuid(),
  keyword text unique not null,
  count integer default 0,
  updated_at timestamp with time zone default now()
);

create table if not exists public.ad_slots (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  position text not null,
  type text default 'custom-html',
  content text default '',
  link_url text default '',
  enabled boolean default false,
  width text default '',
  height text default '',
  created_at timestamp with time zone default now()
);

-- Storage buckets (public by default for easy setup)
insert into storage.buckets (id, name, public)
values
  ('app-images', 'app-images', true),
  ('app-screenshots', 'app-screenshots', true),
  ('blog-images', 'blog-images', true),
  ('site-assets', 'site-assets', true)
on conflict (id) do nothing;

-- RLS
alter table public.apps enable row level security;
alter table public.categories enable row level security;
alter table public.blog_posts enable row level security;
alter table public.comments enable row level security;
alter table public.site_settings enable row level security;
alter table public.page_content enable row level security;
alter table public.search_keywords enable row level security;
alter table public.ad_slots enable row level security;

-- Development friendly public policies. Tighten these later if you add auth.
drop policy if exists "apps read" on public.apps;
drop policy if exists "apps insert" on public.apps;
drop policy if exists "apps update" on public.apps;
drop policy if exists "apps delete" on public.apps;
create policy "apps read" on public.apps for select using (true);
create policy "apps insert" on public.apps for insert with check (true);
create policy "apps update" on public.apps for update using (true) with check (true);
create policy "apps delete" on public.apps for delete using (true);

drop policy if exists "categories all" on public.categories;
create policy "categories all" on public.categories for all using (true) with check (true);

drop policy if exists "blogs all" on public.blog_posts;
create policy "blogs all" on public.blog_posts for all using (true) with check (true);

drop policy if exists "comments all" on public.comments;
create policy "comments all" on public.comments for all using (true) with check (true);

drop policy if exists "settings all" on public.site_settings;
create policy "settings all" on public.site_settings for all using (true) with check (true);

drop policy if exists "pages all" on public.page_content;
create policy "pages all" on public.page_content for all using (true) with check (true);

drop policy if exists "search all" on public.search_keywords;
create policy "search all" on public.search_keywords for all using (true) with check (true);

drop policy if exists "ads all" on public.ad_slots;
create policy "ads all" on public.ad_slots for all using (true) with check (true);

-- Seed categories
insert into public.categories (name, slug, description, icon_name)
values
  ('Rummy Games', 'rummy-games', 'Play exciting rummy games with real opponents.', 'Spade'),
  ('Slots Games', 'slots-games', 'Spin and win with premium slots.', 'Cherry'),
  ('Spin Games', 'spin-games', 'Spin wheels and win prizes.', 'RotateCw'),
  ('VIP Games', 'vip-games', 'Exclusive VIP gaming apps.', 'Crown'),
  ('777 Games', '777-games', 'Classic 777 jackpot games.', 'Dices'),
  ('Bonus Apps', 'bonus-apps', 'Signup bonuses and rewards.', 'Gift'),
  ('Arcade Games', 'arcade-games', 'Fast arcade gaming apps.', 'Gamepad2'),
  ('Betting Apps', 'betting-apps', 'Sports and prediction apps.', 'Trophy'),
  ('Yono Games', 'yono-games', 'Yono gaming apps.', 'Star')
on conflict (slug) do nothing;

-- Seed settings row
insert into public.site_settings (logo_text, telegram_link, contact_email)
select 'LEOAIZONE', 'https://t.me/GamingZoneOfficial', 'support@leoaizone.com'
where not exists (select 1 from public.site_settings);
