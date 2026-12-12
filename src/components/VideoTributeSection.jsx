import { useState } from 'react';
import { motion } from 'framer-motion';
import { Film } from 'lucide-react';
import { PRELOADED_VIDEOS } from '../data/birthdayData';
import { ReelPlayer } from './ReelPlayer';

export function VideoTributeSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="videos" className="relative z-10 px-4 py-14 sm:py-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="velvet-pill px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-tomato-300 inline-flex items-center gap-1.5 mb-3">
            <Film className="w-3.5 h-3.5" />
            <span>Finale • Edited Video Theater</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white text-glow-rose">
            Our Birthday Reels &amp; Edits 🎬💖
          </h2>
          <p className="text-pink-100/75 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Watch all {PRELOADED_VIDEOS.length} special birthday reels in one place using Play, Next &amp; Previous.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
        >
          <ReelPlayer
            videos={PRELOADED_VIDEOS}
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
          />
        </motion.div>
      </div>
    </section>
  );
}
