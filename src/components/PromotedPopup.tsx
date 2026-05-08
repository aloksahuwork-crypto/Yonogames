import React, { useState, useEffect } from 'react';
import { X, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PromotedPopup: React.FC = () => {
  const { apps, siteSettings, navigateTo } = useApp();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!siteSettings.promoEnabled) return;
    if (sessionStorage.getItem('leoai_promo_dismissed')) return;
    const timer = setTimeout(() => setIsVisible(true), siteSettings.promoTiming * 1000);
    return () => clearTimeout(timer);
  }, [siteSettings.promoEnabled, siteSettings.promoTiming]);

  const handleClose = () => { setIsVisible(false); sessionStorage.setItem('leoai_promo_dismissed', 'true'); };
  const handleCTA = () => {
    const promoApp = apps.find((a) => a.id === siteSettings.promoAppId);
    if (promoApp) { navigateTo('app-details', { appSlug: promoApp.slug }); handleClose(); }
  };

  const promoApp = apps.find((a) => a.id === siteSettings.promoAppId);
  if (!isVisible || !promoApp) return null;

  return (
    <div className="fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-[420px] z-50 animate-glow rounded-2xl overflow-hidden"
      style={{ backgroundColor: 'rgba(2,27,22,0.97)', backdropFilter: 'blur(12px)', border: '1px solid rgba(0,216,74,0.25)', boxShadow: '0 0 40px rgba(0,216,74,0.15)' }}>
      <div className="h-1" style={{ background: 'linear-gradient(to right, #00d84a, #ffd700, #00a86b)' }} />
      <div className="p-4 flex gap-4 relative">
        <button onClick={handleClose} className="absolute top-2 right-2 transition-colors" style={{ color: '#6b9c82' }}><X className="h-4 w-4" /></button>
        <img src={promoApp.logo} alt={promoApp.name} className="h-14 w-14 rounded-xl object-cover border" style={{ borderColor: 'rgba(0,216,74,0.2)' }} />
        <div className="flex-1 min-w-0 pr-4">
          <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest mb-1" style={{ color: '#ffd700' }}><Sparkles className="h-3 w-3" /><span>Featured App</span></div>
          <h4 className="font-bold text-sm truncate mb-0.5" style={{ color: '#e0ffe8' }}>{promoApp.name}</h4>
          <p className="text-xs line-clamp-2 leading-relaxed mb-3" style={{ color: '#6b9c82' }}>{siteSettings.promoCustomText || promoApp.shortDescription}</p>
          <button onClick={handleCTA} className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full text-white shadow-lg transition-all transform hover:translate-x-0.5" style={{ background: 'linear-gradient(135deg, #00d84a, #00a86b)', boxShadow: '0 0 15px rgba(0,216,74,0.3)' }}>
            <span>Download Now</span><ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
