// Shared animation pieces used by every slide.
import { useEffect, useState } from 'react'
import { animate, motion, useReducedMotionConfig } from 'motion/react'

export const EASE = [0.16, 1, 0.3, 1]

// Fades in while moving up (or in from the side with x).
export function Rise({ delay = 0, x = 0, y = 18, duration = 0.8, className, children, ...rest }) {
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

export function CountUp({ to, delay = 0, duration = 1.4 }) {
  const still = useReducedMotionConfig()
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
