import React, { useState } from 'react';
import { Star, Send, ShieldAlert, Check, X, ThumbsUp, HelpCircle, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { SEOHead, JSONLD, Breadcrumb } from '../components/SEO';
import { AdBanner } from '../components/AdBanner';
import { RelatedApps } from '../components/RelatedContent';

export const AppDetails: React.FC = () => {
  const { apps, categories, comments, addComment, siteSettings, navigateTo, viewParams, incrementAppClicks } = useApp();
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentRating, setCommentRating] = useState(5);
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  const appSlug = viewParams?.appSlug;
  const app = apps.find((a) => a.slug === appSlug) || apps[0];
  if (!app) return <div className="py-20 text-center" style={{ color: '#6b9c82' }}>App not found.</div>;

  const primaryCategory = categories.find((c) => c.slug === app.categories[0]);
  const approvedComments = comments.filter((c) => c.appSlug === app.slug && c.status === 'approved');

  const handleDownload = () => { incrementAppClicks(app.slug); navigateTo('redirect', { redirectAppSlug: app.slug }); };
  const handleCommentSubmit = (e: React.FormEvent) => { e.preventDefault(); if (!commentName.trim() || !commentText.trim()) return; addComment({ appSlug: app.slug, author: commentName, rating: commentRating, text: commentText }); setCommentName(''); setCommentText(''); setCommentRating(5); setCommentSubmitted(true); };

  const siteUrl = siteSettings.siteUrl || 'https://leoaizone.com';

  return (
    <>
      {/* SEO */}
      <SEOHead
        title={app.seoTitle || `${app.name} APK Download – Latest Version & Bonus | LeoAiZone`}
        description={app.seoDescription || app.shortDescription}
        keywords={app.keywords.join(', ')}
        ogImage={app.logo}
        ogType="website"
        canonicalUrl={`${siteUrl}/app/${app.slug}`}
      />
      <JSONLD type="app" data={{ name: app.name, description: app.shortDescription, rating: app.rating, downloads: app.downloads, logo: app.logo, url: `${siteUrl}/app/${app.slug}` }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fade-in">
        {/* Breadcrumb */}
        <Breadcrumb items={[
          { label: 'Home', href: siteUrl },
          { label: primaryCategory?.name || 'Games', href: `${siteUrl}/category/${app.categories[0]}` },
          { label: app.name }
        ]} />

        {/* Hero */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden" style={{ boxShadow: '0 0 40px rgba(0,216,74,0.08)' }}>
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: 'rgba(0,216,74,0.04)' }} />
          <img src={app.logo} alt={app.name} className="h-24 w-24 sm:h-32 sm:w-32 rounded-3xl object-cover border-2 shadow-xl self-center md:self-start shrink-0" style={{ borderColor: 'rgba(0,216,74,0.2)' }} />
          <div className="flex-1 space-y-4 text-center md:text-left min-w-0 w-full relative z-10">
            <div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
                {app.categories.map((catSlug) => {
                  const cat = categories.find(c => c.slug === catSlug);
                  return cat ? <span key={catSlug} className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-lg" style={{ color: '#00d84a', backgroundColor: 'rgba(0,216,74,0.08)' }}>{cat.name}</span> : null;
                })}
                {app.isTrending && <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-lg" style={{ color: '#ffd700', backgroundColor: 'rgba(255,215,0,0.08)' }}>🔥 Trending</span>}
              </div>
              <h1 className="font-space font-extrabold text-3xl sm:text-4xl" style={{ color: '#e0ffe8' }}>{app.name}</h1>
              <p className="text-sm mt-2 leading-relaxed max-w-2xl" style={{ color: '#8fb8a3' }}>{app.shortDescription}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm" style={{ color: '#6b9c82' }}>
              <div className="flex items-center gap-1.5"><Star className="h-5 w-5 fill-yellow-400 text-yellow-400" /><span className="font-bold" style={{ color: '#ffd700' }}>{app.rating}</span></div>
              <div className="text-xs font-semibold uppercase tracking-wider">{app.downloads + 200}+ Downloads</div>
            </div>
            
            {/* Download APK + Join Telegram Section */}
            <div className="pt-4 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={handleDownload} className="btn-gaming flex items-center justify-center gap-2 text-sm">
                  <Download className="h-5 w-5" /><span>Download APK</span>
                </button>
                <a href={siteSettings.telegramLink} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all"
                  style={{ backgroundColor: 'rgba(0,136,255,0.1)', border: '1px solid rgba(0,136,255,0.25)', color: '#0088ff', boxShadow: '0 0 15px rgba(0,136,255,0.1)' }}>
                  <Send className="h-4 w-4" /><span>Join Telegram Channel</span>
                </a>
              </div>
              <p className="text-xs flex items-center gap-1.5" style={{ color: '#6b9c82' }}>
                <HelpCircle className="h-3.5 w-3.5" style={{ color: '#00d84a' }} />
                {app.telegramText || 'Get latest APK updates, bonus alerts, and new Yono games instantly.'}
              </p>
              <div className="flex items-center gap-4 text-[10px]" style={{ color: '#4a7a62' }}>
                <span className="flex items-center gap-1"><ShieldAlert className="h-3 w-3" style={{ color: '#00d84a' }} /> Verified Safe</span>
                <span className="flex items-center gap-1"><Check className="h-3 w-3" style={{ color: '#ffd700' }} /> Official Source</span>
                <span className="flex items-center gap-1"><Download className="h-3 w-3" style={{ color: '#00a86b' }} /> {app.downloads}+ Downloads</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ad - Between Hero and Content */}
        <AdBanner position="app-detail" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Premium Screenshot Gallery */}
            <ScreenshotGallery screenshots={app.screenshots} appName={app.name} />

            {/* Review */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              <h2 className="font-space font-extrabold text-xl pb-3 border-b flex items-center gap-2" style={{ color: '#e0ffe8', borderColor: 'rgba(0,216,74,0.08)' }}><ShieldAlert className="h-5 w-5" style={{ color: '#00d84a' }} /><span>Expert Review</span></h2>
              <div className="text-sm leading-relaxed space-y-4" style={{ color: '#8fb8a3' }}><p>{app.description}</p></div>
              <div className="space-y-4 pt-4">
                <h3 className="font-space font-bold text-base" style={{ color: '#b8e6c8' }}>Key Features</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {app.features.map((feat, idx) => (<li key={idx} className="flex gap-2.5 items-start text-xs" style={{ color: '#8fb8a3' }}><Check className="h-4 w-4 shrink-0 mt-0.5" style={{ color: '#00d84a' }} /><span>{feat}</span></li>))}
                </ul>
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass-panel rounded-3xl p-6" style={{ borderColor: 'rgba(0,216,74,0.15)' }}>
                <h3 className="font-space font-bold text-sm uppercase tracking-widest flex items-center gap-2 mb-4" style={{ color: '#00d84a' }}><ThumbsUp className="h-4.5 w-4.5" /><span>Pros</span></h3>
                <ul className="space-y-3">{app.pros.map((pro, idx) => (<li key={idx} className="flex gap-2 items-start text-xs" style={{ color: '#8fb8a3' }}><Check className="h-4 w-4 shrink-0 mt-0.5" style={{ color: '#00d84a' }} /><span>{pro}</span></li>))}</ul>
              </div>
              <div className="glass-panel rounded-3xl p-6" style={{ borderColor: 'rgba(255,215,0,0.1)' }}>
                <h3 className="font-space font-bold text-sm uppercase tracking-widest flex items-center gap-2 mb-4" style={{ color: '#ffd700' }}><X className="h-4.5 w-4.5" /><span>Cons</span></h3>
                <ul className="space-y-3">{app.cons.map((con, idx) => (<li key={idx} className="flex gap-2 items-start text-xs" style={{ color: '#8fb8a3' }}><X className="h-4 w-4 shrink-0 mt-0.5" style={{ color: '#ffd700' }} /><span>{con}</span></li>))}</ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Rating */}
            <div className="glass-panel rounded-3xl p-6 space-y-6 relative overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              <h3 className="font-space font-bold text-base pb-3 border-b" style={{ color: '#e0ffe8', borderColor: 'rgba(0,216,74,0.08)' }}>Rating Score</h3>
              <div className="text-center py-4 rounded-2xl" style={{ backgroundColor: 'rgba(0,59,47,0.3)' }}>
                <div className="text-5xl font-space font-extrabold" style={{ background: 'linear-gradient(135deg, #00d84a, #ffd700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{app.rating}</div>
                <p className="text-xs font-bold uppercase tracking-wider mt-1" style={{ color: '#6b9c82' }}>Excellent Score</p>
              </div>
              <div className="space-y-4">
                {[{ label: 'Features', score: app.ratingBreakdown.features }, { label: 'Performance', score: app.ratingBreakdown.performance }, { label: 'Value', score: app.ratingBreakdown.pricing }, { label: 'Support', score: app.ratingBreakdown.support }].map((b) => (
                  <div key={b.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold" style={{ color: '#8fb8a3' }}><span>{b.label}</span><span style={{ color: '#00d84a' }}>{b.score} / 5.0</span></div>
                    <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(0,59,47,0.4)' }}><div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, #00d84a, #ffd700)', width: `${(b.score / 5) * 100}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Telegram CTA */}
            <div className="glass-panel rounded-3xl p-6 text-center space-y-4" style={{ background: 'linear-gradient(135deg, rgba(2,27,22,0.8), rgba(0,59,47,0.3))' }}>
              <div className="mx-auto p-3 rounded-full w-12 h-12 flex items-center justify-center animate-bounce" style={{ backgroundColor: 'rgba(0,136,255,0.1)', border: '1px solid rgba(0,136,255,0.2)' }}><Send className="h-5 w-5" style={{ color: '#0088ff' }} /></div>
              <h3 className="font-space font-bold text-base" style={{ color: '#e0ffe8' }}>Join Telegram Updates</h3>
              <p className="text-xs leading-relaxed" style={{ color: '#6b9c82' }}>Get bonus codes and APK update alerts.</p>
              <a href={siteSettings.telegramLink} target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all" style={{ background: 'linear-gradient(135deg, #0088ff, #0066cc)', color: 'white', boxShadow: '0 0 15px rgba(0,136,255,0.3)' }}><Send className="h-3.5 w-3.5" /><span>Join Telegram</span></a>
            </div>

            {/* Sidebar Ad */}
            <AdBanner position="sidebar" />

            {/* Related Games */}
            <RelatedApps currentAppId={app.id} limit={4} />
          </div>
        </div>

        {/* Comments */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-8" style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
          <div className="flex justify-between items-end pb-4 border-b" style={{ borderColor: 'rgba(0,216,74,0.08)' }}>
            <div className="space-y-1">
              <h2 className="font-space font-extrabold text-xl" style={{ color: '#e0ffe8' }}>User Reviews</h2>
              <p className="text-xs flex items-center gap-1.5 font-semibold" style={{ color: '#6b9c82' }}><HelpCircle className="h-3.5 w-3.5" style={{ color: '#00d84a' }} /><span>Manual moderation only.</span></p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-lg" style={{ color: '#00d84a', backgroundColor: 'rgba(0,216,74,0.08)' }}>{approvedComments.length} Verified</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              {approvedComments.length > 0 ? approvedComments.map((com) => (
                <div key={com.id} className="p-4 rounded-2xl space-y-2" style={{ backgroundColor: 'rgba(0,59,47,0.2)', border: '1px solid rgba(0,216,74,0.06)' }}>
                  <div className="flex justify-between items-center"><span className="font-bold text-xs" style={{ color: '#b8e6c8' }}>{com.author}</span><span className="text-[10px]" style={{ color: '#4a7a62' }}>{com.date}</span></div>
                  <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => (<Star key={i} className="h-3 w-3" style={{ color: i < com.rating ? '#ffd700' : '#1a3d2e', fill: i < com.rating ? '#ffd700' : 'none' }} />))}</div>
                  <p className="text-xs leading-relaxed" style={{ color: '#8fb8a3' }}>{com.text}</p>
                </div>
              )) : <div className="py-8 text-center text-xs" style={{ color: '#4a7a62' }}>No reviews yet.</div>}
            </div>
            <div className="p-6 rounded-2xl space-y-4" style={{ backgroundColor: 'rgba(0,59,47,0.2)', border: '1px solid rgba(0,216,74,0.06)' }}>
              <h3 className="font-space font-bold text-sm" style={{ color: '#b8e6c8' }}>Submit Review</h3>
              {commentSubmitted ? (
                <div className="p-4 rounded-xl text-center space-y-2" style={{ backgroundColor: 'rgba(0,216,74,0.06)', border: '1px solid rgba(0,216,74,0.15)' }}>
                  <Check className="h-6 w-6 mx-auto" style={{ color: '#00d84a' }} /><h4 className="font-bold text-xs" style={{ color: '#00d84a' }}>Review Submitted!</h4>
                  <button onClick={() => setCommentSubmitted(false)} className="text-xs underline" style={{ color: '#00d84a' }}>Submit another</button>
                </div>
              ) : (
                <form onSubmit={handleCommentSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5"><label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>Username</label><input type="text" value={commentName} onChange={(e) => setCommentName(e.target.value)} required className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1" style={{ backgroundColor: 'rgba(0,59,47,0.3)', border: '1px solid rgba(0,216,74,0.1)', color: '#e0ffe8' }} /></div>
                    <div className="space-y-1.5"><label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>Rating</label><select value={commentRating} onChange={(e) => setCommentRating(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none" style={{ backgroundColor: 'rgba(0,59,47,0.3)', border: '1px solid rgba(0,216,74,0.1)', color: '#e0ffe8' }}><option value="5">⭐⭐⭐⭐⭐</option><option value="4">⭐⭐⭐⭐</option><option value="3">⭐⭐⭐</option><option value="2">⭐⭐</option><option value="1">⭐</option></select></div>
                  </div>
                  <div className="space-y-1.5"><label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>Review</label><textarea rows={4} value={commentText} onChange={(e) => setCommentText(e.target.value)} required className="w-full px-3 py-2 rounded-xl text-xs focus:outline-none resize-y" style={{ backgroundColor: 'rgba(0,59,47,0.3)', border: '1px solid rgba(0,216,74,0.1)', color: '#e0ffe8' }} /></div>
                  <button type="submit" className="btn-gaming w-full flex items-center justify-center gap-2 text-xs"><Send className="h-3.5 w-3.5" /><span>Submit Review</span></button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
