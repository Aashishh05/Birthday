import { useState } from 'react'

const TAPE_CLASS = {
  pink: 'washi washi-pink',
  lavender: 'washi washi-lavender',
  grid: 'washi washi-grid',
  mustard: 'washi washi-mustard',
}

function Tape({ type = 'pink', className = '', style }) {
  return <span className={`${TAPE_CLASS[type] || TAPE_CLASS.pink} ${className}`} style={style} aria-hidden="true" />
}

export function PhotoFrame({
  src,
  alt = '',
  rotate = 0,
  tape = 'pink',
  tape2 = null,
  caption,
  className = '',
  size = 'md', // 'sm' | 'md' | 'lg'
  aspect = '4 / 5',
  pin = false,
}) {
  const [broken, setBroken] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const pad = size === 'lg' ? 'p-2.5 pb-3' : size === 'sm' ? 'p-1.5 pb-2' : 'p-2 pb-2.5'
  const maxW = size === 'lg' ? 'max-w-[280px]' : size === 'sm' ? 'max-w-[150px]' : 'max-w-[210px]'

  const tapePositions = {
    pink: { top: '-10px', left: '18%', transform: 'rotate(-18deg)' },
    lavender: { top: '-10px', right: '14%', left: 'auto', transform: 'rotate(12deg)' },
    grid: { top: '-10px', right: '14%', left: 'auto', transform: 'rotate(10deg)' },
    mustard: { bottom: '-10px', top: 'auto', left: '30%', transform: 'rotate(-6deg)' },
  }

  const t1 = tapePositions[tape] || tapePositions.pink
  const t2Type = tape2 || (tape === 'pink' ? 'grid' : tape === 'lavender' ? 'pink' : 'pink')
  const t2 = tape === 'mustard'
    ? { top: '-10px', right: '16%', left: 'auto', transform: 'rotate(14deg)' }
    : { bottom: '-10px', top: 'auto', right: '18%', left: 'auto', transform: 'rotate(8deg)' }

  return (
    <figure
      className={`relative inline-block ${maxW} w-full ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {pin && <span className="pushpin" aria-hidden="true" />}
      <Tape type={tape} style={t1} />
      <Tape type={t2Type} style={t2} />

      <div className="deckled bg-[#FBF6EF] shadow-polaroid">
        <div className={`bg-[#FBF6EF] ${pad}`}>
          <div
            className="relative overflow-hidden bg-[#efe6d6] border border-[rgba(27,27,27,0.35)]"
            style={{ aspectRatio: aspect }}
          >
            {!broken ? (
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                onLoad={() => setLoaded(true)}
                onError={() => setBroken(true)}
                className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                draggable={false}
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-3 bg-[#f7efe2]">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-softpink mb-2" aria-hidden="true">
                  <path d="M12 21s-7.5-4.35-10.2-8.7C-.4 7.9 1.2 3.6 4.8 2.4 7.1 1.6 9.7 2.4 12 5c2.3-2.6 4.9-3.4 7.2-2.6 3.6 1.2 5.2 5.5 3 9.9C19.5 16.65 12 21 12 21Z" fill="currentColor" stroke="#D96B82" strokeWidth="0.8"/>
                </svg>
                <span className="font-hand text-[1.05rem] leading-tight text-[#7a6a5a]">
                  your photo here ♡
                </span>
                <span className="font-hand text-[0.8rem] text-[#a08d7a] mt-1 px-1 break-all">
                  {alt || 'add a photo'}
                </span>
              </div>
            )}
            {/* inner matte line like reference */}
            <div className="pointer-events-none absolute inset-[5px] border border-[rgba(27,27,27,0.2)]" />
          </div>
          {caption ? (
            <figcaption className="font-hand text-center text-[1.05rem] leading-tight mt-2 text-ink/85 px-1">
              {caption}
            </figcaption>
          ) : null}
        </div>
      </div>
    </figure>
  )
}
