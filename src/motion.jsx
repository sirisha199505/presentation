// Shared animation pieces used by every slide.
import { useEffect, useState } from 'react'
import { animate, motion, useReducedMotion } from 'motion/react'

export const EASE = [0.16, 1, 0.3, 1]

// Fades in while moving up (or in from the side with x).
export function Rise({ delay = 0, x = 0, y = 24, duration = 0.7, className, children, ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay, duration, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

// A line or bar that draws itself.
export function Draw({ delay = 0, duration = 0.8, vertical = false, className = '' }) {
  const axis = vertical ? 'scaleY' : 'scaleX'
  return (
    <motion.div
      aria-hidden="true"
      initial={{ [axis]: 0 }}
      animate={{ [axis]: 1 }}
      transition={{ delay, duration, ease: EASE }}
      className={`${vertical ? 'origin-top' : 'origin-left'} ${className}`}
    />
  )
}

// Reveals text word by word from behind a mask. "\n" starts a new line.
export function Words({ text, delay = 0, step = 0.05, duration = 0.8 }) {
  let n = 0
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="whitespace-normal">
        {text.split('\n').map((line, l) => (
          <span key={l} className="block">
            {line.split(' ').map((word, w) => (
              <span key={w}>
                {w > 0 && ' '}
                <span className="-my-[0.18em] inline-block overflow-hidden py-[0.18em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '130%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: delay + step * n++, duration, ease: EASE }}
                  >
                    {word}
                  </motion.span>
                </span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </>
  )
}

// Scales up from nothing with a small bounce.
export function Pop({ delay = 0, className, children }) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 380, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function CountUp({ to, delay = 0, duration = 1.4 }) {
  const still = useReducedMotion()
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (still) return
    const run = animate(0, to, { delay, duration, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) })
    return () => run.stop()
  }, [to, delay, duration, still])
  return (
    <>
      <span className="sr-only">{to}</span>
      <span aria-hidden="true">{still ? to : value}</span>
    </>
  )
}

// The small label and title at the top of a standard slide.
export function Heading({ section, title, subtitle, dark = false }) {
  return (
    <header className="absolute inset-x-14 top-10">
      <Rise y={0} x={-16} className={`text-[14.7px] font-bold ${dark ? 'text-lilac' : 'text-violet'}`}>
        {section}
      </Rise>
      <h1 className={`mt-3 text-[45px] leading-[1.15] font-bold ${dark ? 'text-white' : 'text-ink'}`}>
        <Words text={title} delay={0.1} />
      </h1>
      {subtitle && (
        <Rise delay={0.35} className="mt-3 text-[25px] text-muted">
          {subtitle}
        </Rise>
      )}
    </header>
  )
}
