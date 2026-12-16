export function StickerHeart({ color = '#D96B82', size = 44, className = '', style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`sticker ${className}`}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M32 56S8 41 4.5 25.5C1.5 13 9 4.5 20 4.5c6 0 9.8 3 12 7 2.2-4 6-7 12-7 11 0 18.5 8.5 15.5 21C56 41 32 56 32 56Z"
        fill="white"
      />
      <path
        d="M32 52S11 38.5 7.8 25.2C5.2 14.8 11.2 8 20.5 8c5.2 0 8.8 2.7 11.5 7.2C34.7 10.7 38.3 8 43.5 8c9.3 0 15.3 6.8 12.7 17.2C53 38.5 32 52 32 52Z"
        fill={color}
      />
      <path
        d="M20 16c-3.5 0-6.5 3-6 7.5"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function StickerStar({ color = '#D9A55F', size = 36, className = '', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={`sticker ${className}`} style={style} aria-hidden="true">
      <path d="M20 3l4.2 8.5 9.3 1.4-6.8 6.6 1.6 9.3L20 24.4 11.7 28.8l1.6-9.3-6.8-6.6 9.3-1.4L20 3z" fill="white" />
      <path d="M20 7l3 6.2 6.8 1-4.9 4.8 1.1 6.8-6-3.2-6 3.2 1.1-6.8-4.9-4.8 6.8-1L20 7z" fill={color} />
    </svg>
  )
}
