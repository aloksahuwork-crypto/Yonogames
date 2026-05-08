import React, { useState } from 'react';
import { Sparkles, Menu, X, Layout } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header: React.FC = () => {
  const { currentView, viewParams, navigateTo, siteSettings, navItems } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: string, params?: any) => {
    navigateTo(view, params);
    setMobileMenuOpen(false);
  };

  const isActive = (item: any) => {
    if (currentView === item.view) {
      if (item.params?.categorySlug && viewParams?.categorySlug === item.params.categorySlug) return true;
      if (item.params?.allAppsFilter && viewParams?.allAppsFilter === item.params.allAppsFilter) return true;
      if (currentView === 'home' && item.view === 'home') return true;
      if (currentView === 'blog-post' && item.view === 'blog-post') return true;
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b transition-all duration-300"
      style={{ backgroundColor: 'rgba(2,27,22,0.92)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderColor: 'rgba(0,216,74,0.15)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => handleNavClick('home')} className="flex items-center gap-2 group cursor-pointer focus:outline-none">
            <div className="p-1.5 rounded-lg group-hover:rotate-6 transition-transform duration-300" style={{ background: 'linear-gradient(135deg, #00d84a, #00a86b)' }}>
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="font-space font-bold text-lg md:text-xl tracking-wider" style={{ background: 'linear-gradient(135deg, #00d84a, #ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {siteSettings.logoText}
            </span>
          </button>

          <nav className="hidden xl:flex items-center gap-1">
            {navItems.filter(item => item.active).slice(0, 8).map((item) => {
              const active = isActive(item);
              return (
                <button key={item.label} onClick={() => handleNavClick(item.view, item.params)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${active ? '' : ''}`}
                  style={{
                    backgroundColor: active ? 'rgba(0,216,74,0.12)' : 'transparent',
                    color: active ? '#00d84a' : '#8fb8a3',
                    border: active ? '1px solid rgba(0,216,74,0.25)' : '1px solid transparent',
                    boxShadow: active ? '0 0 15px rgba(0,216,74,0.15)' : 'none'
                  }}>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => handleNavClick('admin')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200"
              style={{
                backgroundColor: currentView === 'admin' ? 'rgba(255,215,0,0.1)' : 'rgba(0,59,47,0.5)',
                borderColor: currentView === 'admin' ? 'rgba(255,215,0,0.3)' : 'rgba(0,216,74,0.15)',
                color: currentView === 'admin' ? '#ffd700' : '#8fb8a3',
                boxShadow: currentView === 'admin' ? '0 0 15px rgba(255,215,0,0.1)' : 'none'
              }}>
              <Layout className="h-3.5 w-3.5" /><span>Admin</span>
            </button>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-lg border" style={{ backgroundColor: 'rgba(0,59,47,0.5)', borderColor: 'rgba(0,216,74,0.15)', color: '#8fb8a3' }}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-b p-4 space-y-2 animate-fade-in shadow-2xl" style={{ backgroundColor: 'rgba(2,27,22,0.97)', borderColor: 'rgba(0,216,74,0.1)' }}>
          <div className="grid grid-cols-2 gap-2">
            {navItems.filter(item => item.active).map((item) => (
              <button key={item.label} onClick={() => handleNavClick(item.view, item.params)}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all"
                style={{ backgroundColor: isActive(item) ? 'rgba(0,216,74,0.12)' : 'rgba(0,59,47,0.3)', color: isActive(item) ? '#00d84a' : '#8fb8a3', border: isActive(item) ? '1px solid rgba(0,216,74,0.2)' : '1px solid rgba(0,216,74,0.08)' }}>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="pt-2 border-t" style={{ borderColor: 'rgba(0,216,74,0.1)' }}>
            <button onClick={() => handleNavClick('admin')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all"
              style={{ backgroundColor: 'rgba(255,215,0,0.08)', borderColor: 'rgba(255,215,0,0.2)', color: '#ffd700' }}>
              <Layout className="h-4 w-4" /><span>Admin Dashboard</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
