import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PromotedPopup } from './components/PromotedPopup';
import { Home } from './pages/Home';
import { AppDetails } from './pages/AppDetails';
import { BlogDetails } from './pages/BlogDetails';
import { CategoryView } from './pages/CategoryView';
import { AdminDashboard } from './pages/AdminDashboard';
import { AllAppsView } from './pages/AllAppsView';
import { AppRedirect } from './pages/AppRedirect';
import { AboutUs, ContactUs, PrivacyPolicy, Disclaimer, TermsAndConditions, FAQ } from './pages/StaticPages';

const AppContent: React.FC = () => {
  const { currentView, siteSettings, supabaseStatus, isLoadingData, toasts, dismissToast, testConnection } = useApp();

  // Dynamic favicon
  React.useEffect(() => {
    if (siteSettings.faviconUrl) {
      let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = siteSettings.faviconUrl;
    }
  }, [siteSettings.faviconUrl]);

  const renderView = () => {
    switch (currentView) {
      case 'home': return <Home />;
      case 'app-details': return <AppDetails />;
      case 'blog-post': return <BlogDetails />;
      case 'category': return <CategoryView />;
      case 'admin': return <AdminDashboard />;
      case 'all-apps': return <AllAppsView />;
      case 'redirect': return <AppRedirect />;
      case 'about': return <AboutUs />;
      case 'contact': return <ContactUs />;
      case 'privacy': return <PrivacyPolicy />;
      case 'disclaimer': return <Disclaimer />;
      case 'terms': return <TermsAndConditions />;
      case 'faq': return <FAQ />;
      default: return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#021b16', color: '#e0ffe8' }}>
      <Header />
      <main className="flex-grow">{renderView()}</main>
      <Footer />
      <PromotedPopup />
      <div className="fixed left-3 bottom-3 z-[60] hidden sm:block">
        <button
          onClick={testConnection}
          className="rounded-full px-3 py-1.5 text-[11px] font-bold shadow-lg transition-all"
          style={{
            backgroundColor:
              supabaseStatus.state === 'connected'
                ? 'rgba(0,216,74,0.12)'
                : supabaseStatus.state === 'error'
                  ? 'rgba(244,63,94,0.12)'
                  : 'rgba(255,215,0,0.12)',
            border:
              supabaseStatus.state === 'connected'
                ? '1px solid rgba(0,216,74,0.35)'
                : supabaseStatus.state === 'error'
                  ? '1px solid rgba(244,63,94,0.35)'
                  : '1px solid rgba(255,215,0,0.35)',
            color:
              supabaseStatus.state === 'connected'
                ? '#00d84a'
                : supabaseStatus.state === 'error'
                  ? '#fb7185'
                  : '#ffd700',
            backdropFilter: 'blur(10px)',
          }}
          title={supabaseStatus.message}
        >
          {isLoadingData
            ? 'Checking database...'
            : supabaseStatus.state === 'connected'
              ? 'Connected to Supabase ✅'
              : supabaseStatus.state === 'error'
                ? 'Connection Failed ❌'
                : 'Using Demo Mode ⚠️'}
        </button>
      </div>
      <div className="fixed right-3 bottom-3 z-[70] flex max-w-sm flex-col gap-2">
        {toasts.map((toast) => (
          <button
            key={toast.id}
            onClick={() => dismissToast(toast.id)}
            className="rounded-2xl px-4 py-3 text-left text-xs font-semibold shadow-2xl"
            style={{
              backgroundColor: 'rgba(2,27,22,0.96)',
              border:
                toast.type === 'success'
                  ? '1px solid rgba(0,216,74,0.35)'
                  : toast.type === 'error'
                    ? '1px solid rgba(244,63,94,0.35)'
                    : toast.type === 'warning'
                      ? '1px solid rgba(255,215,0,0.35)'
                      : '1px solid rgba(0,136,255,0.35)',
              color:
                toast.type === 'success'
                  ? '#00d84a'
                  : toast.type === 'error'
                    ? '#fb7185'
                    : toast.type === 'warning'
                      ? '#ffd700'
                      : '#60a5fa',
            }}
          >
            {toast.message}
          </button>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
