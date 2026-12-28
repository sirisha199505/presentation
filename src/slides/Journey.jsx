import { motion, useReducedMotion } from 'motion/react'
import { EASE, Heading, Pop, Rise } from '../motion.jsx'
import { stages } from '../stages.jsx'

// Centre of each stop. The path climbs as it moves closer to the user.
const stops = stages.map((_, i) => ({ x: 92 + i * 237, y: 388 - i * 38 }))
const path = stops.reduce((d, { x, y }, i) => {
  if (i === 0) return `M${x} ${y}`
  const from = stops[i - 1]
  const middle = (from.x + x) / 2
  return `${d} C${middle} ${from.y} ${middle} ${y} ${x} ${y}`
}, '')

export default function Journey({ openSlide }) {
  const still = useReducedMotion()
  return (
    <>
      <Heading section="MY JOURNEY" title="Five steps, one direction: closer to the user"
        subtitle="From testing to UI/UX and client support" />
      <svg aria-hidden="true" viewBox="0 0 1280 720" className="absolute inset-0 fill-none stroke-[5]">
        <defs>
          <linearGradient id="journey" gradientUnits="userSpaceOnUse" x1={stops[0].x} x2={stops[4].x} y1="0" y2="0">
            {stages.map((s, i) => <stop key={s.id} offset={i / 4} stopColor={s.color} />)}
          </linearGradient>
        </defs>
        <path d={path} stroke="#d9d0ee" />
        <motion.path d={path} stroke="url(#journey)"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.5, duration: 2.4, ease: 'linear' }} />
      </svg>
      {/* A light keeps travelling the path once it is drawn. */}
      {!still && (
        <motion.div aria-hidden="true"
          className="absolute top-0 left-0 size-3.5 rounded-full bg-white shadow-[0_0_0_3px_#f5b536,0_0_16px_4px_#f5b536]"
          style={{ offsetPath: `path("${path}")` }}
          initial={{ offsetDistance: '0%', opacity: 0 }}
          animate={{ offsetDistance: '100%', opacity: [0, 1, 1, 0] }}
          transition={{ delay: 3.2, duration: 6, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' }} />
      )}
      {stages.map((s, i) => {
        const at = 0.5 + i * 0.6
        return (
          <button key={s.id} type="button" onClick={() => openSlide(s.opens)}
            className="group absolute w-[212px] cursor-pointer text-left"
            style={{ left: stops[i].x - 36, top: stops[i].y - 36 }}>
            <Pop delay={at} className="size-[72px]">
              <span className="grid size-full place-items-center rounded-full text-white transition-transform duration-200 group-hover:scale-110" style={{ background: s.color }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-9 fill-none stroke-current stroke-[1.7]" strokeLinecap="round" strokeLinejoin="round">
                  <motion.path d={s.icon} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ delay: at + 0.2, duration: 0.9, ease: EASE }} />
                </svg>
              </span>
            </Pop>
            <Rise delay={at + 0.12} className="mt-4 text-[27px] leading-[1.2] font-bold text-ink">{s.name}</Rise>
            <Rise delay={at + 0.2} className="mt-1.5 text-[17.3px] font-bold"><span style={{ color: s.color }}>{s.period}</span></Rise>
            <Rise delay={at + 0.28} className="mt-3 text-[20px] leading-[1.3] text-muted">{s.text}</Rise>
          </button>
        )
      })}
      <Rise delay={3.4} x={-40} y={0} className="absolute top-[572px] right-14 flex items-center gap-4 rounded-lg bg-ink px-6 py-4 text-[21px] text-white">
        <span className="font-bold text-gold">Learning next</span>
        React Native, Flutter and more
      </Rise>
    </>
  )
}
