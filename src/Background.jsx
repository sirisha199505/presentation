// Animated slide backgrounds. Each slide names a scene in slides/index.jsx.
import { motion } from 'motion/react'
import { EASE } from './motion.jsx'

const loop = (duration, delay = 0) => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })

// A large soft patch of colour that drifts slowly.
function Blob({ color, className, move = [80, -60], duration = 18 }) {
  return (
    <motion.div
      className={`absolute rounded-full ${className}`}
      style={{ background: `radial-gradient(circle, ${color}, transparent 68%)` }}
      animate={{ x: [0, move[0], 0], y: [0, move[1], 0], scale: [1, 1.15, 1] }}
      transition={loop(duration)}
    />
  )
}

// Layered waves along the bottom that slide sideways without a visible join.
function Waves({ colors }) {
  return colors.map((color, i) => (
    <motion.svg
      key={i}
      viewBox="0 0 2400 200"
      preserveAspectRatio="none"
      className="absolute left-0 w-[200%]"
      style={{ bottom: `${-2 - i * 3}%`, height: `${38 - i * 8}%`, fill: color }}
      animate={{ x: i % 2 ? ['-50%', '0%'] : ['0%', '-50%'] }}
      transition={{ duration: 26 + i * 8, repeat: Infinity, ease: 'linear' }}
    >
      <path d="M0 100 C200 20 400 20 600 100 S1000 180 1200 100 S1600 20 1800 100 S2200 180 2400 100 V200 H0Z" />
    </motion.svg>
  ))
}

function Dots({ color, move = 48 }) {
  return (
    <motion.div
      className="absolute -inset-12"
      style={{ backgroundImage: `radial-gradient(${color} 2px, transparent 2.5px)`, backgroundSize: '48px 48px' }}
      animate={{ x: [0, move], y: [0, move] }}
      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
    />
  )
}

const SCENES = {
  aurora: () => (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(215deg,#171528,#211743_68%,#422376)]" />
      <Blob color="#7a4bd680" className="-right-[10%] -bottom-[45%] size-[70vw]" move={[-140, -80]} duration={16} />
      <Blob color="#c2417f4d" className="-top-[45%] right-[2%] size-[50vw]" move={[120, 90]} duration={20} />
      <Waves colors={['#a88aff14', '#f5b53612']} />
    </>
  ),
  waves: () => <Waves colors={['#6945d612', '#a88aff1f', '#f5b53624']} />,
  // A testing grid with a scan line passing over it.
  scan: () => (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(#a88aff12_1px,transparent_1px),linear-gradient(90deg,#a88aff12_1px,transparent_1px)] bg-size-[56px_56px]" />
      <motion.div
        className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(transparent_70%,#a88aff1f_99.6%,#a88aff40_99.7%,transparent)]"
        animate={{ y: ['-100%', '100%'] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
      />
    </>
  ),
  dots: () => (
    <>
      <Dots color="#6945d626" />
      <Blob color="#a88aff40" className="-right-[12%] -bottom-[40%] size-[55vw]" />
    </>
  ),
  palette: () => (
    <>
      <Blob color="#157b5426" className="-bottom-[45%] -left-[12%] size-[55vw]" />
      <Blob color="#f5b53638" className="-bottom-[50%] left-[32%] size-[45vw]" move={[-60, -70]} duration={21} />
      <Blob color="#6945d62e" className="-right-[14%] -bottom-[35%] size-[50vw]" move={[-80, -40]} duration={16} />
    </>
  ),
  brand: ({ colors: [a, b] }) => (
    <>
      <Blob color={`${a}40`} className="-top-[35%] -right-[12%] size-[62vw]" move={[-90, 60]} />
      <Blob color={`${b}38`} className="-bottom-[45%] -left-[14%] size-[50vw]" move={[90, -50]} duration={22} />
    </>
  ),
  // Rings spread out from behind the big number.
  rings: () => (
    <>
      <div className="absolute inset-0 bg-[linear-gradient(220deg,#4c1d9c,#5f33c4)]" />
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute top-[42%] left-[13%] -mt-[45vw] -ml-[45vw] size-[90vw] rounded-full border-2 border-gold"
          initial={{ scale: 0.15, opacity: 0 }}
          animate={{ scale: [0.15, 1], opacity: [0, 0.2, 0] }}
          transition={{ duration: 10, delay: i * 2.5, repeat: Infinity, ease: 'linear' }}
        />
      ))}
    </>
  ),
  // The "now" half of the slide opens in a warmer colour.
  split: () => (
    <motion.div
      className="absolute inset-y-0 right-0 left-[calc(50%-15px)] origin-right bg-[linear-gradient(135deg,#e9e0ff,#fbeed6)]"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
    />
  ),
  // Two circles meeting: a client and a developer in conversation.
  circles: () => (
    <>
      <motion.div className="absolute -bottom-[45%] left-[18%] size-[42vw] rounded-full bg-[#a88aff1f]"
        animate={{ x: [-90, 40, -90] }} transition={loop(14)} />
      <motion.div className="absolute -bottom-[45%] left-[44%] size-[42vw] rounded-full bg-[#f5b5361a]"
        animate={{ x: [90, -40, 90] }} transition={loop(14)} />
    </>
  ),
  sunrise: () => (
    <>
      <Blob color="#f5b53659" className="-right-[12%] -bottom-[60%] size-[70vw]" move={[-50, -90]} duration={15} />
      <Blob color="#e2708a2e" className="-top-[50%] right-[10%] size-[45vw]" />
    </>
  ),
  duo: () => (
    <>
      <Blob color="#6945d680" className="-bottom-[40%] -left-[15%] size-[60vw]" />
      <Blob color="#f5b53633" className="-right-[15%] -bottom-[40%] size-[60vw]" move={[-80, -60]} />
    </>
  ),
  // Three rising bands, one for each goal.
  steps: () => ['h-[9%] left-0', 'h-[16%] left-1/3', 'h-[23%] left-2/3'].map((box, i) => (
    <motion.div
      key={box}
      className={`absolute bottom-0 w-1/3 origin-bottom ${box} ${i === 2 ? 'bg-[linear-gradient(#f5b53647,transparent)]' : 'bg-[linear-gradient(#a88aff40,transparent)]'}`}
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 1.3, delay: 0.4 + i * 0.4, ease: EASE }}
    />
  )),
}

export default function Background({ scene, colors }) {
  const Scene = SCENES[scene]
  return <Scene colors={colors} />
}
