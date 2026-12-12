import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { STYLE_TRIO } from '../data/birthdayData';
import { ReelPlayer } from './ReelPlayer';

export function LooksTrioSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const lookVideos = STYLE_TRIO.map((look) => ({
    ...look.video,
    tag: `${look.emoji} ${look.title} • ${look.badge}`,
  }));

  return (
    <section id="looks" className="relative z-10 px-4 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="velvet-pill px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-champagne-200 inline-flex items-center gap-1.5 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-champagne-300" />
            <span>Chapter 02 • Three Shades of You</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose">
            Every Look, Still My Favorite View ✨
          </h2>
          <p className="text-pink-100/75 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            From office formals to a cozy t-shirt to an all-black stunner — tap any vibe or use Previous / Play / Next below.
          </p>
        </div>

        {/* 3 Vibe Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
          {STYLE_TRIO.map((look, index) => {
            const isSelected = index === activeIndex;
            return (
              <motion.button
                key={look.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className={`text-left rounded-3xl p-6 transition-all cursor-pointer relative overflow-hidden border bg-gradient-to-br ${look.gradient} ${
                  isSelected
                    ? `${look.ringClass} ring-2 ring-white/25 shadow-2xl`
                    : `${look.ringClass} opacity-85 hover:opacity-100`
                }`}
                style={{
                  boxShadow: isSelected ? `0 18px 45px ${look.glowColor}` : undefined,
                }}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${look.badgeClass}`}>
                    {look.badge}
                  </span>
                  <span className="text-3xl" aria-hidden="true">{look.emoji}</span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-white mb-1">
                  {look.title}
                </h3>
                <p className="text-xs font-medium text-pink-100/70 mb-4">
                  {look.subtitle}
                </p>

                <p className="text-sm text-pink-50/85 leading-relaxed mb-5">
                  {look.description}
                </p>

                <div className="pt-3 border-t border-white/10 text-[11px] font-bold uppercase tracking-wider text-champagne-200/90">
                  {look.vibeTag}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Synced Reel Player with Play / Previous / Next & Description */}
        <ReelPlayer
          videos={lookVideos}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
        />
      </div>
    </section>
  );
}
