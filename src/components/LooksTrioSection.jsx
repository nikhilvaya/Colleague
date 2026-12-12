import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { STYLE_SHADES } from '../data/birthdayData';

export function LooksTrioSection() {
  return (
    <section id="looks" className="relative z-10 px-4 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="velvet-pill px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-champagne-200 inline-flex items-center gap-1.5 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-champagne-300" />
            <span>Chapter 02 • Endless Shades of You</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose">
            Every Shade of You Is Just 🤌
          </h2>
          <p className="text-pink-100/75 text-sm sm:text-base mt-3 max-w-3xl mx-auto leading-relaxed">
            1 day beautiful, 1 day cute, 1 day simple &amp; classy, 1 day hot &amp; sexy, 1 day boss lady, 1 day elegant, 1 day sweet — and every single one has my whole heart. The kind of perfection and efforts u put to look out of the box is amazing. U give thought to every minor thing u wear everyday... I love it.
          </p>
        </div>

        {/* 7 Shade Cards (centered flex-wrap so all rows balance cleanly) */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
          {STYLE_SHADES.map((look, index) => (
            <motion.div
              key={look.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
              whileHover={{ y: -4 }}
              className={`w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.95rem)] text-left rounded-3xl p-5 transition-all relative overflow-hidden border flex flex-col justify-between bg-gradient-to-br ${look.gradient} ${look.ringClass}`}
              style={{
                boxShadow: `0 14px 36px ${look.glowColor}`,
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${look.badgeClass}`}>
                    {look.badge}
                  </span>
                  <span className="text-2xl" aria-hidden="true">{look.emoji}</span>
                </div>

                <h3 className="font-display text-xl font-extrabold text-white mb-1">
                  {look.title}
                </h3>
                <p className="text-xs font-medium text-pink-100/70 mb-3">
                  {look.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-pink-50/85 leading-relaxed mb-4">
                  {look.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 text-[10px] font-bold uppercase tracking-wider text-champagne-200/90">
                {look.vibeTag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
