import React, { useEffect } from 'react';
import { User, Calendar, Clock, ArrowLeft, BookOpen, ExternalLink, Flame } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SEOHead, JSONLD, Breadcrumb } from '../components/SEO';
import { AdBanner } from '../components/AdBanner';
import { RelatedPosts } from '../components/RelatedContent';

export const BlogDetails: React.FC = () => {
  const { blogPosts, apps, viewParams, navigateTo, incrementBlogViews, siteSettings, categories } = useApp();
  const postSlug = viewParams?.blogPostSlug;
  const activePost = blogPosts.find((p) => p.slug === postSlug && p.published) || blogPosts.find(p => p.published) || blogPosts[0];

  useEffect(() => { if (activePost) incrementBlogViews(activePost.slug); }, [activePost?.slug]);
  if (!activePost) return <div className="py-20 text-center" style={{ color: '#6b9c82' }}>No articles found.</div>;

  const linkedApp = apps.find((a) => a.slug === activePost.appSlug);
  const siteUrl = siteSettings.siteUrl || 'https://leoaizone.com';
  const postCategory = categories.find(c => c.slug === activePost.category);

  return (
    <>
      <SEOHead
        title={activePost.seoTitle || `${activePost.title} | LeoAiZone`}
        description={activePost.seoDescription || activePost.excerpt}
        keywords={linkedApp ? linkedApp.keywords.join(', ') : activePost.type}
        ogImage={activePost.featuredImage || linkedApp?.logo}
        ogType="article"
        canonicalUrl={`${siteUrl}/blog/${activePost.slug}`}
      />
      <JSONLD type="article" data={{ title: activePost.title, description: activePost.excerpt, image: activePost.featuredImage, author: activePost.author, datePublished: activePost.date, url: `${siteUrl}/blog/${activePost.slug}`, siteUrl }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fade-in">
        <Breadcrumb items={[
          { label: 'Home', href: siteUrl },
          { label: 'Blog', href: `${siteUrl}/blog` },
          { label: activePost.title }
        ]} />

        <button onClick={() => navigateTo('home')} className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer" style={{ color: '#4a7a62' }}><ArrowLeft className="h-4 w-4" /><span>Back</span></button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <article className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden" style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
              {activePost.featuredImage && (
                <div className="rounded-2xl overflow-hidden mb-4" style={{ border: '1px solid rgba(0,216,74,0.1)' }}>
                  <img src={activePost.featuredImage} alt={activePost.title} className="w-full h-48 sm:h-64 object-cover" loading="lazy" />
                </div>
              )}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-lg" style={{ color: '#ffd700', backgroundColor: 'rgba(255,215,0,0.08)' }}>{activePost.type}</span>
                  {postCategory && <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-lg" style={{ color: '#00d84a', backgroundColor: 'rgba(0,216,74,0.08)' }}>{postCategory.name}</span>}
                  {linkedApp && <button onClick={() => navigateTo('app-details', { appSlug: linkedApp.slug })} className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-lg" style={{ color: '#00d84a', backgroundColor: 'rgba(0,216,74,0.08)' }}>Related: {linkedApp.name}</button>}
                </div>
                <h1 className="font-space font-extrabold text-2xl sm:text-4xl leading-tight" style={{ color: '#e0ffe8' }}>{activePost.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold pt-2 border-t" style={{ color: '#4a7a62', borderColor: 'rgba(0,216,74,0.06)' }}>
                  <div className="flex items-center gap-1.5"><User className="h-4 w-4" style={{ color: '#00d84a' }} /><span>{activePost.author}</span></div>
                  <div className="flex items-center gap-1.5"><Calendar className="h-4 w-4" style={{ color: '#00d84a' }} /><span>{activePost.date}</span></div>
                  <div className="flex items-center gap-1.5"><Clock className="h-4 w-4" style={{ color: '#00d84a' }} /><span>{activePost.readTime}</span></div>
                  <div className="flex items-center gap-1.5"><Flame className="h-4 w-4" style={{ color: '#00d84a' }} /><span>{activePost.views} views</span></div>
                </div>
              </div>
              <div className="text-sm leading-relaxed space-y-6 pt-4 border-t" style={{ color: '#8fb8a3', borderColor: 'rgba(0,216,74,0.06)' }}>
                {activePost.content.split('\n\n').map((para, idx) => {
                  if (para.startsWith('###')) return <h3 key={idx} className="font-space font-bold text-lg mt-6 mb-3" style={{ color: '#e0ffe8' }}>{para.replace('###', '').trim()}</h3>;
                  if (para.startsWith('-')) return <ul key={idx} className="list-disc pl-5 space-y-2">{para.split('\n').map((li, lIdx) => <li key={lIdx} className="text-xs">{li.replace('-', '').trim()}</li>)}</ul>;
                  const lr = /\[(.*?)\]\((.*?)\)/g;
                  if (lr.test(para)) return <p key={idx} dangerouslySetInnerHTML={{ __html: para.replace(lr, '<a href="$2" style="color:#00d84a;font-weight:700">$1</a>') }} />;
                  return <p key={idx}>{para}</p>;
                })}
              </div>
            </article>

            {/* Ad in blog post */}
            <AdBanner position="blog" />

            {/* Download CTA */}
            {linkedApp && (
              <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row gap-6 items-center justify-between" style={{ borderColor: 'rgba(0,216,74,0.15)' }}>
                <div className="flex gap-4 items-center"><img src={linkedApp.logo} alt={linkedApp.name} className="h-16 w-16 rounded-2xl object-cover border" style={{ borderColor: 'rgba(0,216,74,0.15)' }} loading="lazy" /><div className="space-y-1"><span className="text-[9px] font-extrabold uppercase tracking-widest" style={{ color: '#00d84a' }}>Featured Game</span><h4 className="font-bold text-sm" style={{ color: '#e0ffe8' }}>{linkedApp.name}</h4></div></div>
                <button onClick={() => navigateTo('app-details', { appSlug: linkedApp.slug })} className="btn-gaming flex items-center gap-1.5 text-xs"><span>Download APK</span><ExternalLink className="h-3.5 w-3.5" /></button>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {/* All Posts */}
            <div className="glass-panel rounded-3xl p-6 space-y-4">
              <h3 className="font-space font-bold text-base pb-3 border-b flex items-center gap-2" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}><BookOpen className="h-5 w-5" style={{ color: '#00d84a' }} /><span>More Articles</span></h3>
              <div className="space-y-3">
                {blogPosts.filter(p => p.published).map((post) => (
                  <button key={post.id} onClick={() => navigateTo('blog-post', { blogPostSlug: post.slug })} className="w-full text-left p-3 rounded-xl transition-all cursor-pointer" style={{ backgroundColor: activePost.id === post.id ? 'rgba(0,216,74,0.06)' : 'transparent', border: activePost.id === post.id ? '1px solid rgba(0,216,74,0.15)' : '1px solid transparent', color: activePost.id === post.id ? '#00d84a' : '#6b9c82' }}>
                    <div className="flex justify-between text-[10px] uppercase font-bold opacity-60 mb-1"><span>{post.type}</span><span>{post.readTime}</span></div>
                    <h4 className="font-bold text-xs truncate leading-relaxed">{post.title}</h4>
                  </button>
                ))}
              </div>
            </div>

            {/* Sidebar Ad */}
            <AdBanner position="sidebar" />

            {/* Related Posts */}
            <RelatedPosts currentPostSlug={activePost.slug} limit={3} />
          </div>
        </div>
      </div>
    </>
  );
};
