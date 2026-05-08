import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Sparkles, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SearchBar: React.FC<{ placeholder?: string; autoFocus?: boolean }> = ({
  placeholder = 'Search Rummy, Slots, Spin games, Yono apps...', autoFocus = false
}) => {
  const { apps, categories, navigateTo, trackSearchKeyword } = useApp();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) setShowSuggestions(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query.trim()) { setSuggestions([]); return; }
    const lowerQuery = query.toLowerCase();
    setSuggestions(apps.filter((app) => {
      const catNames = app.categories.map(c => categories.find(cat => cat.slug === c)?.name || '').join(' ');
      return app.name.toLowerCase().includes(lowerQuery) || app.shortDescription.toLowerCase().includes(lowerQuery) ||
        app.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) || app.keywords.some((kw) => kw.toLowerCase().includes(lowerQuery)) ||
        catNames.toLowerCase().includes(lowerQuery);
    }).slice(0, 5));
  }, [query, apps, categories]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault(); if (!query.trim()) return;
    trackSearchKeyword(query);
    const bestMatch = suggestions[0];
    if (bestMatch) navigateTo('app-details', { appSlug: bestMatch.slug });
    else navigateTo('all-apps', { allAppsFilter: 'trending' });
    setShowSuggestions(false);
  };

  const selectSuggestion = (app: any) => { trackSearchKeyword(app.name); navigateTo('app-details', { appSlug: app.slug }); setQuery(''); setShowSuggestions(false); };
  const selectTrendingKeyword = (kw: string) => { setQuery(kw); trackSearchKeyword(kw); setShowSuggestions(true); };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto z-40">
      <form onSubmit={handleSearchSubmit} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Search className="h-5 w-5 transition-colors duration-200" style={{ color: '#6b9c82' }} /></div>
        <input type="text" value={query} onChange={(e) => { setQuery(e.target.value); setShowSuggestions(true); }} onFocus={() => setShowSuggestions(true)} placeholder={placeholder} autoFocus={autoFocus}
          className="w-full pl-11 pr-12 py-4 border rounded-2xl focus:outline-none focus:ring-2 font-medium text-sm md:text-base transition-all"
          style={{ backgroundColor: 'rgba(0,59,47,0.4)', borderColor: 'rgba(0,216,74,0.2)', color: '#e0ffe8', boxShadow: '0 0 20px rgba(0,216,74,0.05)' }} />
        {query && (<button type="button" onClick={() => setQuery('')} className="absolute inset-y-0 right-0 pr-4 flex items-center transition-colors" style={{ color: '#6b9c82' }}><X className="h-5 w-5" /></button>)}
      </form>

      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-2 p-4 border rounded-2xl shadow-2xl z-50 animate-fade-in max-h-[420px] overflow-y-auto" style={{ backgroundColor: 'rgba(2,27,22,0.98)', borderColor: 'rgba(0,216,74,0.15)', boxShadow: '0 0 30px rgba(0,216,74,0.1)' }}>
          {suggestions.length > 0 ? (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#00d84a' }}><Sparkles className="h-3.5 w-3.5" /><span>Game Matches</span></div>
              <div className="space-y-1">
                {suggestions.map((app) => (
                  <button key={app.id} onClick={() => selectSuggestion(app)} className="w-full flex items-center gap-3 p-2.5 rounded-xl transition-colors duration-200 text-left" style={{ backgroundColor: 'transparent' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,216,74,0.08)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
                    <img src={app.logo} alt={app.name} className="h-10 w-10 rounded-lg object-cover border" style={{ borderColor: 'rgba(0,216,74,0.15)' }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm truncate" style={{ color: '#e0ffe8' }}>{app.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded border" style={{ backgroundColor: 'rgba(0,216,74,0.08)', borderColor: 'rgba(0,216,74,0.15)', color: '#00d84a' }}>
                          {categories.find((c) => c.slug === app.categories[0])?.name}
                        </span>
                      </div>
                      <p className="text-xs truncate mt-0.5" style={{ color: '#6b9c82' }}>{app.shortDescription}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : query.trim() ? (
            <div className="py-4 text-center text-sm" style={{ color: '#6b9c82' }}>No games found. Try <span style={{ color: '#00d84a', fontWeight: 600 }}>Yono Rummy</span> or <span style={{ color: '#00d84a', fontWeight: 600 }}>Spin Master</span>.</div>
          ) : null}
          <div className={`${suggestions.length > 0 ? 'mt-4 pt-3 border-t' : ''}`} style={{ borderColor: 'rgba(0,216,74,0.1)' }}>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#ffd700' }}><TrendingUp className="h-3.5 w-3.5" /><span>Trending Searches</span></div>
            <div className="flex flex-wrap gap-2">
              {['Yono Rummy', 'Spin Master', 'Rummy Bonus', '777 Slots', 'Instant Withdrawal'].map((kw) => (
                <button key={kw} onClick={() => selectTrendingKeyword(kw)} className="text-xs px-3 py-1.5 rounded-xl border transition-all duration-200 cursor-pointer" style={{ backgroundColor: 'rgba(0,59,47,0.3)', borderColor: 'rgba(0,216,74,0.1)', color: '#6b9c82' }}>{kw}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
