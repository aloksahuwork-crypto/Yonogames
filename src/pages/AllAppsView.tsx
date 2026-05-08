import React from 'react';
import { Sparkles, Compass, TrendingUp } from 'lucide-react';
import { useApp, AppItem } from '../context/AppContext';
import { AppCard } from '../components/AppCard';

export const AllAppsView: React.FC = () => {
  const { apps, viewParams } = useApp();
  const filter = viewParams?.allAppsFilter || 'latest';

  let title = 'All Games';
  let description = 'Discover trusted gaming apps with smooth gameplay and instant withdrawals.';
  let iconColor = '#22c55e';
  let sortedApps: AppItem[] = [];

  if (filter === 'latest') { sortedApps = [...apps].sort((a, b) => b.id.localeCompare(a.id)); title = 'All Games'; }
  else if (filter === 'trending') { title = 'Trending Games'; description = 'Most popular games with highest player counts and ratings.'; iconColor = '#ffd700'; sortedApps = apps.filter((a) => a.isTrending); }
  else { title = 'Top Rated Games'; description = 'Highest-rated games with best gameplay and rewards.'; iconColor = '#facc15'; sortedApps = [...apps].sort((a, b) => b.rating - a.rating); }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in">
      <div className="glass-panel rounded-3xl p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6" style={{ boxShadow: '0 0 40px rgba(0,216,74,0.08)' }}>
        <div className="space-y-3 max-w-2xl text-center md:text-left relative z-10">
          <div className="inline-flex p-3 rounded-2xl" style={{ backgroundColor: 'rgba(0,59,47,0.4)', border: '1px solid rgba(0,216,74,0.1)' }}>
            {filter === 'rated' ? <Sparkles className="h-6 w-6" style={{ color: iconColor }} /> : filter === 'trending' ? <TrendingUp className="h-6 w-6" style={{ color: iconColor }} /> : <Compass className="h-6 w-6" style={{ color: iconColor }} />}
          </div>
          <h1 className="font-space font-extrabold text-3xl sm:text-4xl" style={{ color: '#e0ffe8' }}>{title}</h1>
          <p className="text-sm" style={{ color: '#6b9c82' }}>{description}</p>
        </div>
        <span className="text-xs font-bold px-4 py-2 rounded-xl shrink-0" style={{ color: '#22c55e', backgroundColor: 'rgba(0,216,74,0.08)' }}>{sortedApps.length} Games</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {sortedApps.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>
    </div>
  );
};
