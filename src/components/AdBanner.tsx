import React from 'react';
import { useApp } from '../context/AppContext';

interface AdBannerProps {
  position: 'homepage-top' | 'between-apps' | 'sidebar' | 'app-detail' | 'blog' | 'footer' | 'sticky-mobile';
  className?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({ position, className = '' }) => {
  const { getAdByPosition } = useApp();
  const ad = getAdByPosition(position);

  if (!ad) return null;

  const renderAdContent = () => {
    switch (ad.type) {
      case 'adsense':
        return (
          <div className="w-full flex items-center justify-center" style={{ minHeight: '100px' }}
            dangerouslySetInnerHTML={{ __html: ad.content }} />
        );
      case 'banner':
        return (
          <a href={ad.linkUrl || '#'} target="_blank" rel="noopener noreferrer"
            className="block w-full rounded-xl overflow-hidden transition-all hover:opacity-90"
            style={{ maxWidth: ad.width || '100%' }}>
            <img src={ad.content} alt={ad.name} className="w-full h-auto object-cover rounded-xl" loading="lazy"
              style={{ maxHeight: ad.height || 'auto' }} />
          </a>
        );
      case 'native':
        return (
          <div className="w-full rounded-xl overflow-hidden" dangerouslySetInnerHTML={{ __html: ad.content }} />
        );
      case 'custom-html':
        return (
          <div className="w-full" dangerouslySetInnerHTML={{ __html: ad.content }} />
        );
      default:
        return null;
    }
  };

  // Position-specific styling
  const positionClasses: Record<string, string> = {
    'homepage-top': 'w-full max-w-4xl mx-auto my-6',
    'between-apps': 'w-full my-8',
    'sidebar': 'w-full',
    'app-detail': 'w-full my-6',
    'blog': 'w-full my-6',
    'footer': 'w-full max-w-4xl mx-auto my-8',
    'sticky-mobile': 'fixed bottom-0 left-0 right-0 z-40 md:hidden'
  };

  return (
    <div className={`${positionClasses[position] || ''} ${className}`}
      data-ad-position={position}
      style={{ contain: 'layout style' }}>
      <div className="relative">
        {/* Ad Label (small, subtle) */}
        <span className="absolute -top-3 left-2 text-[8px] font-bold uppercase tracking-wider px-1.5 rounded"
          style={{ backgroundColor: 'rgba(0,216,74,0.05)', color: '#4a7a62', letterSpacing: '0.1em' }}>
          Ad
        </span>
        {renderAdContent()}
      </div>
    </div>
  );
};

// Inline Ad Card - For clean in-content ads
export const InlineAdCard: React.FC<{ title?: string; description?: string; imageUrl?: string; linkUrl?: string }> = ({
  title = '🎰 Featured Game', description = 'Play & Win Real Cash Now!', imageUrl, linkUrl = '#'
}) => {
  return (
    <a href={linkUrl} target="_blank" rel="noopener noreferrer"
      className="block glass-panel rounded-2xl p-4 transition-all hover:border-opacity-50"
      style={{ borderColor: 'rgba(0,216,74,0.1)' }}>
      <div className="flex items-center gap-4">
        {imageUrl && <img src={imageUrl} alt="" className="h-12 w-12 rounded-xl object-cover border" style={{ borderColor: 'rgba(0,216,74,0.15)' }} />}
        <div>
          <h4 className="font-bold text-sm" style={{ color: '#e0ffe8' }}>{title}</h4>
          <p className="text-xs" style={{ color: '#6b9c82' }}>{description}</p>
        </div>
      </div>
    </a>
  );
};
