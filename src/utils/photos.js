import { useMemo } from 'react'

// Eagerly resolve any photos that exist under src/assets/photos.
// Missing files simply won't be in the map; PhotoFrame shows a placeholder.
const photoModules = import.meta.glob('../assets/photos/*', { eager: true, import: 'default' })

export function resolvePhoto(name) {
  if (!name) return ''
  // allow passing full paths/urls too
  if (name.startsWith('http') || name.startsWith('/') || name.startsWith('data:')) return name
  const key = `../assets/photos/${name}`
  return photoModules[key] || ''
}
