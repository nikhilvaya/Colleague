import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Pause, Play, Sparkles } from 'lucide-react';
import { GATUDI_SQUISH_REACTIONS, NICKNAME_VIDEOS } from '../data/birthdayData';
import { GatudiSquishStage } from './GatudiSquishStage';

export function NicknamesSection() {
  const [squishCount, setSquishCount] = useState(0);
  const [isSquishing, setIsSquishing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const featuredVideo = NICKNAME_VIDEOS[0];

  const reactionText =
    squishCount === 0
      ? 'Tap Gatudii’s squishy cheeks below! 🤏🥹'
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

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  return (
    <section id="nicknames" className="relative z-10 px-4 py-14 sm:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="velvet-pill px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-tomato-300 inline-flex items-center gap-1.5 mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Chapter 01 • Only My Gatudii</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose">
            My Gatudii 🥹💖
          </h2>
          <p className="text-pink-100/75 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Everyone knows your name, but only I get to call you my Gatudii and squish those adorable cheeks.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Interactive Gatudii Two-Hand Cheek Squish Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="velvet-card gold-border-glow rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -bottom-16 -left-16 w-44 h-44 bg-pink-400/20 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-500/20 text-pink-100 border border-pink-400/30">
                  My Gatudii • Interactive
                </span>
                <span className="text-xs font-bold text-champagne-200">
                  Squishes: {squishCount}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                Gatudii <span className="text-pink-300 font-serif-accent italic font-normal text-xl">(Squishy Cheek)</span>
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
                    ? 'Squishing Gatudii Cheeks… 🤏🥹'
                    : 'Tap to Squish Gatudii Cheeks 🤏'}
                </span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Featured Video for Gatudii */}
        {featuredVideo && (
          <div className="mt-10 max-w-2xl mx-auto">
            <div className="text-center mb-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {featuredVideo.title}
              </h3>
              <p className="font-serif-accent italic text-base sm:text-lg text-champagne-200 mt-1.5">
                &ldquo;{featuredVideo.caption}&rdquo;
              </p>
              {featuredVideo.subCaption && (
                <p className="text-sm sm:text-base text-pink-100/85 mt-1.5 font-medium">
                  {featuredVideo.subCaption}
                </p>
              )}
            </div>

            <div className="velvet-card gold-border-glow rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4">
              <div className="w-full rounded-2xl overflow-hidden bg-black/90 border border-white/15 shadow-2xl flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={featuredVideo.src}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  className="w-full max-h-[70svh] sm:max-h-[480px] object-contain bg-black"
                >
                  Your browser does not support video playback.
                </video>
              </div>

              <button
                type="button"
                onClick={handleTogglePlay}
                className="btn-celebrate px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>Pause Video</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Play Video</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
