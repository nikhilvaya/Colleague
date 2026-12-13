import confetti from 'canvas-confetti';
import { PartyPopper, ShoppingBag } from 'lucide-react';
import { CELEBRATION_NAV } from '../data/birthdayData';

export function Navbar({ onNavigate }) {
  const triggerPartyPop = () => {
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.2 },
      colors: ['#ff3b5c', '#f5d293', '#ff8598', '#ffffff'],
    });
  };

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
      <nav className="max-w-6xl mx-auto velvet-card rounded-2xl sm:rounded-full px-4 py-2.5 flex items-center justify-between gap-3">
        <a
          href="#hero"
          className="flex items-center gap-2 shrink-0 text-white font-display font-bold text-sm sm:text-base tracking-tight"
        >
          <span className="text-xl" aria-hidden="true">🍅</span>
          <span>My Tomato&apos;s B&apos;Day</span>
        </a>

        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {CELEBRATION_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-2 xl:px-2.5 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold text-pink-100/80 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1 whitespace-nowrap"
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/shopping"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/shopping');
              }
            }}
            className="velvet-pill px-3 py-1.5 rounded-full text-xs font-bold text-pink-100 hover:text-white flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-champagne-300" />
            <span>Shop</span>
          </a>

          <button
            type="button"
            onClick={triggerPartyPop}
            className="btn-gold px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <PartyPopper className="w-3.5 h-3.5" />
            <span>Celebrate</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

