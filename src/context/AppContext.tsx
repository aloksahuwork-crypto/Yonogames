import React, { createContext, useContext, useEffect, useState } from 'react';
import { testSupabaseConnection, type SupabaseDiagnostics } from '../lib/supabase';
import * as db from '../lib/db';

export interface AppItem {
  id: string; name: string; slug: string; logo: string; screenshots: string[];
  description: string; shortDescription: string; features: string[]; pros: string[]; cons: string[];
  categories: string[];
  tags: string[]; keywords: string[]; rating: number;
  ratingBreakdown: { features: number; performance: number; pricing: number; support: number; };
  referralLink: string; telegramText: string; showInLatestPopup: boolean;
  isFeatured: boolean; isTrending: boolean; isMostRated: boolean;
  seoTitle: string; seoDescription: string; indexStatus: 'index' | 'noindex';
  clicks: number; downloads: number;
}

export interface BlogPost {
  id: string; title: string; slug: string; content: string; excerpt: string;
  featuredImage: string; appSlug: string;
  type: 'review' | 'comparison' | 'tutorial' | 'alternatives' | 'tips';
  category: string; views: number; author: string; date: string; readTime: string;
  seoTitle: string; seoDescription: string; published: boolean;
}

export interface Category { id: string; name: string; slug: string; description: string; iconName: string; }
export interface CommentItem { id: string; appSlug: string; author: string; rating: number; text: string; date: string; status: 'approved' | 'pending'; }
export interface SiteSettings {
  telegramLink: string; contactEmail: string; logoText: string; footerText: string;
  promoEnabled: boolean; promoAppId: string; promoCustomText: string; promoTiming: number;
  faviconUrl: string; heroTitle: string; heroSubtitle: string;
  siteUrl: string; googleAnalyticsId: string;
}
export interface PageContent { aboutUs: string; privacyPolicy: string; disclaimer: string; termsAndConditions: string; faqList: { question: string; answer: string }[]; }
export interface SearchKeyword { keyword: string; count: number; }
export interface NavItem { label: string; view: string; params?: Record<string, any>; active: boolean; }

export interface ToastMessage { id: string; type: 'success' | 'error' | 'warning' | 'info'; message: string; }

export interface AdSlot {
  id: string; name: string; position: 'homepage-top' | 'between-apps' | 'sidebar' | 'app-detail' | 'blog' | 'footer' | 'sticky-mobile';
  type: 'adsense' | 'banner' | 'native' | 'custom-html';
  content: string; // AdSense code, image URL, or custom HTML
  linkUrl?: string; // For banner ads
  enabled: boolean;
  width?: string; height?: string;
}

