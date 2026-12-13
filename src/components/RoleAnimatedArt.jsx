import { motion } from 'framer-motion';

function CuteCharacterFace({ x = 150, y = 135, glasses = true, wink = false, smileWide = false }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Neck & Ears */}
      <rect x="-12" y="28" width="24" height="26" rx="10" fill="#e2a885" />
      <circle cx="-36" cy="4" r="8" fill="#e2a885" />
      <circle cx="36" cy="4" r="8" fill="#e2a885" />

      {/* Face (clean-shaven, soft warm jawline) */}
      <rect x="-33" y="-34" width="66" height="70" rx="31" fill="#f3c2a4" />
      <path
        d="M-7,28 Q0,31 7,28"
        stroke="#d89d7d"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* Lush Curly Hairstyle */}
      <g fill="#23161b">
        <circle cx="-28" cy="-22" r="13" />
        <circle cx="-18" cy="-35" r="15" />
        <circle cx="-2" cy="-42" r="16" />
        <circle cx="15" cy="-36" r="15" />
        <circle cx="28" cy="-22" r="13" />
        <circle cx="-33" cy="-8" r="9.5" />
        <circle cx="33" cy="-8" r="9.5" />
        <circle cx="-12" cy="-25" r="11" />
        <circle cx="6" cy="-27" r="12" />
        <circle cx="21" cy="-23" r="10.5" />
      </g>
      {/* Subtle Curl Highlights */}
      <g stroke="#3d2830" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M-24,-34 Q-16,-44 -6,-38" />
        <path d="M-4,-46 Q8,-52 18,-42" />
        <path d="M14,-36 Q24,-34 26,-24" />
        <path d="M-28,-20 Q-20,-26 -13,-19" />
      </g>

      {/* Cute Nose */}
      <path d="M0,-2 L-2.5,8 Q0,11 3,8" stroke="#c98d6e" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Eyebrows */}
      <path d="M-22,-13 Q-14,-17 -7,-13" stroke="#23161b" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M7,-13 Q14,-17 22,-13" stroke="#23161b" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Eyes */}
      <circle cx="-14" cy="-3" r="4" fill="#1e1216" />
      <circle cx="-12.5" cy="-4.5" r="1.4" fill="#ffffff" />
      {wink ? (
        <path d="M9,-3 Q15,-8 21,-3" stroke="#1e1216" strokeWidth="3" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <circle cx="14" cy="-3" r="4" fill="#1e1216" />
          <circle cx="15.5" cy="-4.5" r="1.4" fill="#ffffff" />
        </>
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="-22" cy="8" rx="6.5" ry="3.5" fill="#ff6b8b" opacity="0.38" />
      <ellipse cx="22" cy="8" rx="6.5" ry="3.5" fill="#ff6b8b" opacity="0.38" />

      {/* Glasses */}
      {glasses && (
        <g stroke="#f5d293" strokeWidth="2" fill="rgba(255,255,255,0.08)">
          <rect x="-26" y="-12" width="22" height="17" rx="5" />
          <rect x="4" y="-12" width="22" height="17" rx="5" />
          <line x1="-4" y1="-5" x2="4" y2="-5" />
          <line x1="-22" y1="-12" x2="22" y2="-12" strokeWidth="1.4" />
        </g>
      )}

      {/* Smile */}
      {smileWide ? (
        <path d="M-12,16 Q0,27 12,16 Z" fill="#ffffff" stroke="#8b3b4c" strokeWidth="1.8" />
      ) : (
        <path d="M-10,17 Q0,24 10,17" stroke="#6e2b39" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      )}
    </g>
  );
}

