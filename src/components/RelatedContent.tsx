import React from 'react';
import { Star, ArrowRight, TrendingUp, Clock, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface RelatedAppsProps {
  currentAppId: string;
  limit?: number;
}

export const RelatedApps: React.FC<RelatedAppsProps> = ({ currentAppId, limit = 4 }) => {
  const { getRelatedApps, categories, navigateTo } = useApp();
  const related = getRelatedApps(currentAppId, limit);

  if (related.length === 0) return null;

  return (
    <div className="glass-panel rounded-3xl p-6 space-y-4">
      <h3 className="font-space font-bold text-sm pb-3 border-b flex items-center gap-2" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>
        <Star className="h-4 w-4" style={{ color: '#ffd700' }} /><span>Related Games</span>
      </h3>
      <div className="space-y-3">
        {related.map((app) => (
          <button key={app.id} onClick={() => navigateTo('app-details', { appSlug: app.slug })}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl transition-all cursor-pointer text-left"
            style={{ border: '1px solid transparent' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,216,74,0.04)'; e.currentTarget.style.borderColor = 'rgba(0,216,74,0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; }}>
            <img src={app.logo} alt={app.name} className="h-11 w-11 rounded-xl object-cover border" style={{ borderColor: 'rgba(0,216,74,0.1)' }} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-xs truncate" style={{ color: '#b8e6c8' }}>{app.name}</h4>
                <div className="flex items-center gap-0.5 shrink-0">
                  <Star className="h-2.5 w-2.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-[10px] font-bold" style={{ color: '#ffd700' }}>{app.rating}</span>
                </div>
              </div>
              <p className="text-[10px] truncate" style={{ color: '#4a7a62' }}>{categories.find(c => c.slug === app.categories[0])?.name}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0" style={{ color: '#2d5a45' }} />
          </button>
        ))}
      </div>
    </div>
  );
};

export const TrendingApps: React.FC<{ limit?: number }> = ({ limit = 4 }) => {
  const { getTrendingApps, navigateTo } = useApp();
  const trending = getTrendingApps(limit);

  if (trending.length === 0) return null;

  return (
    <div className="glass-panel rounded-3xl p-6 space-y-4">
      <h3 className="font-space font-bold text-sm pb-3 border-b flex items-center gap-2" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>
        <TrendingUp className="h-4 w-4" style={{ color: '#00d84a' }} /><span>Trending Now</span>
      </h3>
      <div className="space-y-3">
        {trending.map((app, idx) => (
          <button key={app.id} onClick={() => navigateTo('app-details', { appSlug: app.slug })}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl transition-all cursor-pointer text-left"
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,216,74,0.04)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
            <span className="text-xs font-extrabold w-6 text-center" style={{ color: idx < 3 ? '#ffd700' : '#4a7a62' }}>#{idx + 1}</span>
            <img src={app.logo} alt={app.name} className="h-10 w-10 rounded-xl object-cover border" style={{ borderColor: 'rgba(0,216,74,0.1)' }} />
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-xs truncate" style={{ color: '#b8e6c8' }}>{app.name}</h4>
              <p className="text-[10px]" style={{ color: '#4a7a62' }}>{app.downloads}+ downloads</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const LatestApps: React.FC<{ limit?: number }> = ({ limit = 4 }) => {
  const { getLatestApps, navigateTo } = useApp();
  const latest = getLatestApps(limit);

  if (latest.length === 0) return null;

  return (
    <div className="glass-panel rounded-3xl p-6 space-y-4">
      <h3 className="font-space font-bold text-sm pb-3 border-b flex items-center gap-2" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>
        <Clock className="h-4 w-4" style={{ color: '#00a86b' }} /><span>Latest Apps</span>
      </h3>
      <div className="space-y-3">
        {latest.map((app) => (
          <button key={app.id} onClick={() => navigateTo('app-details', { appSlug: app.slug })}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl transition-all cursor-pointer text-left"
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,216,74,0.04)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
            <img src={app.logo} alt={app.name} className="h-10 w-10 rounded-xl object-cover border" style={{ borderColor: 'rgba(0,216,74,0.1)' }} />
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-xs truncate" style={{ color: '#b8e6c8' }}>{app.name}</h4>
              <p className="text-[10px] truncate" style={{ color: '#4a7a62' }}>{app.shortDescription}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const RelatedPosts: React.FC<{ currentPostSlug: string; limit?: number }> = ({ currentPostSlug, limit = 3 }) => {
  const { getRelatedPosts, navigateTo } = useApp();
  const related = getRelatedPosts(currentPostSlug, limit);

  if (related.length === 0) return null;

  return (
    <div className="glass-panel rounded-3xl p-6 space-y-4">
      <h3 className="font-space font-bold text-sm pb-3 border-b flex items-center gap-2" style={{ color: '#b8e6c8', borderColor: 'rgba(0,216,74,0.08)' }}>
        <BookOpen className="h-4 w-4" style={{ color: '#00d84a' }} /><span>Related Articles</span>
      </h3>
      <div className="space-y-3">
        {related.map((post) => (
          <button key={post.id} onClick={() => navigateTo('blog-post', { blogPostSlug: post.slug })}
            className="w-full text-left p-3 rounded-xl transition-all cursor-pointer"
            style={{ border: '1px solid transparent' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,216,74,0.04)'; e.currentTarget.style.borderColor = 'rgba(0,216,74,0.1)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; }}>
            {post.featuredImage && <img src={post.featuredImage} alt={post.title} className="w-full h-24 rounded-lg object-cover mb-2" style={{ border: '1px solid rgba(0,216,74,0.08)' }} loading="lazy" />}
            <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded" style={{ backgroundColor: 'rgba(255,215,0,0.08)', color: '#ffd700' }}>{post.type}</span>
            <h4 className="font-bold text-xs mt-1.5 line-clamp-2" style={{ color: '#b8e6c8' }}>{post.title}</h4>
            <p className="text-[10px] mt-0.5" style={{ color: '#4a7a62' }}>{post.readTime} • {post.views} views</p>
          </button>
        ))}
      </div>
    </div>
  );
};
