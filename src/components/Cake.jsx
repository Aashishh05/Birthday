import { motion } from 'framer-motion'

export function Cake({ lit = false, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {/* warm glow behind candle when lit */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 -top-6 w-40 h-40 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,220,140,0.85) 0%, rgba(255,190,120,0.35) 35%, rgba(255,170,120,0.0) 70%)' }}
        initial={false}
        animate={{ opacity: lit ? 1 : 0, scale: lit ? 1 : 0.6 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />

      <svg viewBox="0 0 260 280" className="w-full h-auto drop-shadow-[0_10px_18px_rgba(60,40,20,0.18)]" aria-label={lit ? 'Birthday cake with a lit candle' : 'Birthday cake with an unlit candle'}>
        <defs>
          <linearGradient id="cakeTop" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#FBE3E6" />
            <stop offset="100%" stopColor="#F2C9CF" />
          </linearGradient>
          <linearGradient id="cakeMid" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#FFF7ED" />
            <stop offset="100%" stopColor="#F3E3C8" />
          </linearGradient>
          <linearGradient id="cakeBot" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#F7D6DA" />
            <stop offset="100%" stopColor="#EEC0C8" />
          </linearGradient>
          <linearGradient id="icingDrip" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#FFF9F5" />
            <stop offset="100%" stopColor="#F6E7E1" />
          </linearGradient>
          <radialGradient id="flameGrad" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFF7C2" />
            <stop offset="45%" stopColor="#FFD36F" />
            <stop offset="100%" stopColor="#FF9A3D" />
          </radialGradient>
          <radialGradient id="flameInner" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFE38A" />
          </radialGradient>
          <filter id="softShadow" x="-10%" y="-10%" width="130%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#000" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* plate */}
        <ellipse cx="130" cy="242" rx="108" ry="18" fill="#E9DCC8" />
        <ellipse cx="130" cy="238" rx="96" ry="14" fill="#F7F0E4" stroke="#D8C7AA" strokeWidth="1.5" />
        <ellipse cx="130" cy="238" rx="72" ry="8" fill="none" stroke="#E6D8C4" strokeWidth="1.5" />

        {/* bottom cake tier */}
        <g filter="url(#softShadow)">
          <path d="M44 170 H216 V220 C216 236 178 248 130 248 C82 248 44 236 44 220 Z" fill="url(#cakeBot)" />
          <ellipse cx="130" cy="170" rx="86" ry="18" fill="#FBE7EA" />
          {/* bottom frosting scallops */}
          <path d="M44 210 C58 224, 72 224, 86 210 C100 224, 114 224, 130 210 C146 224, 160 224, 174 210 C188 224, 202 224, 216 210" fill="none" stroke="#F9EEF0" strokeWidth="4" strokeLinecap="round" />
          {/* sprinkles */}
          {[
            [70, 200, '#D96B82'], [92, 214, '#A894D1'], [120, 206, '#D9A55F'], [150, 216, '#8A9A5B'], [178, 202, '#D96B82'], [196, 218, '#A894D1']
          ].map(([x, y, c], i) => (
            <rect key={i} x={x} y={y} width="8" height="3" rx="1.5" fill={c} transform={`rotate(${(i * 35) % 90} ${x + 4} ${y + 1.5})`} />
          ))}
        </g>

        {/* middle tier */}
        <g filter="url(#softShadow)">
          <path d="M58 126 H202 V176 C202 190 170 200 130 200 C90 200 58 190 58 176 Z" fill="url(#cakeMid)" />
          <ellipse cx="130" cy="126" rx="72" ry="16" fill="#FFF9F1" />
          {/* side dots */}
          {[78, 102, 126, 150, 174].map((x, i) => (
            <circle key={i} cx={x} cy={164} r="3.2" fill={['#D96B82', '#A894D1', '#D9A55F', '#F4B8C0', '#8A9A5B'][i]} />
          ))}
        </g>

        {/* top tier */}
        <g filter="url(#softShadow)">
          <path d="M74 88 H186 V132 C186 144 160 152 130 152 C100 152 74 144 74 132 Z" fill="url(#cakeTop)" />
          <ellipse cx="130" cy="88" rx="56" ry="14" fill="#FFF3F5" />
        </g>

        {/* icing drips */}
        <path
          d="M74 92
             C84 92, 84 108, 92 112 C100 116, 100 100, 108 98
             C116 96, 118 122, 128 126 C138 130, 140 102, 150 100
             C160 98, 160 118, 168 118 C176 118, 176 100, 186 96
             L186 90 C170 84, 150 82, 130 82 C110 82, 90 84, 74 90 Z"
          fill="url(#icingDrip)"
        />

        {/* little top decorations */}
        <circle cx="100" cy="88" r="4" fill="#D96B82" />
        <circle cx="130" cy="82" r="4" fill="#A894D1" />
        <circle cx="160" cy="88" r="4" fill="#D9A55F" />
        <circle cx="115" cy="94" r="2.5" fill="#F4B8C0" />
        <circle cx="145" cy="94" r="2.5" fill="#CFC3E3" />

        {/* candle */}
        <g>
          <rect x="122" y="38" width="16" height="52" rx="4" fill="#F7F1E6" stroke="#E5D8C6" strokeWidth="1" />
          {/* candle stripes */}
          <path d="M123 48 L137 42 L137 48 L123 54 Z" fill="#F4B8C0" />
          <path d="M123 62 L137 56 L137 62 L123 68 Z" fill="#CFC3E3" />
          <path d="M123 76 L137 70 L137 76 L123 82 Z" fill="#F4B8C0" />
          <ellipse cx="130" cy="38" rx="8" ry="3" fill="#FFF9F2" />
          {/* wick */}
          <path d="M130 30 C128.5 33, 128.5 35, 130 38 C131.5 35, 131.5 33, 130 30 Z" fill="#5B3A20" />

          {/* flame */}
          <motion.g
            initial={false}
            animate={{ opacity: lit ? 1 : 0, scale: lit ? 1 : 0.2, y: lit ? 0 : 6 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            style={{ transformOrigin: '130px 30px' }}
          >
            <ellipse className={lit ? 'flame-glow' : ''} cx="130" cy="20" rx="14" ry="14" fill="rgba(255,210,120,0.45)" />
            <g className={lit ? 'flame' : ''}>
              <path d="M130 2 C138 12, 144 18, 144 26 C144 35, 138 40, 130 40 C122 40, 116 35, 116 26 C116 18, 122 12, 130 2 Z" fill="url(#flameGrad)" />
              <path d="M130 12 C134 18, 137 22, 137 27 C137 32, 134 35, 130 35 C126 35, 123 32, 123 27 C123 22, 126 18, 130 12 Z" fill="url(#flameInner)" />
            </g>
          </motion.g>

          {/* tiny smoke when not lit (subtle hint) */}
          <motion.g initial={false} animate={{ opacity: lit ? 0 : 0.35 }} transition={{ duration: 0.3 }}>
            <path d="M130 28 C126 24, 126 20, 130 16" fill="none" stroke="#B9AA96" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>
        </g>
      </svg>
    </div>
  )
}
