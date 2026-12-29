// The living background. Every slide has its own landscape, painted from its colours in data.js.
// The hills reshape from slide to slide, and the sun climbs a little higher each time.
import { memo } from 'react'
import { motion } from 'motion/react'
import { EASE } from './motion.jsx'
import { palette } from './palette.js'

// A rolling hill. The slide number shifts the waves, so no two slides share a skyline.
function hill(layer, index) {
  const base = [545, 592, 640][layer]
  const height = [46, 34, 20][layer]
  let d = 'M-700 1500'
  for (let x = -700; x <= 1980; x += 40) {
    const y = base + height * (Math.sin(x / (310 - layer * 40) + index * 1.7 + layer * 2) + 0.5 * Math.sin(x / 170 + index * 0.9 + layer))
    d += ` L${x} ${y.toFixed(1)}`
  }
  return `${d} L1980 1500Z`
}

// Fixed scatter of stars for the night slides.
const STARS = Array.from({ length: 46 }, (_, i) => ({
  x: ((i * 397) % 1800) - 260, y: (i * 173) % 500, r: 0.8 + (i % 4) * 0.35,
})).filter(({ x, y }) => x < 40 || x > 1240 || y < 34) // only around the edges, never behind words

function Cloud({ x, y, scale, slow }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className={slow ? 'cloud cloud-slow' : 'cloud'} fill="#fff" opacity="0.8" d="M20 60 A28 28 0 0 1 48 28 A44 44 0 0 1 128 20 A34 34 0 0 1 186 40 A22 22 0 0 1 196 60Z" />
    </g>
  )
}

export default memo(function Landscape({ index, last, dark, colors }) {
  const { sky, hills } = palette(colors, dark)
  const opening = index === 0 // the sun comes up behind the hills as my name appears
  const sun = opening || !dark
  const sunY = opening ? 430 : dark ? 74 : 215 - (135 * index) / last
  const paint = { transition: 'fill .9s, stroke .9s, stop-color .9s' }
  const fade = (on) => ({ opacity: on ? 1 : 0, transition: 'opacity .9s' })
  return (
    <svg aria-hidden="true" data-landscape viewBox="0 0 1280 720" className="absolute inset-0 size-full overflow-visible fill-none">
      <defs>
        <linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="640">
          {sky.map((color, i) => <stop key={i} offset={i / 2} style={{ ...paint, stopColor: color }} />)}
        </linearGradient>
      </defs>
      <rect x="-3000" y="-3000" width="7280" height="6720" fill="url(#sky)" />

      <g style={fade(dark)}>
        {STARS.map((s, i) => <circle key={i} className="star" cx={s.x} cy={s.y} r={s.r} fill="#f3e6c8" style={{ animationDelay: `${-i * 0.6}s` }} />)}
      </g>
      <g style={fade(!dark)}>
        <Cloud x={900 + (index * 70) % 170} y={6 + (index % 3) * 8} scale={0.8} />
        <Cloud x={1110 + (index * 37) % 60} y={96 + (index % 4) * 10} scale={0.6} slow />
      </g>
      {/* The sun rises a little with every slide; at night it is the moon. */}
      <motion.g initial={{ y: opening ? 720 : sunY }} animate={{ y: sunY }}
        transition={opening ? { delay: 1.5, duration: 7, ease: 'easeOut' } : { duration: 1.4, ease: EASE }}>
        <circle className="orb" cx="1222" r="78" style={{ ...paint, fill: sun ? '#f7d58d' : '#f3e6c8', opacity: sun ? 0.3 : 0.08 }} />
        <circle className="orb" cx="1222" r={sun ? 46 : 24} style={{ ...paint, fill: sun ? '#f9dc9e' : '#f3e6c8' }} />
      </motion.g>

      {hills.map((color, layer) => (
        <motion.path key={layer} className={`hill hill-${layer}`} style={{ ...paint, fill: color }} initial={false}
          animate={{ d: hill(layer, index) }} transition={{ duration: 1.6, ease: EASE }} />
      ))}
    </svg>
  )
})
