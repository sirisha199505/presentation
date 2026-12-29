// Shared building blocks. All are pure: the same props always draw the same thing.
import { memo } from 'react'
import { motion } from 'motion/react'
import { SHOW_LINKS, stages } from './data.js'
import { Draw, EASE, Rise, Words } from './motion.jsx'

export const Arrow = memo(function Arrow({ className = 'size-6', up = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-none stroke-current stroke-2 ${className}`} strokeLinecap="round" strokeLinejoin="round">
      <path d={up ? 'M7 17L17 7M9 7h8v8' : 'M4 12h16M14 6l6 6-6 6'} />
    </svg>
  )
})

export function Eyebrow({ children, delay = 0, className = '' }) {
  return (
    <Rise delay={delay} y={8} className={`text-[15px] font-medium text-cyan ${className}`}>
      {children}
    </Rise>
  )
}

// The label and title at the top of a standard slide.
export function Heading({ slide }) {
  return (
    <header className="absolute inset-x-16 top-12">
      <Eyebrow>{slide.section}</Eyebrow>
      <h1 className={`mt-3 text-[46px] leading-[1.12] font-semibold tracking-[-0.025em] text-pearl`}>
        <Words text={slide.title} delay={0.1} />
      </h1>
      {slide.subtitle && (
        <Rise delay={0.35} className={`mt-3 text-[21px] text-slate`}>{slide.subtitle}</Rise>
      )}
    </header>
  )
}

const MARKS = { lavender: 'bg-lavender', cyan: 'bg-cyan', slate: 'bg-slate' }

export function Status({ status, delay = 0 }) {
  return (
    <Rise delay={delay} y={8}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[14px] font-medium border-line bg-deep/70 text-pearl`}>
      <span className={`size-2 rounded-full ${MARKS[status.mark]}`} />
      {status.label}
    </Rise>
  )
}

// A small label with its content, used for contribution, features, stack and lessons.
export function Fact({ label, children, delay = 0, accent = false, className = '' }) {
  return (
    <Rise delay={delay} y={12} className={className}>
      <div className={`flex items-center gap-2 text-[13px] font-semibold ${accent ? 'text-lavender' : 'text-cyan'}`}>
        {accent && <span aria-hidden="true" className="h-0.5 w-5 bg-lavender" />}
        {label}
      </div>
      <div className={`mt-1 text-[16px] leading-[1.4] ${accent ? 'text-pearl' : 'text-slate'}`}>{children}</div>
    </Rise>
  )
}

