import { useCallback, useEffect, useState } from 'react';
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

function normalizePath(path) {
  return path.replace(/\/+$/, '') || '/';
}

export function App() {
  const [pathname, setPathname] = useState(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      pathname === '/shopping' ? 'Shopping' : 'Happy Birthday Neha 💖🎂';
  }, [pathname]);

  const navigate = useCallback((to) => {
    const next = normalizePath(to);
    if (next !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', next);
      setPathname(next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (pathname === '/shopping') {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 relative flex flex-col selection:bg-rose-500 selection:text-white">
          <ShoppingPage onNavigate={navigate} />
        </div>
        );
  }

        return (
        <div className="min-h-screen relative flex flex-col selection:bg-tomato-500 selection:text-white">
          <CelebrationCanvas />
          <Navbar onNavigate={navigate} />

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
        );
}

        export default App;

