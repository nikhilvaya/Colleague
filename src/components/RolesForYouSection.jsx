import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Maximize2, X } from 'lucide-react';
import { MY_ROLES_FOR_YOU } from '../data/birthdayData';
import { RoleAnimatedArt } from './RoleAnimatedArt';

export function RolesForYouSection() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const stepLightbox = useCallback((delta) => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr + delta + MY_ROLES_FOR_YOU.length) % MY_ROLES_FOR_YOU.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      else if (e.key === 'ArrowRight') stepLightbox(1);
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, stepLightbox]);

  const activeItem =
    lightboxIndex !== null ? MY_ROLES_FOR_YOU[lightboxIndex] : null;

  return (
    <section id="roles" className="relative z-10 px-4 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="velvet-pill px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-champagne-200 inline-flex items-center gap-1.5 mb-3">
            <Heart className="w-3.5 h-3.5 text-tomato-300 fill-current" />
            <span>All In One • Only For You</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose">
            Always Yours In Every Role 🫶💖
          </h2>
          <p className="text-pink-100/75 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            From your personal driver and chai partner to your best friend, your human, and your husband — every version of me belongs to you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MY_ROLES_FOR_YOU.map((role, index) => (
            <motion.article
              key={role.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
              className="velvet-card rounded-3xl p-3.5 sm:p-4 flex flex-col border border-pink-300/20 hover:border-champagne-300/55 transition-all hover:-translate-y-1"
            >
              <div className="relative rounded-2xl overflow-hidden bg-black/75 border border-white/15 aspect-[3/4] group">
                <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                  <RoleAnimatedArt roleId={role.id} />
                </div>
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-black/70 text-champagne-200 border border-champagne-300/35 backdrop-blur-md">
                  {role.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View ${role.title} full size`}
                  className="absolute top-2.5 right-2.5 p-2 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="mt-3.5 px-1 flex-1 flex flex-col">
                <h3 className="font-display text-lg font-extrabold text-white flex items-center gap-1.5">
                  <span aria-hidden="true">{role.emoji}</span>
                  <span>{role.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-pink-100/80 leading-relaxed mt-1.5">
                  {role.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overscroll-contain"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full velvet-card gold-border-glow rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close full view"
                className="self-end p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full max-w-[320px] sm:max-w-[360px] aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                <RoleAnimatedArt roleId={activeItem.id} />
              </div>

              <div className="text-center max-w-md px-2">
                <h4 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  {activeItem.emoji} {activeItem.title}
                </h4>
                <p className="text-xs sm:text-sm text-pink-100/85 mt-1.5 leading-relaxed">
                  {activeItem.caption}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  className="velvet-pill px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-pink-100 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <span className="text-xs font-bold text-champagne-200 px-2">
                  {lightboxIndex + 1} / {MY_ROLES_FOR_YOU.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  className="btn-gold px-4 py-2 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
