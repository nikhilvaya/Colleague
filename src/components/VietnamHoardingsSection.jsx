import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Sparkles, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { VIETNAM_HOARDINGS } from '../data/birthdayData';

export function VietnamHoardingsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const current = VIETNAM_HOARDINGS[activeIndex] || VIETNAM_HOARDINGS[0];

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + VIETNAM_HOARDINGS.length) % VIETNAM_HOARDINGS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % VIETNAM_HOARDINGS.length);
  };

  return (
    <section id="vietnam" className="relative z-10 px-2 sm:px-4 py-10 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-5 sm:mb-8 px-2">
          <span className="velvet-pill px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-widest text-champagne-200 inline-flex items-center gap-1.5 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-champagne-300" />
            <span>Chapter 04 • Celebrity World Tour</span>
          </span>
          <h2 className="font-display text-2xl sm:text-5xl font-extrabold text-white text-glow-rose">
            My Heroine Crush &amp; Renu Silver Model 🌍✨
          </h2>
          <p className="text-pink-100/75 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Gattu, I will try my best to have your hoardings up at all of these locations one day! 💖✨
          </p>
        </div>

        {/* Large Photo Spotlight (~80% height on mobile) + Minimal Details Below */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="velvet-card gold-border-glow rounded-3xl sm:rounded-[32px] p-2 sm:p-6 mb-5 sm:mb-6"
        >
          {/* Large Photo Container */}
          <div className="relative w-full h-[78svh] sm:h-auto rounded-2xl overflow-hidden bg-black/90 border border-white/15 shadow-2xl flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.src}
                src={current.src}
                alt={`${current.title} at ${current.city}`}
                initial={{ opacity: 0.3, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.25 }}
                className={`w-full h-full sm:h-auto sm:max-h-[720px] object-cover sm:object-contain ${
                  current.mobilePosition || 'object-center'
                }`}
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="View billboard full size"
              className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/90 border border-white/25 text-xs font-semibold text-white inline-flex items-center gap-1.5 backdrop-blur-md transition-all cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full View</span>
            </button>
          </div>

          {/* Minimal Details + Controls Below Photo */}
          <div className="mt-3 sm:mt-5 pt-3 sm:pt-4 px-1.5 sm:px-0 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-bold bg-champagne-400/15 text-champagne-200 border border-champagne-300/35">
                  <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span>{current.city}</span>
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-pink-200/75 truncate">
                  {current.spot}
                </span>
              </div>
              <h3 className="font-display text-lg sm:text-2xl font-extrabold text-white truncate">
                {current.title}
              </h3>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={handlePrev}
                className="velvet-pill px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold text-pink-100 hover:text-white hover:border-pink-300/50 transition-all inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <span className="text-xs font-bold text-pink-200/80 bg-white/5 border border-white/10 px-3 py-2 rounded-full">
                {activeIndex + 1} / {VIETNAM_HOARDINGS.length}
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="btn-gold px-4 py-2 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Location Thumbnails */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4 px-1 sm:px-0">
          {VIETNAM_HOARDINGS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer bg-black/40 ${
                  isSelected
                    ? 'border-champagne-300 ring-2 ring-champagne-300/40 scale-[1.01]'
                    : 'border-white/10 opacity-80 hover:opacity-100 hover:border-pink-300/40'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                  <img
                    src={item.src}
                    alt={item.city}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-champagne-300 truncate">
                    {item.city}
                  </div>
                  <div className="text-xs font-bold text-white truncate mt-0.5">
                    {item.spot}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center gap-3"
            >
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close full view"
                className="self-end p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={current.src}
                alt={current.title}
                className="max-h-[82svh] w-auto rounded-2xl border border-white/20 shadow-2xl object-contain"
              />
              <div className="text-center px-2">
                <div className="text-sm font-bold text-white">{current.title}</div>
                <div className="text-xs text-champagne-200">{current.city} • {current.spot}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
