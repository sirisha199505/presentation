// The living background: a midnight sky lit by cyan and lavender.
// Every slide has its own aurora, glow positions and horizon, all worked out from the slide number.
// The light grows a little stronger with each slide.
import { memo } from 'react'
import { motion } from 'motion/react'
import { EASE } from './motion.jsx'

const MOVE = { duration: 1.8, ease: EASE }
const X = Array.from({ length: 34 }, (_, i) => -360 + i * 60)

// The skyline at the foot of the slide.
function hill(layer, index) {
  const wave = (x) => [590, 640][layer] + [34, 20][layer] * (Math.sin(x / (310 - layer * 50) + index * 1.7 + layer * 2) + 0.5 * Math.sin(x / 170 + index * 0.9))
  return `M-3000 1500 L-3000 ${wave(-360).toFixed(1)} ${X.map((x) => `L${x} ${wave(x).toFixed(1)}`).join(' ')} L4000 ${wave(1620).toFixed(1)} L4000 1500Z`
}

// A long, soft streak of light. Plain gradients keep it smooth on any laptop, with no blur to recalculate.
function Streak({ color, layer, index }) {
  const width = 1500 + ((index * 83) % 300)
  const height = 300 + layer * 50
  return (
    <motion.div className="absolute top-0 left-0" initial={false} transition={MOVE}
      animate={{
        x: 640 - width / 2 + 200 * Math.sin(index * 1.3 + layer * 2.4),
        y: 120 + layer * 170 + 70 * Math.sin(index * 0.9 + layer) - height / 2,
        rotate: (layer ? 14 : -16) * Math.cos(index * 0.8 + layer),
      }}>
      <div className={`aurora ${layer ? 'aurora-slow' : ''} will-change-transform`}
        style={{ width, height, background: `radial-gradient(closest-side, ${color}, transparent)` }} />
    </motion.div>
  )
}

const STARS = Array.from({ length: 54 }, (_, i) => ({
  x: ((i * 397) % 1900) - 310, y: (i * 173) % 540, r: 0.7 + (i % 4) * 0.3,
})).filter(({ x, y }) => x < 40 || x > 1240 || y < 34) // only around the edges, never behind words

function Glow({ color, size, x, y, slow }) {
  return (
    <motion.div className="absolute top-0 left-0" initial={false} animate={{ x: x - size / 2, y: y - size / 2 }} transition={MOVE}>
      <div className={`aurora ${slow ? 'aurora-slow' : ''} rounded-full will-change-transform`}
        style={{ width: size, height: size, background: `radial-gradient(closest-side, ${color}, transparent)` }} />
    </motion.div>
  )
}

export default memo(function Aurora({ index, last }) {
  const left = index % 2 === 0
  return (
    <div aria-hidden="true" data-aurora className="pointer-events-none absolute inset-0">
      <motion.div className="absolute inset-0" initial={false} animate={{ opacity: 0.76 + (0.1 * index) / last }} transition={MOVE}>
        <Glow color="rgb(103 232 249 / 0.13)" size={980} x={left ? 1040 + (index * 47) % 220 : 20 + (index * 47) % 200} y={(index * 91) % 260 - 20} />
        <Glow color="rgb(167 139 250 / 0.14)" size={1060} x={left ? 60 + (index * 71) % 240 : 1000 + (index * 71) % 260} y={470 + (index * 67) % 200} slow />
        <Streak color="rgb(103 232 249 / 0.13)" layer={0} index={index} />
        <Streak color="rgb(167 139 250 / 0.14)" layer={1} index={index} />
      </motion.div>
      <svg viewBox="0 0 1280 720" className="absolute inset-0 size-full overflow-visible">
        {STARS.map((s, i) => <circle key={i} className="star" cx={s.x} cy={s.y} r={s.r} fill="#f8fafc" opacity="0.4" style={{ animationDelay: `${-i * 0.6}s` }} />)}
        <motion.path fill="#111827" opacity="0.75" initial={false} animate={{ d: hill(0, index) }} transition={MOVE} />
        <motion.path fill="#0b1221" initial={false} animate={{ d: hill(1, index) }} transition={MOVE} />
      </svg>
    </div>
  )
})
