import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { GATUDI_SQUISH_REACTIONS, NICKNAME_VIDEOS } from '../data/birthdayData';
import { ReelPlayer } from './ReelPlayer';
import { GatudiSquishStage } from './GatudiSquishStage';

export function NicknamesSection() {
  const [squishCount, setSquishCount] = useState(0);
  const [isSquishing, setIsSquishing] = useState(false);
  const [videoIndex, setVideoIndex] = useState(0);

  const reactionText =
    squishCount === 0
      ? 'Tap Gatudi’s squishy tomato cheeks below! 🤏🥹'
      : GATUDI_SQUISH_REACTIONS[(squishCount - 1) % GATUDI_SQUISH_REACTIONS.length];

  const handleSquish = () => {
    const next = squishCount + 1;
    setSquishCount(next);
    setIsSquishing(true);

    if (next % 5 === 0) {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#ff3b5c', '#ff8598', '#f5d293'],
      });
    }
  };

  const handleAnimationDone = useCallback(() => {
    setIsSquishing(false);
  }, []);

  return (
    <section id="nicknames" className="relative z-10 px-4 py-14 sm:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="velvet-pill px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-tomato-300 inline-flex items-center gap-1.5 mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Chapter 01 • The Sweetest Names</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose">
            My Tomato &amp; My Gatudi 🍅🥹
          </h2>
          <p className="text-pink-100/75 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Everyone knows your name, but only I get to call you my Tomato and squish those adorable Gatudi cheeks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Tomato */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="velvet-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 w-44 h-44 bg-tomato-500/20 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-tomato-500/20 text-tomato-100 border border-tomato-400/30">
                  Nickname #1
                </span>
                <span className="text-4xl" aria-hidden="true">🍅</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                Why You&apos;re My Tomato
              </h3>
              <p className="text-pink-100/85 text-sm sm:text-base leading-relaxed mb-6">
                Soft-hearted, sweet, a tiny bit spicy when angry, and the one thing that adds color and flavor to my entire life. Without my Tomato, everything feels incomplete.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                <div className="text-xl mb-1" aria-hidden="true">🌸</div>
                <div className="text-xs font-bold text-white">Sweet</div>
                <div className="text-[11px] text-pink-200/70">Kindest heart</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                <div className="text-xl mb-1" aria-hidden="true">🌶️</div>
                <div className="text-xs font-bold text-white">Cute Spicy</div>
                <div className="text-[11px] text-pink-200/70">Adorable gussa</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3">
                <div className="text-xl mb-1" aria-hidden="true">❤️</div>
                <div className="text-xs font-bold text-white">Essential</div>
                <div className="text-[11px] text-pink-200/70">My whole world</div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Interactive Gatudi Two-Hand Cheek Squish Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="velvet-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -bottom-16 -left-16 w-44 h-44 bg-pink-400/20 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-500/20 text-pink-100 border border-pink-400/30">
                  Nickname #2 • Interactive
                </span>
                <span className="text-xs font-bold text-champagne-200">
                  Squishes: {squishCount}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                Gatudi <span className="text-pink-300 font-serif-accent italic font-normal text-xl">(Squishy Cheek)</span>
              </h3>
              <p className="text-pink-100/80 text-sm leading-relaxed mb-4">
                {reactionText}
              </p>
            </div>

            <div className="flex flex-col items-center gap-4">
              <GatudiSquishStage
                squishTrigger={squishCount}
                onSquish={handleSquish}
                onAnimationDone={handleAnimationDone}
              />

              <motion.button
                type="button"
                onClick={handleSquish}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                className="btn-celebrate px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-champagne-200" />
                <span>
                  {isSquishing
                    ? 'Squishing Gatudi Cheeks… 🤏🥹'
                    : 'Tap to Squish Gatudi Cheeks 🤏'}
                </span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Placed Videos Carousel for Tomato & Memories */}
        <div className="mt-10">
          <div className="text-center mb-5">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Moments With My Tomato 🍅💃
            </h3>
            <p className="text-xs sm:text-sm text-pink-200/70 mt-1">
              Use Play, Next &amp; Previous to watch each memory reel
            </p>
          </div>
          <ReelPlayer
            videos={NICKNAME_VIDEOS}
            activeIndex={videoIndex}
            onChangeIndex={setVideoIndex}
          />
        </div>
      </div>
    </section>
  );
}
