import { friendlySupabaseError, getSupabaseClient } from './supabase';
import type { AdSlot, AppItem, BlogPost, Category, CommentItem, PageContent, SearchKeyword, SiteSettings } from '../context/AppContext';

export interface DbResult<T> {
  data: T;
  error: string | null;
  fromSupabase: boolean;
}

function demoResult<T>(data: T, error: string | null = null): DbResult<T> {
  return { data, error, fromSupabase: false };
}

async function runQuery<T>(label: string, query: () => Promise<T>, fallback: T): Promise<DbResult<T>> {
  const client = getSupabaseClient();
  if (!client) {
    console.warn(`⚠️ ${label}: Supabase is not configured. Using demo data.`);
    return demoResult(fallback);
  }

  try {
    const data = await query();
    return { data, error: null, fromSupabase: true };
  } catch (error: any) {
    const message = friendlySupabaseError(error);
    console.error(`❌ ${label}: ${message}`, error);
    return { data: fallback, error: message, fromSupabase: false };
  }
}

// APPS
export async function fetchApps(fallback: AppItem[] = []): Promise<DbResult<AppItem[]>> {
  const client = getSupabaseClient();
  return runQuery(
    'fetchApps',
    async () => {
      const { data, error } = await client!.from('apps').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return (data || []).map(mapAppFromDb);
    },
    fallback,
  );
}

export async function addApp(app: Omit<AppItem, 'id' | 'clicks' | 'downloads'>): Promise<DbResult<AppItem | null>> {
  const client = getSupabaseClient();
  return runQuery(
    'addApp',
    async () => {
      const { data, error } = await client!.from('apps').insert([mapAppToDb(app)]).select('*').single();
      if (error) throw error;
      return data ? mapAppFromDb(data) : null;
    },
    null,
  );
}

export async function updateApp(id: string, updates: Partial<AppItem>): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'updateApp',
    async () => {
      const { error } = await client!.from('apps').update(mapAppPatchToDb(updates)).eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

export async function deleteApp(id: string): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'deleteApp',
    async () => {
      const { error } = await client!.from('apps').delete().eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

export async function incrementAppClicks(slug: string, currentClicks: number): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'incrementAppClicks',
    async () => {
      const { error } = await client!.from('apps').update({ clicks: currentClicks + 1 }).eq('slug', slug);
      if (error) throw error;
      return true;
    },
    false,
  );
}

export async function incrementAppDownloads(slug: string, currentDownloads: number): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'incrementAppDownloads',
    async () => {
      const { error } = await client!.from('apps').update({ downloads: currentDownloads + 1 }).eq('slug', slug);
      if (error) throw error;
      return true;
    },
    false,
  );
}

// CATEGORIES
export async function fetchCategories(fallback: Category[] = []): Promise<DbResult<Category[]>> {
  const client = getSupabaseClient();
  return runQuery(
    'fetchCategories',
    async () => {
      const { data, error } = await client!.from('categories').select('*').order('name');
      if (error) throw error;
      return (data || []).map(mapCategoryFromDb);
    },
    fallback,
  );
}

export async function addCategory(category: Omit<Category, 'id'>): Promise<DbResult<Category | null>> {
  const client = getSupabaseClient();
  return runQuery(
    'addCategory',
    async () => {
      const { data, error } = await client!.from('categories').insert([mapCategoryToDb(category)]).select('*').single();
      if (error) throw error;
      return data ? mapCategoryFromDb(data) : null;
    },
    null,
  );
}

