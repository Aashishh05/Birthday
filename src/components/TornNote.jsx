export function TornNote({ children, className = '', pin = true, rotate = 0, wide = false }) {
  return (
    <div
      className={`relative ${wide ? 'max-w-[340px]' : 'max-w-[280px]'} w-full mx-auto ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {pin && <span className="pushpin" aria-hidden="true" />}
      <div className={`torn-note ${pin ? 'pt-8' : ''}`}>
        <div className="relative font-hand text-[1.2rem] sm:text-[1.35rem] leading-snug text-ink/90 text-center">
          {children}
        </div>
      </div>
    </div>
  )
}
