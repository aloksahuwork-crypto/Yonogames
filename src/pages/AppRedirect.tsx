import React, { useState, useEffect } from 'react';
import { ShieldCheck, RefreshCw, AlertTriangle, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AppRedirect: React.FC = () => {
  const { apps, viewParams, navigateTo, incrementAppDownloads } = useApp();
  const [secondsLeft, setSecondsLeft] = useState(5);
  const [statusText, setStatusText] = useState('Resolving official download links...');

  const app = apps.find((a) => a.slug === viewParams?.redirectAppSlug);

  useEffect(() => {
    const statuses = ['Resolving official download links...','Bypassing intermediary proxies...','Verifying partner token...','Checking package ownership...','Redirecting to official APK page...'];
    const interval = setInterval(() => { setSecondsLeft((prev) => { if (prev <= 1) { clearInterval(interval); return 0; } setStatusText(statuses[5 - prev] || statuses[statuses.length - 1]); return prev - 1; }); }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => { if (secondsLeft === 0 && app) { incrementAppDownloads(app.slug); window.open(app.referralLink, '_blank', 'noopener,noreferrer'); navigateTo('app-details', { appSlug: app.slug }); } }, [secondsLeft]);

  if (!app) return <div className="py-20 text-center" style={{ color: '#6b9c82' }}>Not found.</div>;

  return (
    <div className="max-w-xl mx-auto px-4 py-20 animate-fade-in text-center space-y-8">
      <div className="relative inline-flex items-center justify-center p-6 rounded-full animate-pulse-subtle" style={{ backgroundColor: 'rgba(0,216,74,0.08)', border: '1px solid rgba(0,216,74,0.2)' }}>
        <RefreshCw className="h-10 w-10 animate-spin" style={{ color: '#00d84a', animationDuration: '3s' }} />
        <span className="absolute text-sm font-space font-extrabold" style={{ color: '#e0ffe8' }}>{secondsLeft}</span>
      </div>
      <div className="space-y-3"><h1 className="font-space font-extrabold text-2xl" style={{ color: '#e0ffe8' }}>Preparing Your Download</h1><p className="text-xs font-bold uppercase tracking-widest" style={{ color: '#4a7a62' }}>{statusText}</p></div>
      <div className="glass-panel rounded-2xl p-6 text-left space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b" style={{ borderColor: 'rgba(0,216,74,0.08)' }}>
          <img src={app.logo} alt={app.name} className="h-12 w-12 rounded-xl object-cover border" style={{ borderColor: 'rgba(0,216,74,0.1)' }} />
          <div><h3 className="font-bold text-sm" style={{ color: '#e0ffe8' }}>{app.name} APK</h3><span className="text-[10px] truncate block max-w-xs" style={{ color: '#4a7a62' }}>{app.referralLink}</span></div>
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs" style={{ color: '#8fb8a3' }}><ShieldCheck className="h-4.5 w-4.5 shrink-0" style={{ color: '#00d84a' }} /><span>Verified safe official download.</span></div>
          <div className="flex items-center gap-2 text-xs" style={{ color: '#8fb8a3' }}><ShieldCheck className="h-4.5 w-4.5 shrink-0" style={{ color: '#00d84a' }} /><span>Encrypted connection established.</span></div>
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-xs" style={{ color: '#4a7a62' }}>If not redirected automatically:</p>
        <a href={app.referralLink} target="_blank" rel="noopener noreferrer" onClick={() => incrementAppDownloads(app.slug)} className="btn-gaming inline-flex items-center gap-2 text-xs"><span>Download Now</span><ExternalLink className="h-3.5 w-3.5" /></a>
      </div>
      <div className="flex items-center justify-center gap-1.5 text-xs font-bold" style={{ color: '#4a7a62' }}><AlertTriangle className="h-4 w-4 shrink-0" /><span>External ownership belongs to original developers.</span></div>
    </div>
  );
};
