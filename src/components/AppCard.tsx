import React from 'react';
import { Star, Download, Send } from 'lucide-react';
import { useApp, AppItem } from '../context/AppContext';

interface AppCardProps {
  app: AppItem;
  onSelect?: (app: AppItem) => void;
}

export const AppCard: React.FC<AppCardProps> = ({ app, onSelect }) => {
  const { categories, navigateTo, siteSettings } = useApp();
  const primaryCategory = categories.find((c) => c.slug === app.categories[0]);

  const handleClick = () => {
    if (onSelect) onSelect(app);
    else navigateTo('app-details', { appSlug: app.slug });
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer transition-all duration-300 rounded-[18px] overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #041d14, #0a3d2b)',
        border: '1px solid rgba(34,197,94,0.15)',
        boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
        padding: '12px',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.style.borderColor = 'rgba(34,197,94,0.4)';
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.35), 0 0 20px rgba(34,197,94,0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0px)';
        e.currentTarget.style.borderColor = 'rgba(34,197,94,0.15)';
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.25)';
      }}
    >
      <div className="flex items-start gap-3">
        {/* Left: App Icon */}
        <div className="shrink-0">
          <img
            src={app.logo}
            alt={app.name}
            className="rounded-[16px] object-cover border border-green-500/20 shadow-lg"
            style={{
              width: '72px',
              height: '72px',
              minWidth: '60px',
              minHeight: '60px',
            }}
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>

        {/* Right: Content */}
        <div className="flex-1 min-w-0 flex flex-col gap-1.5" style={{ gap: '6px' }}>
          {/* Row 1: Title + Featured Star */}
          <div className="flex items-center gap-1.5">
            <h3 className="font-bold text-white truncate" style={{ fontSize: '16px', fontWeight: 700, lineHeight: 1.2 }}>
              {app.name}
            </h3>
            {app.isFeatured && (
              <Star className="h-4 w-4 shrink-0 fill-yellow-400 text-yellow-400" style={{ filter: 'drop-shadow(0 0 4px rgba(250,204,21,0.4))' }} />
            )}
          </div>

          {/* Row 2: Category Badge */}
          {primaryCategory && (
            <span
              className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide w-fit"
              style={{
                backgroundColor: 'rgba(34,197,94,0.12)',
                color: '#4ade80',
                letterSpacing: '0.05em',
              }}
            >
              {primaryCategory.name}
            </span>
          )}

          {/* Row 3: Rating */}
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-3 w-3"
                style={{
                  color: i < Math.round(app.rating) ? '#facc15' : '#1a3d2e',
                  fill: i < Math.round(app.rating) ? '#facc15' : 'none',
                }}
              />
            ))}
            <span className="text-[11px] font-semibold ml-1" style={{ color: '#a3c4b0' }}>
              {app.rating}
            </span>
          </div>

          {/* Row 4: Description */}
          <p
            className="text-xs leading-relaxed line-clamp-2"
            style={{ color: '#6b9c82', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
          >
            {app.shortDescription}
          </p>
        </div>

        {/* Right Side: Stacked CTA Buttons */}
        <div className="shrink-0 flex flex-col items-center gap-2" style={{ minWidth: '100px', width: '100px' }}>
          {/* Download Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateTo('app-details', { appSlug: app.slug });
            }}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-full font-bold text-xs whitespace-nowrap transition-all duration-300 text-white"
            style={{
              background: 'linear-gradient(135deg, #22c55e, #16a34a)',
              boxShadow: '0 0 12px rgba(34,197,94,0.2)',
              minHeight: '30px',
              lineHeight: 1,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 20px rgba(34,197,94,0.4)';
              e.currentTarget.style.transform = 'scale(1.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 0 12px rgba(34,197,94,0.2)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <Download className="h-3 w-3" />
            <span>Download</span>
          </button>

          {/* Join Telegram Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (app.telegramText || siteSettings.telegramLink) {
                window.open(siteSettings.telegramLink, '_blank', 'noopener,noreferrer');
              }
            }}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-full font-bold text-xs whitespace-nowrap transition-all duration-300 text-white"
            style={{
              background: 'linear-gradient(135deg, #229ED9, #0088cc)',
              boxShadow: '0 0 12px rgba(0,136,204,0.2)',
              minHeight: '30px',
              lineHeight: 1,
              display: siteSettings.telegramLink ? 'flex' : 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0,136,204,0.4)';
              e.currentTarget.style.transform = 'scale(1.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 0 12px rgba(0,136,204,0.2)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <Send className="h-3 w-3" />
            <span>Join</span>
          </button>
        </div>
      </div>

      {/* Subtle glow ring for featured */}
      {app.isFeatured && (
        <div
          className="absolute inset-0 rounded-[18px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            boxShadow: 'inset 0 0 30px rgba(34,197,94,0.06)',
          }}
        />
      )}
    </div>
  );
};

// Featured large card remains for hero spotlight
export const FeaturedAppCard: React.FC<{ app: AppItem }> = ({ app }) => {
  const { categories, navigateTo } = useApp();
  const primaryCategory = categories.find((c) => c.slug === app.categories[0]);

  return (
    <div
      onClick={() => navigateTo('app-details', { appSlug: app.slug })}
      className="group cursor-pointer rounded-[18px] overflow-hidden transition-all duration-300 transform hover:-translate-y-1"
      style={{
        background: 'linear-gradient(145deg, #041d14, #0a3d2b)',
        border: '1px solid rgba(34,197,94,0.2)',
        boxShadow: '0 8px 25px rgba(0,0,0,0.3), 0 0 15px rgba(34,197,94,0.05)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(34,197,94,0.4)';
        e.currentTarget.style.boxShadow = '0 12px 35px rgba(0,0,0,0.4), 0 0 25px rgba(34,197,94,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(34,197,94,0.2)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3), 0 0 15px rgba(34,197,94,0.05)';
      }}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Image section */}
        <div className="sm:w-[200px] h-40 sm:h-auto relative overflow-hidden shrink-0">
          <img src={app.screenshots[0] || app.logo} alt={app.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(4,29,20,0.9), rgba(4,29,20,0.2))' }} />
        </div>
        {/* Content section */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-3 min-w-0">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <img src={app.logo} alt={app.name} className="h-10 w-10 rounded-xl object-cover border border-green-500/20 shrink-0" loading="lazy" />
              <div className="min-w-0">
                <h3 className="font-bold text-white text-base leading-tight truncate">{app.name}</h3>
                <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: '#4ade80' }}>{primaryCategory?.name}</span>
              </div>
            </div>
            <p className="text-xs line-clamp-2 leading-relaxed" style={{ color: '#6b9c82' }}>{app.shortDescription}</p>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-green-500/10">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-bold text-white">{app.rating}</span>
              <span className="text-[10px]" style={{ color: '#6b9c82' }}>({app.downloads}+ downloads)</span>
            </div>
            <span className="text-xs font-bold flex items-center gap-1" style={{ color: '#22c55e' }}>
              Download APK
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
