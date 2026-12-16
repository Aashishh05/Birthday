export function WashiTape({ type = 'pink', className = '', style }) {
  const typeClass = {
    pink: 'washi-pink',
    lavender: 'washi-lavender',
    grid: 'washi-grid',
    mustard: 'washi-mustard',
  }[type] || 'washi-pink'
  return <span className={`washi ${typeClass} ${className}`} style={style} aria-hidden="true" />
}
