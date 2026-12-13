import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { CelebrationCanvas } from './components/CelebrationCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { NicknamesSection } from './components/NicknamesSection';
import { LooksTrioSection } from './components/LooksTrioSection';
import { HeartChaptersSection } from './components/HeartChaptersSection';
import { VietnamHoardingsSection } from './components/VietnamHoardingsSection';
import { NehuCutuSection } from './components/NehuCutuSection';
import { VideoTributeSection } from './components/VideoTributeSection';
import { RolesForYouSection } from './components/RolesForYouSection';
import { NehuGheloSection } from './components/NehuGheloSection';
import { ShoppingPage } from './pages/ShoppingPage';
import { LoginPage } from './pages/LoginPage';

const AUTH_SESSION_KEY = 'gatudii_auth_unlocked_v1';

const LOVE_POP_PARTICLES = [
  { id: 1, icon: '💖', left: '8%', delay: 0, dx: -8 },
  { id: 2, icon: '💋', left: '19%', delay: 0.25, dx: 8 },
  { id: 3, icon: '😘', left: '31%', delay: 0.45, dx: -8 },
  { id: 4, icon: '❤️', left: '44%', delay: 0.15, dx: 10 },
  { id: 5, icon: '💕', left: '57%', delay: 0.35, dx: -8 },
  { id: 6, icon: '💋', left: '69%', delay: 0.1, dx: 8 },
  { id: 7, icon: '💓', left: '79%', delay: 0.4, dx: -8 },
  { id: 8, icon: '😘', left: '86%', delay: 0.2, dx: 6 },
];

function readInitialAuth() {
  try {
    return sessionStorage.getItem(AUTH_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function normalizePath(path) {
  return path.replace(/\/+$/, '') || '/';
}

export function App() {
  const [pathname, setPathname] = useState(() =>
    normalizePath(window.location.pathname)
  );
  const [isUnlocked, setIsUnlocked] = useState(readInitialAuth);
  const [showLoveToast, setShowLoveToast] = useState(false);

  useEffect(() => {
    if (!showLoveToast) return undefined;
    const timer = setTimeout(() => setShowLoveToast(false), 5500);
    return () => clearTimeout(timer);
  }, [showLoveToast]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isUnlocked) {
      document.title = 'Private Access 💖';
      return;
    }
    document.title =
      pathname === '/shopping' ? 'Shopping' : 'Happy Birthday Neha 💖🎂';
  }, [pathname, isUnlocked]);

  const navigate = useCallback((to) => {
    const next = normalizePath(to);
    if (next !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', next);
      setPathname(next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUnlock = useCallback(() => {
    try {
      sessionStorage.setItem(AUTH_SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    setIsUnlocked(true);
    setShowLoveToast(true);
    if (normalizePath(window.location.pathname) === '/login') {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = useCallback(() => {
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore storage restrictions
    }
    setShowLoveToast(false);
    setIsUnlocked(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (!isUnlocked) {
    return <LoginPage onUnlock={handleUnlock} />;
  }

  return (
    <>
      <AnimatePresence>
        {showLoveToast && (
          <div className="fixed top-4 sm:top-6 inset-x-0 z-[100] flex justify-center px-3 sm:px-6 pointer-events-none">
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: -28, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="w-full max-w-md sm:max-w-lg md:max-w-xl pointer-events-auto"
            >
              <div className="relative overflow-visible velvet-card gold-border-glow rounded-2xl sm:rounded-3xl px-4 sm:px-7 py-4 sm:py-6 shadow-2xl">
                {/* Popping hearts & flying kisses */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-visible"
                >
                  {LOVE_POP_PARTICLES.map((p) => (
                    <motion.span
                      key={p.id}
                      style={{ left: p.left }}
                      initial={{ opacity: 0, y: 14, scale: 0.4 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        y: [12, -20, -48, -66],
                        x: [0, p.dx * 0.5, p.dx, p.dx * 1.15],
                        scale: [0.5, 1.3, 1.1, 0.75],
                        rotate: [0, -10, 12, -6],
                      }}
                      transition={{
                        duration: 2.2,
                        delay: p.delay,
                        repeat: Infinity,
                        repeatDelay: 0.35,
                        ease: 'easeOut',
                      }}
                      className="absolute bottom-2 text-base sm:text-xl md:text-2xl select-none"
                    >
                      {p.icon}
                    </motion.span>
                  ))}
                </div>

                <div className="relative flex items-center justify-between gap-3 sm:gap-4">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <motion.div
                      animate={{ scale: [1, 1.22, 1, 1.16, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl velvet-pill flex items-center justify-center shrink-0 shadow-lg"
                    >
                      <Heart className="w-5 h-5 sm:w-7 sm:h-7 text-tomato-400 fill-tomato-500" />
                    </motion.div>

                    <div className="min-w-0">
                      <div className="font-display font-extrabold text-base sm:text-xl md:text-2xl text-white text-glow-rose leading-snug break-words">
                        I love you tooo Muaahhhhhh 😘💖💋
                      </div>
                      <div className="text-xs sm:text-sm text-champagne-200/90 mt-1 flex items-center gap-1.5">
                        <span>💖</span>
                        <span>😘</span>
                        <span>💋</span>
                        <span>❤️</span>
                        <span>💕</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowLoveToast(false)}
                    aria-label="Close message"
                    className="p-1.5 sm:p-2 rounded-full text-pink-100/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 self-start"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {pathname === '/shopping' ? (
        <div className="min-h-screen bg-slate-50 text-slate-900 relative flex flex-col selection:bg-rose-500 selection:text-white">
          <ShoppingPage onNavigate={navigate} onLogout={handleLogout} />
        </div>
      ) : (
        <div className="min-h-screen relative flex flex-col selection:bg-tomato-500 selection:text-white">
          <CelebrationCanvas />
          <Navbar onNavigate={navigate} onLogout={handleLogout} />

          <main className="flex-1">
            <HeroSection />
            <NicknamesSection />
            <LooksTrioSection />
            <HeartChaptersSection />
            <VietnamHoardingsSection />
            <NehuCutuSection />
            <VideoTributeSection />
            <RolesForYouSection />
            <NehuGheloSection />
          </main>

          <footer className="relative z-10 border-t border-white/10 py-8 px-4 text-center">
            <p className="font-serif-accent italic text-base text-champagne-200 mb-1">
              Happy Birthday Neha • Gatudi • My Extra • My Dream Girl 💖👑
            </p>
            <p className="font-display text-sm font-bold text-tomato-300 tracking-wide">
              Muaaahhhhhhhhhhhhhhh 😘💖
            </p>
          </footer>
        </div>
      )}
    </>
  );
}

export default App;

