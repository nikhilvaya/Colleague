import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Heart,
  Sparkles,
  Download,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Pause,
  Play,
} from 'lucide-react';
import {
  NEHU_CUTU_SPOTLIGHT,
  NEHU_CUTU_TWINS,
  NEHU_CUTU_REACTIONS,
} from '../data/birthdayData';

const REACTION_FILTERS = [
  { id: 'all', label: 'All Cute Moods', emoji: '✨' },
  { id: 'love', label: 'Love & Hehe', emoji: '💖' },
  { id: 'pout', label: 'Pout & Squish', emoji: '🥺' },
  { id: 'giggle', label: 'Giggle & Wow', emoji: '🤭' },
];

export function NehuCutuSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [animateStickers, setAnimateStickers] = useState(true);
  const [tapCounts, setTapCounts] = useState({});
  const [lightboxItem, setLightboxItem] = useState(null); // { type: 'photo' | 'reaction', item, index }

  const filteredReactions = useMemo(() => {
    if (activeFilter === 'all') return NEHU_CUTU_REACTIONS;
    return NEHU_CUTU_REACTIONS.filter((r) => r.category === activeFilter);
  }, [activeFilter]);

  const handleLightboxStep = useCallback(
    (delta) => {
      setLightboxItem((curr) => {
        if (!curr || curr.type !== 'reaction' || !filteredReactions.length) return curr;
        const nextIndex =
          (curr.index + delta + filteredReactions.length) % filteredReactions.length;
        return { type: 'reaction', item: filteredReactions[nextIndex], index: nextIndex };
      });
    },
    [filteredReactions]
  );

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (lightboxItem.type === 'reaction' && e.key === 'ArrowRight') {
        handleLightboxStep(1);
      } else if (lightboxItem.type === 'reaction' && e.key === 'ArrowLeft') {
        handleLightboxStep(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, handleLightboxStep]);

  const popMiniConfetti = () => {
    confetti({
      particleCount: 38,
      spread: 65,
      origin: { y: 0.68 },
      colors: ['#ff3b5c', '#ff8598', '#f5d293', '#ffffff'],
    });
  };

  const handleReactionTap = (reaction, index) => {
    setTapCounts((prev) => ({
      ...prev,
      [reaction.id]: (prev[reaction.id] || 0) + 1,
    }));
    popMiniConfetti();
    setLightboxItem({ type: 'reaction', item: reaction, index });
  };

  return (
    <section id="nehu-cutu" className="relative z-10 px-3 sm:px-4 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <span className="velvet-pill px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-tomato-300 inline-flex items-center gap-1.5 mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Chapter 05 • My Favorite Section</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose">
            Nehu Cutu — I Like This The Most 🥰💖
          </h2>
          <p className="text-pink-100/75 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            My absolute favorite corner of this whole page — Little Nehu Cutu, our iconic twin meme matches, and 16 separate animated reaction stickers cut just for you.
          </p>
        </div>

        {/* Spotlight: Little Nehu Cutu Portrait + Twin Meme Matches */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-10 sm:mb-12 items-stretch">
          {/* Little Nehu Cutu Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 velvet-card gold-border-glow rounded-3xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="relative rounded-2xl overflow-hidden bg-black/70 border border-white/15 aspect-[3/4] group">
              <img
                src={NEHU_CUTU_SPOTLIGHT.src}
                alt={NEHU_CUTU_SPOTLIGHT.title}
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxItem({ type: 'photo', item: NEHU_CUTU_SPOTLIGHT })
                }
                aria-label="View Little Nehu Cutu full size"
                className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/90 border border-white/25 text-xs font-semibold text-white inline-flex items-center gap-1.5 backdrop-blur-md transition-all cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Full View</span>
              </button>
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-black/70 text-champagne-200 border border-champagne-300/35 backdrop-blur-md">
                {NEHU_CUTU_SPOTLIGHT.badge}
              </span>
            </div>

            <div className="mt-4 px-1">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                {NEHU_CUTU_SPOTLIGHT.title}
              </h3>
              <p className="text-pink-100/80 text-xs sm:text-sm leading-relaxed mt-1.5">
                {NEHU_CUTU_SPOTLIGHT.caption}
              </p>
            </div>
          </motion.div>

          {/* Twin Meme Match Cards */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {NEHU_CUTU_TWINS.map((twin, idx) => (
              <motion.div
                key={twin.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="velvet-card rounded-3xl p-4 sm:p-5 flex-1 flex flex-col justify-between border border-pink-300/20 hover:border-champagne-300/45 transition-colors"
              >
                <div className="relative rounded-2xl overflow-hidden bg-black/80 border border-white/10 aspect-[16/9] group">
                  <img
                    src={twin.src}
                    alt={twin.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxItem({ type: 'photo', item: twin })}
                    aria-label={`View ${twin.title} full size`}
                    className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/90 border border-white/25 text-xs font-semibold text-white inline-flex items-center gap-1.5 backdrop-blur-md transition-all cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Full View</span>
                  </button>
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-tomato-500/80 text-white border border-white/20 backdrop-blur-md">
                    {twin.badge}
                  </span>
                </div>

                <div className="mt-3.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {twin.title}
                    </h3>
                    <p className="text-pink-100/75 text-xs sm:text-sm mt-0.5">
                      {twin.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cute Animated Reactions (16 Separate Cut-Out Stickers) */}
        <div className="velvet-card gold-border-glow rounded-[28px] sm:rounded-[32px] p-4 sm:p-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-champagne-200 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-champagne-300" />
                <span>Animated Sticker Pack • {NEHU_CUTU_REACTIONS.length} Single Cutouts</span>
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Cute Reactions &amp; GIFs of Nehu Cutu 🥹✨
              </h3>
              <p className="text-pink-100/75 text-xs sm:text-sm mt-1">
                Each reaction is cut into its own separate image — tap any reaction to pop hearts, preview big, or save!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setAnimateStickers((v) => !v)}
                className="velvet-pill px-3.5 py-2 rounded-full text-xs font-bold text-pink-100 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                {animateStickers ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-champagne-300" />
                    <span>Pause GIF Motion</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-champagne-300" />
                    <span>Play GIF Motion</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={popMiniConfetti}
                className="btn-celebrate px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span>Send Love Burst</span>
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {REACTION_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'btn-gold'
                      : 'bg-white/5 border border-white/15 text-pink-100/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span aria-hidden="true">{filter.emoji}</span>
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>

          {/* 16 Cut-Out Animated Stickers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {filteredReactions.map((reaction, idx) => {
              const taps = tapCounts[reaction.id] || 0;
              return (
                <motion.div
                  key={reaction.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35, delay: (idx % 4) * 0.04 }}
                  className="group relative rounded-2xl bg-gradient-to-b from-white/[0.07] to-black/50 border border-white/12 hover:border-champagne-300/60 p-3 flex flex-col items-center text-center transition-all hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(255,59,92,0.22)]"
                >
                  {/* Quick Download PNG button */}
                  <a
                    href={reaction.src}
                    download={`nehu-cutu-${reaction.id}.png`}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Download ${reaction.title} sticker`}
                    title="Save single PNG sticker"
                    className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full bg-black/55 hover:bg-champagne-400 hover:text-black text-pink-100/80 border border-white/15 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>

                  {taps > 0 && (
                    <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-full text-[10px] font-bold bg-tomato-500/85 text-white">
                      💖 {taps}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleReactionTap(reaction, idx)}
                    className="w-full flex flex-col items-center cursor-pointer focus:outline-none"
                  >
                    {/* Soft radial glow behind die-cut sticker */}
                    <div className="relative w-full aspect-square flex items-center justify-center p-2 sm:p-3 overflow-hidden">
                      <div className="absolute inset-4 rounded-full bg-tomato-500/15 blur-xl pointer-events-none" />
                      <img
                        src={reaction.src}
                        alt={reaction.title}
                        loading="lazy"
                        style={{
                          animationDelay: `${(idx % 5) * 0.35}s`,
                        }}
                        className={`relative z-10 max-h-full max-w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-105 ${
                          animateStickers ? reaction.animClass : ''
                        }`}
                      />
                    </div>

                    <div className="w-full pt-2 mt-1 border-t border-white/10">
                      <div className="font-display text-xs sm:text-sm font-bold text-white truncate">
                        <span className="mr-1" aria-hidden="true">
                          {reaction.emoji}
                        </span>
                        {reaction.title}
                      </div>
                      <p className="text-[11px] text-pink-200/70 line-clamp-1 mt-0.5">
                        {reaction.caption}
                      </p>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overscroll-contain"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full velvet-card gold-border-glow rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close preview"
                className="self-end p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {lightboxItem.type === 'reaction' ? (
                <>
                  <div className="w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center relative">
                    <div className="absolute inset-4 rounded-full bg-tomato-500/20 blur-2xl pointer-events-none" />
                    <img
                      src={lightboxItem.item.src}
                      alt={lightboxItem.item.title}
                      className={`relative z-10 max-h-full max-w-full object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.65)] ${
                        animateStickers ? lightboxItem.item.animClass : ''
                      }`}
                    />
                  </div>

                  <div className="text-center max-w-md">
                    <div className="font-display text-xl sm:text-2xl font-extrabold text-white">
                      {lightboxItem.item.emoji} {lightboxItem.item.title}
                    </div>
                    <p className="text-xs sm:text-sm text-pink-100/80 mt-1">
                      {lightboxItem.item.caption}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 w-full pt-2">
                    <button
                      type="button"
                      onClick={() => handleLightboxStep(-1)}
                      className="velvet-pill px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-pink-100 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev</span>
                    </button>

                    <a
                      href={lightboxItem.item.src}
                      download={`nehu-cutu-${lightboxItem.item.id}.png`}
                      className="btn-gold px-4 py-2 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" />
                      <span>Save Sticker</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleLightboxStep(1)}
                      className="velvet-pill px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-pink-100 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <img
                    src={lightboxItem.item.src}
                    alt={lightboxItem.item.title}
                    className="max-h-[70svh] w-auto rounded-2xl border border-white/20 shadow-2xl object-contain"
                  />
                  <div className="text-center px-2">
                    <div className="font-display text-lg sm:text-xl font-bold text-white">
                      {lightboxItem.item.title}
                    </div>
                    <p className="text-xs sm:text-sm text-pink-100/80 mt-1">
                      {lightboxItem.item.caption}
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
