import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'

const TRAIL_COLORS = ['#D96B82', '#A894D1', '#F4B8C0']

export function HeartCursor() {
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 450, damping: 32, mass: 0.45 })
  const sy = useSpring(y, { stiffness: 450, damping: 32, mass: 0.45 })
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [trail, setTrail] = useState([])
  const lastTrail = useRef(0)
  const idRef = useRef(0)

  useEffect(() => {
    // Only enable the custom cursor on devices with a real pointer (mouse/trackpad)
    if (!window.matchMedia('(pointer: fine)').matches) return

    const move = (e) => {
      x.set(e.clientX - 18)
      y.set(e.clientY - 18)
      setVisible(true)

      const now = performance.now()
      if (now - lastTrail.current > 55) {
        lastTrail.current = now
        const id = idRef.current++
        const sparkle = id % 3 === 0
        const node = {
          id,
          x: e.clientX + (Math.random() - 0.5) * 26,
          y: e.clientY + (Math.random() - 0.5) * 26,
          color: TRAIL_COLORS[id % TRAIL_COLORS.length],
          size: sparkle ? 12 : 10 + (id % 4) * 4,
          drift: (Math.random() - 0.5) * 40,
          sparkle,
        }
        setTrail((prev) => [...prev.slice(-13), node])
        setTimeout(() => setTrail((prev) => prev.filter((p) => p.id !== id)), 800)
      }
    }
    const leave = () => setVisible(false)
    const down = () => setPressed(true)
    const up = () => setPressed(false)

    window.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseleave', leave)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [x, y])

  return (
    <>
      {/* tiny hearts/sparkles that trail the cursor */}
      <div className="fixed inset-0 z-[90] pointer-events-none hidden md:block overflow-hidden">
        <AnimatePresence>
          {trail.map((p) => (
            <motion.span
              key={p.id}
              className="absolute font-hand"
              style={{ left: p.x, top: p.y, color: p.color, fontSize: p.size }}
              initial={{ opacity: 0, scale: 0.2, y: 0 }}
              animate={{ opacity: [0, 0.9, 0], scale: [0.3, 1, 0.6], y: -38, x: p.drift }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              {p.sparkle ? '✦' : '♡'}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      <motion.div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[100] pointer-events-none hidden md:block"
        style={{ x: sx, y: sy }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : 1,
        }}
        transition={{ duration: 0.18 }}
      >
        <div className="relative flex items-center justify-center w-9 h-9">
          {/* soft pink glow */}
          <div className="absolute inset-0 rounded-full bg-pink/15 blur-[6px] animate-pulse" />
          {/* orbiting sparkles around the heart */}
          <motion.div
            className="absolute inset-[-10px]"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          >
            <motion.span className="absolute left-1/2 -top-1 -translate-x-1/2 text-[11px]" style={{ color: '#D9A55F' }} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }}>
              ✦
            </motion.span>
            <motion.span className="absolute right-[-3px] top-1/2 -translate-y-1/2 text-[10px]" style={{ color: '#A894D1' }} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.8, repeat: Infinity, delay: 0.4 }}>
              ♡
            </motion.span>
          </motion.div>
          {/* outlined heart */}
          <svg width="30" height="30" viewBox="0 0 24 24" className="relative drop-shadow-sm">
            <path
              d="M12 20.5s-7.2-4.2-9.8-8.4C.6 8.8 2.1 4.9 5.3 3.7c2.2-.8 4.7-.1 6.7 2.2 2-2.3 4.5-3 6.7-2.2 3.2 1.2 4.7 5.1 3.1 8.4C19.2 16.3 12 20.5 12 20.5Z"
              fill="#FDE9EE"
              stroke="#D96B82"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          <span className="absolute text-[13px] leading-none text-pink pointer-events-none" style={{ top: '8px' }}>♡</span>
        </div>
      </motion.div>
    </>
  )
}
