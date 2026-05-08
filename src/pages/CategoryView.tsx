import React from 'react';
import { ArrowRight, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppCard } from '../components/AppCard';
import { getLucideIcon } from './Home';

export const CategoryView: React.FC = () => {
  const { categories, viewParams, getAppsByCategory } = useApp();
  const [sortOption, setSortOption] = React.useState<'rating' | 'alphabetical' | 'downloads'>('rating');

  const catSlug = viewParams?.categorySlug;
  const activeCategory = categories.find((c) => c.slug === catSlug) || categories[0];
  if (!activeCategory) return <div className="py-20 text-center" style={{ color: '#6b9c82' }}>Category not found.</div>;

  const filteredApps = getAppsByCategory(activeCategory.slug);
  const sortedApps = [...filteredApps].sort((a, b) => sortOption === 'rating' ? b.rating - a.rating : sortOption === 'alphabetical' ? a.name.localeCompare(b.name) : b.downloads - a.downloads);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in">
      <div className="glass-panel rounded-3xl p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6" style={{ boxShadow: '0 0 40px rgba(0,216,74,0.08)' }}>
        <div className="space-y-3 max-w-2xl text-center md:text-left">
          <div className="inline-flex p-3 rounded-2xl mb-1" style={{ backgroundColor: 'rgba(0,216,74,0.08)', color: '#22c55e', border: '1px solid rgba(0,216,74,0.15)' }}>{getLucideIcon(activeCategory.iconName, 'h-8 w-8')}</div>
          <h1 className="font-space font-extrabold text-3xl sm:text-4xl" style={{ color: '#e0ffe8' }}>{activeCategory.name}</h1>
          <p className="text-sm" style={{ color: '#6b9c82' }}>{activeCategory.description}</p>
        </div>
        <span className="text-xs font-bold px-4 py-2 rounded-xl shrink-0" style={{ color: '#22c55e', backgroundColor: 'rgba(0,216,74,0.08)' }}>{filteredApps.length} Games</span>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b" style={{ borderColor: 'rgba(0,216,74,0.08)' }}>
          <h2 className="font-space font-bold text-lg flex items-center gap-2" style={{ color: '#e0ffe8' }}><ArrowRight className="h-5 w-5" style={{ color: '#22c55e' }} /><span>Games in this category</span></h2>
          <div className="flex items-center gap-2.5">
            <Filter className="h-4 w-4" style={{ color: '#4a7a62' }} />
            <select value={sortOption} onChange={(e: any) => setSortOption(e.target.value)} className="px-3 py-1.5 rounded-xl text-xs font-bold focus:outline-none cursor-pointer" style={{ backgroundColor: 'rgba(0,59,47,0.3)', border: '1px solid rgba(0,216,74,0.1)', color: '#b8e6c8' }}>
              <option value="rating">🏆 Rating</option><option value="alphabetical">🔤 Alphabetical</option><option value="downloads">⚡ Downloads</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sortedApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </div>
    </div>
  );
};
