import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Camera,
  Heart,
  Maximize2,
  ShieldCheck,
  Sparkles,
  VideoOff,
  X,
} from 'lucide-react';

export function NehuGheloSection() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [heartClicks, setHeartClicks] = useState(0);

  // Magic Mirror Camera state
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isStartingCamera, setIsStartingCamera] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const cameraVideoRef = useRef(null);
  const streamRef = useRef(null);

  const attachVideoRef = useCallback((node) => {
    cameraVideoRef.current = node;
    if (node && streamRef.current && node.srcObject !== streamRef.current) {
      node.srcObject = streamRef.current;
      node.play().catch(() => {});
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (cameraVideoRef.current) {
      cameraVideoRef.current.srcObject = null;
    }
    setIsCameraOn(false);
  }, []);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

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
    confetti({
      particleCount: 75,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#ff3b5c', '#ff8598', '#f5d293', '#ffffff'],
    });
  };

  const handleStartCamera = async () => {
    setCameraError('');
    if (!window.isSecureContext) {
      setCameraError(
        'Camera requires HTTPS or localhost. Open the site over HTTPS (or localhost) to use the camera.'
      );
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        'Camera access is not supported in this browser. Try opening this page in Chrome or Safari.'
      );
      return;
    }

    setIsStartingCamera(true);
    try {
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        });
      } catch (innerErr) {
        if (
          innerErr?.name === 'NotAllowedError' ||
          innerErr?.name === 'PermissionDeniedError'
        ) {
          throw innerErr;
        }
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }

      streamRef.current = stream;
      setIsCameraOn(true);
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.72 },
        colors: ['#f5d293', '#ff3b5c', '#ff8598', '#ffffff'],
      });
    } catch (err) {
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        setCameraError(
          'Camera permission was blocked. Please allow camera access in your browser address bar and try again.'
        );
      } else if (err?.name === 'NotFoundError' || err?.name === 'DevicesNotFoundError') {
        setCameraError('No camera was found on this device.');
      } else if (err?.name === 'NotReadableError' || err?.name === 'TrackStartError') {
        setCameraError(
          'Your camera is currently being used by another app or tab. Close it and try again.'
        );
      } else {
        setCameraError(
          `Could not turn on the camera (${err?.message || 'unknown error'}).`
        );
      }
    } finally {
      setIsStartingCamera(false);
    }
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

        {/* Nehu Ghelo Portrait Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="velvet-card gold-border-glow rounded-[32px] p-4 sm:p-8 relative overflow-hidden mb-8"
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
                Through every step of life we walk together and every birthday we celebrate side by side, my heart belongs completely to you, Nehu. 💖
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

        {/* Live Camera Mirror: "Swarg Ki Apsara" */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="velvet-card gold-border-glow rounded-[32px] p-5 sm:p-8 text-center relative overflow-hidden"
        >
          <div className="inline-flex items-center gap-1.5 velvet-pill px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-champagne-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-champagne-300" />
            <span>Magic Mirror</span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-6">
            See Who I&apos;m Nehu Ghelo For ✨
          </h3>

          {!isCameraOn ? (
            <motion.div
              key="camera-off"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto rounded-2xl bg-black/45 border border-white/10 p-6 sm:p-8 flex flex-col items-center gap-4"
            >
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-tomato-500/25 to-champagne-400/25 border border-champagne-300/40 flex items-center justify-center text-champagne-200 shadow-[0_0_25px_rgba(245,210,147,0.22)]"
              >
                <Camera className="w-7 h-7" />
              </motion.div>

              <button
                type="button"
                onClick={handleStartCamera}
                disabled={isStartingCamera}
                className="btn-gold px-6 py-3 rounded-full text-sm font-bold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <Camera className="w-4 h-4" />
                <span>
                  {isStartingCamera ? 'Opening Camera…' : 'Turn On Camera 📸'}
                </span>
              </button>

              {cameraError && (
                <p className="text-xs text-tomato-200 bg-tomato-500/15 border border-tomato-400/30 rounded-xl px-3.5 py-2">
                  {cameraError}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="camera-on"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto flex flex-col items-center gap-4"
            >
              <div className="relative w-full aspect-[3/4] sm:aspect-[4/3] rounded-3xl overflow-hidden bg-black border-2 border-champagne-300/60 shadow-[0_20px_60px_rgba(255,59,92,0.3)]">
                <video
                  ref={attachVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover -scale-x-100"
                />

                {/* Soft Rose-Gold Vignette */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-black/35" />

                {/* Top Live Pill */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-black/60 border border-champagne-300/40 backdrop-blur-md text-[11px] font-bold uppercase tracking-widest text-champagne-200 inline-flex items-center gap-1.5 whitespace-nowrap pointer-events-none">
                  <span className="w-2 h-2 rounded-full bg-tomato-400 animate-pulse" />
                  <span>Live Mirror</span>
                </div>

                {/* Glowing "Swarg Ki Apsara" Overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="absolute bottom-4 left-3 right-3 text-center pointer-events-none"
                >
                  <motion.div
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                    className="inline-block px-5 py-2.5 rounded-2xl bg-black/55 border border-champagne-300/45 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
                  >
                    <div className="font-serif-accent italic text-2xl sm:text-3xl font-bold bg-gradient-to-r from-champagne-200 via-white to-tomato-300 bg-clip-text text-transparent">
                      Swarg Ki Apsara ✨👑
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={stopCamera}
                  className="velvet-pill px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-pink-100 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <VideoOff className="w-4 h-4" />
                  <span>Turn Off Camera</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* Privacy Assurance Note for Neha */}
          <div className="mt-6 max-w-lg mx-auto rounded-2xl bg-white/[0.04] border border-champagne-300/25 px-4 py-3 flex items-start gap-2.5 text-left">
            <ShieldCheck className="w-4 h-4 text-champagne-300 shrink-0 mt-0.5" />
            <p className="text-xs text-pink-100/80 leading-relaxed">
              <strong className="text-champagne-200 font-semibold">
                100% Private — Just For You, Neha:
              </strong>{' '}
              This camera works only as a live mirror right on your screen. Nothing is captured, recorded, uploaded, or saved anywhere else.{' '}
              <strong className="text-champagne-200 font-bold tracking-wide">
                SHIVJI KASAM
              </strong>{' '}
              💖
            </p>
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
