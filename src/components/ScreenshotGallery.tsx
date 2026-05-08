import React, { useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface ScreenshotGalleryProps {
  screenshots: string[];
  appName: string;
}

export const ScreenshotGallery: React.FC<ScreenshotGalleryProps> = ({ screenshots, appName }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [touchStart, setTouchStart] = useState(0);

  const goToNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % screenshots.length);
  }, [screenshots.length]);

  const goToPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  }, [screenshots.length]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
  };

  // Keyboard navigation for fullscreen
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isFullscreen) return;
      if (e.key === 'Escape') setIsFullscreen(false);
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, goToNext, goToPrev]);

  if (!screenshots || screenshots.length === 0) return null;

  return (
    <>
      {/* Main Gallery */}
      <div className="glass-panel rounded-3xl p-6 space-y-4" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
        <div className="flex items-center justify-between">
          <h2 className="font-space font-bold text-lg" style={{ color: '#e0ffe8' }}>Screenshots Gallery</h2>
          <span className="text-[10px] font-bold px-2 py-1 rounded" style={{ backgroundColor: 'rgba(0,216,74,0.08)', color: '#00d84a' }}>{screenshots.length} Images</span>
        </div>

        {/* Main Screenshot with Navigation */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden group cursor-pointer" style={{ backgroundColor: '#011310', border: '1px solid rgba(0,216,74,0.15)' }}
          onClick={() => setIsFullscreen(true)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}>
          <img
            src={screenshots[selectedIndex]}
            alt={`${appName} screenshot ${selectedIndex + 1}`}
            className="w-full h-full object-cover transition-opacity duration-300"
            loading="lazy"
          />
          {/* Navigation Arrows */}
          {screenshots.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); goToPrev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ backgroundColor: 'rgba(0,59,47,0.8)', border: '1px solid rgba(0,216,74,0.3)' }}>
                <ChevronLeft className="h-5 w-5" style={{ color: '#00d84a' }} />
              </button>
              <button onClick={(e) => { e.stopPropagation(); goToNext(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ backgroundColor: 'rgba(0,59,47,0.8)', border: '1px solid rgba(0,216,74,0.3)' }}>
                <ChevronRight className="h-5 w-5" style={{ color: '#00d84a' }} />
              </button>
            </>
          )}
          {/* Fullscreen Button */}
          <button onClick={(e) => { e.stopPropagation(); setIsFullscreen(true); }}
            className="absolute top-3 right-3 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300"
            style={{ backgroundColor: 'rgba(0,59,47,0.8)', border: '1px solid rgba(0,216,74,0.3)' }}>
            <Maximize2 className="h-4 w-4" style={{ color: '#00d84a' }} />
          </button>
          {/* Image Counter */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold"
            style={{ backgroundColor: 'rgba(0,59,47,0.8)', border: '1px solid rgba(0,216,74,0.2)', color: '#00d84a' }}>
            {selectedIndex + 1} / {screenshots.length}
          </div>
        </div>

        {/* Thumbnail Strip */}
        {screenshots.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
            {screenshots.map((src, idx) => (
              <button key={idx} onClick={() => setSelectedIndex(idx)}
                className="relative h-16 w-28 md:h-20 md:w-32 rounded-xl overflow-hidden border shrink-0 transition-all duration-300"
                style={{
                  borderColor: selectedIndex === idx ? '#00d84a' : 'rgba(0,216,74,0.1)',
                  opacity: selectedIndex === idx ? 1 : 0.5,
                  boxShadow: selectedIndex === idx ? '0 0 15px rgba(0,216,74,0.2)' : 'none',
                  transform: selectedIndex === idx ? 'scale(1.05)' : 'scale(1)'
                }}>
                <img src={src} alt={`${appName} thumb ${idx + 1}`} className="w-full h-full object-cover" loading="lazy" />
                {selectedIndex === idx && (
                  <div className="absolute inset-0 border-2 rounded-xl" style={{ borderColor: '#00d84a' }} />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.95)' }}
          onClick={() => setIsFullscreen(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}>
          {/* Close Button */}
          <button onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 p-3 rounded-full z-10 transition-all"
            style={{ backgroundColor: 'rgba(0,59,47,0.8)', border: '1px solid rgba(0,216,74,0.3)' }}>
            <X className="h-6 w-6" style={{ color: '#00d84a' }} />
          </button>

          {/* Navigation */}
          {screenshots.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); goToPrev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full z-10 transition-all"
                style={{ backgroundColor: 'rgba(0,59,47,0.8)', border: '1px solid rgba(0,216,74,0.3)' }}>
                <ChevronLeft className="h-6 w-6" style={{ color: '#00d84a' }} />
              </button>
              <button onClick={(e) => { e.stopPropagation(); goToNext(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full z-10 transition-all"
                style={{ backgroundColor: 'rgba(0,59,47,0.8)', border: '1px solid rgba(0,216,74,0.3)' }}>
                <ChevronRight className="h-6 w-6" style={{ color: '#00d84a' }} />
              </button>
            </>
          )}

          {/* Fullscreen Image */}
          <div className="max-w-5xl max-h-[85vh] w-full px-12" onClick={(e) => e.stopPropagation()}>
            <img
              src={screenshots[selectedIndex]}
              alt={`${appName} fullscreen ${selectedIndex + 1}`}
              className="w-full h-full object-contain rounded-2xl"
              style={{ maxHeight: '80vh' }}
            />
          </div>

          {/* Thumbnail Bar */}
          {screenshots.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 px-4 py-3 rounded-2xl"
              style={{ backgroundColor: 'rgba(2,27,22,0.9)', border: '1px solid rgba(0,216,74,0.15)' }}
              onClick={(e) => e.stopPropagation()}>
              {screenshots.map((src, idx) => (
                <button key={idx} onClick={() => setSelectedIndex(idx)}
                  className="h-12 w-20 rounded-lg overflow-hidden border transition-all shrink-0"
                  style={{ borderColor: selectedIndex === idx ? '#00d84a' : 'rgba(0,216,74,0.1)', opacity: selectedIndex === idx ? 1 : 0.5 }}>
                  <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}

          {/* Counter */}
          <div className="absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-bold"
            style={{ backgroundColor: 'rgba(0,59,47,0.8)', border: '1px solid rgba(0,216,74,0.2)', color: '#00d84a' }}>
            {selectedIndex + 1} / {screenshots.length}
          </div>
        </div>
      )}
    </>
  );
};
