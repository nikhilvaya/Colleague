import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { LogOut, Menu, PartyPopper, ShoppingBag, X } from 'lucide-react';
import { CELEBRATION_NAV } from '../data/birthdayData';

export function Navbar({ onNavigate, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const triggerPartyPop = () => {
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.2 },
      colors: ['#ff3b5c', '#f5d293', '#ff8598', '#ffffff'],
    });
  };

  return (
    <header className="sticky top-0 z-40 px-2.5 sm:px-6 pt-2.5 sm:pt-3">
      <nav className="max-w-7xl mx-auto velvet-card rounded-2xl 2xl:rounded-full px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3">
        <a
          href="#hero"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-1.5 sm:gap-2 min-w-0 sm:shrink-0 text-white font-display font-bold text-xs sm:text-sm xl:text-base tracking-tight"
        >
          <span className="text-lg sm:text-xl shrink-0" aria-hidden="true">🍅</span>
          <span className="truncate">My Tomato&apos;s B&apos;Day</span>
        </a>

        <div className="hidden 2xl:flex flex-1 min-w-0 items-center justify-center gap-1 overflow-x-auto px-2">
          {CELEBRATION_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-2 py-1.5 rounded-full text-xs font-semibold text-pink-100/80 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href="/shopping"
            onClick={(e) => {
              setMobileMenuOpen(false);
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/shopping');
              }
            }}
            className="velvet-pill px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold text-pink-100 hover:text-white flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-champagne-300 shrink-0" />
            <span>Shop</span>
          </a>

          <button
            type="button"
            onClick={triggerPartyPop}
            aria-label="Celebrate"
            className="btn-gold px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <PartyPopper className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Celebrate</span>
          </button>

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              aria-label="Logout"
              className="velvet-pill px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold text-pink-100 hover:text-white flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-tomato-300 shrink-0" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close section menu' : 'Open section menu'}
            className="2xl:hidden velvet-pill px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold text-pink-100 hover:text-white flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 shrink-0" />
            ) : (
              <Menu className="w-4 h-4 shrink-0" />
            )}
            <span className="hidden md:inline">Menu</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="2xl:hidden max-w-7xl mx-auto mt-2 velvet-card rounded-2xl p-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5"
          >
            {CELEBRATION_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-pink-100/85 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2 truncate"
              >
                <span aria-hidden="true">{item.emoji}</span>
                <span className="truncate">{item.label}</span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

