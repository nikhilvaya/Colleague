export function TopIllustration({ styleKey = 'wrap', color = '#e11d48', accent = '#fda4af' }) {
  return (
    <svg viewBox="0 0 220 240" className="w-full h-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]">
      <defs>
        <linearGradient id={`grad-${styleKey}-${color.replace('#', '')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Subtle hanger hook */}
      <path d="M110,16 C110,8 122,8 122,16 C122,22 110,23 110,30" stroke="#f5d293" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M62,48 L110,30 L158,48" stroke="#f5d293" strokeWidth="3" strokeLinecap="round" fill="none" />

      {styleKey === 'wrap' && (
        <g>
          {/* Bishop Sleeves */}
          <path d="M68,48 C42,60 30,110 38,154 L58,156 C56,118 62,88 74,76 Z" fill={color} opacity="0.92" />
          <path d="M152,48 C178,60 190,110 182,154 L162,156 C164,118 158,88 146,76 Z" fill={color} opacity="0.92" />
          {/* Wrap Bodice */}
          <path d="M68,48 L92,46 L110,108 L128,46 L152,48 L148,186 L72,186 Z" fill={`url(#grad-${styleKey}-${color.replace('#', '')})`} stroke={accent} strokeWidth="1.5" />
          <path d="M92,46 L132,140" stroke={accent} strokeWidth="2" opacity="0.85" />
          <path d="M72,138 L148,138" stroke={accent} strokeWidth="3" opacity="0.9" />
          <path d="M132,138 L142,168 M132,138 L122,165" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {styleKey === 'fullsleeve' && (
        <g>
          {/* Relaxed Full Sleeves */}
          <path d="M68,48 L24,132 L44,142 L74,82 Z" fill={color} opacity="0.9" />
          <path d="M152,48 L196,132 L176,142 L146,82 Z" fill={color} opacity="0.9" />
          <rect x="23" y="130" width="22" height="11" rx="4" transform="rotate(24 34 135)" fill={accent} opacity="0.7" />
          <rect x="175" y="130" width="22" height="11" rx="4" transform="rotate(-24 186 135)" fill={accent} opacity="0.7" />
          {/* Oversized Body */}
          <path d="M68,48 Q110,66 152,48 L156,192 L64,192 Z" fill={color} stroke={accent} strokeWidth="1.5" />
          <path d="M88,48 Q110,64 132,48" stroke={accent} strokeWidth="3" fill="none" />
          <path d="M110,95 C104,86 95,88 97,95 C99,101 110,108 110,108 C110,108 121,101 123,95 C125,88 116,86 110,95 Z" fill={accent} opacity="0.85" />
        </g>
      )}

      {styleKey === 'formal' && (
        <g>
          {/* Tailored Sleeves */}
          <path d="M68,48 L36,154 L54,160 L76,84 Z" fill={color} opacity="0.92" />
          <path d="M152,48 L184,154 L166,160 L144,84 Z" fill={color} opacity="0.92" />
          {/* Structured Shirt Body */}
          <path d="M68,48 L92,42 L110,62 L128,42 L152,48 L148,194 L72,194 Z" fill={color} stroke={accent} strokeWidth="1.8" />
          {/* Crisp Collar */}
          <polygon points="92,42 110,62 96,74 84,54" fill={color} stroke={accent} strokeWidth="1.5" />
          <polygon points="128,42 110,62 124,74 136,54" fill={color} stroke={accent} strokeWidth="1.5" />
          <line x1="110" y1="62" x2="110" y2="192" stroke={accent} strokeWidth="1.5" opacity="0.8" />
          {[82, 108, 134, 160].map((by) => (
            <circle key={by} cx="110" cy={by} r="2.6" fill="#f5d293" />
          ))}
        </g>
      )}

      {styleKey === 'halter' && (
        <g>
          {/* Straps */}
          <path d="M88,42 L84,78 M132,42 L136,78" stroke={color} strokeWidth="7" strokeLinecap="round" />
          {/* Ribbed Sweetheart Bodice */}
          <path d="M74,76 Q92,66 110,80 Q128,66 146,76 L142,188 L78,188 Z" fill={color} stroke={accent} strokeWidth="1.5" />
          {[88, 99, 110, 121, 132].map((rx) => (
            <line key={rx} x1={rx} y1="80" x2={rx} y2="186" stroke={accent} strokeWidth="1" opacity="0.28" />
          ))}
        </g>
      )}

      {styleKey === 'puff' && (
        <g>
          {/* Airy Puff Sleeves */}
          <ellipse cx="58" cy="80" rx="22" ry="26" fill={color} stroke={accent} strokeWidth="1.5" />
          <ellipse cx="162" cy="80" rx="22" ry="26" fill={color} stroke={accent} strokeWidth="1.5" />
          {/* Sweetheart Ruched Crop Bodice */}
          <path d="M72,62 Q92,52 110,68 Q128,52 148,62 L144,166 L76,166 Z" fill={color} stroke={accent} strokeWidth="1.5" />
          <path d="M110,70 L110,124" stroke={accent} strokeWidth="2" strokeDasharray="3 3" />
          <path d="M110,124 Q102,138 96,144 M110,124 Q118,138 124,144" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      )}

      {styleKey === 'offshoulder' && (
        <g>
          {/* Fold-over Off-Shoulder Band */}
          <path d="M40,94 C36,72 64,66 110,68 C156,66 184,72 180,94 L168,112 L52,112 Z" fill={color} stroke={accent} strokeWidth="1.6" />
          {/* Sleeves + Fitted Bodice */}
          <path d="M40,94 L32,158 L52,162 L58,108 Z" fill={color} opacity="0.92" />
          <path d="M180,94 L188,158 L168,162 L162,108 Z" fill={color} opacity="0.92" />
          <path d="M72,96 L148,96 L144,186 L76,186 Z" fill={color} stroke={accent} strokeWidth="1.4" />
        </g>
      )}

      {styleKey === 'cardigan' && (
        <g>
          <path d="M68,48 L30,148 L48,155 L74,84 Z" fill={color} opacity="0.92" />
          <path d="M152,48 L190,148 L172,155 L146,84 Z" fill={color} opacity="0.92" />
          <path d="M68,48 L94,46 L110,84 L126,46 L152,48 L148,178 L72,178 Z" fill={color} stroke={accent} strokeWidth="1.5" />
          <line x1="110" y1="84" x2="110" y2="176" stroke={accent} strokeWidth="1.5" opacity="0.85" />
          {[96, 120, 144, 166].map((by) => (
            <circle key={by} cx="110" cy={by} r="4" fill="#fff6f8" stroke="#f5d293" strokeWidth="1" />
          ))}
        </g>
      )}

      {styleKey === 'peplum' && (
        <g>
          <path d="M72,54 L52,96 L70,104 L78,76 Z" fill={color} opacity="0.9" />
          <path d="M148,54 L168,96 L150,104 L142,76 Z" fill={color} opacity="0.9" />
          <path d="M74,54 Q110,72 146,54 L140,132 L80,132 Z" fill={color} stroke={accent} strokeWidth="1.5" />
          {/* Flared Peplum Skirt */}
          <path d="M80,132 L62,190 Q86,198 110,190 Q134,198 158,190 L140,132 Z" fill={color} stroke={accent} strokeWidth="1.5" />
          <rect x="78" y="128" width="64" height="7" rx="3.5" fill={accent} />
        </g>
      )}

      {styleKey === 'striped' && (
        <g>
          <path d="M68,48 L36,120 L54,128 L74,80 Z" fill={color} opacity="0.92" />
          <path d="M152,48 L184,120 L166,128 L146,80 Z" fill={color} opacity="0.92" />
          <path d="M68,48 L94,44 L110,66 L126,44 L152,48 L148,186 L72,186 Z" fill={color} stroke={accent} strokeWidth="1.5" />
          {[76, 94, 112, 130, 148, 166].map((sy) => (
            <line key={sy} x1="74" y1={sy} x2="146" y2={sy} stroke={accent} strokeWidth="3.2" opacity="0.72" />
          ))}
          <polygon points="94,44 110,66 96,74 86,52" fill={color} stroke={accent} strokeWidth="1.4" />
          <polygon points="126,44 110,66 124,74 134,52" fill={color} stroke={accent} strokeWidth="1.4" />
        </g>
      )}
    </svg>
  );
}