function DriverArt() {
  return (
    <svg viewBox="0 0 300 380" className="w-full h-full">
      <defs>
        <linearGradient id="drvBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b1433" />
          <stop offset="55%" stopColor="#4f2242" />
          <stop offset="100%" stopColor="#160912" />
        </linearGradient>
        <linearGradient id="drvSun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#ff5c77" />
        </linearGradient>
      </defs>
      <rect width="300" height="380" fill="url(#drvBg)" />

      {/* Sunset Sky & Moving City Lights */}
      <circle cx="225" cy="95" r="42" fill="url(#drvSun)" opacity="0.85" />
      <motion.g
        animate={{ x: [0, -60, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'linear' }}
      >
        <circle cx="45" cy="82" r="4" fill="#fae8c8" opacity="0.6" />
        <circle cx="110" cy="64" r="3" fill="#ff8598" opacity="0.7" />
        <circle cx="170" cy="76" r="5" fill="#f5d293" opacity="0.5" />
        <circle cx="265" cy="62" r="3.5" fill="#ffffff" opacity="0.6" />
      </motion.g>

      {/* Car Interior Window Frame */}
      <path d="M22,250 L48,68 C54,40 85,28 150,28 C215,28 246,40 252,68 L278,250 Z" fill="none" stroke="#3b1d2e" strokeWidth="14" />
      {/* Hanging Heart Mirror Charm */}
      <motion.g
        style={{ transformOrigin: '150px 36px' }}
        animate={{ rotate: [-7, 7, -7] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
      >
        <line x1="150" y1="32" x2="150" y2="66" stroke="#f5d293" strokeWidth="2" />
        <path d="M150,78 C142,66 132,68 134,77 C136,85 150,92 150,92 C150,92 164,85 166,77 C168,68 158,66 150,78 Z" fill="#ff4d6d" />
      </motion.g>

      {/* Driver Seat & Character */}
      <rect x="78" y="160" width="144" height="160" rx="28" fill="#2d1725" />
      <CuteCharacterFace x={150} y={142} glasses={false} />
      {/* Cool Sunglasses */}
      <g transform="translate(150, 142)">
        <rect x="-27" y="-12" width="23" height="16" rx="5" fill="#18121c" stroke="#f5d293" strokeWidth="2" />
        <rect x="4" y="-12" width="23" height="16" rx="5" fill="#18121c" stroke="#f5d293" strokeWidth="2" />
        <line x1="-4" y1="-6" x2="4" y2="-6" stroke="#f5d293" strokeWidth="2" />
      </g>

      {/* Shirt */}
      <path d="M90,260 C92,212 118,195 150,195 C182,195 208,212 210,260 Z" fill="#18121a" />
      <path d="M134,195 L150,214 L166,195" fill="none" stroke="#f5d293" strokeWidth="2" opacity="0.6" />

      {/* Rotating Steering Wheel */}
      <motion.g
        style={{ transformOrigin: '150px 295px' }}
        animate={{ rotate: [-12, 12, -12] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      >
        <circle cx="150" cy="295" r="56" fill="none" stroke="#47333d" strokeWidth="13" />
        <circle cx="150" cy="295" r="56" fill="none" stroke="#f5d293" strokeWidth="1.5" opacity="0.45" />
        <line x1="98" y1="295" x2="202" y2="295" stroke="#47333d" strokeWidth="10" />
        <line x1="150" y1="295" x2="150" y2="348" stroke="#47333d" strokeWidth="10" />
        <circle cx="150" cy="295" r="16" fill="#2a1822" stroke="#f5d293" strokeWidth="2" />
        <circle cx="102" cy="272" r="11" fill="#e2a885" />
        <circle cx="198" cy="272" r="11" fill="#e2a885" />
      </motion.g>
    </svg>
  );
}

function MassagerArt() {
  return (
    <svg viewBox="0 0 300 380" className="w-full h-full">
      <defs>
        <radialGradient id="spaBg" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0%" stopColor="#4a1e35" />
          <stop offset="100%" stopColor="#14070e" />
        </radialGradient>
      </defs>
      <rect width="300" height="380" fill="url(#spaBg)" />

      {/* Pulsing Spa Aura Rings */}
      {[75, 110, 145].map((r, i) => (
        <motion.circle
          key={r}
          cx="150"
          cy="170"
          r={r}
          fill="none"
          stroke="#f5d293"
          strokeWidth="1.5"
          animate={{ scale: [0.95, 1.07, 0.95], opacity: [0.12, 0.35, 0.12] }}
          transition={{ repeat: Infinity, duration: 3.4, delay: i * 0.5, ease: 'easeInOut' }}
        />
      ))}

      {/* Glowing Scented Candles */}
      <g transform="translate(48, 285)">
        <rect x="-12" y="0" width="24" height="36" rx="4" fill="#fae8c8" />
        <motion.ellipse
          cx="0"
          cy="-9"
          rx="5"
          ry="9"
          fill="#fbbf24"
          animate={{ scaleY: [1, 1.25, 0.9, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
        />
      </g>
      <g transform="translate(252, 292)">
        <rect x="-10" y="0" width="20" height="30" rx="4" fill="#ffd6dc" />
        <motion.ellipse
          cx="0"
          cy="-8"
          rx="4.5"
          ry="8"
          fill="#fbbf24"
          animate={{ scaleY: [0.95, 1.2, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        />
      </g>

      {/* Character */}
      <CuteCharacterFace x={150} y={136} glasses />
      <path d="M84,295 C88,218 115,194 150,194 C185,194 212,218 216,295 Z" fill="#1c1219" />

      {/* Fluffy Towel & Lavender Oil Bottle */}
      <motion.g
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
      >
        <rect x="148" y="248" width="66" height="34" rx="17" fill="#fff6f8" stroke="#f5d293" strokeWidth="2" />
        <ellipse cx="164" cy="265" rx="9" ry="16" fill="#f2dce2" />
        <rect x="92" y="232" width="26" height="44" rx="7" fill="#b45309" stroke="#f5d293" strokeWidth="1.5" />
        <rect x="99" y="218" width="12" height="16" rx="3" fill="#2d1725" />
        <circle cx="105" cy="254" r="6" fill="#fae8c8" opacity="0.8" />
      </motion.g>

      {/* Floating Sparkle Hearts */}
      {[{ x: 74, y: 100, d: 0 }, { x: 228, y: 92, d: 0.9 }, { x: 150, y: 58, d: 0.4 }].map((h, i) => (
        <motion.text
          key={i}
          x={h.x}
          y={h.y}
          fontSize="20"
          textAnchor="middle"
          animate={{ y: [h.y, h.y - 16, h.y], opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 2.8, delay: h.d }}
        >
          ✨
        </motion.text>
      ))}
    </svg>
  );
}

function ChefArt() {
  return (
    <svg viewBox="0 0 300 380" className="w-full h-full">
      <defs>
        <linearGradient id="chefBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#351623" />
          <stop offset="100%" stopColor="#12060c" />
        </linearGradient>
      </defs>
      <rect width="300" height="380" fill="url(#chefBg)" />

      {/* Warm Hanging Kitchen Lamps */}
      <line x1="65" y1="0" x2="65" y2="54" stroke="#f5d293" strokeWidth="2" />
      <path d="M45,54 L85,54 L94,74 L36,74 Z" fill="#f5d293" opacity="0.85" />
      <circle cx="65" cy="82" r="24" fill="#fbbf24" opacity="0.2" />

      <line x1="235" y1="0" x2="235" y2="48" stroke="#f5d293" strokeWidth="2" />
      <path d="M217,48 L253,48 L261,66 L209,66 Z" fill="#f5d293" opacity="0.85" />
      <circle cx="235" cy="74" r="22" fill="#fbbf24" opacity="0.2" />

      {/* Character + Tall Chef Hat */}
      <CuteCharacterFace x={150} y={145} glasses />
      <motion.g
        style={{ transformOrigin: '150px 92px' }}
        animate={{ rotate: [-2.5, 2.5, -2.5] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
      >
        <path
          d="M116,86 C102,62 118,36 138,44 C146,30 164,30 170,44 C188,38 200,62 184,86 Z"
          fill="#fff6f8"
          stroke="#f5d293"
          strokeWidth="2"
        />
        <rect x="116" y="82" width="68" height="16" rx="5" fill="#fae8c8" />
      </motion.g>

      {/* Apron */}
      <path d="M90,320 C94,230 116,204 150,204 C184,204 206,230 210,320 Z" fill="#181218" />
      <path d="M112,216 L188,216 L196,340 L104,340 Z" fill="#2c1724" stroke="#f5d293" strokeWidth="2" />
      <path d="M150,248 C144,238 136,240 138,248 C140,254 150,260 150,260 C150,260 160,254 162,248 C164,240 156,238 150,248 Z" fill="#ff4d6d" />

      {/* Steaming Gourmet Plate */}
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
      >
        <ellipse cx="150" cy="306" rx="64" ry="16" fill="#fff6f8" stroke="#f5d293" strokeWidth="2.5" />
        <ellipse cx="150" cy="298" rx="42" ry="12" fill="#f59e0b" />
        <circle cx="138" cy="295" r="6" fill="#ef4444" />
        <circle cx="158" cy="294" r="6" fill="#ef4444" />
        <ellipse cx="148" cy="288" rx="9" ry="5" fill="#22c55e" />
      </motion.g>

      {/* Rising Steam Curls */}
      {[130, 150, 170].map((sx, idx) => (
        <motion.path
          key={sx}
          d={`M${sx},276 Q${sx - 8},260 ${sx},244 Q${sx + 8},228 ${sx},214`}
          stroke="#fae8c8"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          animate={{ y: [0, -18], opacity: [0, 0.75, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, delay: idx * 0.45 }}
        />
      ))}
    </svg>
  );
}

function TeaPartnerArt() {
  return (
    <svg viewBox="0 0 300 380" className="w-full h-full">
      <defs>
        <linearGradient id="teaBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#171938" />
          <stop offset="65%" stopColor="#3c1b30" />
          <stop offset="100%" stopColor="#14070d" />
        </linearGradient>
      </defs>
      <rect width="300" height="380" fill="url(#teaBg)" />

      {/* Twinkling Fairy Lights */}
      <path d="M0,45 Q75,78 150,48 T300,52" stroke="#f5d293" strokeWidth="1.5" fill="none" opacity="0.6" />
      {[30, 75, 120, 165, 215, 265].map((lx, i) => (
        <motion.circle
          key={lx}
          cx={lx}
          cy={i % 2 === 0 ? 58 : 48}
          r="5"
          fill="#fde68a"
          animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.25, 0.85] }}
          transition={{ repeat: Infinity, duration: 2 + (i % 3) * 0.5, delay: i * 0.25 }}
        />
      ))}

      {/* Character */}
      <CuteCharacterFace x={150} y={138} glasses />
      <path d="M84,288 C88,216 115,194 150,194 C185,194 212,216 216,288 Z" fill="#181219" />

      {/* Wooden Café Table */}
      <rect x="18" y="282" width="264" height="82" rx="16" fill="#4e261f" stroke="#f5d293" strokeWidth="2" />
      <line x1="28" y1="305" x2="272" y2="305" stroke="#6f372d" strokeWidth="2" />

      {/* Two Steaming Masala Chai Cups */}
      {[106, 194].map((cx, idx) => (
        <g key={cx} transform={`translate(${cx}, 268)`}>
          <path d="M-24,-14 L24,-14 L18,22 C16,28 -16,28 -18,22 Z" fill="#fae8c8" stroke="#df9d3a" strokeWidth="2" />
          <path d="M22,-8 C34,-8 34,12 20,12" fill="none" stroke="#fae8c8" strokeWidth="4" />
          <ellipse cx="0" cy="-14" rx="22" ry="6" fill="#c2783e" />
          <motion.path
            d="M-6,-26 Q-12,-42 -2,-56"
            stroke="#fff6f8"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            animate={{ y: [0, -14], opacity: [0, 0.8, 0] }}
            transition={{ repeat: Infinity, duration: 2.1, delay: idx * 0.6 }}
          />
          <motion.path
            d="M8,-26 Q14,-44 4,-58"
            stroke="#ff8598"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            animate={{ y: [0, -14], opacity: [0, 0.75, 0] }}
            transition={{ repeat: Infinity, duration: 2.3, delay: idx * 0.6 + 0.3 }}
          />
        </g>
      ))}

      {/* Heart Between Cups */}
      <motion.path
        d="M150,248 C142,236 130,238 132,248 C134,256 150,266 150,266 C150,266 166,256 168,248 C170,238 158,236 150,248 Z"
        fill="#ff3b5c"
        animate={{ scale: [1, 1.18, 1] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        style={{ transformOrigin: '150px 252px' }}
      />
    </svg>
  );
}

function ShoppingBagArt() {
  return (
    <svg viewBox="0 0 300 380" className="w-full h-full">
      <defs>
        <linearGradient id="shopBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b162d" />
          <stop offset="100%" stopColor="#14070e" />
        </linearGradient>
      </defs>
      <rect width="300" height="380" fill="url(#shopBg)" />

      {/* Mall Bokeh */}
      <circle cx="55" cy="70" r="24" fill="#f5d293" opacity="0.14" />
      <circle cx="245" cy="90" r="30" fill="#ff8598" opacity="0.16" />

      {/* Character with Cool Sunglasses */}
      <CuteCharacterFace x={150} y={128} glasses={false} smileWide />
      <g transform="translate(150, 128)">
        <rect x="-27" y="-12" width="23" height="16" rx="5" fill="#18121c" stroke="#f5d293" strokeWidth="2" />
        <rect x="4" y="-12" width="23" height="16" rx="5" fill="#18121c" stroke="#f5d293" strokeWidth="2" />
        <line x1="-4" y1="-6" x2="4" y2="-6" stroke="#f5d293" strokeWidth="2" />
      </g>
      <path d="M90,275 C94,205 116,184 150,184 C184,184 206,205 210,275 Z" fill="#18121a" />

      {/* Swaying Colorful Shopping Bags in Both Hands */}
      <motion.g
        style={{ transformOrigin: '78px 235px' }}
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
      >
        <path d="M55,235 Q68,210 81,235" stroke="#fae8c8" strokeWidth="3.5" fill="none" />
        <rect x="38" y="235" width="60" height="82" rx="8" fill="#ff4d6d" stroke="#fae8c8" strokeWidth="2" />
        <rect x="60" y="250" width="54" height="74" rx="8" fill="#f5d293" stroke="#fff6f8" strokeWidth="2" />
      </motion.g>

      <motion.g
        style={{ transformOrigin: '222px 235px' }}
        animate={{ rotate: [5, -5, 5] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
      >
        <path d="M219,235 Q232,210 245,235" stroke="#fae8c8" strokeWidth="3.5" fill="none" />
        <rect x="190" y="248" width="56" height="76" rx="8" fill="#fb7185" stroke="#fff6f8" strokeWidth="2" />
        <rect x="210" y="235" width="58" height="82" rx="8" fill="#2dd4bf" stroke="#fae8c8" strokeWidth="2" />
      </motion.g>

      {/* Sparkle Stars */}
      <motion.text
        x="48"
        y="178"
        fontSize="22"
        animate={{ scale: [0.9, 1.25, 0.9], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        ✨
      </motion.text>
      <motion.text
        x="240"
        y="175"
        fontSize="22"
        animate={{ scale: [1.1, 0.85, 1.1], opacity: [0.6, 1, 0.6] }}
        transition={{ repeat: Infinity, duration: 2.3 }}
      >
        🛍️
      </motion.text>
    </svg>
  );
}

function BestFriendArt() {
  return (
    <svg viewBox="0 0 300 380" className="w-full h-full">
      <defs>
        <linearGradient id="bfBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#160710" />
        </linearGradient>
      </defs>
      <rect width="300" height="380" fill="url(#bfBg)" />

      {/* Striped Blazer Look */}
      <CuteCharacterFace x={150} y={136} glasses wink smileWide />
      <path d="M84,295 C88,215 115,192 150,192 C185,192 212,215 216,295 Z" fill="#181219" />
      {/* Stripes on Jacket */}
      {[208, 224, 240, 256, 272].map((sy) => (
        <line key={sy} x1="94" y1={sy} x2="206" y2={sy} stroke="#fae8c8" strokeWidth="3" opacity="0.55" />
      ))}
      <path d="M132,192 L168,192 L156,285 L144,285 Z" fill="#12090f" />

      {/* Animated Fist Bump Toward Camera */}
      <motion.g
        animate={{ scale: [1, 1.12, 1], y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        style={{ transformOrigin: '150px 282px' }}
      >
        <rect x="116" y="254" width="68" height="52" rx="22" fill="#f1bfa0" stroke="#f5d293" strokeWidth="2.5" />
        <line x1="133" y1="256" x2="133" y2="278" stroke="#c88e6d" strokeWidth="2.5" />
        <line x1="150" y1="254" x2="150" y2="278" stroke="#c88e6d" strokeWidth="2.5" />
        <line x1="167" y1="256" x2="167" y2="278" stroke="#c88e6d" strokeWidth="2.5" />
      </motion.g>

      {/* Joy Burst Lines */}
      {[
        { x1: 92, y1: 254, x2: 74, y2: 242 },
        { x1: 208, y1: 254, x2: 226, y2: 242 },
        { x1: 150, y1: 238, x2: 150, y2: 218 },
      ].map((ln, idx) => (
        <motion.line
          key={idx}
          x1={ln.x1}
          y1={ln.y1}
          x2={ln.x2}
          y2={ln.y2}
          stroke="#f5d293"
          strokeWidth="3.5"
          strokeLinecap="round"
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.85, 1.15, 0.85] }}
          transition={{ repeat: Infinity, duration: 1.8, delay: idx * 0.15 }}
        />
      ))}
    </svg>
  );
}

function YourHumanArt() {
  return (
    <svg viewBox="0 0 300 380" className="w-full h-full">
      <defs>
        <radialGradient id="humSun" cx="0.5" cy="0.38" r="0.62">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#4f1833" />
          <stop offset="100%" stopColor="#12060c" />
        </radialGradient>
      </defs>
      <rect width="300" height="380" fill="url(#humSun)" />

      {/* Warm Hugging / Comforting Golden Glow Behind */}
      <motion.circle
        cx="150"
        cy="170"
        r="96"
        fill="#ff5c77"
        opacity="0.16"
        animate={{ scale: [0.94, 1.08, 0.94] }}
        transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
      />

      {/* Character in Sleek Black Suit */}
      <CuteCharacterFace x={150} y={136} glasses />
      <path d="M84,305 C88,218 115,194 150,194 C185,194 212,218 216,305 Z" fill="#140d14" stroke="#f5d293" strokeWidth="1.5" />
      <path d="M132,194 L150,236 L168,194" fill="#231521" />

      {/* Beating Warm Heart Badge */}
      <motion.path
        d="M150,256 C138,236 116,240 120,258 C124,274 150,292 150,292 C150,292 176,274 180,258 C184,240 162,236 150,256 Z"
        fill="#ff3b5c"
        stroke="#fae8c8"
        strokeWidth="2.5"
        animate={{ scale: [1, 1.14, 1] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        style={{ transformOrigin: '150px 266px' }}
      />

      {/* Drifting Sunset Petals / Sparkles */}
      {[{ x: 56, y: 92, d: 0 }, { x: 244, y: 112, d: 0.8 }, { x: 70, y: 246, d: 1.2 }, { x: 236, y: 236, d: 0.4 }].map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="4.5"
          fill="#fae8c8"
          animate={{ y: [p.y, p.y - 18, p.y], opacity: [0.25, 0.9, 0.25] }}
          transition={{ repeat: Infinity, duration: 3.2, delay: p.d }}
        />
      ))}
    </svg>
  );
}

function HusbandArt() {
  return (
    <svg viewBox="0 0 300 380" className="w-full h-full">
      <defs>
        <linearGradient id="husBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b1224" />
          <stop offset="100%" stopColor="#12050b" />
        </linearGradient>
      </defs>
      <rect width="300" height="380" fill="url(#husBg)" />

      {/* Marigold Garland & Fairy Lights Arch */}
      <path d="M18,24 Q150,86 282,24" stroke="#f59e0b" strokeWidth="10" strokeDasharray="12 8" fill="none" strokeLinecap="round" opacity="0.85" />
      {[40, 95, 150, 205, 260].map((fx, i) => (
        <motion.circle
          key={fx}
          cx={fx}
          cy={32 + Math.abs(150 - fx) * 0.12}
          r="4"
          fill="#fde68a"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.25 }}
        />
      ))}

      {/* Royal Emerald Ethnic Kurta & White Stole */}
      <CuteCharacterFace x={150} y={138} glasses />
      <path d="M84,312 C88,218 115,194 150,194 C185,194 212,218 216,312 Z" fill="#134e4a" stroke="#f5d293" strokeWidth="1.5" />
      <path d="M118,195 L134,312 L114,312 L100,204 Z" fill="#fff6f8" opacity="0.92" />
      <path d="M182,195 L166,312 L186,312 L200,204 Z" fill="#fff6f8" opacity="0.92" />

      {/* Velvet Ring Box with Sparkling Diamond Ring */}
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
      >
        <rect x="124" y="264" width="52" height="38" rx="8" fill="#881337" stroke="#f5d293" strokeWidth="2" />
        <line x1="124" y1="280" x2="176" y2="280" stroke="#f5d293" strokeWidth="1.5" />
        <circle cx="150" cy="256" r="11" fill="none" stroke="#f5d293" strokeWidth="3" />
        <motion.polygon
          points="150,236 156,245 150,251 144,245"
          fill="#e0f2fe"
          stroke="#ffffff"
          strokeWidth="1"
          animate={{ scale: [1, 1.25, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          style={{ transformOrigin: '150px 244px' }}
        />
      </motion.g>

      {/* Drifting Rose Petals */}
      {[{ x: 64, y: 120, d: 0 }, { x: 236, y: 140, d: 0.7 }, { x: 80, y: 260, d: 1.1 }].map((rp, idx) => (
        <motion.ellipse
          key={idx}
          cx={rp.x}
          cy={rp.y}
          rx="6"
          ry="3.5"
          fill="#ff4d6d"
          animate={{ y: [rp.y, rp.y + 24, rp.y], rotate: [0, 35, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{ repeat: Infinity, duration: 3.6, delay: rp.d }}
        />
      ))}
    </svg>
  );
}

const ART_BY_ROLE = {
  driver: DriverArt,
  massager: MassagerArt,
  chef: ChefArt,
  'tea-partner': TeaPartnerArt,
  'shopping-bag': ShoppingBagArt,
  'best-friend': BestFriendArt,
  'your-human': YourHumanArt,
  husband: HusbandArt,
};

export function RoleAnimatedArt({ roleId }) {
  const ArtComponent = ART_BY_ROLE[roleId] || YourHumanArt;
  return (
    <div className="w-full h-full relative overflow-hidden">
      <ArtComponent />
    </div>
  );
}
