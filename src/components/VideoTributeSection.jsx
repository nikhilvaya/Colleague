import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { PRELOADED_VIDEOS } from '../data/birthdayData';

export function VideoTributeSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const shayariVideo = PRELOADED_VIDEOS[0];

  if (!shayariVideo) return null;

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
    <section id="videos" className="relative z-10 px-4 py-14 sm:py-24">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose">
            Some Shayri 🥹🤍
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="velvet-card gold-border-glow rounded-3xl p-4 sm:p-6 flex flex-col items-center gap-4"
        >
          <div className="w-full rounded-2xl overflow-hidden bg-black/90 border border-white/15 shadow-2xl flex items-center justify-center">
            <video
              ref={videoRef}
              src={shayariVideo.src}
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
        </motion.div>
      </div>
    </section>
  );
}