interface AppContextType {
  currentView: string; viewParams: Record<string, any>;
  navigateTo: (view: string, params?: Record<string, any>) => void;
  supabaseStatus: SupabaseDiagnostics;
  isLoadingData: boolean;
  dbError: string | null;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  testConnection: () => Promise<void>;
  apps: AppItem[]; blogPosts: BlogPost[]; categories: Category[];
  comments: CommentItem[];
  siteSettings: SiteSettings; pageContent: PageContent; searchKeywords: SearchKeyword[];
  navItems: NavItem[]; adSlots: AdSlot[];
  addApp: (app: Omit<AppItem, 'id' | 'clicks' | 'downloads'>) => void;
  editApp: (id: string, updatedApp: Partial<AppItem>) => void;
  deleteApp: (id: string) => void;
  incrementAppClicks: (slug: string) => void;
  incrementAppDownloads: (slug: string) => void;
  addBlogPost: (post: Omit<BlogPost, 'id' | 'views' | 'date'>) => void;
  editBlogPost: (id: string, updatedPost: Partial<BlogPost>) => void;
  deleteBlogPost: (id: string) => void;
  incrementBlogViews: (slug: string) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  editCategory: (id: string, updatedCategory: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addComment: (comment: Omit<CommentItem, 'id' | 'date' | 'status'>) => void;
  approveComment: (id: string) => void;
  deleteComment: (id: string) => void;
  updateSiteSettings: (settings: Partial<SiteSettings>) => void;
  updatePageContent: (content: Partial<PageContent>) => void;
  trackSearchKeyword: (keyword: string) => void;
  getAppsByCategory: (categorySlug: string) => AppItem[];
  getRelatedApps: (appId: string, limit?: number) => AppItem[];
  getRelatedPosts: (postSlug: string, limit?: number) => BlogPost[];
  getLatestApps: (limit?: number) => AppItem[];
  getTrendingApps: (limit?: number) => AppItem[];
  // Ads management
  addAdSlot: (slot: Omit<AdSlot, 'id'>) => void;
  editAdSlot: (id: string, slot: Partial<AdSlot>) => void;
  deleteAdSlot: (id: string) => void;
  getAdByPosition: (position: string) => AdSlot | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParams, setViewParams] = useState<Record<string, any>>({});
  const [supabaseStatus, setSupabaseStatus] = useState<SupabaseDiagnostics>({
    state: 'checking',
    message: 'Checking Supabase connection...',
    urlPresent: false,
    keyPresent: false,
    urlSource: 'missing',
    keySource: 'missing',
  });
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = (type: ToastMessage['type'], message: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((prev) => [...prev, { id, type, message }].slice(-4));
    window.setTimeout(() => setToasts((prev) => prev.filter((toast) => toast.id !== id)), 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const [categories, setCategories] = useState<Category[]>([
    { id: 'cat-1', name: 'Rummy Games', slug: 'rummy-games', description: 'Play exciting rummy games with real opponents and win big rewards.', iconName: 'Spade' },
    { id: 'cat-2', name: 'Slots Games', slug: 'slots-games', description: 'Spin and win with premium slot machine games and jackpots.', iconName: 'Cherry' },
    { id: 'cat-3', name: 'Spin Games', slug: 'spin-games', description: 'Spin wheels, win prizes, and enjoy thrilling spin-to-win games.', iconName: 'RotateCw' },
    { id: 'cat-4', name: 'VIP Games', slug: 'vip-games', description: 'Exclusive VIP gaming experiences with premium rewards.', iconName: 'Crown' },
    { id: 'cat-5', name: '777 Games', slug: '777-games', description: 'Classic 777 slot games with lucky number combinations.', iconName: 'Dices' },
    { id: 'cat-6', name: 'Bonus Apps', slug: 'bonus-apps', description: 'Apps offering signup bonuses, referral rewards, and daily gifts.', iconName: 'Gift' },
    { id: 'cat-7', name: 'Arcade Games', slug: 'arcade-games', description: 'Fast-paced arcade games with exciting challenges and rewards.', iconName: 'Gamepad2' },
    { id: 'cat-8', name: 'Betting Apps', slug: 'betting-apps', description: 'Sports betting and prediction apps with instant withdrawals.', iconName: 'Trophy' },
    { id: 'cat-9', name: 'Yono Games', slug: 'yono-games', description: 'The complete Yono gaming platform with all game types.', iconName: 'Star' }
  ]);

  const [apps, setApps] = useState<AppItem[]>([
    {
      id: 'app-1', name: 'Yono Rummy Pro', slug: 'yono-rummy-pro',
      logo: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=300&q=80',
      screenshots: ['https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=800&q=80'],
      description: 'Yono Rummy Pro is the ultimate rummy gaming experience with smooth gameplay, instant withdrawals, and exciting tournaments. Play against real players worldwide and win big rewards daily. Features include multiple rummy variants, daily bonuses, referral rewards, and 24/7 customer support. The app uses advanced security protocols to ensure fair play and secure transactions.',
      shortDescription: 'Premium rummy gaming platform with instant withdrawals and exciting tournaments.',
      features: ['Multiple Rummy Variants','Instant Withdrawal Processing','Daily Login Bonuses','Refer & Earn Rewards','24/7 Live Customer Support','Secure Payment Gateway'],
      pros: ['Smooth and lag-free gameplay','Fast withdrawal processing','Generous welcome bonuses','Active player community'],
      cons: ['Requires stable internet connection','Some features may need KYC verification'],
      categories: ['rummy-games', 'vip-games', 'yono-games'],
      tags: ['Rummy', 'Cards', 'Real Money', 'Tournaments'],
      keywords: ['yono rummy', 'rummy pro', 'online rummy', 'real rummy', 'cash rummy'],
      rating: 4.8, ratingBreakdown: { features: 4.9, performance: 4.8, pricing: 4.7, support: 4.8 },
      referralLink: 'https://yonorummy.com/?ref=leoaizone', telegramText: 'Join our Telegram for daily bonus codes and exclusive tournament alerts!',
      showInLatestPopup: true, isFeatured: true, isTrending: true, isMostRated: true,
      seoTitle: 'Yono Rummy Pro - Download APK & Get ₹500 Bonus | LeoAiZone',
      seoDescription: 'Download Yono Rummy Pro APK and get instant ₹500 signup bonus. Play rummy with real players and win daily rewards.',
      indexStatus: 'index', clicks: 5420, downloads: 3280
    },
    {
      id: 'app-2', name: 'Spin Master 777', slug: 'spin-master-777',
      logo: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=300&q=80',
      screenshots: ['https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=800&q=80'],
      description: 'Spin Master 777 brings the classic 777 slot experience to your phone. Spin the reels, hit jackpots, and enjoy beautiful graphics with smooth animations. Daily free spins, welcome bonuses, and exciting VIP programs await you.',
      shortDescription: 'Classic 777 slot game with massive jackpots and daily free spins.',
      features: ['Classic 777 Slot Machines','Daily Free Spins','Progressive Jackpots','VIP Rewards Program','Beautiful HD Graphics','Auto-Spin Feature'],
      pros: ['Beautiful slot machine graphics','Generous free spin rewards','Smooth animations','No ads during gameplay'],
      cons: ['Requires internet connection','VIP features require deposits'],
      categories: ['slots-games', '777-games', 'spin-games'],
      tags: ['Slots', '777', 'Jackpot', 'Free Spins'],
      keywords: ['spin master', '777 slots', 'slot machine', 'jackpot', 'free spins'],
      rating: 4.6, ratingBreakdown: { features: 4.7, performance: 4.6, pricing: 4.5, support: 4.5 },
      referralLink: 'https://spinmaster777.com/?ref=leoaizone', telegramText: 'Get daily spin codes and jackpot alerts on our Telegram channel!',
      showInLatestPopup: true, isFeatured: true, isTrending: true, isMostRated: true,
      seoTitle: 'Spin Master 777 APK - Free Spins & Jackpots | LeoAiZone',
      seoDescription: 'Download Spin Master 777 APK for free spins and massive jackpots. Best 777 slot game with daily rewards.',
      indexStatus: 'index', clicks: 4150, downloads: 2890
    },
    {
      id: 'app-3', name: 'VIP Casino Club', slug: 'vip-casino-club',
      logo: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=300&q=80',
      screenshots: ['https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80'],
      description: 'VIP Casino Club offers an exclusive gaming experience with premium casino games including Teen Patti, Andar Bahar, Dragon Tiger, and more.',
      shortDescription: 'Premium casino platform with exclusive VIP benefits and multiple game types.',
      features: ['Teen Patti & Andar Bahar','Dragon Tiger & Baccarat','Exclusive VIP Tournaments','Higher Withdrawal Limits','Personal VIP Manager','Premium Game Selection'],
      pros: ['Exclusive VIP benefits','Multiple premium games','Personal VIP support','Higher betting limits'],
      cons: ['Requires VIP membership for full features','Higher minimum deposits'],
      categories: ['vip-games', 'bonus-apps', 'arcade-games'],
      tags: ['Casino', 'VIP', 'Teen Patti', 'Premium'],
      keywords: ['vip casino', 'casino club', 'teen patti vip', 'premium casino'],
      rating: 4.7, ratingBreakdown: { features: 4.8, performance: 4.7, pricing: 4.5, support: 4.8 },
      referralLink: 'https://vipcasinoclub.com/?ref=leoaizone', telegramText: 'Join VIP Telegram group for exclusive promotions!',
      showInLatestPopup: false, isFeatured: true, isTrending: false, isMostRated: true,
      seoTitle: 'VIP Casino Club - Premium Gaming with Exclusive Benefits | LeoAiZone',
      seoDescription: 'Join VIP Casino Club for exclusive casino games, premium VIP benefits, and higher rewards.',
      indexStatus: 'index', clicks: 3200, downloads: 2150
    },
    {
      id: 'app-4', name: 'Yono Arcade King', slug: 'yono-arcade-king',
      logo: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=300&q=80',
      screenshots: ['https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80'],
      description: 'Yono Arcade King brings fast-paced arcade gaming to your fingertips. Play mini-games, compete in challenges, and climb leaderboards.',
      shortDescription: 'Fast-paced arcade games with leaderboard competitions and real rewards.',
      features: ['Multiple Arcade Mini-Games','Daily Challenges','Global Leaderboards','Achievement System','Real Reward Tournaments','Social Gaming Features'],
      pros: ['Variety of game types','Quick game sessions','Competitive leaderboards','Daily earning opportunities'],
      cons: ['Some games have ads','Rewards require minimum threshold'],
      categories: ['arcade-games', 'yono-games', 'bonus-apps'],
      tags: ['Arcade', 'Mini Games', 'Challenges', 'Leaderboard'],
      keywords: ['yono arcade', 'arcade king', 'mini games', 'yono games'],
      rating: 4.5, ratingBreakdown: { features: 4.6, performance: 4.4, pricing: 4.5, support: 4.4 },
      referralLink: 'https://yonoarcadeking.com/?ref=leoaizone', telegramText: 'Get daily challenge codes and leaderboard updates on Telegram!',
      showInLatestPopup: false, isFeatured: false, isTrending: true, isMostRated: false,
      seoTitle: 'Yono Arcade King APK - Arcade Games & Rewards | LeoAiZone',
      seoDescription: 'Download Yono Arcade King APK for fast-paced arcade games with real rewards and leaderboard competitions.',
      indexStatus: 'index', clicks: 2850, downloads: 1920
    },
    {
      id: 'app-5', name: 'Spin Fortune Wheel', slug: 'spin-fortune-wheel',
      logo: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=300&q=80',
      screenshots: ['https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80'],
      description: 'Spin Fortune Wheel is the ultimate spin-to-win game. Spin the wheel, collect prizes, and unlock new game modes.',
      shortDescription: 'Exciting spin-to-win game with daily bonuses and lucky draws.',
      features: ['Spin-to-Win Gameplay','Daily Bonus Spins','Lucky Draw Events','Seasonal Special Events','Prize Collection System','Multiplayer Spin Battles'],
      pros: ['Simple and addictive gameplay','Generous daily bonuses','Beautiful wheel animations','Regular seasonal events'],
      cons: ['Limited free spins per day','Premium features require purchases'],
      categories: ['spin-games', '777-games', 'bonus-apps'],
      tags: ['Spin', 'Wheel', 'Lucky', 'Prizes'],
      keywords: ['spin fortune', 'spin wheel', 'lucky spin', 'spin to win'],
      rating: 4.4, ratingBreakdown: { features: 4.5, performance: 4.3, pricing: 4.4, support: 4.3 },
      referralLink: 'https://spinfortune.com/?ref=leoaizone', telegramText: 'Get extra spin codes daily on our Telegram channel!',
      showInLatestPopup: false, isFeatured: false, isTrending: true, isMostRated: false,
      seoTitle: 'Spin Fortune Wheel APK - Spin & Win Prizes | LeoAiZone',
      seoDescription: 'Download Spin Fortune Wheel APK for exciting spin-to-win gameplay with daily bonuses and lucky draws.',
      indexStatus: 'index', clicks: 2100, downloads: 1450
    },
    {
      id: 'app-6', name: 'Bonus Rummy Elite', slug: 'bonus-rummy-elite',
      logo: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=300&q=80',
      screenshots: ['https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=800&q=80'],
      description: 'Bonus Rummy Elite combines classic rummy gameplay with generous bonus rewards.',
      shortDescription: 'Rummy game with maximum bonuses, referral rewards, and instant withdrawals.',
      features: ['Maximum Signup Bonus','Daily Login Rewards','Refer & Earn Program','Instant Withdrawals','Tournament Mode','Practice Tables'],
      pros: ['Highest signup bonuses','Fastest withdrawal processing','Active referral program','Practice mode available'],
      cons: ['KYC required for withdrawals','Some tournaments have entry fees'],
      categories: ['rummy-games', 'bonus-apps'],
      tags: ['Rummy', 'Bonus', 'Referral', 'Instant Withdrawal'],
      keywords: ['bonus rummy', 'rummy elite', 'rummy bonus', 'cash rummy'],
      rating: 4.6, ratingBreakdown: { features: 4.7, performance: 4.5, pricing: 4.6, support: 4.5 },
      referralLink: 'https://bonusrummy.com/?ref=leoaizone', telegramText: 'Join for exclusive bonus codes and referral link updates!',
      showInLatestPopup: false, isFeatured: false, isTrending: false, isMostRated: true,
      seoTitle: 'Bonus Rummy Elite APK - Maximum Signup Bonus | LeoAiZone',
      seoDescription: 'Download Bonus Rummy Elite APK for highest signup bonuses and instant withdrawals.',
      indexStatus: 'index', clicks: 1890, downloads: 1280
    },
    {
      id: 'app-7', name: 'Betting Pro Sports', slug: 'betting-pro-sports',
      logo: 'https://images.unsplash.com/photo-1461896836934-bd45ba6a8d90?auto=format&fit=crop&w=300&q=80',
      screenshots: ['https://images.unsplash.com/photo-1461896836934-bd45ba6a8d90?auto=format&fit=crop&w=800&q=80'],
      description: 'Betting Pro Sports is your ultimate sports betting companion. Bet on cricket, football, tennis, and more.',
      shortDescription: 'Sports betting platform with competitive odds and instant payouts.',
      features: ['Cricket & Football Betting','Live In-Play Betting','Cash-Out Options','Competitive Odds','Instant Payouts','Multiple Sports Coverage'],
      pros: ['Wide sports coverage','Live betting available','Fast cash-out feature','Competitive odds'],
      cons: ['Requires verification','Some regions restricted'],
      categories: ['betting-apps', 'vip-games'],
      tags: ['Betting', 'Sports', 'Cricket', 'Live Betting'],
      keywords: ['betting pro', 'sports betting', 'cricket betting', 'live betting'],
      rating: 4.3, ratingBreakdown: { features: 4.4, performance: 4.3, pricing: 4.2, support: 4.2 },
      referralLink: 'https://bettingprosports.com/?ref=leoaizone', telegramText: 'Get match predictions and betting tips on our Telegram channel!',
      showInLatestPopup: false, isFeatured: false, isTrending: false, isMostRated: false,
      seoTitle: 'Betting Pro Sports APK - Cricket & Football Betting | LeoAiZone',
      seoDescription: 'Download Betting Pro Sports APK for cricket betting, football betting, and live sports wagering with instant payouts.',
      indexStatus: 'index', clicks: 1650, downloads: 980
    },
    {
      id: 'app-8', name: 'Lucky 777 Casino', slug: 'lucky-777-casino',
      logo: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=300&q=80',
      screenshots: ['https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80'],
      description: 'Lucky 777 Casino brings the classic triple-seven magic to your mobile. Win big with lucky combinations.',
      shortDescription: 'Classic 777 casino with lucky combinations and massive jackpots.',
      features: ['Triple 7 Jackpot System','Lucky Number Combinations','Progressive Jackpots','Daily Lucky Spins','VIP Lucky Club','Jackpot History Tracker'],
      pros: ['Massive jackpot payouts','Classic casino feel','Daily lucky bonuses','Easy to play'],
      cons: ['Requires deposits for big jackpots','Some features VIP only'],
      categories: ['777-games', 'slots-games', 'bonus-apps'],
      tags: ['777', 'Casino', 'Lucky', 'Jackpot'],
      keywords: ['lucky 777', '777 casino', 'triple seven', 'lucky jackpot'],
      rating: 4.5, ratingBreakdown: { features: 4.5, performance: 4.4, pricing: 4.6, support: 4.5 },
      referralLink: 'https://lucky777casino.com/?ref=leoaizone', telegramText: 'Get lucky jackpot alerts and bonus codes on Telegram!',
      showInLatestPopup: false, isFeatured: false, isTrending: true, isMostRated: false,
      seoTitle: 'Lucky 777 Casino APK - Triple 7 Jackpot | LeoAiZone',
      seoDescription: 'Download Lucky 777 Casino APK for massive triple-seven jackpots and daily lucky spins.',
      indexStatus: 'index', clicks: 2450, downloads: 1680
    }
  ]);

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([
    {
      id: 'post-1', title: 'Top 10 Rummy Apps with Highest Signup Bonuses in 2026',
      slug: 'top-10-rummy-apps-highest-signup-bonuses-2026',
      content: `Looking for the best rummy apps with the biggest signup bonuses? We've tested dozens of rummy platforms and ranked the top 10 based on their welcome offers, gameplay quality, and withdrawal speed.

### 1. Yono Rummy Pro - ₹500 Signup Bonus
Yono Rummy Pro leads our list with an incredible ₹500 signup bonus for new users. Simply download the APK, register with your mobile number, and the bonus is credited instantly.

### 2. Bonus Rummy Elite - ₹300 + Referral Earnings
Bonus Rummy Elite offers ₹300 signup bonus plus unlimited referral earnings. For every friend you refer, you both receive additional bonuses.

### 3. VIP Rummy Club - ₹250 Exclusive Offer
VIP Rummy Club provides ₹250 as a welcome bonus with additional rewards for completing your first tournament.

### Why Signup Bonuses Matter
Signup bonuses give you free capital to explore the game without risking your own money. It's the perfect way to test a platform before committing.

### Our Recommendation
We recommend starting with Yono Rummy Pro for the best overall experience with the highest signup bonus.`,
      excerpt: 'Discover the top 10 rummy apps offering the highest signup bonuses in 2026. Get ₹500 free on signup with our recommended apps.',
      featuredImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
      appSlug: 'yono-rummy-pro', type: 'review', category: 'rummy-games',
      views: 12450, author: 'Gaming Expert', date: '2026-01-10', readTime: '5 min',
      seoTitle: 'Top 10 Rummy Apps with Highest Signup Bonuses 2026 | LeoAiZone',
      seoDescription: 'Find the best rummy apps with highest signup bonuses. Get ₹500 free on signup. Complete review of top 10 rummy platforms in 2026.',
      published: true
    },
    {
      id: 'post-2', title: 'Spin Games Comparison: Which App Gives the Most Free Spins?',
      slug: 'spin-games-comparison-most-free-spins',
      content: `Not all spin games are created equal. Some apps give you 5 free spins per day, while others offer 50 or more.

### Spin Master 777 - 25 Free Spins Daily
Spin Master 777 offers 25 free spins every day just for logging in.

### Winner: Spin Master 777
For pure free spin value, Spin Master 777 takes the crown with 25 daily free spins.`,
      excerpt: 'Compare the top spin games and find out which app gives you the most free spins daily.',
      featuredImage: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=800&q=80',
      appSlug: 'spin-master-777', type: 'comparison', category: 'spin-games',
      views: 8920, author: 'Spin Expert', date: '2026-01-08', readTime: '4 min',
      seoTitle: 'Spin Games Comparison - Which App Gives Most Free Spins | LeoAiZone',
      seoDescription: 'Compare spin games and find which app gives most free spins.',
      published: true
    },
    {
      id: 'post-3', title: 'How to Withdraw Winnings Instantly from Gaming Apps',
      slug: 'how-to-withdraw-winnings-instantly-gaming-apps',
      content: `One of the most important features of any gaming app is how fast you can withdraw your winnings.

### Step 1: Complete Your KYC Verification
Most apps require KYC verification before your first withdrawal.

### Step 2: Choose Your Withdrawal Method
Most apps support UPI (Instant), Bank Transfer (5-30 minutes), PayTM Wallet (Instant).

### Fastest Withdrawal Apps
1. Yono Rummy Pro - UPI in 30 seconds
2. Bonus Rummy Elite - Bank transfer in 5 minutes`,
      excerpt: 'Complete guide to withdrawing winnings instantly from gaming apps.',
      featuredImage: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=800&q=80',
      appSlug: 'yono-rummy-pro', type: 'tutorial', category: 'rummy-games',
      views: 15680, author: 'Gaming Expert', date: '2026-01-12', readTime: '6 min',
      seoTitle: 'How to Withdraw Winnings Instantly from Gaming Apps | LeoAiZone',
      seoDescription: 'Learn how to withdraw winnings instantly from rummy, slots, and spin games.',
      published: true
    }
  ]);

  const [comments, setComments] = useState<CommentItem[]>([
    { id: 'com-1', appSlug: 'yono-rummy-pro', author: 'RummyKing99', rating: 5, text: 'Best rummy app! Withdrawal took only 30 seconds via UPI.', date: '2026-01-12', status: 'approved' },
    { id: 'com-2', appSlug: 'yono-rummy-pro', author: 'CardMaster', rating: 5, text: 'Smooth gameplay, no lag. Won ₹5000 in my first tournament!', date: '2026-01-11', status: 'approved' },
    { id: 'com-3', appSlug: 'spin-master-777', author: 'SpinnerPro', rating: 4, text: 'Love the free spins! Daily login gives 25 spins.', date: '2026-01-10', status: 'approved' },
    { id: 'com-4', appSlug: 'spin-master-777', author: 'LuckyPlayer', rating: 5, text: 'Hit the jackpot last week! Best 777 game!', date: '2026-01-09', status: 'approved' },
    { id: 'com-5', appSlug: 'vip-casino-club', author: 'VIPGamer', rating: 5, text: 'The VIP support is amazing. Personal manager helped with withdrawal.', date: '2026-01-08', status: 'approved' },
    { id: 'com-6', appSlug: 'yono-rummy-pro', author: 'SpamBot123', rating: 1, text: 'Free money scam!', date: '2026-01-07', status: 'pending' }
  ]);

  const [adSlots, setAdSlots] = useState<AdSlot[]>([
    { id: 'ad-1', name: 'Homepage Top Banner', position: 'homepage-top', type: 'banner', content: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=728&q=80', linkUrl: '#', enabled: false, width: '728px', height: '90px' },
    { id: 'ad-2', name: 'App Detail Sidebar', position: 'sidebar', type: 'custom-html', content: '<div style="background:rgba(0,216,74,0.1);padding:20px;border-radius:12px;text-align:center;border:1px solid rgba(0,216,74,0.2)"><h3 style="color:#00d84a;font-size:14px">🎰 Featured Game</h3><p style="color:#8fb8a3;font-size:12px">Play & Win Real Cash</p></div>', enabled: true },
    { id: 'ad-3', name: 'Blog Post Ad', position: 'blog', type: 'adsense', content: '', enabled: false },
    { id: 'ad-4', name: 'Footer Ad', position: 'footer', type: 'custom-html', content: '', enabled: false },
    { id: 'ad-5', name: 'Sticky Mobile Ad', position: 'sticky-mobile', type: 'custom-html', content: '', enabled: false }
  ]);

  const [siteSettings, setSiteSettings] = useState<SiteSettings>({
    telegramLink: 'https://t.me/GamingZoneOfficial',
    contactEmail: 'support@leoaizone.com',
    logoText: 'LEOAIZONE',
    footerText: '© 2026 LeoAiZone. All rights reserved. Premium Gaming Discovery Platform.',
    promoEnabled: true, promoAppId: 'app-1',
    promoCustomText: '🎉 Get ₹500 Signup Bonus on Yono Rummy Pro! Download Now!',
    promoTiming: 5, faviconUrl: '',
    heroTitle: 'Download Trending Rummy Apps',
    heroSubtitle: 'Discover trusted Rummy apps with smooth gameplay, instant withdrawals, and rewarding contests.',
    siteUrl: 'https://leoaizone.com', googleAnalyticsId: ''
  });

  const [pageContent, setPageContent] = useState<PageContent>({
    aboutUs: `Welcome to LeoAiZone, the premier Gaming App Discovery & Referral Platform of 2026.\n\nOur mission is to help players find the most trusted, rewarding, and entertaining gaming apps. We test every app for gameplay quality, withdrawal speed, bonus offers, and customer support before featuring it.\n\nEvery app on LeoAiZone has been personally tested by our team. We verify instant withdrawal capabilities, bonus credibility, and game fairness.`,
    privacyPolicy: `At LeoAiZone, we respect your privacy and are committed to protecting any personal data you share with us.\n\n1. **Information Collection**: We collect names and email addresses when you submit forms or sign up for newsletters.\n\n2. **Usage Tracking**: We track anonymous analytics to understand user preferences.\n\n3. **External Redirects**: When you click download buttons, you are navigated to official third-party platforms.`,
    disclaimer: `Please read this disclaimer carefully before downloading any gaming apps from LeoAiZone.\n\n1. **Referral Commissions**: LeoAiZone earns small commissions when you download apps through our referral links.\n\n2. **App Ownership**: All apps, logos, and trademarks belong to their respective developers.\n\n3. **Age Restriction**: All gaming apps featured are for users 18+ only. Play responsibly.`,
    termsAndConditions: `By accessing LeoAiZone, you agree to comply with the following Terms:\n\n1. **Permitted Use**: You are free to explore and download gaming apps. Scraping content is prohibited.\n\n2. **User Contributions**: Comments must be respectful and spam-free.\n\n3. **Age Requirement**: You must be 18+ to use gaming apps featured on this platform.`,
    faqList: [
      { question: 'What is LeoAiZone?', answer: 'LeoAiZone is a trusted gaming app discovery platform where you can find the best Rummy, Slots, Spin, and Casino games with verified signup bonuses and instant withdrawals.' },
      { question: 'Are the signup bonuses real?', answer: 'Yes! We personally test every app and verify that signup bonuses are credited.' },
      { question: 'How fast are withdrawals?', answer: 'Withdrawal speed varies by app. Our top-rated apps process UPI withdrawals in under 30 seconds.' },
      { question: 'Is it safe to download apps from here?', answer: 'Yes. We only feature apps from verified, trusted developers.' },
      { question: 'How do I get the signup bonus?', answer: 'Click the download button, install the app, register with your mobile number, and the bonus is automatically credited.' }
    ]
  });

  const [searchKeywords, setSearchKeywords] = useState<SearchKeyword[]>([
    { keyword: 'Yono Rummy', count: 850 }, { keyword: 'Spin Master', count: 620 },
    { keyword: 'Rummy Bonus', count: 580 }, { keyword: '777 Slots', count: 450 },
    { keyword: 'Instant Withdrawal', count: 380 }
  ]);

  const navItems: NavItem[] = [
    { label: 'Home', view: 'home', active: true },
    { label: 'Rummy', view: 'category', params: { categorySlug: 'rummy-games' }, active: true },
    { label: 'Slots', view: 'category', params: { categorySlug: 'slots-games' }, active: true },
    { label: 'Spin Games', view: 'category', params: { categorySlug: 'spin-games' }, active: true },
    { label: 'Yono Games', view: 'category', params: { categorySlug: 'yono-games' }, active: true },
    { label: 'VIP Apps', view: 'category', params: { categorySlug: 'vip-games' }, active: true },
    { label: '777 Games', view: 'category', params: { categorySlug: '777-games' }, active: true },
    { label: 'Bonus Apps', view: 'category', params: { categorySlug: 'bonus-apps' }, active: true },
    { label: 'Trending', view: 'all-apps', params: { allAppsFilter: 'trending' }, active: true },
    { label: 'Blog', view: 'blog-post', params: { blogPostSlug: '' }, active: true },
    { label: 'All Apps', view: 'all-apps', params: { allAppsFilter: 'latest' }, active: true }
  ];

  const refreshFromSupabase = async () => {
    setIsLoadingData(true);
    setDbError(null);
    const diagnostics = await testSupabaseConnection();
    setSupabaseStatus(diagnostics);

    if (diagnostics.state !== 'connected') {
      setIsLoadingData(false);
      setDbError(diagnostics.state === 'error' ? diagnostics.message : null);
      if (diagnostics.state === 'demo') pushToast('warning', 'Using Demo Mode. Add Supabase env variables to save data.');
      if (diagnostics.state === 'error') pushToast('error', diagnostics.message);
      return;
    }

    const [appsResult, categoriesResult, blogsResult, commentsResult, adsResult, settingsResult, pagesResult, keywordsResult] = await Promise.all([
      db.fetchApps(apps),
      db.fetchCategories(categories),
      db.fetchBlogs(blogPosts),
      db.fetchComments(comments),
      db.fetchAds(adSlots),
      db.fetchSettings(siteSettings),
      db.fetchPageContent(pageContent),
      db.fetchSearchKeywords(searchKeywords),
    ]);

    if (appsResult.fromSupabase) setApps(appsResult.data);
    if (categoriesResult.fromSupabase) setCategories(categoriesResult.data);
    if (blogsResult.fromSupabase) setBlogPosts(blogsResult.data);
    if (commentsResult.fromSupabase) setComments(commentsResult.data);
    if (adsResult.fromSupabase) setAdSlots(adsResult.data);
    if (settingsResult.fromSupabase) setSiteSettings(settingsResult.data);
    if (pagesResult.fromSupabase) setPageContent(pagesResult.data);
    if (keywordsResult.fromSupabase) setSearchKeywords(keywordsResult.data);

    const firstError = [appsResult, categoriesResult, blogsResult, commentsResult, adsResult, settingsResult, pagesResult, keywordsResult].find((result) => result.error)?.error || null;
    setDbError(firstError);
    if (firstError) pushToast('error', firstError);
    else pushToast('success', 'Connected to Supabase. Live data loaded.');
    setIsLoadingData(false);
  };

  useEffect(() => {
    refreshFromSupabase();
    // Initial load only: local demo data remains the fallback.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const testConnection = async () => {
    await refreshFromSupabase();
  };

  // Navigation
  const navigateTo = (view: string, params: Record<string, any> = {}) => { setCurrentView(view); setViewParams(params); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  // Apps CRUD
  const addApp = async (newApp: Omit<AppItem, 'id' | 'clicks' | 'downloads'>) => {
    const tempApp = { ...newApp, id: `local-${Date.now()}`, clicks: 0, downloads: 0 };
    setApps(prev => [tempApp, ...prev]);
    const result = await db.addApp(newApp);
    if (result.fromSupabase && result.data) {
      setApps(prev => prev.map(app => app.id === tempApp.id ? result.data! : app));
      pushToast('success', 'App saved to Supabase.');
    } else if (result.error) {
      setDbError(result.error);
      pushToast('error', result.error);
    } else {
      pushToast('warning', 'App added locally only. Connect Supabase to persist it.');
    }
  };

  const editApp = async (id: string, u: Partial<AppItem>) => {
    setApps(prev => prev.map(a => a.id === id ? { ...a, ...u } : a));
    const result = await db.updateApp(id, u);
    if (result.fromSupabase) pushToast('success', 'App updated in Supabase.');
    else if (result.error) { setDbError(result.error); pushToast('error', result.error); }
  };

  const deleteApp = async (id: string) => {
    const previous = apps;
    setApps(prev => prev.filter(a => a.id !== id));
    const result = await db.deleteApp(id);
    if (result.fromSupabase) pushToast('success', 'App deleted from Supabase.');
    else if (result.error) { setApps(previous); setDbError(result.error); pushToast('error', result.error); }
  };

  const incrementAppClicks = (slug: string) => {
    const current = apps.find(a => a.slug === slug)?.clicks || 0;
    setApps(prev => prev.map(a => a.slug === slug ? { ...a, clicks: a.clicks + 1 } : a));
    db.incrementAppClicks(slug, current);
  };

  const incrementAppDownloads = (slug: string) => {
    const current = apps.find(a => a.slug === slug)?.downloads || 0;
    setApps(prev => prev.map(a => a.slug === slug ? { ...a, downloads: a.downloads + 1 } : a));
    db.incrementAppDownloads(slug, current);
  };
  const getAppsByCategory = (categorySlug: string) => apps.filter(a => a.categories.includes(categorySlug));
  const getRelatedApps = (appId: string, limit = 4) => {
    const app = apps.find(a => a.id === appId);
    if (!app) return [];
    return apps.filter(a => a.id !== appId && a.categories.some(c => app.categories.includes(c))).slice(0, limit);
  };
  const getLatestApps = (limit = 6) => [...apps].sort((a, b) => b.id.localeCompare(a.id)).slice(0, limit);
  const getTrendingApps = (limit = 6) => apps.filter(a => a.isTrending).slice(0, limit);

  // Blogs CRUD
  const addBlogPost = async (p: Omit<BlogPost, 'id' | 'views' | 'date'>) => {
    const localPost = { ...p, id: `local-post-${Date.now()}`, views: 0, date: new Date().toISOString().split('T')[0] };
    setBlogPosts(prev => [localPost, ...prev]);
    const result = await db.addBlog(p);
    if (result.fromSupabase && result.data) {
      setBlogPosts(prev => prev.map(post => post.id === localPost.id ? result.data! : post));
      pushToast('success', 'Blog post saved to Supabase.');
    } else if (result.error) pushToast('error', result.error);
  };
  const editBlogPost = async (id: string, u: Partial<BlogPost>) => {
    setBlogPosts(prev => prev.map(p => p.id === id ? { ...p, ...u } : p));
    const result = await db.updateBlog(id, u);
    if (result.error) pushToast('error', result.error);
  };
  const deleteBlogPost = async (id: string) => {
    setBlogPosts(prev => prev.filter(p => p.id !== id));
    const result = await db.deleteBlog(id);
    if (result.error) pushToast('error', result.error);
  };
  const incrementBlogViews = (slug: string) => setBlogPosts(prev => prev.map(p => p.slug === slug ? { ...p, views: p.views + 1 } : p));
  const getRelatedPosts = (postSlug: string, limit = 3) => {
    const post = blogPosts.find(p => p.slug === postSlug);
    if (!post) return blogPosts.filter(p => p.published).slice(0, limit);
    return blogPosts.filter(p => p.slug !== postSlug && p.published && (p.category === post.category || p.appSlug === post.appSlug)).slice(0, limit);
  };

  // Categories CRUD
  const addCategory = async (c: Omit<Category, 'id'>) => {
    const localCategory = { ...c, id: `local-cat-${Date.now()}` };
    setCategories(prev => [...prev, localCategory]);
    const result = await db.addCategory(c);
    if (result.fromSupabase && result.data) setCategories(prev => prev.map(cat => cat.id === localCategory.id ? result.data! : cat));
    if (result.error) pushToast('error', result.error);
  };
  const editCategory = async (id: string, u: Partial<Category>) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...u } : c));
    const result = await db.updateCategory(id, u);
    if (result.error) pushToast('error', result.error);
  };
  const deleteCategory = async (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    const result = await db.deleteCategory(id);
    if (result.error) pushToast('error', result.error);
  };

  // Comments
  const addComment = async (c: Omit<CommentItem, 'id' | 'date' | 'status'>) => {
    const localComment: CommentItem = { ...c, id: `local-com-${Date.now()}`, date: new Date().toISOString().split('T')[0], status: 'pending' };
    setComments(prev => [localComment, ...prev]);
    const result = await db.addComment(c);
    if (result.fromSupabase && result.data) setComments(prev => prev.map(comment => comment.id === localComment.id ? result.data! : comment));
    if (result.error) pushToast('error', result.error);
  };
  const approveComment = async (id: string) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, status: 'approved' } : c));
    const result = await db.approveComment(id);
    if (result.error) pushToast('error', result.error);
  };
  const deleteComment = async (id: string) => {
    setComments(prev => prev.filter(c => c.id !== id));
    const result = await db.deleteComment(id);
    if (result.error) pushToast('error', result.error);
  };

  // Settings & Pages
  const updateSiteSettings = async (u: Partial<SiteSettings>) => {
    setSiteSettings(prev => ({ ...prev, ...u }));
    const result = await db.updateSettings(u);
    if (result.error) pushToast('error', result.error);
  };
  const updatePageContent = async (u: Partial<PageContent>) => {
    setPageContent(prev => ({ ...prev, ...u }));
    const result = await db.updatePageContent(u);
    if (result.error) pushToast('error', result.error);
  };
  const trackSearchKeyword = (kw: string) => setSearchKeywords(prev => { const t = kw.trim(); if (!t) return prev; const i = prev.findIndex(k => k.keyword.toLowerCase() === t.toLowerCase()); if (i !== -1) { const c = [...prev]; c[i].count += 1; db.upsertSearchKeyword(t, c[i].count - 1); return c.sort((a, b) => b.count - a.count); } db.upsertSearchKeyword(t, 0); return [{ keyword: t, count: 1 }, ...prev].sort((a, b) => b.count - a.count); });

  // Ads Management
  const addAdSlot = async (slot: Omit<AdSlot, 'id'>) => {
    const localAd = { ...slot, id: `local-ad-${Date.now()}` };
    setAdSlots(prev => [...prev, localAd]);
    const result = await db.addAd(slot);
    if (result.fromSupabase && result.data) setAdSlots(prev => prev.map(ad => ad.id === localAd.id ? result.data! : ad));
    if (result.error) pushToast('error', result.error);
  };
  const editAdSlot = async (id: string, u: Partial<AdSlot>) => {
    setAdSlots(prev => prev.map(s => s.id === id ? { ...s, ...u } : s));
    const result = await db.updateAd(id, u);
    if (result.error) pushToast('error', result.error);
  };
  const deleteAdSlot = async (id: string) => {
    setAdSlots(prev => prev.filter(s => s.id !== id));
    const result = await db.deleteAd(id);
    if (result.error) pushToast('error', result.error);
  };
  const getAdByPosition = (position: string) => adSlots.find(s => s.position === position && s.enabled);

  return (
    <AppContext.Provider value={{ currentView, viewParams, navigateTo, supabaseStatus, isLoadingData, dbError, toasts, dismissToast, testConnection, apps, blogPosts, categories, comments, siteSettings, pageContent, searchKeywords, navItems, adSlots, addApp, editApp, deleteApp, incrementAppClicks, incrementAppDownloads, getAppsByCategory, getRelatedApps, getLatestApps, getTrendingApps, addBlogPost, editBlogPost, deleteBlogPost, incrementBlogViews, getRelatedPosts, addCategory, editCategory, deleteCategory, addComment, approveComment, deleteComment, updateSiteSettings, updatePageContent, trackSearchKeyword, addAdSlot, editAdSlot, deleteAdSlot, getAdByPosition }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error('useApp must be used within an AppProvider');
  return context;
};
