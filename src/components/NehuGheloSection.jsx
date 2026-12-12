import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Maximize2, X } from 'lucide-react';

export function NehuGheloSection() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [heartClicks, setHeartClicks] = useState(0);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  const triggerHeartShower = () => {
    setHeartClicks((c) => c + 1);
    const colors = ['#ff3b5c', '#ff8598', '#f5d293', '#ffffff'];
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.65 },
      colors,
    });
  };

  return (
    <section id="nehu-ghelo" className="relative z-10 px-4 py-14 sm:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-10">
          <span className="velvet-pill px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-tomato-300 inline-flex items-center gap-1.5 mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Forever Promise</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose leading-tight">
            I Am Nehu Ghelo, And Will Be Nehu Ghelo. FOREVER ❤️
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="velvet-card gold-border-glow rounded-[32px] p-4 sm:p-8 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-tomato-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-champagne-400/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
            <div className="md:col-span-6">
              <div className="relative rounded-2xl overflow-hidden bg-black/80 border border-white/15 shadow-2xl aspect-[3/4] group">
                <img
                  src="/images/nehu-ghelo.jpg"
                  alt="Nehu Ghelo on heart"
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                />
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  aria-label="View Nehu Ghelo photo full size"
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/90 border border-white/25 text-xs font-semibold text-white inline-flex items-center gap-1.5 backdrop-blur-md transition-all cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Full View</span>
                </button>
              </div>
            </div>

            <div className="md:col-span-6 text-center md:text-left space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-tomato-500/20 text-tomato-100 border border-tomato-400/35">
                <Heart className="w-3.5 h-3.5 fill-current text-tomato-300" />
                <span>Written On My Heart</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                Nehu Ghelo — Today, Tomorrow &amp; Always 💖
              </h3>

              <p className="font-serif-accent italic text-lg sm:text-xl text-champagne-200 leading-relaxed">
                &ldquo;I am Nehu Ghelo, and will be Nehu Ghelo. FOREVER&rdquo;
              </p>

              <p className="text-sm sm:text-base text-pink-100/80 leading-relaxed">
                No matter where life takes us or how many birthdays we celebrate together, one thing will never change — my heart belongs to you, Nehu.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <motion.button
                  type="button"
                  onClick={triggerHeartShower}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-celebrate px-6 py-3 rounded-full text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>
                    {heartClicks > 0
                      ? `Nehu Ghelo Forever ❤️ (${heartClicks})`
                      : 'Nehu Ghelo Forever ❤️'}
                  </span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overscroll-contain"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full flex flex-col items-center gap-3"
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
                src="/images/nehu-ghelo.jpg"
                alt="Nehu Ghelo on heart"
                className="max-h-[82svh] w-auto rounded-2xl border border-white/20 shadow-2xl object-contain"
              />
              <p className="font-serif-accent italic text-sm sm:text-base text-champagne-200 text-center">
                I am Nehu Ghelo, and will be Nehu Ghelo. FOREVER ❤️
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
