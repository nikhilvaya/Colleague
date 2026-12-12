import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cake, Sparkles, Film, ChevronDown, Flame } from 'lucide-react';

export function HeroSection() {
  const [candleBlown, setCandleBlown] = useState(false);

  const handleBlowCandle = () => {
    setCandleBlown(true);

    const colors = ['#ff3b5c', '#f5d293', '#ff8598', '#ffffff'];
    confetti({
      particleCount: 110,
      spread: 85,
      origin: { y: 0.6 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 60,
        origin: { x: 0.1, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 60,
        origin: { x: 0.9, y: 0.7 },
        colors,
      });
    }, 220);
  };

  return (
    <section
      id="hero"
      className="relative z-10 min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-10 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="w-full max-w-4xl velvet-card gold-border-glow rounded-[32px] p-6 sm:p-12 text-center relative overflow-hidden"
      >
        <div className="absolute -top-28 -left-28 w-72 h-72 bg-tomato-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 -right-28 w-72 h-72 bg-champagne-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 velvet-pill px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-champagne-200 mb-6">
          <Sparkles className="w-4 h-4 text-champagne-300" />
          <span>Special Birthday Celebration • For My Favorite Human</span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white text-glow-rose leading-[1.08] mb-4">
          Happy Birthday,{' '}
          <span className="bg-gradient-to-r from-tomato-300 via-champagne-200 to-tomato-400 bg-clip-text text-transparent">
            My Tomato
          </span>{' '}
          <span className="inline-block" aria-hidden="true">🍅</span>
        </h1>

        <p className="font-serif-accent italic text-lg sm:text-2xl text-champagne-200/95 mb-5">
          My Gatudi, My Boss Girl, My Dream Girl — Sona Ni Khan ✨
        </p>

        <p className="text-sm sm:text-base text-pink-100/80 max-w-2xl mx-auto leading-relaxed mb-8">
          Today is all about celebrating the girl who makes every ordinary moment feel magical.
          Because you&apos;re not just special —{' '}
          <strong className="font-extrabold tracking-wide text-champagne-200">
            U R MY EXTRA
          </strong>{' '}
          in every possible way. 💖
        </p>

        {/* Interactive Birthday Cake / Candle Moment */}
        <div className="max-w-md mx-auto mb-8 rounded-3xl bg-black/35 border border-white/10 p-5 sm:p-6">
          <div className="flex flex-col items-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
              className="relative flex flex-col items-center mb-3"
            >
              <AnimatePresence mode="wait">
                {!candleBlown ? (
                  <motion.div
                    key="flame-lit"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: [1, 1.15, 0.95, 1.1, 1], opacity: 1 }}
                    exit={{ scale: 0, opacity: 0, y: -12 }}
                    transition={{ repeat: Infinity, duration: 1.4 }}
                    className="flex items-center justify-center text-amber-300 drop-shadow-[0_0_16px_rgba(251,191,36,0.9)]"
                  >
                    <Flame className="w-7 h-7 fill-amber-300" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="wish-made"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-xs font-bold uppercase tracking-widest text-champagne-300 mb-1"
                  >
                    ✨ Wish Sent To The Universe ✨
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="text-6xl sm:text-7xl select-none" aria-hidden="true">
                🎂
              </div>
            </motion.div>

            {!candleBlown ? (
              <button
                type="button"
                onClick={handleBlowCandle}
                className="btn-celebrate px-6 py-3 rounded-full text-sm sm:text-base font-bold flex items-center gap-2 cursor-pointer"
              >
                <Cake className="w-4 h-4" />
                <span>Make a Wish &amp; Blow the Candle 🕯️</span>
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <p className="text-sm sm:text-base font-semibold text-pink-100">
                  Happy Birthday, Gatudi! 🍅🎉 May every single dream of yours come true — and may I be right beside you cheering for all of them.
                </p>
                <button
                  type="button"
                  onClick={() => setCandleBlown(false)}
                  className="text-xs text-champagne-300/80 hover:text-champagne-200 underline underline-offset-4 cursor-pointer"
                >
                  Relight candle
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Quick Action Links */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#nicknames"
            className="velvet-pill px-5 py-2.5 rounded-full text-sm font-semibold text-pink-100 hover:text-white hover:border-pink-300/50 transition-all flex items-center gap-2"
          >
            <span>Start Her Celebration</span>
            <ChevronDown className="w-4 h-4" />
          </a>

          <a
            href="#videos"
            className="btn-gold px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2"
          >
            <Film className="w-4 h-4" />
            <span>Watch All 7 Reels 🎬</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}

