import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Cake, Sparkles, Flame, Heart, Star } from 'lucide-react';

const FLOATING_ACCENTS = [
  { icon: '✨', x: '6%', y: '14%', delay: 0, duration: 4.2 },
  { icon: '💖', x: '90%', y: '18%', delay: 0.6, duration: 4.8 },
  { icon: '🍅', x: '10%', y: '78%', delay: 1.1, duration: 5.1 },
  { icon: '🌟', x: '88%', y: '74%', delay: 0.4, duration: 4.5 },
  { icon: '🎀', x: '18%', y: '44%', delay: 0.9, duration: 5.4 },
  { icon: '💫', x: '82%', y: '46%', delay: 1.4, duration: 4.6 },
];

const EMBER_SPARKS = [
  { id: 1, x: -10, delay: 0 },
  { id: 2, x: 4, delay: 0.55 },
  { id: 3, x: 12, delay: 1.1 },
];

function AnimatedCandleCake({ candleBlown, onCakeClick }) {
  return (
    <motion.button
      type="button"
      onClick={onCakeClick}
      aria-label={candleBlown ? 'Relight birthday candle' : 'Blow out birthday candle'}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="relative flex flex-col items-center justify-center pt-6 pb-2 px-6 cursor-pointer focus:outline-none group"
    >
      {/* Rotating Champagne & Rose Orbital Halo */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
        className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-dashed border-champagne-300/25 pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
        className="absolute w-36 h-36 sm:w-40 sm:h-40 rounded-full border border-tomato-400/25 pointer-events-none"
      />

      {/* Warm Candlelight Glow behind cake */}
      <motion.div
        animate={
          candleBlown
            ? { opacity: 0.15, scale: 0.85 }
            : { opacity: [0.45, 0.75, 0.5], scale: [0.95, 1.12, 0.98] }
        }
        transition={{ repeat: candleBlown ? 0 : Infinity, duration: 2.2, ease: 'easeInOut' }}
        className="absolute top-3 w-28 h-28 rounded-full bg-amber-400/30 blur-2xl pointer-events-none"
      />

      {/* Flame / Wish Sent State */}
      <div className="relative h-12 flex items-end justify-center mb-0.5 z-10">
        <AnimatePresence mode="wait">
          {!candleBlown ? (
            <motion.div
              key="lit-flame"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="relative flex flex-col items-center"
            >
              {/* Rising tiny golden sparks */}
              {EMBER_SPARKS.map((spark) => (
                <motion.span
                  key={spark.id}
                  animate={{
                    y: [-2, -26],
                    x: [0, spark.x],
                    opacity: [0, 0.9, 0],
                    scale: [0.5, 1, 0.3],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.8,
                    delay: spark.delay,
                    ease: 'easeOut',
                  }}
                  className="absolute -top-2 w-1.5 h-1.5 rounded-full bg-amber-200 pointer-events-none"
                />
              ))}

              {/* Flickering outer + inner flame */}
              <motion.div
                animate={{
                  scale: [1, 1.14, 0.94, 1.1, 1],
                  rotate: [-3, 3, -2, 2, 0],
                }}
                transition={{ repeat: Infinity, duration: 1.35, ease: 'easeInOut' }}
                className="text-amber-300 drop-shadow-[0_0_18px_rgba(251,191,36,0.95)]"
              >
                <Flame className="w-8 h-8 fill-amber-300" />
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="smoke-wisps"
              initial={{ opacity: 0.9, y: 4, scale: 0.8 }}
              animate={{ opacity: [0.8, 0.4, 0], y: -22, scale: 1.3 }}
              transition={{ duration: 1.3, ease: 'easeOut' }}
              className="text-xs font-bold tracking-widest uppercase text-champagne-200"
            >
              💨✨
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Custom Layered Velvet & Gold Birthday Cake */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Candle Stick */}
        <div className="w-2.5 h-7 rounded-t-full bg-gradient-to-b from-champagne-200 via-pink-200 to-tomato-400 border border-white/40 shadow-md -mb-1 z-10" />

        {/* Top Frosting Tier */}
        <div className="relative w-24 h-8 rounded-t-2xl rounded-b-lg bg-gradient-to-b from-pink-200 via-tomato-400 to-tomato-500 border border-white/25 shadow-lg flex items-center justify-around px-2">
          <span className="w-2 h-2 rounded-full bg-champagne-200/90" />
          <span className="w-2 h-2 rounded-full bg-white/90" />
          <span className="w-2 h-2 rounded-full bg-champagne-200/90" />
        </div>

        {/* Bottom Velvet Tier */}
        <div className="relative w-32 h-11 rounded-t-lg rounded-b-2xl bg-gradient-to-b from-tomato-500 via-tomato-600 to-rose-900 border border-champagne-200/35 shadow-[0_12px_28px_rgba(255,59,92,0.45)] flex items-center justify-center gap-2 -mt-1">
          <Heart className="w-3.5 h-3.5 text-champagne-200 fill-champagne-200" />
          <span className="text-[10px] font-extrabold tracking-widest uppercase text-champagne-200">
            Tomato
          </span>
          <Heart className="w-3.5 h-3.5 text-champagne-200 fill-champagne-200" />
        </div>

        {/* Champagne Gold Cake Stand */}
        <div className="w-40 h-2.5 rounded-full bg-gradient-to-r from-champagne-400/50 via-champagne-200 to-champagne-400/50 shadow-[0_4px_16px_rgba(245,210,147,0.45)] mt-0.5" />
      </motion.div>
    </motion.button>
  );
}

export function HeroSection() {
  const [candleBlown, setCandleBlown] = useState(false);

  const launchCelebrationConfetti = () => {
    const colors = ['#ff3b5c', '#f5d293', '#ff8598', '#ffffff'];
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.58 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 75,
        angle: 60,
        spread: 65,
        origin: { x: 0.1, y: 0.68 },
        colors,
      });
      confetti({
        particleCount: 75,
        angle: 120,
        spread: 65,
        origin: { x: 0.9, y: 0.68 },
        colors,
      });
    }, 220);
    setTimeout(() => {
      confetti({
        particleCount: 55,
        spread: 110,
        origin: { y: 0.45 },
        colors,
      });
    }, 460);
  };

  const handleBlowCandle = () => {
    setCandleBlown(true);
    launchCelebrationConfetti();
  };

  const handleToggleCandle = () => {
    if (candleBlown) {
      setCandleBlown(false);
    } else {
      handleBlowCandle();
    }
  };

  return (
    <section
      id="hero"
      className="relative z-10 min-h-[calc(100vh-5rem)] flex items-center justify-center px-3 sm:px-4 py-8 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-5xl velvet-card gold-border-glow rounded-[32px] sm:rounded-[40px] p-6 sm:p-12 text-center relative overflow-hidden"
      >
        {/* Animated Ambient Gradient Orbs */}
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
          className="absolute -top-28 -left-24 w-80 h-80 bg-tomato-500/25 rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.35, 0.65, 0.35] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
          className="absolute -bottom-28 -right-24 w-80 h-80 bg-champagne-400/20 rounded-full blur-3xl pointer-events-none"
        />

        {/* Subtle Inner Crown Glow Ring */}
        <div className="absolute inset-0 rounded-[32px] sm:rounded-[40px] border border-white/[0.06] pointer-events-none" />

        {/* Floating Celebration Icons */}
        {FLOATING_ACCENTS.map((item, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            style={{ left: item.x, top: item.y }}
            animate={{
              y: [0, -12, 0],
              rotate: [-6, 8, -6],
              opacity: [0.45, 0.95, 0.45],
              scale: [0.92, 1.1, 0.92],
            }}
            transition={{
              repeat: Infinity,
              duration: item.duration,
              delay: item.delay,
              ease: 'easeInOut',
            }}
            className="hidden sm:block absolute text-lg sm:text-2xl select-none pointer-events-none"
          >
            {item.icon}
          </motion.span>
        ))}

        {/* Top Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="relative z-10 inline-flex items-center gap-2 velvet-pill px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-champagne-200 mb-6 shadow-[0_0_24px_rgba(255,59,92,0.2)]"
        >
          <motion.span
            animate={{ rotate: [0, 18, -12, 0], scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <Sparkles className="w-4 h-4 text-champagne-300" />
          </motion.span>
          <span>Special Birthday Celebration • For My Love of the Life</span>
        </motion.div>

        {/* Main Animated Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="relative z-10 font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white text-glow-rose leading-[1.08] mb-4"
        >
          Happy Birthday,{' '}
          <span className="bg-gradient-to-r from-tomato-300 via-champagne-200 to-tomato-400 bg-clip-text text-transparent anim-gradient-shimmer">
            My Tomato
          </span>{' '}
          <motion.span
            animate={{ y: [0, -8, 0], rotate: [-6, 8, -6] }}
            transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
            className="inline-block"
            aria-hidden="true"
          >
            🍅
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="relative z-10 font-serif-accent italic text-lg sm:text-2xl text-champagne-200/95 mb-5"
        >
          My Gatudi, My Boss Girl, My Dream Girl ✨
        </motion.p>

        {/* Animated Shimmer Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="relative z-10 flex items-center justify-center gap-3 mb-7"
        >
          <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-champagne-300/60" />
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="text-tomato-300"
          >
            <Star className="w-3.5 h-3.5 fill-champagne-300 text-champagne-300" />
          </motion.span>
          <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-champagne-300/60" />
        </motion.div>

        {/* Elevated Interactive Cake & Wish Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45 }}
          className="relative z-10 max-w-lg mx-auto rounded-[28px] bg-gradient-to-b from-white/[0.06] to-black/55 border border-champagne-300/25 p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.55)] overflow-hidden"
        >
          <div className="flex flex-col items-center gap-4">
            <AnimatedCandleCake
              candleBlown={candleBlown}
              onCakeClick={handleToggleCandle}
            />

            <AnimatePresence mode="wait">
              {!candleBlown ? (
                <motion.div
                  key="blow-cta"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex flex-col items-center gap-2"
                >
                  <motion.button
                    type="button"
                    onClick={handleBlowCandle}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    className="btn-celebrate px-7 py-3.5 rounded-full text-sm sm:text-base font-bold flex items-center gap-2 cursor-pointer shadow-[0_0_28px_rgba(255,59,92,0.5)]"
                  >
                    <Cake className="w-4 h-4" />
                    <span>Make a Wish &amp; Blow the Candle 🕯️</span>
                  </motion.button>
                  <span className="text-[11px] text-pink-200/60">
                    Tap the cake or button to make a birthday wish
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="wish-granted"
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-3"
                >
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-champagne-400/15 text-champagne-200 border border-champagne-300/35">
                    <Sparkles className="w-3.5 h-3.5 text-champagne-300" />
                    <span>Wish Sent To The Universe</span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-pink-100 leading-relaxed">
                    Happy Birthday, Gatudi! 🍅🎉 May every single dream of yours come true — and may I be right beside you cheering for all of them.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCandleBlown(false)}
                    className="velvet-pill px-4 py-1.5 rounded-full text-xs font-semibold text-champagne-200 hover:text-white transition-colors cursor-pointer"
                  >
                    Relight Candle 🕯️
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