// A browser window. The image keeps its own proportions, so nothing is stretched or cropped.
export function Browser({ screen, name, delay = 0.3, className = '' }) {
  const { image, label, url } = screen
  const link = SHOW_LINKS && url
  return (
    // Glides in, catches a sweep of light, then floats gently.
    <motion.figure
      className={`float relative m-0 overflow-hidden rounded-xl border border-line bg-deep shadow-[0_24px_60px_-24px_rgb(103_232_249/0.28)] ${className}`}
      initial={{ opacity: 0, x: 90, y: 28, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={{ delay, duration: 1.2, ease: EASE }}
    >
      <figcaption className="relative flex h-9 items-center justify-center border-b border-line bg-deep text-[13px] text-slate">
        <span aria-hidden="true" className="absolute left-3.5 flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-slate/50" />)}
        </span>
        <span className="flex h-6 min-w-[46%] items-center justify-center gap-1.5 rounded-md bg-slate/15 px-4">
          {label}
          {link && (
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${label ?? name} website`}
              className="inline-flex items-center gap-1 font-medium text-cyan hover:underline">
              {!label && url.replace('https://', '')}
              {label && 'Open'}
              <Arrow up className="size-3.5" />
            </a>
          )}
          {!label && !link && name}
        </span>
      </figcaption>
      <div className="overflow-hidden">
        <motion.img
          src={image}
          alt={`Screenshot of ${name}${label ? `, ${label}` : ''}`}
          className="block w-full"
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ opacity: { delay: delay + 0.35, duration: 0.8 }, scale: { delay: delay + 0.35, duration: 1.8, ease: EASE } }}
        />
      </div>
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-linear-to-r from-transparent via-white/25 to-transparent"
        initial={{ x: '0%', skewX: -14 }} animate={{ x: '460%' }} transition={{ delay: delay + 1, duration: 1.5, ease: 'easeInOut' }} />
    </motion.figure>
  )
}

// Me, on the way up. The legs walk each time the person is drawn afresh (change its key).
// happy adds a smile and both arms in the air.
export function Person({ className = '', flag = false, happy = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 40" className={`overflow-visible fill-none stroke-current ${className}`} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <path className="leg leg-back" d="M12 24 L9 38" />
      <path className="leg" d="M12 24 L16 38" />
      <path d={happy ? 'M12 15 L12 24 M12 16 L21 7 M12 16 L3 7' : 'M12 13 L12 24 M12 15 L18 21 M12 15 L6 21'} />
      {flag && <path className="stroke-cyan" strokeWidth="2.2" d="M21 11 L21 -15" />}
      {flag && <path className="flag fill-lavender stroke-lavender" strokeWidth="1" d="M21 -15 L39 -9 L21 -3Z" />}
      <circle cx="12" cy="4" r={happy ? 7 : 4.8} className="fill-current" stroke="none" />
      {happy && (
        <g className="stroke-night" strokeWidth="1.3">
          <path d="M9.4 2.4 v.6 M14.6 2.4 v.6" />
          <path d="M8.6 5.4 Q12 9.2 15.4 5.4" />
        </g>
      )}
    </svg>
  )
}

// Jumps for joy, again and again, once the climb is done.
export function Joy({ delay = 0, children }) {
  return (
    <motion.div className="origin-bottom" initial={{ y: 0 }} animate={{ y: [0, -20, 0, -9, 0], scaleY: [1, 1.05, 0.94, 1.02, 1] }}
      transition={{ delay, duration: 1.1, repeat: Infinity, repeatDelay: 1.3, ease: 'easeInOut' }}>
      {children}
    </motion.div>
  )
}

const CONFETTI = Array.from({ length: 30 }, (_, i) => {
  const angle = (i / 30) * Math.PI * 2
  const reach = 62 + ((i * 37) % 58)
  return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach * 0.8 - 34, turn: (i * 97) % 360, color: ['#67e8f9', '#a78bfa', '#f8fafc'][i % 3] }
})

// A burst of confetti from its own position.
export function Confetti({ delay = 0 }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute">
      {CONFETTI.map(({ x, y, turn, color }, i) => (
        <motion.span key={i} className={`absolute block ${i % 3 ? 'h-2.5 w-1.5' : 'size-2 rounded-full'}`} style={{ background: color }}
          initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
          animate={{ x: [0, x, x * 1.15], y: [0, y, y + 90], opacity: [0, 1, 0], rotate: turn }}
          transition={{ delay: delay + (i % 5) * 0.03, duration: 2.2, times: [0, 0.35, 1], ease: 'easeOut', repeat: Infinity, repeatDelay: 2.6 }} />
      ))}
    </div>
  )
}

// The foot of each slide: I walk from 0 to client support as the presentation moves on.
const STOPS = [0, 28, 100, 180, 260, 322]
export const CareerTrack = memo(function CareerTrack({ stage }) {
  const level = stages.findIndex((s) => s.id === stage) + 1
  return (
    <ol aria-label="Career stage" className="relative h-5 w-[420px]">
      {['0', ...stages.map((s) => s.name)].map((name, i) => (
        <li key={name} aria-current={i === level ? 'step' : undefined} style={{ left: STOPS[i] }}
          className={`absolute top-0 flex h-5 items-center gap-1.5 whitespace-nowrap ${i === level ? `font-semibold text-pearl` : ''}`}>
          <span className={`size-1.5 rounded-full ${i === level ? 'invisible' : i < level ? ('bg-cyan') : 'bg-slate/50'}`} />
          {name}
        </li>
      ))}
      <motion.li aria-hidden="true" className={`absolute top-[-1px] left-[-3px] list-none text-cyan`}
        initial={false} animate={{ x: STOPS[level] }} transition={{ duration: 1.4, ease: 'easeInOut' }}>
        <Person key={level} className="h-5 w-3" />
      </motion.li>
    </ol>
  )
})

export { Draw, Rise, Words }
