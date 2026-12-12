import { CelebrationCanvas } from './components/CelebrationCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { NicknamesSection } from './components/NicknamesSection';
import { LooksTrioSection } from './components/LooksTrioSection';
import { HeartChaptersSection } from './components/HeartChaptersSection';
import { VietnamHoardingsSection } from './components/VietnamHoardingsSection';
import { NehuCutuSection } from './components/NehuCutuSection';
import { VideoTributeSection } from './components/VideoTributeSection';
import { NehuGheloSection } from './components/NehuGheloSection';

export function App() {
  return (
    <div className="min-h-screen relative flex flex-col selection:bg-tomato-500 selection:text-white">
      <CelebrationCanvas />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <NicknamesSection />
        <LooksTrioSection />
        <HeartChaptersSection />
        <VietnamHoardingsSection />
        <NehuCutuSection />
        <VideoTributeSection />
        <NehuGheloSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 px-4 text-center">
        <p className="font-serif-accent italic text-base text-champagne-200">
          Happy Birthday, Gatudi • My Extra • My Dream Girl 💖👑
        </p>
      </footer>
    </div>
  );
}

export default App;

