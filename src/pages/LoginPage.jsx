import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { CelebrationCanvas } from '../components/CelebrationCanvas';

const EXPECTED_PASSWORD = 'iloveyou';

export function LoginPage({ onUnlock }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.trim().toLowerCase() === EXPECTED_PASSWORD) {
      setError('');
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#ff3b5c', '#f5d293', '#ff8598', '#ffffff'],
      });
      onUnlock();
      return;
    }

    setError('Wrong secret password. Try again 💖');
    setShakeKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 py-10 overflow-hidden selection:bg-tomato-500 selection:text-white">
      <CelebrationCanvas />

      <motion.div
        key={shakeKey}
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={
          shakeKey > 0
            ? { opacity: 1, y: 0, scale: 1, x: [0, -10, 10, -7, 7, 0] }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: shakeKey > 0 ? 0.38 : 0.45, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-sm velvet-card gold-border-glow rounded-3xl p-6 sm:p-8"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <label htmlFor="secret-password" className="sr-only">
            Password
          </label>
          <div className="relative flex items-center">
            <Lock className="w-4 h-4 text-pink-200/50 absolute left-3.5 pointer-events-none" />
            <input
              id="secret-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              autoFocus
              autoComplete="current-password"
              required
              placeholder="Password"
              className="w-full pl-10 pr-11 py-3 rounded-2xl bg-black/45 border border-pink-200/20 text-sm text-white placeholder:text-pink-100/40 focus:outline-none focus:border-tomato-400 focus:ring-2 focus:ring-tomato-500/30 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 p-1.5 rounded-lg text-pink-100/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          {error && (
            <p
              role="alert"
              className="text-xs font-medium text-tomato-300 bg-tomato-500/10 border border-tomato-400/25 rounded-xl px-3.5 py-2 text-center"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full btn-celebrate py-3 rounded-full text-sm font-bold cursor-pointer"
          >
            Login
          </button>
        </form>
      </motion.div>
    </div>
  );
}
