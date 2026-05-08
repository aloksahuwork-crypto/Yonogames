import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { SEOHead, JSONLD } from '../components/SEO';
import { AdBanner } from '../components/AdBanner';
import { AppCard } from '../components/AppCard';
import { useApp } from '../context/AppContext';

export const getLucideIcon = (name: string, className = 'h-5 w-5') => {
  const IconComponent = (Icons as any)[name];
  return IconComponent ? <IconComponent className={className} /> : <Icons.Star className={className} />;
};

export const Home: React.FC = () => {
  const { apps, categories, navigateTo, siteSettings, getAppsByCategory } = useApp();
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  const filteredApps = activeCategoryFilter === 'all' ? apps : getAppsByCategory(activeCategoryFilter);

  const handleCategoryClick = (slug: string) => navigateTo('category', { categorySlug: slug });

  const siteUrl = siteSettings.siteUrl || 'https://leoaizone.com';

  return (
    <>
      <SEOHead
        title={`${siteSettings.heroTitle} | ${siteSettings.logoText}`}
        description={siteSettings.heroSubtitle}
        keywords="rummy, slots, spin games, yono games, vip casino, 777 slots, betting apps, instant withdrawal, signup bonus"
        ogType="website"
        canonicalUrl={siteUrl}
      />
      <JSONLD type="website" data={{ name: siteSettings.logoText, url: siteUrl, description: siteSettings.heroSubtitle }} />

      <div className="space-y-10 animate-fade-in">
        {/* Hero */}
        <section className="relative py-12 sm:py-16 px-4 overflow-hidden" style={{ background: 'linear-gradient(135deg, #011310 0%, #003b2f 50%, #021b16 100%)' }}>
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 30% 50%, rgba(0,216,74,0.08) 0%, transparent 60%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 70% 30%, rgba(255,215,0,0.04) 0%, transparent 50%)' }} />
          <div className="max-w-4xl mx-auto text-center space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase animate-pulse-subtle" style={{ backgroundColor: 'rgba(0,216,74,0.1)', border: '1px solid rgba(0,216,74,0.2)', color: '#00d84a' }}>
              <Icons.Sparkles className="h-4 w-4" /><span>Premium Gaming Platform</span>
            </div>
            <h1 className="font-space font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight" style={{ color: '#e0ffe8', textShadow: '0 0 40px rgba(0,216,74,0.2)' }}>
              {siteSettings.heroTitle}
            </h1>
            <p className="max-w-xl mx-auto text-sm leading-relaxed" style={{ color: '#8fb8a3' }}>{siteSettings.heroSubtitle}</p>
            <div className="pt-2"><SearchBar /></div>
            <div className="flex justify-center items-center gap-4 pt-1 text-xs font-semibold flex-wrap" style={{ color: '#6b9c82' }}>
              <span className="flex items-center gap-1.5"><Icons.ShieldCheck className="h-4 w-4" style={{ color: '#00d84a' }} /> Instant Withdrawals</span>
              <span className="flex items-center gap-1.5"><Icons.CheckCircle className="h-4 w-4" style={{ color: '#ffd700' }} /> Signup Bonuses</span>
              <span className="flex items-center gap-1.5"><Icons.Lock className="h-4 w-4" style={{ color: '#00a86b' }} /> 100% Trusted</span>
            </div>
          </div>
        </section>

        {/* Ad */}
        <AdBanner position="homepage-top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Categories - Compact */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 justify-center">
              <Icons.Layers className="h-4 w-4" style={{ color: '#22c55e' }} />
              <h2 className="font-space font-bold text-lg" style={{ color: '#e0ffe8' }}>Browse Categories</h2>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
              {categories.map((cat) => (
                <button key={cat.id} onClick={() => handleCategoryClick(cat.slug)} className="group flex flex-col items-center text-center p-3 rounded-xl transition-all cursor-pointer border border-transparent hover:border-green-500/20" style={{ backgroundColor: 'rgba(0,59,47,0.3)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(34,197,94,0.08)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,59,47,0.3)'; }}>
                  <div className="p-2 rounded-lg mb-1.5 transition-colors" style={{ backgroundColor: 'rgba(34,197,94,0.06)', color: '#22c55e' }}>
                    {getLucideIcon(cat.iconName, 'h-4 w-4')}
                  </div>
                  <h3 className="font-bold text-[11px] leading-tight" style={{ color: '#b8e6c8' }}>{cat.name}</h3>
                </button>
              ))}
            </div>
          </section>

          {/* Ad - Between */}
          <AdBanner position="between-apps" />

          {/* App Grid - Compact */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="flex items-center gap-2">
                <Icons.Grid className="h-4 w-4" style={{ color: '#22c55e' }} />
                <h2 className="font-space font-bold text-lg" style={{ color: '#e0ffe8' }}>All Games</h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>{filteredApps.length}</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                <button onClick={() => setActiveCategoryFilter('all')} className="px-2.5 py-1 rounded-lg text-[11px] font-bold border whitespace-nowrap cursor-pointer transition-all" style={{ backgroundColor: activeCategoryFilter === 'all' ? 'rgba(34,197,94,0.15)' : 'rgba(0,59,47,0.3)', borderColor: activeCategoryFilter === 'all' ? 'rgba(34,197,94,0.3)' : 'rgba(34,197,94,0.1)', color: activeCategoryFilter === 'all' ? '#22c55e' : '#6b9c82' }}>All</button>
                {categories.slice(0, 6).map((cat) => (
                  <button key={cat.id} onClick={() => setActiveCategoryFilter(cat.slug)} className="px-2.5 py-1 rounded-lg text-[11px] font-bold border whitespace-nowrap cursor-pointer transition-all" style={{ backgroundColor: activeCategoryFilter === cat.slug ? 'rgba(34,197,94,0.15)' : 'rgba(0,59,47,0.3)', borderColor: activeCategoryFilter === cat.slug ? 'rgba(34,197,94,0.3)' : 'rgba(34,197,94,0.1)', color: activeCategoryFilter === cat.slug ? '#22c55e' : '#6b9c82' }}>{cat.name}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredApps.map((app, idx) => (
                <React.Fragment key={app.id}>
                  <AppCard app={app} />
                  {(idx + 1) % 6 === 0 && idx < filteredApps.length - 1 && (
                    <div className="col-span-full">
                      <AdBanner position="between-apps" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};
