import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { pages, GIRLFRIEND_NAME } from './content'
import { SvgFilters } from './components/SvgFilters'
import { Cake } from './components/Cake'
import { Section, SectionTitle, FadeIn, PaperCard } from './components/SiteLayout'
import { PhotoFrame } from './components/PhotoFrame'
import { TornNote } from './components/TornNote'
import { Highlight } from './components/Highlight'
import { Bunting, Sparkle, HeartDoodle, TinySparkles, SparkLines, LeafSprig, FlowerSticker, FlowerBouquet } from './components/Doodles'
import { StickerHeart } from './components/Stickers'
import { HeartCursor } from './components/HeartCursor'
import { resolvePhoto } from './utils/photos'

const cover = pages.find((p) => p.id === 'cover')
const wishes = pages.find((p) => p.id === 'wishing')
const began = pages.find((p) => p.id === 'began')
const favorite = pages.find((p) => p.id === 'favorite')
const loveList = pages.find((p) => p.id === 'love-about-you')
const memory = pages.find((p) => p.id === 'memory')
const ordinary = pages.find((p) => p.id === 'ordinary')
const jokes = pages.find((p) => p.id === 'jokes')
const thanks = pages.find((p) => p.id === 'thank-you')
const wishesYear = pages.find((p) => p.id === 'wishes')
const letter = pages.find((p) => p.id === 'letter')
const finale = pages.find((p) => p.id === 'finale')

function MusicToggle() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    const a = new Audio('/song.mp3')
    a.loop = true
    a.preload = 'none'
    a.volume = 0.55
    a.addEventListener('error', () => setAvailable(false))
    audioRef.current = a
    return () => {
      a.pause()
      audioRef.current = null
    }
  }, [])

  const toggle = async () => {
    const a = audioRef.current
    if (!a || !available) return
    try {
      if (playing) {
        a.pause()
        setPlaying(false)
      } else {
        await a.play()
        setPlaying(true)
      }
    } catch {
      setPlaying(false)
    }
  }

  if (!available) return null

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
      className="fixed bottom-4 right-4 z-50 w-12 h-12 rounded-full bg-[#FBF6EF]/95 border border-ink/15 shadow-md flex items-center justify-center text-pink hover:scale-105 active:scale-95 transition-transform"
      title={playing ? 'Pause music' : 'Play music'}
    >
      {playing ? (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
          <path d="M15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" opacity="0.75" />
          <path d="M15 9l6 6M21 9l-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      )}
    </button>
  )
}

function Nav() {
  const links = [
    { href: '#memories', label: 'Memories' },
    { href: '#reasons', label: 'Why you' },
    { href: '#letter', label: 'Letter' },
    { href: '#finale', label: 'Finale' },
  ]
  return (
    <nav className="sticky top-0 z-40 bg-[#F6E9D3]/95 border-b border-[rgba(90,60,30,0.1)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <a href="#top" className="font-display text-[1.5rem] sm:text-[1.7rem] text-ink leading-none">
          For <span className="text-pink">{GIRLFRIEND_NAME}</span> <span aria-hidden="true">♡</span>
        </a>
        <div className="hidden md:flex items-center gap-6 font-hand text-[1.2rem] text-ink/70">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-pink transition-colors">{l.label}</a>
          ))}
        </div>
        <a href="#letter" className="font-hand text-[1.05rem] sm:text-[1.15rem] text-pink border border-pink/30 rounded-full px-4 py-1.5 bg-white/30 hover:bg-white/60 transition-colors">
          Open the letter
        </a>
      </div>
    </nav>
  )
}

function HeartBullet({ children }) {
  return (
    <li className="flex items-start gap-3 font-hand text-[1.35rem] sm:text-[1.55rem] leading-snug">
      <svg width="20" height="20" viewBox="0 0 24 24" className="flex-none mt-1.5 text-pink" aria-hidden="true">
        <path d="M12 20s-6.5-3.8-8.8-7.6C1.1 9.1 2.5 5.6 5.5 4.6c2-.7 4.2 0 6.2 2.2 2-2.2 4.2-2.9 6.2-2.2 3 1 4.4 4.5 2.3 7.8C17.9 16.2 12 20 12 20Z" fill="#F4B8C0" stroke="#D96B82" strokeWidth="1.2" />
      </svg>
      <span className="border-b border-dotted border-ink/30 pb-1">{children}</span>
    </li>
  )
}

