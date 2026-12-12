import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Play, Pause, SkipBack, SkipForward, Sparkles } from 'lucide-react';

export function ReelPlayer({
  videos,
  activeIndex = 0,
  onChangeIndex,
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldResumeRef = useRef(false);

  const safeIndex =
    videos.length > 0 ? Math.min(Math.max(activeIndex, 0), videos.length - 1) : 0;
  const current = videos[safeIndex] || null;

  useEffect(() => {
    setIsPlaying(false);
    const el = videoRef.current;
    if (el && shouldResumeRef.current) {
      shouldResumeRef.current = false;
      el.play().catch(() => {});
    }
  }, [current?.src]);

  if (!current) return null;

  const hasMultiple = videos.length > 1;

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const handlePrev = () => {
    if (!hasMultiple || !onChangeIndex) return;
    shouldResumeRef.current = isPlaying;
    const prevIdx = (safeIndex - 1 + videos.length) % videos.length;
    onChangeIndex(prevIdx);
  };

  const handleNext = () => {
    if (!hasMultiple || !onChangeIndex) return;
    shouldResumeRef.current = isPlaying;
    const nextIdx = (safeIndex + 1) % videos.length;
    onChangeIndex(nextIdx);
  };

  return (
    <div className="velvet-card gold-border-glow rounded-3xl p-3 sm:p-7">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
        {/* Video Frame */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden bg-black/90 border border-white/15 shadow-2xl flex items-center justify-center">
            <video
              ref={videoRef}
              key={current.src}
              src={current.src}
              controls
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              className="w-full max-h-[70svh] sm:max-h-[460px] object-contain bg-black"
            >
              Your browser does not support video playback.
            </video>
          </div>
        </div>

        {/* Story, Description & Playback Controls */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-tomato-500/15 text-tomato-100 border border-tomato-400/30">
                  <Film className="w-3.5 h-3.5" />
                  <span>{current.tag}</span>
                </span>
                {hasMultiple && (
                  <span className="text-xs font-bold text-champagne-200 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                    Video {safeIndex + 1} of {videos.length}
                  </span>
                )}
              </div>

              <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                {current.title}
              </h4>

              {current.caption && (
                <p className="font-serif-accent italic text-base sm:text-lg text-champagne-200 leading-relaxed">
                  &ldquo;{current.caption}&rdquo;
                </p>
              )}

              {current.description && (
                <p className="text-sm sm:text-base text-pink-100/85 leading-relaxed">
                  {current.description}
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Previous / Play-Pause / Next Control Bar */}
          <div className="pt-2 border-t border-white/10 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              {hasMultiple && (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="velvet-pill px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold text-pink-100 hover:text-white hover:border-pink-300/50 transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              )}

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

              {hasMultiple && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-gold px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next</span>
                  <SkipForward className="w-4 h-4" />
                </button>
              )}
            </div>

            {hasMultiple && (
              <div className="flex flex-wrap items-center gap-2">
                {videos.map((video, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => {
                        shouldResumeRef.current = isPlaying;
                        onChangeIndex?.(idx);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                        isActive
                          ? 'bg-tomato-500/25 text-white border border-tomato-400/60'
                          : 'bg-white/5 text-pink-200/75 border border-white/10 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Sparkles className="w-3 h-3 text-champagne-300" />
                      <span className="truncate max-w-[180px]">{video.tag}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
