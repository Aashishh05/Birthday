export function Sparkle({ size = 24, color = '#1B1B1B', className = '', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z"
        fill={color === '#1B1B1B' ? 'none' : color}
        stroke={color}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function TinySparkles({ className = '', style }) {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" className={className} style={style} aria-hidden="true">
      <path d="M18 10l1.2 3.6L23 15l-3.8 1.4L18 20l-1.4-3.6L13 15l3.6-1.4L18 10z" fill="none" stroke="#1B1B1B" strokeWidth="1.1" />
      <path d="M36 6l.9 2.7 2.8 1-2.8 1 .9 2.8-.9-2.8-2.8-1 2.8-1L36 6z" fill="#D96B82" />
      <path d="M39 30l1.2 3.4 3.6 1.2-3.6 1.3L39 39.5l-1.3-3.6-3.5-1.3 3.5-1.2L39 30z" fill="none" stroke="#1B1B1B" strokeWidth="1" />
    </svg>
  )
}

export function HeartDoodle({ size = 28, color = '#D96B82', className = '', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 20s-6.5-3.8-8.8-7.6C1.1 9.1 2.5 5.6 5.5 4.6c2-.7 4.2 0 6.2 2.2 2-2.2 4.2-2.9 6.2-2.2 3 1 4.4 4.5 2.3 7.8C17.9 16.2 12 20 12 20Z"
        fill="none"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SparkLines({ className = '', style }) {
  return (
    <svg width="60" height="30" viewBox="0 0 60 30" className={className} style={style} aria-hidden="true">
      <path d="M10 18 L2 24 M16 14 L10 6 M24 12 L30 4 M32 16 L42 14" fill="none" stroke="#1B1B1B" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function LeafSprig({ className = '', style, color = '#8A9A5B', size = 90 }) {
  return (
    <svg width={size} height={size * 0.55} viewBox="0 0 120 66" className={className} style={style} aria-hidden="true">
      <path d="M10 52 C 35 45, 60 30, 105 18" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M34 42c-6 2-13-1-16-7 7-2 14 1 16 7Z" fill={color} opacity="0.85" />
      <path d="M56 32c-6 3-14 1-18-5 8-3 15-1 18 5Z" fill={color} opacity="0.85" />
      <path d="M78 24c-5 3-13 2-18-3 7-4 14-3 18 3Z" fill={color} opacity="0.85" />
      <path d="M98 18c-4 3-11 3-16-1 6-4 12-4 16 1Z" fill={color} opacity="0.85" />
      <path d="M48 38c2 6-1 13-6 17-2-7 0-14 6-17Z" fill={color} opacity="0.75" />
      <path d="M72 28c2 5 0 12-4 16-2-6-1-12 4-16Z" fill={color} opacity="0.75" />
    </svg>
  )
}

export function FlowerSticker({ className = '', style, size = 70 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" className={`sticker ${className}`} style={style} aria-hidden="true">
      <g>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="40" cy="20" rx="10" ry="14" fill="#F4B8C0" stroke="white" strokeWidth="2" transform={`rotate(${a} 40 40)`} />
        ))}
        <circle cx="40" cy="40" r="10" fill="#F7E7A1" stroke="white" strokeWidth="2" />
        <circle cx="40" cy="40" r="4" fill="#E8C96A" />
      </g>
    </svg>
  )
}

export function FlowerBouquet({ className = '', style, size = 150 }) {
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 160 136" className={className} style={style} aria-hidden="true">
      {/* stems */}
      <path d="M52 120 C 55 90, 45 70, 38 48" fill="none" stroke="#7E8F57" strokeWidth="2.2" />
      <path d="M80 124 C 80 92, 78 72, 80 46" fill="none" stroke="#7E8F57" strokeWidth="2.2" />
      <path d="M108 120 C 104 92, 112 70, 118 50" fill="none" stroke="#7E8F57" strokeWidth="2.2" />
      <path d="M68 122 C 70 96, 60 78, 58 58" fill="none" stroke="#7E8F57" strokeWidth="2" />
      <path d="M94 122 C 92 96, 100 78, 102 60" fill="none" stroke="#7E8F57" strokeWidth="2" />
      {/* leaves */}
      <path d="M60 95c-10 2-20-3-24-12 10-3 21 2 24 12Z" fill="#8A9A5B" />
      <path d="M100 92c10 2 20-3 24-12-10-3-21 2-24 12Z" fill="#8A9A5B" />
      <path d="M78 84c-8 6-18 6-26 1 7-8 17-9 26-1Z" fill="#9AAA6C" />
      {/* lavender/purple flowers */}
      {[
        { cx: 38, cy: 44, c: '#CFC3E3', r: 9 },
        { cx: 58, cy: 52, c: '#D9D0EA', r: 8 },
        { cx: 80, cy: 40, c: '#CFC3E3', r: 10 },
        { cx: 102, cy: 54, c: '#D7CDEA', r: 8 },
        { cx: 118, cy: 44, c: '#CFC3E3', r: 9 },
        { cx: 68, cy: 34, c: '#E2D9F0', r: 7 },
        { cx: 94, cy: 36, c: '#D9D0EA', r: 7 },
      ].map((f, i) => (
        <g key={i}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={f.cx + Math.cos((a * Math.PI) / 180) * f.r * 0.55} cy={f.cy + Math.sin((a * Math.PI) / 180) * f.r * 0.55} r={f.r * 0.55} fill={f.c} />
          ))}
          <circle cx={f.cx} cy={f.cy} r={f.r * 0.35} fill="#F3E9B5" />
        </g>
      ))}
      {/* mustard tape wrap */}
      <g transform="rotate(-8 80 110)">
        <rect x="56" y="100" width="48" height="20" rx="2" fill="#D9A55F" opacity="0.9" />
        <rect x="56" y="100" width="48" height="20" rx="2" fill="url(#tapeLines)" opacity="0.35" />
      </g>
      <defs>
        <pattern id="tapeLines" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 8 L8 0" stroke="#B07A2E" strokeWidth="0.8" />
        </pattern>
      </defs>
    </svg>
  )
}

