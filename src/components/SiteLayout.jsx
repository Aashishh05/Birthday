import { motion, useReducedMotion } from 'framer-motion'

export function Section({ id, className = '', innerClassName = '', children, paper = false }) {
  const Tag = paper ? 'section' : 'section'
  return (
    <Tag id={id} className={`relative px-4 sm:px-6 ${className}`}>
      <div className={`mx-auto w-full max-w-6xl ${innerClassName}`}>{children}</div>
    </Tag>
  )
}

export function SectionTitle({ kicker, title, titleAccent, align = 'center', className = '' }) {
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center'
  return (
    <div className={`flex flex-col ${alignClass} ${className}`}>
      {kicker ? (
        <p className="font-hand text-[1.1rem] sm:text-[1.25rem] text-ink/55 tracking-wide mb-1">{kicker}</p>
      ) : null}
      <h2 className="font-display leading-[0.95] text-ink">
        <span className="block text-[2.4rem] sm:text-[3.4rem]">{title}</span>
        {titleAccent ? (
          <span className="block text-pink text-[2.8rem] sm:text-[4rem] mt-1 swoosh-underline pb-2">
            {titleAccent}
          </span>
        ) : null}
      </h2>
    </div>
  )
}

export function FadeIn({ children, delay = 0, y = 42, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 1.15, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function PaperCard({ children, className = '' }) {
  return (
    <div className={`paper-surface rounded-[10px] shadow-page border border-[rgba(90,60,30,0.12)] ${className}`}>
      {children}
    </div>
  )
}