function ScrollHint() {
  return (
    <div className="mt-10 flex justify-center">
      <motion.a href="#memories" className="font-hand text-[1.15rem] text-ink/45 flex flex-col items-center gap-1" animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
        <span>scroll down</span>
        <span aria-hidden="true">↓</span>
      </motion.a>
    </div>
  )
}

function Hero() {
  const photo = cover?.photos?.[0]
  return (
    <Section id="top" className="pt-8 sm:pt-12 pb-10 sm:pb-16 overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
        <div className="relative text-center lg:text-left">
          <FadeIn>
            <Bunting className="w-full max-w-[430px] mx-auto lg:mx-0 -mt-2" />
          </FadeIn>
          <FadeIn delay={0.08} className="mt-2">
            <p className="font-hand text-[1.2rem] sm:text-[1.3rem] text-ink/55 tracking-wide">for you ♡</p>
          </FadeIn>
          <div className="relative inline-block mt-2">
            <motion.div className="absolute -left-10 top-2 hidden sm:block" animate={{ rotate: [0, 10, 0], scale: [1, 1.1, 1] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
              <Sparkle size={28} />
            </motion.div>
            <motion.div className="absolute -right-8 top-10 hidden sm:block" animate={{ rotate: [0, -12, 0], scale: [1, 1.15, 1] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}>
              <Sparkle size={20} color="#D96B82" />
            </motion.div>
            <FadeIn delay={0.12}>
              <h1 className="font-display leading-[0.92] text-ink">
                <span className="block text-[3.5rem] sm:text-[5.2rem] lg:text-[5.8rem]">{cover?.title || 'Happy'}</span>
                <span className="block text-pink text-[4.1rem] sm:text-[6rem] lg:text-[6.6rem] mt-1 swoosh-underline pb-3">{cover?.titleAccent || 'Birthday!'}</span>
              </h1>
            </FadeIn>
          </div>
          <FadeIn delay={0.2}>
            <p className="font-hand text-[2rem] sm:text-[2.5rem] text-ink/80 mt-2 -rotate-1">
              My Love ♡
            </p>
          </FadeIn>
          <FadeIn delay={0.28}>
            <p className="font-hand text-[1.45rem] sm:text-[1.75rem] text-ink/70 mt-5 max-w-xl mx-auto lg:mx-0 leading-snug">
              This little corner of the internet is just for you — a collection of memories, wishes, and all the reasons you mean so much to me.
            </p>
          </FadeIn>
          <FadeIn delay={0.36} className="mt-8 flex flex-wrap items-center gap-4 justify-center lg:justify-start">
            <a href="#memories" className="font-hand text-[1.35rem] bg-pink text-white px-7 py-3 rounded-full shadow-sm hover:translate-y-[-2px] transition-transform">
              Start exploring ♡
            </a>
            <a href="#letter" className="font-hand text-[1.25rem] text-ink/75 border border-ink/20 px-6 py-3 rounded-full bg-white/35 hover:bg-white/60 transition-colors">
              Jump to the letter
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} className="relative flex justify-center lg:justify-end">
          <div className="relative">
            <motion.div className="absolute -left-4 top-8 z-20" animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
              <StickerHeart color="#D96B82" size={54} />
            </motion.div>
            <motion.div className="absolute -right-2 bottom-10 z-20" animate={{ y: [0, -5, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}>
              <StickerHeart color="#A894D1" size={44} />
            </motion.div>
            <SparkLines className="absolute right-4 -top-2 text-ink/60 hidden sm:block" />
            <TinySparkles className="absolute -left-2 bottom-2 text-ink/60" />
            {photo && (
              <PhotoFrame
                src={resolvePhoto(photo.src)}
                alt={photo.alt}
                rotate={photo.rotate ?? -2}
                tape={photo.tape || 'pink'}
                size="lg"
                aspect="4 / 5"
                className="!max-w-[320px] sm:!max-w-[380px]"
              />
            )}
          </div>
        </FadeIn>
      </div>
      <ScrollHint />
    </Section>
  )
}

function WishesSection() {
  const [p1, p2, p3] = wishes?.photos || []
  return (
    <Section id="memories" className="py-10 sm:py-16">
      <PaperCard className="p-5 sm:p-8 md:p-10 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <FadeIn>
              <p className="font-hand text-[1.2rem] text-pink/80 mb-2">for your special day</p>
              <h2 className="font-hand text-[2.2rem] sm:text-[3.1rem] leading-[1.1] text-ink max-w-md">
                {wishes?.heading}
              </h2>
            </FadeIn>

            <FadeIn delay={0.12} className="mt-8 relative">
              <div className="flex flex-wrap gap-6 items-start">
                {p3 && (
                  <div className="relative">
                    <PhotoFrame src={resolvePhoto(p3.src)} alt={p3.alt} rotate={p3.rotate ?? -2} tape={p3.tape || 'mustard'} size="md" aspect="4.2 / 5.2" />
                    <motion.div className="absolute -left-3 bottom-4 z-30" animate={{ y: [0, -4, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
                      <StickerHeart color="#A894D1" size={38} />
                    </motion.div>
                  </div>
                )}
                <div className="flex-1 min-w-[220px]">
                  <p className="font-hand text-[1.6rem] sm:text-[1.9rem] leading-tight text-ink mb-3">
                    {wishes?.listTitle}
                  </p>
                  <ul className="space-y-2.5">
                    {(wishes?.listItems || []).map((item) => (
                      <HeartBullet key={item}>{item}</HeartBullet>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="relative min-h-[340px] sm:min-h-[430px]">
            <FadeIn delay={0.1} className="absolute left-2 top-0 z-10">
              {p1 && <PhotoFrame src={resolvePhoto(p1.src)} alt={p1.alt} rotate={-10} tape={p1.tape || 'pink'} size="md" aspect="4 / 5" />}
            </FadeIn>
            <FadeIn delay={0.18} className="absolute right-0 top-24 sm:top-20 z-20">
              {p2 && <PhotoFrame src={resolvePhoto(p2.src)} alt={p2.alt} rotate={8} tape={p2.tape || 'lavender'} size="md" aspect="4 / 5" />}
            </FadeIn>
            <motion.div className="absolute right-6 top-2 z-30" animate={{ y: [0, -4, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
              <StickerHeart color="#D96B82" size={40} />
            </motion.div>
            <motion.div className="absolute left-[45%] top-0" animate={{ rotate: [0, 12, 0], scale: [1, 1.15, 1] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
              <Sparkle size={24} />
            </motion.div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-[1fr_auto] gap-4 items-end">
          <FadeIn delay={0.2}>
            <TornNote rotate={-1.5} pin className="!mx-0 !max-w-[560px]">
              <p className="text-[1.2rem] sm:text-[1.45rem] leading-snug">{wishes?.note}</p>
            </TornNote>
          </FadeIn>
          <FadeIn delay={0.25} className="justify-self-end">
            <FlowerBouquet size={170} />
          </FadeIn>
        </div>
      </PaperCard>
    </Section>
  )
}

function StorySection({ page, reverse = false, highlightColor = 'blush' }) {
  const photo = page?.photos?.[0]
  return (
    <Section className="py-8 sm:py-12">
      <div className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${reverse ? 'md:[&>*:first-child]:order-2' : ''}`}>
        <FadeIn className="relative flex justify-center">
          <motion.div className="absolute -left-2 top-2 z-20" animate={{ y: [0, -5, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}>
            <StickerHeart color="#D96B82" size={42} />
          </motion.div>
          {photo && (
            <PhotoFrame
              src={resolvePhoto(photo.src)}
              alt={photo.alt}
              rotate={photo.rotate ?? -2}
              tape={photo.tape || 'pink'}
              size="lg"
              aspect={photo.large ? '4 / 5' : '4 / 4.8'}
              className="!max-w-[300px] sm:!max-w-[360px]"
            />
          )}
        </FadeIn>
        <FadeIn delay={0.1} className="text-center md:text-left">
          <SectionTitle kicker={page?.kicker} title={page?.title} titleAccent={page?.titleAccent} align="left" className="items-center md:items-start" />
          <p className="font-hand text-[1.7rem] sm:text-[2rem] leading-snug text-ink/85 mt-6 max-w-xl mx-auto md:mx-0">
            <Highlight color={highlightColor}>{page?.note}</Highlight>
          </p>
          <div className="mt-6 flex gap-3 justify-center md:justify-start opacity-60">
            <HeartDoodle size={18} color="#D96B82" />
            <HeartDoodle size={14} color="#A894D1" />
            <Sparkle size={16} color="#D9A55F" />
          </div>
        </FadeIn>
      </div>
    </Section>
  )
}

function MemorySection() {
  const [p1, p2] = memory?.photos || []
  return (
    <Section className="py-10 sm:py-14">
      <PaperCard className="p-6 sm:p-10 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <FadeIn>
              <SectionTitle kicker={memory?.kicker} title={memory?.title} titleAccent={memory?.titleAccent} align="left" className="items-center lg:items-start" />
            </FadeIn>
            <FadeIn delay={0.15} className="mt-8">
              <TornNote rotate={-1} pin wide className="!mx-0 !max-w-[520px]">
                <p className="text-[1.2rem] sm:text-[1.45rem] leading-snug">{memory?.note}</p>
              </TornNote>
            </FadeIn>
          </div>
          <div className="relative min-h-[320px] sm:min-h-[380px] max-w-[520px] mx-auto w-full">
            <FadeIn delay={0.1} className="absolute left-0 top-2 z-10">
              {p1 && <PhotoFrame src={resolvePhoto(p1.src)} alt={p1.alt} rotate={p1.rotate ?? -4} tape={p1.tape || 'pink'} size="md" aspect="4 / 5" />}
            </FadeIn>
            <FadeIn delay={0.2} className="absolute right-0 top-12 z-20">
              {p2 && <PhotoFrame src={resolvePhoto(p2.src)} alt={p2.alt} rotate={p2.rotate ?? 4} tape={p2.tape || 'lavender'} size="md" aspect="4 / 5" />}
            </FadeIn>
            <motion.div className="absolute left-[42%] top-0 z-30" animate={{ y: [0, -5, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
              <StickerHeart color="#D96B82" size={42} />
            </motion.div>
            <motion.div className="absolute right-[35%] bottom-0 z-30" animate={{ y: [0, -4, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}>
              <StickerHeart color="#A894D1" size={34} />
            </motion.div>
          </div>
        </div>
      </PaperCard>
    </Section>
  )
}
function LoveListSection() {
  return (
    <Section id="reasons" className="py-10 sm:py-14">
      <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-start">
        <div>
          <FadeIn>
            <SectionTitle kicker={loveList?.kicker} title={loveList?.title} titleAccent={loveList?.titleAccent} align="left" className="items-center lg:items-start" />
          </FadeIn>
          <FadeIn delay={0.1} className="mt-8">
            <PaperCard className="p-6 sm:p-8 max-w-2xl">
              <ul className="space-y-3.5">
                {(loveList?.items || []).map((item) => (
                  <HeartBullet key={item}>{item}</HeartBullet>
                ))}
              </ul>
            </PaperCard>
          </FadeIn>
        </div>
        <FadeIn delay={0.15} className="hidden lg:flex flex-col items-center gap-4 pt-10 opacity-80">
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
            <StickerHeart color="#D96B82" size={64} />
          </motion.div>
          <Sparkle size={28} color="#A894D1" />
          <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}>
            <StickerHeart color="#A894D1" size={46} />
          </motion.div>
          <Sparkle size={20} color="#D9A55F" />
        </FadeIn>
      </div>
    </Section>
  )
}

function JokesSection() {
  const notes = jokes?.notes || []
  const rotations = [-2, 1.5, -1]
  const accents = ['mustard', 'blush', 'lavender']
  return (
    <Section className="py-10 sm:py-14">
      <FadeIn>
        <SectionTitle kicker={jokes?.kicker} title={jokes?.title} titleAccent={jokes?.titleAccent} />
      </FadeIn>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-6 items-start">
        {notes.map((note, i) => (
          <FadeIn key={i} delay={0.08 * i}>
            <TornNote rotate={rotations[i % rotations.length]} pin={i !== 1} className="!max-w-none">
              <p className="text-[1.2rem] sm:text-[1.35rem] leading-snug">
                <Highlight color={accents[i % accents.length]}>{note}</Highlight>
              </p>
            </TornNote>
          </FadeIn>
        ))}
      </div>
      <FadeIn delay={0.2} className="mt-6 flex justify-center gap-3 opacity-60">
        <HeartDoodle size={18} color="#D96B82" />
        <HeartDoodle size={14} color="#A894D1" />
        <HeartDoodle size={18} color="#D96B82" />
      </FadeIn>
    </Section>
  )
}

function SimpleListSection({ page, id, tint = 'blush' }) {
  return (
    <Section id={id} className="py-8 sm:py-12">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <SectionTitle kicker={page?.kicker} title={page?.title} titleAccent={page?.titleAccent} />
        </FadeIn>
        <FadeIn delay={0.1} className="mt-8">
          <PaperCard className="p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute -right-3 -top-2 opacity-70 hidden sm:block">
              <Sparkle size={26} color={tint === 'lavender' ? '#A894D1' : '#D96B82'} />
            </div>
            <ul className="space-y-3.5 max-w-2xl mx-auto">
              {(page?.items || []).map((item) => (
                <HeartBullet key={item}>{item}</HeartBullet>
              ))}
            </ul>
            <div className="mt-8 flex justify-center">
              <LeafSprig size={120} />
            </div>
          </PaperCard>
        </FadeIn>
      </div>
    </Section>
  )
}

function LetterSection() {
  const photo = letter?.photos?.[0]
  const paragraphs = (letter?.letter || '').split(/\n\s*\n/)
  return (
    <Section id="letter" className="py-10 sm:py-16">
      <FadeIn>
        <SectionTitle kicker={letter?.kicker} title={letter?.title} titleAccent={letter?.titleAccent} />
      </FadeIn>
      <FadeIn delay={0.1} className="mt-8">
        <PaperCard className="p-6 sm:p-10 md:p-12 max-w-4xl mx-auto relative overflow-visible">
          <motion.div className="absolute -top-4 right-8 z-20" animate={{ rotate: [0, 8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
            <Sparkle size={26} color="#D9A55F" />
          </motion.div>
          <div className="grid md:grid-cols-[1fr_auto] gap-8 items-start">
            <div className="font-hand text-[1.35rem] sm:text-[1.65rem] leading-relaxed text-ink/85 space-y-4">
              {paragraphs.map((para, i) => (
                <p key={i} className={i === 0 ? 'text-[1.6rem] sm:text-[1.9rem] text-pink' : ''}>
                  {para}
                </p>
              ))}
            </div>
            {photo && (
              <div className="justify-self-center md:justify-self-end">
                <PhotoFrame
                  src={resolvePhoto(photo.src)}
                  alt={photo.alt}
                  rotate={photo.rotate ?? -2}
                  tape={photo.tape || 'pink'}
                  size="md"
                  aspect="1 / 1"
                  className="!max-w-[220px]"
                />
              </div>
            )}
          </div>
          <div className="mt-6 flex items-center gap-3 text-pink/70">
            <HeartDoodle size={20} color="#D96B82" />
            <span className="font-hand text-[1.2rem]">sealed with love</span>
            <HeartDoodle size={16} color="#A894D1" />
          </div>
        </PaperCard>
      </FadeIn>
    </Section>
  )
}

function FinaleSection() {
  const [burstKey, setBurstKey] = useState(0)
  const [showHearts, setShowHearts] = useState(false)
  const photo = finale?.photos?.[0]

  const fire = () => {
    setBurstKey((k) => k + 1)
    setShowHearts(true)
    const colors = ['#D96B82', '#F4B8C0', '#A894D1', '#F7E7A1', '#F6E9D3']
    // 70% less particles and hearts
    const defaults = { spread: 20, ticks: 20, gravity: 0.9, decay: 0.92, startVelocity: 15, colors, origin: { y: 0.7 } }
    confetti({ ...defaults, particleCount: 8, scalar: 0.5 })
    confetti({ ...defaults, particleCount: 6, spread: 40, origin: { y: 0.65 } })
    setTimeout(() => {
      confetti({ ...defaults, particleCount: 6, spread: 20, origin: { y: 0.72, x: 0.3 } })
      confetti({ ...defaults, particleCount: 6, spread: 20, origin: { y: 0.72, x: 0.7 } })
    }, 80)
    setTimeout(() => setShowHearts(false), 1200)
  }

  // Auto-trigger fire when finale section enters viewport
  useEffect(() => {
    const element = document.getElementById('finale-section')
    if (!element) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fire()
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [fire])

  return (
    <Section id="finale-section" className="py-10 sm:py-16 pb-20">
      <PaperCard className="p-6 sm:p-10 md:p-12 max-w-5xl mx-auto overflow-hidden relative">
        <div className="absolute top-4 left-4 opacity-70"><Sparkle size={22} color="#D96B82" /></div>
        <div className="absolute top-6 right-6 opacity-70"><Sparkle size={18} color="#A894D1" /></div>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <FadeIn className="text-center md:text-left">
            <p className="font-hand text-[1.2rem] text-ink/55 mb-2">one last thing...</p>
            <h2 className="font-display leading-[0.95] text-ink">
              <span className="block text-[2.6rem] sm:text-[3.8rem]">{finale?.title}</span>
              <span className="block text-pink text-[3rem] sm:text-[4.4rem] mt-1 swoosh-underline pb-3">{finale?.titleAccent}</span>
            </h2>
            <p className="font-hand text-[1.6rem] sm:text-[1.9rem] text-ink/75 mt-6 max-w-md mx-auto md:mx-0">
              {finale?.sub}
            </p>
            <div className="mt-8 flex flex-wrap gap-4 items-center justify-center md:justify-start">
              <button
                type="button"
                className="font-hand text-[1.4rem] bg-pink text-white px-8 py-3.5 rounded-full shadow-md hover:translate-y-[-2px] active:translate-y-0 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-pink/50"
                aria-label="Confetti triggered on scroll"
                disabled="true"
              >
                Confetti triggered ✨
              </button>
            </div>
            <p className="font-hand text-[2rem] sm:text-[2.4rem] text-pink mt-8">{finale?.closing}</p>
          </FadeIn>

          <FadeIn delay={0.15} className="relative flex justify-center">
            <motion.div className="absolute -left-2 top-6 z-20" animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
              <StickerHeart color="#D96B82" size={48} />
            </motion.div>
            <motion.div className="absolute right-4 -top-2 z-20" animate={{ y: [0, -5, 0], rotate: [0, 8, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}>
              <StickerHeart color="#A894D1" size={38} />
            </motion.div>
            <PhotoFrame
              src={resolvePhoto(photo.src)}
              alt={photo.alt}
              rotate={photo.rotate ?? 1}
              tape={photo.tape || 'lavender'}
              size="lg"
              aspect="4 / 4.8"
              className="!max-w-[320px] sm:!max-w-[380px]"
            />
          </FadeIn>
        </div>

        <AnimatePresence>
          {showHearts && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              {Array.from({ length: 1 }).map((_, i) => (
                <motion.span
                  key={`${burstKey}-${i}`}
                  className="absolute text-pink"
                  style={{ left: `${8 + (i * 7) % 84}%`, bottom: '10%', fontSize: 14 + (i % 4) * 6 }}
                  initial={{ opacity: 0, y: 0, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 0], y: -60 - (i % 5) * 30, x: (i % 2 === 0 ? 1 : -1) * (10 + (i % 3) * 8), scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 + (i % 3) * 0.1, delay: i * 0.05, ease: 'easeOut' }}
                >
                  ♥
                </motion.span>
              ))}
            </div>
          )}
        </AnimatePresence>
      </PaperCard>

      <p className="font-hand text-center text-[1.1rem] text-ink/40 mt-8">
        made with lots of love <span className="text-pink">♥</span>
      </p>
    </Section>
  )
}

export default function App() {
  const [lit, setLit] = useState(false)
  const [entered, setEntered] = useState(false)

  const handleLight = () => {
    if (lit) return
    setLit(true)
    setTimeout(() => setEntered(true), 1200)
  }

  return (
    <div className="min-h-screen bg-paper text-ink md:cursor-none">
      <SvgFilters />
      <HeartCursor />

      <AnimatePresence>
        {!entered && (
          <motion.div
            key="preloader"
            className="fixed inset-0 z-[60] flex items-center justify-center px-6"
            style={{ backgroundColor: '#F6E9D3', clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <button
              type="button"
              onClick={handleLight}
              className="flex flex-col items-center gap-2 focus:outline-none group"
              aria-label="Make a wish"
            >
              <p className="font-hand text-[2.4rem] sm:text-[3.4rem] text-ink/85 leading-none group-hover:text-pink transition-colors">
                Make a wish
              </p>
              <div className="w-[190px] sm:w-[230px]">
                <Cake lit={lit} className="w-full" />
              </div>
              <span className="font-hand text-[1.15rem] text-ink/50 tracking-wide">
                {lit ? 'your wish is coming true...' : 'tap the cake to light the candle ♡'}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {entered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          <MusicToggle />
          <Nav />
          <main>
            <Hero />
            <WishesSection />
            <StorySection page={began} highlightColor="lavender" />
            <StorySection page={favorite} reverse highlightColor="blush" />
            <LoveListSection />
            <MemorySection />
            <StorySection page={ordinary} highlightColor="mustard" />
            <JokesSection />
            <SimpleListSection page={thanks} tint="blush" />
            <SimpleListSection page={wishesYear} id="wishes-year" tint="lavender" />
            <LetterSection />
            <FinaleSection />
          </main>
        </motion.div>
      )}
    </div>
  )
}