export async function updateCategory(id: string, updates: Partial<Category>): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'updateCategory',
    async () => {
      const { error } = await client!.from('categories').update(mapCategoryPatchToDb(updates)).eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

export async function deleteCategory(id: string): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'deleteCategory',
    async () => {
      const { error } = await client!.from('categories').delete().eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

// BLOGS
export async function fetchBlogs(fallback: BlogPost[] = []): Promise<DbResult<BlogPost[]>> {
  const client = getSupabaseClient();
  return runQuery(
    'fetchBlogs',
    async () => {
      const { data, error } = await client!.from('blog_posts').select('*').order('date', { ascending: false });
      if (error) throw error;
      return (data || []).map(mapBlogFromDb);
    },
    fallback,
  );
}

export async function addBlog(post: Omit<BlogPost, 'id' | 'views' | 'date'>): Promise<DbResult<BlogPost | null>> {
  const client = getSupabaseClient();
  return runQuery(
    'addBlog',
    async () => {
      const { data, error } = await client!.from('blog_posts').insert([mapBlogToDb(post)]).select('*').single();
      if (error) throw error;
      return data ? mapBlogFromDb(data) : null;
    },
    null,
  );
}

export async function updateBlog(id: string, updates: Partial<BlogPost>): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'updateBlog',
    async () => {
      const { error } = await client!.from('blog_posts').update(mapBlogPatchToDb(updates)).eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

export async function deleteBlog(id: string): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'deleteBlog',
    async () => {
      const { error } = await client!.from('blog_posts').delete().eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

// COMMENTS
export async function fetchComments(fallback: CommentItem[] = []): Promise<DbResult<CommentItem[]>> {
  const client = getSupabaseClient();
  return runQuery(
    'fetchComments',
    async () => {
      const { data, error } = await client!.from('comments').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return (data || []).map(mapCommentFromDb);
    },
    fallback,
  );
}

export async function addComment(comment: Omit<CommentItem, 'id' | 'date' | 'status'>): Promise<DbResult<CommentItem | null>> {
  const client = getSupabaseClient();
  return runQuery(
    'addComment',
    async () => {
      const { data, error } = await client!.from('comments').insert([mapCommentToDb(comment)]).select('*').single();
      if (error) throw error;
      return data ? mapCommentFromDb(data) : null;
    },
    null,
  );
}

export async function approveComment(id: string): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'approveComment',
    async () => {
      const { error } = await client!.from('comments').update({ status: 'approved' }).eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

export async function deleteComment(id: string): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'deleteComment',
    async () => {
      const { error } = await client!.from('comments').delete().eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

// SETTINGS/PAGES/ADS/SEARCH
export async function fetchSettings(fallback: SiteSettings): Promise<DbResult<SiteSettings>> {
  const client = getSupabaseClient();
  return runQuery(
    'fetchSettings',
    async () => {
      const { data, error } = await client!.from('site_settings').select('*').limit(1).maybeSingle();
      if (error) throw error;
      return data ? mapSettingsFromDb(data, fallback) : fallback;
    },
    fallback,
  );
}

export async function updateSettings(updates: Partial<SiteSettings>): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'updateSettings',
    async () => {
      const patch = mapSettingsPatchToDb(updates);
      const { data: existing, error: readError } = await client!.from('site_settings').select('id').limit(1).maybeSingle();
      if (readError) throw readError;
      const result = existing?.id
        ? await client!.from('site_settings').update(patch).eq('id', existing.id)
        : await client!.from('site_settings').insert([patch]);
      if (result.error) throw result.error;
      return true;
    },
    false,
  );
}

export async function fetchPageContent(fallback: PageContent): Promise<DbResult<PageContent>> {
  const client = getSupabaseClient();
  return runQuery(
    'fetchPageContent',
    async () => {
      const { data, error } = await client!.from('page_content').select('*').limit(1).maybeSingle();
      if (error) throw error;
      return data ? mapPageFromDb(data, fallback) : fallback;
    },
    fallback,
  );
}

export async function updatePageContent(updates: Partial<PageContent>): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'updatePageContent',
    async () => {
      const patch = mapPagePatchToDb(updates);
      const { data: existing, error: readError } = await client!.from('page_content').select('id').limit(1).maybeSingle();
      if (readError) throw readError;
      const result = existing?.id
        ? await client!.from('page_content').update(patch).eq('id', existing.id)
        : await client!.from('page_content').insert([patch]);
      if (result.error) throw result.error;
      return true;
    },
    false,
  );
}

export async function fetchAds(fallback: AdSlot[] = []): Promise<DbResult<AdSlot[]>> {
  const client = getSupabaseClient();
  return runQuery(
    'fetchAds',
    async () => {
      const { data, error } = await client!.from('ad_slots').select('*').order('created_at', { ascending: true });
      if (error) throw error;
      return (data || []).map(mapAdFromDb);
    },
    fallback,
  );
}

export async function addAd(slot: Omit<AdSlot, 'id'>): Promise<DbResult<AdSlot | null>> {
  const client = getSupabaseClient();
  return runQuery(
    'addAd',
    async () => {
      const { data, error } = await client!.from('ad_slots').insert([mapAdToDb(slot)]).select('*').single();
      if (error) throw error;
      return data ? mapAdFromDb(data) : null;
    },
    null,
  );
}

export async function updateAd(id: string, updates: Partial<AdSlot>): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'updateAd',
    async () => {
      const { error } = await client!.from('ad_slots').update(mapAdPatchToDb(updates)).eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

export async function deleteAd(id: string): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'deleteAd',
    async () => {
      const { error } = await client!.from('ad_slots').delete().eq('id', id);
      if (error) throw error;
      return true;
    },
    false,
  );
}

export async function fetchSearchKeywords(fallback: SearchKeyword[] = []): Promise<DbResult<SearchKeyword[]>> {
  const client = getSupabaseClient();
  return runQuery(
    'fetchSearchKeywords',
    async () => {
      const { data, error } = await client!.from('search_keywords').select('keyword,count').order('count', { ascending: false });
      if (error) throw error;
      return data || [];
    },
    fallback,
  );
}

export async function upsertSearchKeyword(keyword: string, currentCount = 0): Promise<DbResult<boolean>> {
  const client = getSupabaseClient();
  return runQuery(
    'upsertSearchKeyword',
    async () => {
      const { error } = await client!.from('search_keywords').upsert({ keyword, count: currentCount + 1 }, { onConflict: 'keyword' });
      if (error) throw error;
      return true;
    },
    false,
  );
}

// MAPPERS
function mapAppFromDb(row: any): AppItem {
  const categories = Array.isArray(row.categories)
    ? row.categories
    : row.category
      ? [row.category]
      : [];
  return {
    id: row.id,
    name: row.name || '',
    slug: row.slug || '',
    logo: row.logo || '',
    screenshots: row.screenshots || [],
    description: row.description || '',
    shortDescription: row.short_description || row.description || '',
    features: row.features || [],
    pros: row.pros || [],
    cons: row.cons || [],
    categories,
    tags: row.tags || [],
    keywords: row.keywords || [],
    rating: Number(row.rating) || 0,
    ratingBreakdown: row.rating_breakdown || { features: 0, performance: 0, pricing: 0, support: 0 },
    referralLink: row.referral_link || row.download_url || row.website_url || '',
    telegramText: row.telegram_text || '',
    showInLatestPopup: Boolean(row.show_in_latest_popup),
    isFeatured: Boolean(row.is_featured ?? row.featured),
    isTrending: Boolean(row.is_trending),
    isMostRated: Boolean(row.is_most_rated),
    seoTitle: row.seo_title || row.name || '',
    seoDescription: row.seo_description || row.short_description || '',
    indexStatus: row.index_status || 'index',
    clicks: Number(row.clicks) || 0,
    downloads: Number(row.downloads) || 0,
  };
}

function mapAppToDb(app: Partial<AppItem>) {
  return {
    name: app.name,
    slug: app.slug,
    logo: app.logo,
    screenshots: app.screenshots,
    description: app.description,
    short_description: app.shortDescription,
    category: app.categories?.[0] || '',
    categories: app.categories,
    download_url: app.referralLink,
    website_url: app.referralLink,
    referral_link: app.referralLink,
    features: app.features,
    pros: app.pros,
    cons: app.cons,
    tags: app.tags,
    keywords: app.keywords,
    rating: app.rating,
    rating_breakdown: app.ratingBreakdown,
    telegram_text: app.telegramText,
    show_in_latest_popup: app.showInLatestPopup,
    featured: app.isFeatured,
    is_featured: app.isFeatured,
    is_trending: app.isTrending,
    is_most_rated: app.isMostRated,
    seo_title: app.seoTitle,
    seo_description: app.seoDescription,
    index_status: app.indexStatus,
  };
}

function mapAppPatchToDb(app: Partial<AppItem>) {
  const db = mapAppToDb(app);
  return Object.fromEntries(Object.entries(db).filter(([, value]) => value !== undefined));
}

function mapCategoryFromDb(row: any): Category {
  return { id: row.id, name: row.name || '', slug: row.slug || '', description: row.description || '', iconName: row.icon_name || row.iconName || 'Star' };
}

function mapCategoryToDb(category: Partial<Category>) {
  return { name: category.name, slug: category.slug, description: category.description, icon_name: category.iconName };
}

function mapCategoryPatchToDb(category: Partial<Category>) {
  return Object.fromEntries(Object.entries(mapCategoryToDb(category)).filter(([, value]) => value !== undefined));
}

function mapBlogFromDb(row: any): BlogPost {
  return {
    id: row.id,
    title: row.title || '',
    slug: row.slug || '',
    content: row.content || '',
    excerpt: row.excerpt || '',
    featuredImage: row.featured_image || row.featuredImage || '',
    appSlug: row.app_slug || row.appSlug || '',
    type: row.type || 'review',
    category: row.category || '',
    views: Number(row.views) || 0,
    author: row.author || '',
    date: row.date || new Date().toISOString().split('T')[0],
    readTime: row.read_time || row.readTime || '5 min',
    seoTitle: row.seo_title || row.seoTitle || row.title || '',
    seoDescription: row.seo_description || row.seoDescription || row.excerpt || '',
    published: row.published !== false,
  };
}

function mapBlogToDb(post: Partial<BlogPost>) {
  return {
    title: post.title,
    slug: post.slug,
    content: post.content,
    excerpt: post.excerpt,
    featured_image: post.featuredImage,
    app_slug: post.appSlug,
    type: post.type,
    category: post.category,
    author: post.author,
    read_time: post.readTime,
    seo_title: post.seoTitle,
    seo_description: post.seoDescription,
    published: post.published,
  };
}

function mapBlogPatchToDb(post: Partial<BlogPost>) {
  return Object.fromEntries(Object.entries(mapBlogToDb(post)).filter(([, value]) => value !== undefined));
}

function mapCommentFromDb(row: any): CommentItem {
  return { id: row.id, appSlug: row.app_slug || row.appSlug, author: row.author, rating: row.rating, text: row.text, date: row.date, status: row.status };
}

function mapCommentToDb(comment: Omit<CommentItem, 'id' | 'date' | 'status'>) {
  return { app_slug: comment.appSlug, author: comment.author, rating: comment.rating, text: comment.text, status: 'pending', date: new Date().toISOString().split('T')[0] };
}

function mapSettingsFromDb(row: any, fallback: SiteSettings): SiteSettings {
  return {
    ...fallback,
    telegramLink: row.telegram_link ?? fallback.telegramLink,
    contactEmail: row.contact_email ?? fallback.contactEmail,
    logoText: row.logo_text ?? fallback.logoText,
    footerText: row.footer_text ?? fallback.footerText,
    promoEnabled: row.promo_enabled ?? fallback.promoEnabled,
    promoAppId: row.promo_app_id ?? fallback.promoAppId,
    promoCustomText: row.promo_custom_text ?? fallback.promoCustomText,
    promoTiming: row.promo_timing ?? fallback.promoTiming,
    faviconUrl: row.favicon_url ?? fallback.faviconUrl,
    heroTitle: row.hero_title ?? fallback.heroTitle,
    heroSubtitle: row.hero_subtitle ?? fallback.heroSubtitle,
    siteUrl: row.site_url ?? fallback.siteUrl,
    googleAnalyticsId: row.google_analytics_id ?? fallback.googleAnalyticsId,
  };
}

function mapSettingsPatchToDb(settings: Partial<SiteSettings>) {
  return {
    telegram_link: settings.telegramLink,
    contact_email: settings.contactEmail,
    logo_text: settings.logoText,
    footer_text: settings.footerText,
    promo_enabled: settings.promoEnabled,
    promo_app_id: settings.promoAppId,
    promo_custom_text: settings.promoCustomText,
    promo_timing: settings.promoTiming,
    favicon_url: settings.faviconUrl,
    hero_title: settings.heroTitle,
    hero_subtitle: settings.heroSubtitle,
    site_url: settings.siteUrl,
    google_analytics_id: settings.googleAnalyticsId,
  };
}

function mapPageFromDb(row: any, fallback: PageContent): PageContent {
  return {
    aboutUs: row.about_us ?? fallback.aboutUs,
    privacyPolicy: row.privacy_policy ?? fallback.privacyPolicy,
    disclaimer: row.disclaimer ?? fallback.disclaimer,
    termsAndConditions: row.terms_and_conditions ?? fallback.termsAndConditions,
    faqList: row.faq_list ?? fallback.faqList,
  };
}

function mapPagePatchToDb(page: Partial<PageContent>) {
  return {
    about_us: page.aboutUs,
    privacy_policy: page.privacyPolicy,
    disclaimer: page.disclaimer,
    terms_and_conditions: page.termsAndConditions,
    faq_list: page.faqList,
  };
}

function mapAdFromDb(row: any): AdSlot {
  return { id: row.id, name: row.name, position: row.position, type: row.type, content: row.content, linkUrl: row.link_url, enabled: row.enabled, width: row.width, height: row.height };
}

function mapAdToDb(slot: Partial<AdSlot>) {
  return { name: slot.name, position: slot.position, type: slot.type, content: slot.content, link_url: slot.linkUrl, enabled: slot.enabled, width: slot.width, height: slot.height };
}

function mapAdPatchToDb(slot: Partial<AdSlot>) {
  return Object.fromEntries(Object.entries(mapAdToDb(slot)).filter(([, value]) => value !== undefined));
}