export function Bunting({ className = '', style }) {
  const flags = ['#F4B8C0', '#CFC3E3', '#F3D5D6', '#D9A55F', '#F4B8C0', '#CFC3E3', '#F3D5D6']
  return (
    <svg viewBox="0 0 320 70" className={className} style={style} aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      <path d="M5 12 Q 80 45, 160 35 T 315 18" fill="none" stroke="#8A7A6A" strokeWidth="1.5" />
      {flags.map((c, i) => {
        const x = 25 + i * 40
        const y = 14 + Math.sin(i * 0.7) * 10
        const rot = -10 + i * 3
        return (
          <g key={i} transform={`rotate(${rot} ${x + 14} ${y})`}>
            <path d={`M${x} ${y} L${x + 28} ${y} L${x + 14} ${y + 34} Z`} fill={c} opacity="0.9" />
            <path d={`M${x} ${y} L${x + 28} ${y} L${x + 14} ${y + 34} Z`} fill="none" stroke="rgba(0,0,0,0.08)" />
          </g>
        )
      })}
      {/* tiny hearts between flags */}
      <path d="M58 30 c1.5-2 4-1 4 1 0 2-2.5 3.5-4 5-1.5-1.5-4-3-4-5 0-2 2.5-3 4-1Z" fill="#D96B82" opacity="0.6" />
      <path d="M178 40 c1.5-2 4-1 4 1 0 2-2.5 3.5-4 5-1.5-1.5-4-3-4-5 0-2 2.5-3 4-1Z" fill="#A894D1" opacity="0.6" />
      <path d="M262 28 c1.5-2 4-1 4 1 0 2-2.5 3.5-4 5-1.5-1.5-4-3-4-5 0-2 2.5-3 4-1Z" fill="#D96B82" opacity="0.6" />
    </svg>
  )
}
