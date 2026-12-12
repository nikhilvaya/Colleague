import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Home, Sparkles, MailOpen, Heart, Play, Pause } from 'lucide-react';
import { HEART_CHAPTERS, HEART_VIDEOS, BIRTHDAY_NOTES } from '../data/birthdayData';

const ACCENT_STYLES = {
  gold: {
    border: 'border-champagne-300/35',
    badge: 'bg-champagne-400/15 text-champagne-200 border-champagne-300/35',
    glow: 'bg-champagne-400/20',
    Icon: Crown,
  },
  rose: {
    border: 'border-tomato-400/35',
    badge: 'bg-tomato-500/15 text-tomato-100 border-tomato-400/35',
    glow: 'bg-tomato-500/20',
    Icon: Home,
  },
  pink: {
    border: 'border-pink-400/35',
    badge: 'bg-pink-500/15 text-pink-100 border-pink-400/35',
    glow: 'bg-pink-500/20',
    Icon: Sparkles,
  },
};

function HighlightExtra({ text }) {
  const parts = String(text).split(/(EXTRA)/g);
  return parts.map((part, idx) =>
    part === 'EXTRA' ? (
      <strong
        key={idx}
        className="font-extrabold tracking-wide text-champagne-200"
      >
        EXTRA
      </strong>
    ) : (
      part
    )
  );
}

export function HeartChaptersSection() {
  const [openedNotes, setOpenedNotes] = useState({});
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const moonVideo = HEART_VIDEOS[0];

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const toggleNote = (id) => {
    setOpenedNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="heart" className="relative z-10 px-4 py-14 sm:py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="velvet-pill px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-champagne-200 inline-flex items-center gap-1.5 mb-3">
            <Crown className="w-3.5 h-3.5 text-champagne-300" />
            <span>Chapter 03 • Straight From My Heart</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose">
            Sona Ni Khan &amp; My Forever Home 👑🏡
          </h2>
          <p className="text-pink-100/75 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Three truths about what you mean to me — today on your birthday, and every day after.
          </p>
        </div>

        {/* 3 Core Emotional Cards */}
        <div className="space-y-5 mb-12">
          {HEART_CHAPTERS.map((chapter, index) => {
            const style = ACCENT_STYLES[chapter.accent] || ACCENT_STYLES.rose;
            const Icon = style.Icon;

            return (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`velvet-card ${style.border} rounded-3xl p-6 sm:p-9 relative overflow-hidden`}
              >
                <div
                  className={`absolute -top-20 -right-20 w-56 h-56 ${style.glow} rounded-full blur-3xl pointer-events-none`}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className={`px-3.5 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 ${style.badge}`}>
                    <Icon className="w-3.5 h-3.5" />
                    <span>{chapter.eyebrow}</span>
                  </span>
                  <span className="text-3xl" aria-hidden="true">{chapter.emoji}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-2">
                  <HighlightExtra text={chapter.title} />
                </h3>

                <p className="font-serif-accent italic text-base sm:text-lg text-champagne-200 mb-3">
                  <HighlightExtra text={chapter.gujaratiLine} />
                </p>

                <p className="text-pink-100/85 text-sm sm:text-base leading-relaxed mb-4 max-w-3xl">
                  <HighlightExtra text={chapter.message} />
                </p>

                {chapter.extraTraits && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {chapter.extraTraits.map((trait) => (
                      <span
                        key={trait}
                        className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm bg-pink-500/15 border border-pink-300/30 text-pink-50"
                      >
                        <HighlightExtra text={trait} />
                      </span>
                    ))}
                  </div>
                )}

                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-200/85 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
                  <Heart className="w-3.5 h-3.5 text-tomato-400 fill-current" />
                  <span><HighlightExtra text={chapter.highlight} /></span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Placed My Moon Video (text below video) */}
        {moonVideo && (
          <div className="mb-12 max-w-2xl mx-auto">
            <div className="text-center mb-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                My Moon and My Radha 🌙🤍
              </h3>
            </div>

            <div className="velvet-card gold-border-glow rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4">
              <div className="w-full rounded-2xl overflow-hidden bg-black/90 border border-white/15 shadow-2xl flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={moonVideo.src}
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

        {/* Interactive Birthday Love Notes */}
        <div className="text-center mb-5">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
            Tap to Open Your Birthday Notes 💌
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {BIRTHDAY_NOTES.map((note) => {
            const isOpen = Boolean(openedNotes[note.id]);
            return (
              <motion.button
                key={note.id}
                type="button"
                onClick={() => toggleNote(note.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="velvet-card rounded-2xl p-5 text-left cursor-pointer border border-pink-300/20 hover:border-champagne-300/50 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-champagne-300">
                    {note.tag}
                  </span>
                  <MailOpen className={`w-4 h-4 ${isOpen ? 'text-tomato-300' : 'text-pink-200/60'}`} />
                </div>

                <div className="font-display text-lg font-bold text-white mb-2">
                  {note.frontTitle}
                </div>

                {isOpen ? (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-pink-100/90 leading-relaxed"
                  >
                    {note.secret}
                  </motion.p>
                ) : (
                  <p className="text-xs text-pink-200/65 italic">
                    Tap to reveal your birthday message ✨
                  </p>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
