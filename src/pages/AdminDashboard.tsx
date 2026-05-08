import React, { useState } from 'react';
import { Layout, Plus, Edit2, Trash2, Settings, FileText, BarChart2, Layers, MessageSquare, Sparkles, Check, X, Lock, Unlock, AlertCircle, FileEdit, Megaphone } from 'lucide-react';
import { useApp, AppItem } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { apps, blogPosts, categories, comments, siteSettings, pageContent, searchKeywords, adSlots,
    addApp, editApp, deleteApp, addBlogPost, editBlogPost, deleteBlogPost, addCategory, editCategory, deleteCategory,
    approveComment, deleteComment, updateSiteSettings, updatePageContent, addAdSlot, editAdSlot, deleteAdSlot } = useApp();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  // App Form
  const [isAppFormOpen, setIsAppFormOpen] = useState(false);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['rummy-games']);
  const [appForm, setAppForm] = useState({
    name: '', slug: '', logo: '', screenshots: '', description: '', shortDescription: '',
    features: '', pros: '', cons: '', tags: 'Rummy,Bonus', keywords: 'yono rummy, rummy app',
    rating: 4.5, referralLink: '', telegramText: '',
    showInLatestPopup: false, isFeatured: false, isTrending: false, isMostRated: false,
    seoTitle: '', seoDescription: '', indexStatus: 'index' as 'index' | 'noindex'
  });

  // Blog Form
  const [isBlogFormOpen, setIsBlogFormOpen] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState({
    title: '', slug: '', content: '', excerpt: '', featuredImage: '',
    appSlug: '', type: 'review' as 'review' | 'comparison' | 'tutorial' | 'alternatives' | 'tips',
    category: 'rummy-games', author: 'Gaming Expert', readTime: '5 min',
    seoTitle: '', seoDescription: '', published: true
  });

  // Category Form
  const [isCatFormOpen, setIsCatFormOpen] = useState(false);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catForm, setCatForm] = useState({ name: '', slug: '', description: '', iconName: 'Star' });

  // Page editing
  const [editableAbout, setEditableAbout] = useState(pageContent.aboutUs);
  const [editablePrivacy, setEditablePrivacy] = useState(pageContent.privacyPolicy);
  const [editableDisclaimer, setEditableDisclaimer] = useState(pageContent.disclaimer);
  const [editableTerms, setEditableTerms] = useState(pageContent.termsAndConditions);

  const handleLogin = (e: React.FormEvent) => { e.preventDefault(); if (passcode === 'Jack@143Alok') { setIsAuthenticated(true); setAuthError(''); } else { setAuthError('Invalid passcode. Hint: Enter Password'); } };

  const handleAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: appForm.name, slug: appForm.slug || appForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      logo: appForm.logo || 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=300&q=80',
      screenshots: appForm.screenshots ? appForm.screenshots.split(',').map((s: string) => s.trim()).filter(Boolean) : [],
      description: appForm.description, shortDescription: appForm.shortDescription,
      features: appForm.features.split(',').map((f: string) => f.trim()).filter(Boolean),
      pros: appForm.pros.split(',').map((p: string) => p.trim()).filter(Boolean),
      cons: appForm.cons.split(',').map((c: string) => c.trim()).filter(Boolean),
      categories: selectedCategories,
      tags: appForm.tags.split(',').map((t: string) => t.trim()).filter(Boolean),
      keywords: appForm.keywords.split(',').map((k: string) => k.trim()).filter(Boolean),
      rating: Number(appForm.rating),
      ratingBreakdown: { features: Number(appForm.rating), performance: Number(appForm.rating) - 0.1, pricing: Number(appForm.rating) - 0.3, support: Number(appForm.rating) - 0.2 },
      referralLink: appForm.referralLink, telegramText: appForm.telegramText,
      showInLatestPopup: appForm.showInLatestPopup, isFeatured: appForm.isFeatured, isTrending: appForm.isTrending, isMostRated: appForm.isMostRated,
      seoTitle: appForm.seoTitle || appForm.name, seoDescription: appForm.seoDescription || appForm.shortDescription,
      indexStatus: appForm.indexStatus
    };
    if (editingAppId) editApp(editingAppId, payload); else addApp(payload);
    setIsAppFormOpen(false); setEditingAppId(null);
  };

  const handleEditAppClick = (app: AppItem) => {
    setEditingAppId(app.id);
    setSelectedCategories(app.categories);
    setAppForm({ name: app.name, slug: app.slug, logo: app.logo, screenshots: app.screenshots.join(','), description: app.description, shortDescription: app.shortDescription, features: app.features.join(','), pros: app.pros.join(','), cons: app.cons.join(','), tags: app.tags.join(','), keywords: app.keywords.join(','), rating: app.rating, referralLink: app.referralLink, telegramText: app.telegramText, showInLatestPopup: app.showInLatestPopup, isFeatured: app.isFeatured, isTrending: app.isTrending, isMostRated: app.isMostRated, seoTitle: app.seoTitle, seoDescription: app.seoDescription, indexStatus: app.indexStatus });
    setIsAppFormOpen(true);
  };

  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...blogForm, slug: blogForm.slug || blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
    if (editingBlogId) editBlogPost(editingBlogId, payload); else addBlogPost(payload);
    setIsBlogFormOpen(false); setEditingBlogId(null);
  };

  const handleCatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...catForm, slug: catForm.slug || catForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
    if (editingCatId) editCategory(editingCatId, payload); else addCategory(payload);
    setIsCatFormOpen(false); setEditingCatId(null);
  };

  const handleUpdatePages = () => { updatePageContent({ aboutUs: editableAbout, privacyPolicy: editablePrivacy, disclaimer: editableDisclaimer, termsAndConditions: editableTerms }); alert('Pages updated!'); };

  const toggleCategory = (slug: string) => {
    setSelectedCategories(prev => prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]);
  };

  const totalClicks = apps.reduce((s, a) => s + a.clicks, 0);
  const totalDownloads = apps.reduce((s, a) => s + a.downloads, 0);
  const conversionRate = totalClicks > 0 ? ((totalDownloads / totalClicks) * 100).toFixed(1) : '0';
  const pendingComments = comments.filter((c) => c.status === 'pending');

  const inpCls = "w-full px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-1";
  const inpStyle = { backgroundColor: 'rgba(0,59,47,0.3)', border: '1px solid rgba(0,216,74,0.1)', color: '#e0ffe8' };
  const labelCls = "text-[9px] font-bold uppercase tracking-widest";
  const labelStyle = { color: '#6b9c82' };
  const btnPrimary = "px-6 py-2 rounded-xl font-extrabold text-xs cursor-pointer transition-all";
  const btnPrimaryStyle = { background: 'linear-gradient(135deg, #00d84a, #00a86b)', color: 'white' };
  const btnCancel = "px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all";
  const btnCancelStyle = { backgroundColor: 'rgba(0,59,47,0.3)', border: '1px solid rgba(0,216,74,0.1)', color: '#8fb8a3' };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 animate-fade-in">
        <div className="glass-panel p-8 rounded-3xl text-center space-y-6" style={{ boxShadow: '0 0 40px rgba(0,216,74,0.1)' }}>
          <div className="p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto" style={{ backgroundColor: 'rgba(0,216,74,0.08)', border: '1px solid rgba(0,216,74,0.15)' }}><Lock className="h-8 w-8 animate-pulse-subtle" style={{ color: '#ffd700' }} /></div>
          <div className="space-y-1.5"><h1 className="font-space font-extrabold text-xl" style={{ color: '#e0ffe8' }}>Admin Security</h1><p className="text-xs" style={{ color: '#6b9c82' }}>Enter passcode to access admin panel.</p></div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1 text-left"><label className={labelCls} style={labelStyle}>Passcode</label><input type="password" value={passcode} onChange={(e) => setPasscode(e.target.value)} required placeholder="Call Me Dad" className={inpCls} style={inpStyle} /></div>
            {authError && <div className="flex items-center gap-1.5 text-xs text-rose-400 p-2.5 rounded-lg" style={{ backgroundColor: 'rgba(244,63,94,0.06)', border: '1px solid rgba(244,63,94,0.15)' }}><AlertCircle className="h-4 w-4 shrink-0" /><span>{authError}</span></div>}
            <button type="submit" className="btn-gaming w-full text-sm">Unlock Dashboard</button>
          </form>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Layout },
    { id: 'apps', label: 'Apps', icon: Sparkles, count: apps.length },
    { id: 'blogs', label: 'Blogs', icon: FileText, count: blogPosts.length },
    { id: 'categories', label: 'Categories', icon: Layers, count: categories.length },
    { id: 'comments', label: 'Comments', icon: MessageSquare, count: pendingComments.length },
    { id: 'ads', label: 'Ads Manager', icon: Megaphone, count: adSlots.filter(a => a.enabled).length },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'pages', label: 'Pages', icon: FileEdit },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b mb-8" style={{ borderColor: 'rgba(0,216,74,0.08)' }}>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest" style={{ color: '#ffd700' }}><Unlock className="h-4 w-4" style={{ color: '#00d84a' }} /><span>Admin Workspace</span></div>
          <h1 className="font-space font-extrabold text-2xl sm:text-3xl" style={{ color: '#e0ffe8' }}>Admin Control Panel</h1>
        </div>
        <button onClick={() => setIsAuthenticated(false)} className="px-4 py-2 rounded-xl text-xs font-bold transition-all" style={btnCancelStyle}>Lock Dashboard</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => { setActiveTab(tab.id); setIsAppFormOpen(false); setIsBlogFormOpen(false); setIsCatFormOpen(false); }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer"
                style={{ backgroundColor: isActive ? 'rgba(0,216,74,0.08)' : 'transparent', border: isActive ? '1px solid rgba(0,216,74,0.2)' : '1px solid transparent', color: isActive ? '#00d84a' : '#6b9c82' }}>
                <div className="flex items-center gap-2.5"><Icon className="h-4 w-4 shrink-0" /><span>{tab.label}</span></div>
                {tab.count !== undefined && <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ backgroundColor: isActive ? 'rgba(0,216,74,0.15)' : 'rgba(0,59,47,0.3)', color: isActive ? '#00d84a' : '#6b9c82' }}>{tab.count}</span>}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-3 space-y-6">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Total Apps', value: apps.length, color: '#00d84a' },
                  { label: 'Blog Posts', value: blogPosts.length, color: '#00d84a' },
                  { label: 'Downloads', value: totalDownloads, color: '#00d84a' },
                  { label: 'Conversion', value: `${conversionRate}%`, color: '#ffd700' }
                ].map((stat, i) => (
                  <div key={i} className="glass-panel rounded-2xl p-5">
                    <span className="text-[10px] uppercase font-bold" style={{ color: '#6b9c82' }}>{stat.label}</span>
                    <p className="text-2xl font-space font-extrabold mt-1" style={{ color: stat.color }}>{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="glass-panel rounded-2xl p-6 space-y-4">
                <h3 style={{ ...labelStyle }} className="font-bold text-sm">Pending Comments ({pendingComments.length})</h3>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {pendingComments.length > 0 ? pendingComments.map((com) => (
                    <div key={com.id} className="p-3 rounded-xl text-xs space-y-2" style={{ backgroundColor: 'rgba(0,59,47,0.2)', border: '1px solid rgba(0,216,74,0.06)' }}>
                      <div className="flex justify-between"><span className="font-bold" style={{ color: '#b8e6c8' }}>{com.author} ({com.rating}★)</span><span style={{ color: '#00d84a' }}>{com.appSlug}</span></div>
                      <p style={{ color: '#8fb8a3' }}>{com.text}</p>
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => approveComment(com.id)} className="px-2 py-1 rounded text-[10px] font-bold" style={{ backgroundColor: 'rgba(0,216,74,0.1)', color: '#00d84a' }}>Approve</button>
                        <button onClick={() => deleteComment(com.id)} className="px-2 py-1 rounded text-[10px] font-bold" style={{ backgroundColor: 'rgba(244,63,94,0.1)', color: '#f43f5e' }}>Delete</button>
                      </div>
                    </div>
                  )) : <p className="text-xs text-center py-4" style={{ color: '#4a7a62' }}>No pending comments.</p>}
                </div>
              </div>
            </div>
          )}

          {/* APPS MANAGEMENT */}
          {activeTab === 'apps' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: 'rgba(0,216,74,0.08)' }}>
                <h3 className="font-bold text-sm" style={{ color: '#b8e6c8' }}>Manage Apps ({apps.length})</h3>
                <button onClick={() => { setEditingAppId(null); setSelectedCategories(['rummy-games']); setAppForm({ name: '', slug: '', logo: '', screenshots: '', description: '', shortDescription: '', features: 'Feature 1,Feature 2', pros: 'Pro 1', cons: 'Con 1', tags: 'Rummy', keywords: 'yono rummy', rating: 4.5, referralLink: '', telegramText: '', showInLatestPopup: false, isFeatured: false, isTrending: false, isMostRated: false, seoTitle: '', seoDescription: '', indexStatus: 'index' }); setIsAppFormOpen(true); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer" style={btnPrimaryStyle}><Plus className="h-4 w-4" /><span>Add App</span></button>
              </div>

              {isAppFormOpen && (
                <form onSubmit={handleAppSubmit} className="glass-panel rounded-2xl p-6 space-y-4">
                  <h4 className="font-bold text-xs uppercase tracking-widest pb-2 border-b" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>{editingAppId ? 'Edit App' : 'Add New App'}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Name</label><input type="text" required value={appForm.name} onChange={(e) => setAppForm({ ...appForm, name: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Slug</label><input type="text" value={appForm.slug} onChange={(e) => setAppForm({ ...appForm, slug: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Rating (1-5)</label><input type="number" step="0.1" min="1" max="5" value={appForm.rating} onChange={(e) => setAppForm({ ...appForm, rating: Number(e.target.value) })} className={inpCls} style={inpStyle} /></div>
                  </div>

                  {/* Multi-Category Selection */}
                  <div className="space-y-2">
                    <label className={labelCls} style={labelStyle}>Categories (select multiple)</label>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button key={cat.id} type="button" onClick={() => toggleCategory(cat.slug)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                          style={{ backgroundColor: selectedCategories.includes(cat.slug) ? 'rgba(0,216,74,0.12)' : 'rgba(0,59,47,0.2)', border: `1px solid ${selectedCategories.includes(cat.slug) ? 'rgba(0,216,74,0.3)' : 'rgba(0,216,74,0.06)'}`, color: selectedCategories.includes(cat.slug) ? '#00d84a' : '#6b9c82' }}>
                          {selectedCategories.includes(cat.slug) ? <Check className="h-3 w-3 inline mr-1" /> : null}{cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Logo URL</label><input type="text" value={appForm.logo} onChange={(e) => setAppForm({ ...appForm, logo: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Screenshots (comma-separated)</label><input type="text" value={appForm.screenshots} onChange={(e) => setAppForm({ ...appForm, screenshots: e.target.value })} className={inpCls} style={inpStyle} /></div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Referral Link</label><input type="text" required value={appForm.referralLink} onChange={(e) => setAppForm({ ...appForm, referralLink: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Telegram Text</label><input type="text" value={appForm.telegramText} onChange={(e) => setAppForm({ ...appForm, telegramText: e.target.value })} className={inpCls} style={inpStyle} /></div>
                  </div>

                  <div className="space-y-1"><label className={labelCls} style={labelStyle}>Short Description</label><input type="text" required value={appForm.shortDescription} onChange={(e) => setAppForm({ ...appForm, shortDescription: e.target.value })} className={inpCls} style={inpStyle} /></div>
                  <div className="space-y-1"><label className={labelCls} style={labelStyle}>Full Description</label><textarea rows={3} required value={appForm.description} onChange={(e) => setAppForm({ ...appForm, description: e.target.value })} className={`${inpCls} resize-y`} style={inpStyle} /></div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Features (comma)</label><input type="text" value={appForm.features} onChange={(e) => setAppForm({ ...appForm, features: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Pros (comma)</label><input type="text" value={appForm.pros} onChange={(e) => setAppForm({ ...appForm, pros: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Cons (comma)</label><input type="text" value={appForm.cons} onChange={(e) => setAppForm({ ...appForm, cons: e.target.value })} className={inpCls} style={inpStyle} /></div>
                  </div>

                  <div className="flex flex-wrap gap-6 items-center py-2 px-4 rounded-xl" style={{ backgroundColor: 'rgba(0,59,47,0.2)' }}>
                    {[{ key: 'isFeatured', label: 'Featured' }, { key: 'isTrending', label: 'Trending' }, { key: 'isMostRated', label: 'Most Rated' }, { key: 'showInLatestPopup', label: 'Popup Eligible' }].map(({ key, label }) => (
                      <label key={key} className="flex items-center gap-2 text-xs font-bold cursor-pointer" style={{ color: '#8fb8a3' }}>
                        <input type="checkbox" checked={(appForm as any)[key]} onChange={(e) => setAppForm({ ...appForm, [key]: e.target.checked })} />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>

                  <div className="flex justify-end gap-3 pt-3">
                    <button type="button" onClick={() => setIsAppFormOpen(false)} className={btnCancel} style={btnCancelStyle}>Cancel</button>
                    <button type="submit" className={btnPrimary} style={btnPrimaryStyle}>{editingAppId ? 'Save Changes' : 'Publish App'}</button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {apps.map((app) => (
                  <div key={app.id} className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <img src={app.logo} alt={app.name} className="h-10 w-10 rounded-xl object-cover border" style={{ borderColor: 'rgba(0,216,74,0.1)' }} />
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs" style={{ color: '#b8e6c8' }}>{app.name}</h4>
                        <div className="flex gap-1 flex-wrap mt-1">
                          {app.categories.map(c => <span key={c} className="text-[8px] px-1.5 py-0.5 rounded" style={{ backgroundColor: 'rgba(0,216,74,0.08)', color: '#00d84a' }}>{categories.find(cat => cat.slug === c)?.name}</span>)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => handleEditAppClick(app)} className="p-1.5 rounded-lg" style={{ border: '1px solid rgba(0,216,74,0.1)', color: '#6b9c82' }}><Edit2 className="h-3.5 w-3.5" /></button>
                      <button onClick={() => deleteApp(app.id)} className="p-1.5 rounded-lg" style={{ border: '1px solid rgba(244,63,94,0.1)', color: '#f43f5e' }}><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BLOGS */}
          {activeTab === 'blogs' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: 'rgba(0,216,74,0.08)' }}>
                <h3 className="font-bold text-sm" style={{ color: '#b8e6c8' }}>Blog Posts ({blogPosts.length})</h3>
                <button onClick={() => { setEditingBlogId(null); setBlogForm({ title: '', slug: '', content: '', excerpt: '', featuredImage: '', appSlug: apps[0]?.slug || '', type: 'review', category: 'rummy-games', author: 'Gaming Expert', readTime: '5 min', seoTitle: '', seoDescription: '', published: true }); setIsBlogFormOpen(true); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer" style={btnPrimaryStyle}><Plus className="h-4 w-4" /><span>New Post</span></button>
              </div>

              {isBlogFormOpen && (
                <form onSubmit={handleBlogSubmit} className="glass-panel rounded-2xl p-6 space-y-4">
                  <h4 className="font-bold text-xs uppercase tracking-widest pb-2 border-b" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>{editingBlogId ? 'Edit Post' : 'New Blog Post'}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Title</label><input type="text" required value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Link To App</label>
                      <select value={blogForm.appSlug} onChange={(e) => setBlogForm({ ...blogForm, appSlug: e.target.value })} className={inpCls} style={inpStyle}>{apps.map((a) => <option key={a.id} value={a.slug}>{a.name}</option>)}</select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Type</label>
                      <select value={blogForm.type} onChange={(e: any) => setBlogForm({ ...blogForm, type: e.target.value })} className={inpCls} style={inpStyle}><option value="review">Review</option><option value="comparison">Comparison</option><option value="tutorial">Tutorial</option><option value="alternatives">Alternatives</option><option value="tips">Tips</option></select>
                    </div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Author</label><input type="text" value={blogForm.author} onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Read Time</label><input type="text" value={blogForm.readTime} onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })} className={inpCls} style={inpStyle} /></div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>SEO Title</label><input type="text" value={blogForm.seoTitle} onChange={(e) => setBlogForm({ ...blogForm, seoTitle: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Featured Image URL</label><input type="text" value={blogForm.featuredImage} onChange={(e) => setBlogForm({ ...blogForm, featuredImage: e.target.value })} className={inpCls} style={inpStyle} /></div>
                  </div>
                  <div className="space-y-1"><label className={labelCls} style={labelStyle}>Excerpt</label><input type="text" value={blogForm.excerpt} onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })} className={inpCls} style={inpStyle} /></div>
                  <div className="space-y-1"><label className={labelCls} style={labelStyle}>Content (Markdown)</label><textarea rows={6} required value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} className={`${inpCls} resize-y font-mono`} style={inpStyle} /></div>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-xs font-bold cursor-pointer" style={{ color: '#8fb8a3' }}><input type="checkbox" checked={blogForm.published} onChange={(e) => setBlogForm({ ...blogForm, published: e.target.checked })} /><span>Published</span></label>
                  </div>
                  <div className="flex justify-end gap-3 pt-3">
                    <button type="button" onClick={() => setIsBlogFormOpen(false)} className={btnCancel} style={btnCancelStyle}>Cancel</button>
                    <button type="submit" className={btnPrimary} style={btnPrimaryStyle}>{editingBlogId ? 'Save' : 'Publish'}</button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {blogPosts.map((post) => (
                  <div key={post.id} className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-xs truncate max-w-sm" style={{ color: '#b8e6c8' }}>{post.title}</h4>
                        <span className="text-[8px] uppercase px-1.5 py-0.5 rounded" style={{ backgroundColor: 'rgba(255,215,0,0.08)', color: '#ffd700' }}>{post.type}</span>
                        {!post.published && <span className="text-[8px] px-1.5 py-0.5 rounded" style={{ backgroundColor: 'rgba(244,63,94,0.08)', color: '#f43f5e' }}>Draft</span>}
                      </div>
                      <p className="text-[10px] mt-0.5" style={{ color: '#4a7a62' }}>Author: {post.author} • {post.readTime}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => { setEditingBlogId(post.id); setBlogForm({ title: post.title, slug: post.slug, content: post.content, excerpt: post.excerpt, featuredImage: post.featuredImage, appSlug: post.appSlug, type: post.type, category: post.category, author: post.author, readTime: post.readTime, seoTitle: post.seoTitle, seoDescription: post.seoDescription, published: post.published }); setIsBlogFormOpen(true); }} className="p-1.5 rounded-lg" style={{ border: '1px solid rgba(0,216,74,0.1)', color: '#6b9c82' }}><Edit2 className="h-3.5 w-3.5" /></button>
                      <button onClick={() => deleteBlogPost(post.id)} className="p-1.5 rounded-lg" style={{ border: '1px solid rgba(244,63,94,0.1)', color: '#f43f5e' }}><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: 'rgba(0,216,74,0.08)' }}>
                <h3 className="font-bold text-sm" style={{ color: '#b8e6c8' }}>Categories ({categories.length})</h3>
                <button onClick={() => { setEditingCatId(null); setCatForm({ name: '', slug: '', description: '', iconName: 'Star' }); setIsCatFormOpen(true); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer" style={btnPrimaryStyle}><Plus className="h-4 w-4" /><span>Add Category</span></button>
              </div>
              {isCatFormOpen && (
                <form onSubmit={handleCatSubmit} className="glass-panel rounded-2xl p-6 space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Name</label><input type="text" required value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Slug</label><input type="text" value={catForm.slug} onChange={(e) => setCatForm({ ...catForm, slug: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>Icon</label>
                      <select value={catForm.iconName} onChange={(e) => setCatForm({ ...catForm, iconName: e.target.value })} className={inpCls} style={inpStyle}><option value="Star">Star</option><option value="Spade">Spade</option><option value="Cherry">Cherry</option><option value="RotateCw">Rotate</option><option value="Crown">Crown</option><option value="Dices">Dices</option><option value="Gift">Gift</option><option value="Gamepad2">Gamepad</option><option value="Trophy">Trophy</option></select>
                    </div>
                  </div>
                  <div className="space-y-1"><label className={labelCls} style={labelStyle}>Description</label><input type="text" required value={catForm.description} onChange={(e) => setCatForm({ ...catForm, description: e.target.value })} className={inpCls} style={inpStyle} /></div>
                  <div className="flex justify-end gap-3"><button type="button" onClick={() => setIsCatFormOpen(false)} className={btnCancel} style={btnCancelStyle}>Cancel</button><button type="submit" className={btnPrimary} style={btnPrimaryStyle}>{editingCatId ? 'Save' : 'Create'}</button></div>
                </form>
              )}
              <div className="space-y-3">
                {categories.map((cat) => (
                  <div key={cat.id} className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div><h4 className="font-bold text-xs" style={{ color: '#b8e6c8' }}>{cat.name}</h4><p className="text-[10px]" style={{ color: '#4a7a62' }}>Icon: {cat.iconName} • Slug: {cat.slug}</p></div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => { setEditingCatId(cat.id); setCatForm({ name: cat.name, slug: cat.slug, description: cat.description, iconName: cat.iconName }); setIsCatFormOpen(true); }} className="p-1.5 rounded-lg" style={{ border: '1px solid rgba(0,216,74,0.1)', color: '#6b9c82' }}><Edit2 className="h-3.5 w-3.5" /></button>
                      <button onClick={() => deleteCategory(cat.id)} className="p-1.5 rounded-lg" style={{ border: '1px solid rgba(244,63,94,0.1)', color: '#f43f5e' }}><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMMENTS */}
          {activeTab === 'comments' && (
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-sm border-b pb-3" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>All Comments ({comments.length})</h3>
              <div className="space-y-3">
                {comments.map((com) => (
                  <div key={com.id} className="p-4 rounded-xl text-xs flex justify-between items-start gap-4" style={{ backgroundColor: 'rgba(0,59,47,0.2)', border: '1px solid rgba(0,216,74,0.06)' }}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2"><span className="font-bold" style={{ color: '#b8e6c8' }}>{com.author} ({com.rating}★)</span><span className="text-[8px] px-1.5 py-0.5 rounded font-extrabold uppercase" style={{ backgroundColor: com.status === 'approved' ? 'rgba(0,216,74,0.1)' : 'rgba(255,215,0,0.1)', color: com.status === 'approved' ? '#00d84a' : '#ffd700' }}>{com.status}</span></div>
                      <p style={{ color: '#8fb8a3' }}>{com.text}</p>
                      <p className="text-[9px]" style={{ color: '#4a7a62' }}>App: {com.appSlug} • {com.date}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {com.status === 'pending' && <button onClick={() => approveComment(com.id)} className="p-1 rounded cursor-pointer" style={{ backgroundColor: 'rgba(0,216,74,0.1)', color: '#00d84a' }}><Check className="h-3.5 w-3.5" /></button>}
                      <button onClick={() => deleteComment(com.id)} className="p-1 rounded cursor-pointer" style={{ backgroundColor: 'rgba(244,63,94,0.1)', color: '#f43f5e' }}><X className="h-3.5 w-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ADS MANAGEMENT */}
          {activeTab === 'ads' && (
            <div className="glass-panel rounded-2xl p-6 space-y-6">
              <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: 'rgba(0,216,74,0.08)' }}>
                <h3 className="font-bold text-sm" style={{ color: '#b8e6c8' }}>Ads Management ({adSlots.length})</h3>
                <button onClick={() => addAdSlot({ name: 'New Ad Slot', position: 'sidebar', type: 'custom-html', content: '<div style="background:rgba(0,216,74,0.1);padding:20px;border-radius:12px;text-align:center"><p style="color:#00d84a">Your Ad Here</p></div>', enabled: false })}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer" style={btnPrimaryStyle}><Plus className="h-4 w-4" /><span>Add Ad Slot</span></button>
              </div>
              <div className="space-y-4">
                {adSlots.map((slot) => (
                  <div key={slot.id} className="p-4 rounded-xl space-y-3" style={{ backgroundColor: 'rgba(0,59,47,0.2)', border: '1px solid rgba(0,216,74,0.06)' }}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 text-xs font-bold cursor-pointer" style={{ color: '#8fb8a3' }}>
                          <input type="checkbox" checked={slot.enabled} onChange={() => editAdSlot(slot.id, { enabled: !slot.enabled })} />
                          <span>{slot.enabled ? 'Active' : 'Disabled'}</span>
                        </label>
                        <span className="text-xs font-bold" style={{ color: '#b8e6c8' }}>{slot.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded" style={{ backgroundColor: 'rgba(0,216,74,0.08)', color: '#00d84a' }}>{slot.type}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded" style={{ backgroundColor: 'rgba(255,215,0,0.08)', color: '#ffd700' }}>{slot.position}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => deleteAdSlot(slot.id)} className="p-1.5 rounded-lg" style={{ border: '1px solid rgba(244,63,94,0.1)', color: '#f43f5e' }}><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="space-y-1"><label className={labelCls} style={labelStyle}>Name</label><input type="text" value={slot.name} onChange={(e) => editAdSlot(slot.id, { name: e.target.value })} className={inpCls} style={inpStyle} /></div>
                      <div className="space-y-1"><label className={labelCls} style={labelStyle}>Position</label>
                        <select value={slot.position} onChange={(e) => editAdSlot(slot.id, { position: e.target.value as any })} className={inpCls} style={inpStyle}>
                          <option value="homepage-top">Homepage Top</option><option value="between-apps">Between Apps</option><option value="sidebar">Sidebar</option><option value="app-detail">App Detail</option><option value="blog">Blog Post</option><option value="footer">Footer</option><option value="sticky-mobile">Sticky Mobile</option>
                        </select>
                      </div>
                      <div className="space-y-1"><label className={labelCls} style={labelStyle}>Type</label>
                        <select value={slot.type} onChange={(e) => editAdSlot(slot.id, { type: e.target.value as any })} className={inpCls} style={inpStyle}>
                          <option value="adsense">Google AdSense</option><option value="banner">Banner Image</option><option value="native">Native Ad</option><option value="custom-html">Custom HTML</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1"><label className={labelCls} style={labelStyle}>
                      {slot.type === 'adsense' ? 'AdSense Code' : slot.type === 'banner' ? 'Image URL' : 'Custom HTML'}
                    </label>
                      <textarea rows={3} value={slot.content} onChange={(e) => editAdSlot(slot.id, { content: e.target.value })} className={`${inpCls} resize-y font-mono text-[10px]`} style={inpStyle} />
                    </div>
                    {slot.type === 'banner' && (
                      <div className="space-y-1"><label className={labelCls} style={labelStyle}>Link URL</label><input type="text" value={slot.linkUrl || ''} onChange={(e) => editAdSlot(slot.id, { linkUrl: e.target.value })} className={inpCls} style={inpStyle} /></div>
                    )}
                  </div>
                ))}
              </div>
              <div className="glass-panel-gold rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-xs" style={{ color: '#ffd700' }}>Ad Placement Guide</h4>
                <ul className="text-[10px] space-y-1" style={{ color: '#8fb8a3' }}>
                  <li>• <strong>Homepage Top</strong>: Large banner below hero section</li>
                  <li>• <strong>Between Apps</strong>: Injected between app cards in grid</li>
                  <li>• <strong>Sidebar</strong>: Right sidebar on app detail and blog pages</li>
                  <li>• <strong>App Detail</strong>: Between hero and content on app pages</li>
                  <li>• <strong>Blog</strong>: Inside blog post content</li>
                  <li>• <strong>Sticky Mobile</strong>: Fixed bottom banner on mobile devices</li>
                </ul>
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="glass-panel rounded-2xl p-6 space-y-6">
              <h3 className="font-bold text-sm border-b pb-3" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>Site Settings</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1"><label className={labelCls} style={labelStyle}>Telegram URL</label><input type="text" value={siteSettings.telegramLink} onChange={(e) => updateSiteSettings({ telegramLink: e.target.value })} className={inpCls} style={inpStyle} /></div>
                <div className="space-y-1"><label className={labelCls} style={labelStyle}>Contact Email</label><input type="email" value={siteSettings.contactEmail} onChange={(e) => updateSiteSettings({ contactEmail: e.target.value })} className={inpCls} style={inpStyle} /></div>
              </div>
              <div className="space-y-1"><label className={labelCls} style={labelStyle}>Logo Text</label><input type="text" value={siteSettings.logoText} onChange={(e) => updateSiteSettings({ logoText: e.target.value })} className={inpCls} style={inpStyle} /></div>
              <div className="space-y-1"><label className={labelCls} style={labelStyle}>Hero Title</label><input type="text" value={siteSettings.heroTitle} onChange={(e) => updateSiteSettings({ heroTitle: e.target.value })} className={inpCls} style={inpStyle} /></div>
              <div className="space-y-1"><label className={labelCls} style={labelStyle}>Hero Subtitle</label><input type="text" value={siteSettings.heroSubtitle} onChange={(e) => updateSiteSettings({ heroSubtitle: e.target.value })} className={inpCls} style={inpStyle} /></div>
              <div className="space-y-1"><label className={labelCls} style={labelStyle}>Favicon URL (PNG)</label><input type="text" value={siteSettings.faviconUrl} onChange={(e) => updateSiteSettings({ faviconUrl: e.target.value })} placeholder="https://example.com/favicon.png" className={inpCls} style={inpStyle} /></div>
              <div className="space-y-1"><label className={labelCls} style={labelStyle}>Footer Text</label><input type="text" value={siteSettings.footerText} onChange={(e) => updateSiteSettings({ footerText: e.target.value })} className={inpCls} style={inpStyle} /></div>
              <div className="glass-panel-gold rounded-xl p-4 space-y-3">
                <h4 className="font-bold text-xs" style={{ color: '#ffd700' }}>Popup Settings</h4>
                <label className="flex items-center gap-2 text-xs font-bold cursor-pointer" style={{ color: '#8fb8a3' }}><input type="checkbox" checked={siteSettings.promoEnabled} onChange={(e) => updateSiteSettings({ promoEnabled: e.target.checked })} /><span>Enable Popup</span></label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1"><label className={labelCls} style={labelStyle}>Promoted App</label>
                    <select value={siteSettings.promoAppId} onChange={(e) => updateSiteSettings({ promoAppId: e.target.value })} className={inpCls} style={inpStyle}>{apps.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
                  </div>
                  <div className="space-y-1"><label className={labelCls} style={labelStyle}>Delay (seconds)</label><input type="number" value={siteSettings.promoTiming} onChange={(e) => updateSiteSettings({ promoTiming: Number(e.target.value) })} className={inpCls} style={inpStyle} /></div>
                </div>
                <div className="space-y-1"><label className={labelCls} style={labelStyle}>Popup Custom Text</label><input type="text" value={siteSettings.promoCustomText} onChange={(e) => updateSiteSettings({ promoCustomText: e.target.value })} className={inpCls} style={inpStyle} /></div>
              </div>
            </div>
          )}

          {/* PAGES */}
          {activeTab === 'pages' && (
            <div className="glass-panel rounded-2xl p-6 space-y-6">
              <h3 className="font-bold text-sm border-b pb-3" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>Page Content Editor</h3>
              {[{ label: 'About Us', value: editableAbout, setter: setEditableAbout }, { label: 'Privacy Policy', value: editablePrivacy, setter: setEditablePrivacy }, { label: 'Disclaimer', value: editableDisclaimer, setter: setEditableDisclaimer }, { label: 'Terms & Conditions', value: editableTerms, setter: setEditableTerms }].map(({ label, value, setter }) => (
                <div key={label} className="space-y-1"><label className={labelCls} style={labelStyle}>{label}</label><textarea rows={3} value={value} onChange={(e: any) => setter(e.target.value)} className={`${inpCls} resize-y`} style={inpStyle} /></div>
              ))}
              <div className="flex justify-end pt-3"><button onClick={handleUpdatePages} className={btnPrimary} style={btnPrimaryStyle}>Save All Pages</button></div>
            </div>
          )}

          {/* ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="glass-panel rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-sm border-b pb-3" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>Search Keywords</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {searchKeywords.map((kw, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl text-xs flex justify-between items-center" style={{ backgroundColor: 'rgba(0,59,47,0.2)', border: '1px solid rgba(0,216,74,0.06)' }}>
                      <span className="font-bold" style={{ color: '#b8e6c8' }}>{kw.keyword}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded" style={{ backgroundColor: 'rgba(0,216,74,0.08)', color: '#00d84a' }}>{kw.count}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-sm border-b pb-3" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>Conversion Stats</h3>
                <div className="space-y-4">
                  {apps.map((app) => {
                    const ctr = app.clicks > 0 ? ((app.downloads / app.clicks) * 100).toFixed(1) : '0';
                    return (
                      <div key={app.id} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold" style={{ color: '#8fb8a3' }}><span>{app.name}</span><span style={{ color: '#00d84a' }}>{app.downloads} / {app.clicks} ({ctr}%)</span></div>
                        <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(0,59,47,0.3)' }}><div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, #00d84a, #ffd700)', width: `${Math.min(Number(ctr), 100)}%` }} /></div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
