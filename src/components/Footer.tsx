import React from 'react';
import { Send, Mail, Sparkles, Shield, AlertTriangle, FileText, HelpCircle, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { navigateTo, siteSettings, categories } = useApp();

  return (
    <footer className="mt-20 border-t" style={{ backgroundColor: '#011310', borderColor: 'rgba(0,216,74,0.1)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1 space-y-4">
            <button onClick={() => navigateTo('home')} className="flex items-center gap-2 group focus:outline-none">
              <div className="p-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, #00d84a, #00a86b)' }}><Sparkles className="h-5 w-5 text-white" /></div>
              <span className="font-space font-bold text-lg tracking-wider" style={{ background: 'linear-gradient(135deg, #00d84a, #ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{siteSettings.logoText}</span>
            </button>
            <p className="text-xs leading-relaxed" style={{ color: '#6b9c82' }}>Discover trusted gaming apps with smooth gameplay, instant withdrawals, and rewarding contests.</p>
            <div className="space-y-2">
              <a href={siteSettings.telegramLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-xl border transition-all duration-200" style={{ backgroundColor: 'rgba(0,216,74,0.08)', borderColor: 'rgba(0,216,74,0.2)', color: '#00d84a' }}>
                <Send className="h-3.5 w-3.5" /><span>Join Telegram Channel</span>
              </a>
              <a href={`mailto:${siteSettings.contactEmail}`} className="flex items-center gap-2 text-xs transition-colors" style={{ color: '#6b9c82' }}>
                <Mail className="h-3.5 w-3.5" style={{ color: '#00a86b' }} /><span>{siteSettings.contactEmail}</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-space font-bold text-xs uppercase tracking-widest mb-4" style={{ color: '#b8e6c8' }}>Categories</h4>
            <ul className="space-y-2">
              {categories.slice(0, 7).map((cat) => (
                <li key={cat.id}><button onClick={() => navigateTo('category', { categorySlug: cat.slug })} className="text-xs transition-colors duration-200" style={{ color: '#6b9c82' }}>{cat.name}</button></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-space font-bold text-xs uppercase tracking-widest mb-4" style={{ color: '#b8e6c8' }}>Resources</h4>
            <ul className="space-y-2">
              {[
                { page: 'about', icon: Users, label: 'About Us' },
                { page: 'faq', icon: HelpCircle, label: 'FAQ & Help' },
                { page: 'privacy', icon: Shield, label: 'Privacy Policy' },
                { page: 'disclaimer', icon: AlertTriangle, label: 'Disclaimer' },
                { page: 'terms', icon: FileText, label: 'Terms & Conditions' }
              ].map(({ page, icon: Icon, label }) => (
                <li key={page}><button onClick={() => navigateTo(page)} className="flex items-center gap-2 text-xs transition-colors" style={{ color: '#6b9c82' }}><Icon className="h-3.5 w-3.5" style={{ color: '#00a86b', opacity: 0.6 }} /><span>{label}</span></button></li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-space font-bold text-xs uppercase tracking-widest" style={{ color: '#b8e6c8' }}>Weekly Updates</h4>
            <p className="text-xs leading-relaxed" style={{ color: '#6b9c82' }}>Get the latest game alerts, bonus codes, and exclusive promotions.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing!'); }} className="flex gap-2">
              <input type="email" placeholder="Enter email..." required className="flex-1 px-3 py-2 rounded-xl border text-xs focus:outline-none focus:ring-1" style={{ backgroundColor: 'rgba(0,59,47,0.4)', borderColor: 'rgba(0,216,74,0.15)', color: '#e0ffe8' }} />
              <button type="submit" className="px-4 py-2 rounded-xl text-white font-bold text-xs cursor-pointer transition-colors" style={{ background: 'linear-gradient(135deg, #00d84a, #00a86b)' }}>Join</button>
            </form>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center" style={{ borderColor: 'rgba(0,216,74,0.08)' }}>
          <p className="text-[11px] leading-relaxed max-w-3xl" style={{ color: '#4a7a62' }}>{siteSettings.footerText}</p>
          <div className="text-[11px] font-bold whitespace-nowrap" style={{ color: '#4a7a62' }}>Powered by <span style={{ color: '#00d84a' }}>Vite</span> & <span style={{ color: '#ffd700' }}>React</span></div>
        </div>
      </div>
    </footer>
  );
};
