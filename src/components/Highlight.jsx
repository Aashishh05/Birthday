export function Highlight({ children, color = 'lavender', className = '', as: Tag = 'span' }) {
  const colorClass = {
    lavender: 'highlight-lavender',
    blush: 'highlight-blush',
    mustard: 'highlight-mustard',
  }[color] || 'highlight-lavender'

  return (
    <Tag className={`highlight-strip ${colorClass} ${className}`}>
      {children}
    </Tag>
  )
}
