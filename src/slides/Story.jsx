import { motion, useReducedMotionConfig } from 'motion/react'
import { groups, profile, projects, stages } from '../data.js'
import { Arrow, Confetti, Draw, Eyebrow, Heading, Joy, Person, Rise, Words } from '../components.jsx'
import { CountUp, EASE } from '../motion.jsx'

// The climb is one curve, measured into evenly spaced points so the figure and its trail of light move together.
const CURVE = [
  [[0, 640], [260, 640], [300, 560], [520, 560]],
  [[520, 560], [740, 560], [800, 440], [960, 440]],
  [[960, 440], [1120, 440], [1110, 280], [1150, 236]],
]
const bezier = ([a, b, c, d], t) => [0, 1].map((k) =>
  (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * d[k])

function evenPoints(curve, count = 40) {
  const raw = curve.flatMap((part) => Array.from({ length: 60 }, (_, i) => bezier(part, i / 59)))
  const far = [0]
  for (let i = 1; i < raw.length; i++) far.push(far[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]))
  return Array.from({ length: count }, (_, i) => raw[far.findIndex((f) => f >= (far.at(-1) * i) / (count - 1) - 0.001)])
}
const line = (points) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')

const WAY_UP = evenPoints(CURVE.slice(0, 2))
const WHOLE_CLIMB = evenPoints(CURVE)

// Trail of light behind the figure, with the way ahead shown faintly.
function Trail({ points, delay, duration }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1280 720" className="absolute inset-0 fill-none">
      <path d={line(WHOLE_CLIMB)} className="stroke-line" strokeWidth="2" />
      {[[9, 0.16], [2.5, 1]].map(([width, opacity]) => (
        <motion.path key={width} d={line(points)} className="stroke-cyan" strokeWidth={width} opacity={opacity}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay, duration, ease: 'linear' }} />
      ))}
    </svg>
  )
}

// Letter by letter, each one coming into focus.
function Letters({ text, delay }) {
  let n = 0
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split('\n').map((word) => (
          <span key={word} className="block">
            {[...word].map((letter, i) => (
              <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 26, filter: 'blur(14px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: delay + n++ * 0.07, duration: 1.1, ease: EASE }}>
                {letter}
              </motion.span>
            ))}
          </span>
        ))}
      </span>
    </>
  )
}

// The opening scene: darkness, a spotlight, my name, my role, then the journey sets off.
const SCENE = { light: 0.3, name: 1.3, role: 3.1, heading: 3.9, walk: 4.3 }

export function Cover({ slide }) {
  const still = useReducedMotionConfig()
  const end = WAY_UP.at(-1)
  const walk = still
    ? { x: end[0] - 14, y: end[1] - 48 }
    : { x: WAY_UP.map(([x]) => x - 14), y: WAY_UP.map(([, y]) => y - 48) }
  return (
    <>
      <motion.div aria-hidden="true" className="absolute -inset-[3000px] bg-[#03060d]"
        initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: SCENE.role, duration: 3 }} />
      <motion.div aria-hidden="true" className="absolute -top-[300px] -left-[260px] h-[1040px] w-[1400px]"
        style={{ background: 'radial-gradient(closest-side, rgb(103 232 249 / 0.17), rgb(167 139 250 / 0.09) 55%, transparent)' }}
        initial={{ opacity: 0, x: 260, scale: 0.55 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: SCENE.light, duration: 3.6, ease: 'easeOut' }} />
      <Rise delay={SCENE.walk - 0.4} y={0} className="absolute inset-0"><Trail points={WAY_UP} delay={SCENE.walk} duration={4.5} /></Rise>
      <motion.div aria-hidden="true" className="absolute top-0 left-0 text-pearl"
        initial={still ? false : { x: walk.x[0], y: walk.y[0] }} animate={walk} transition={still ? { duration: 0 } : { delay: SCENE.walk, duration: 4.5, ease: 'linear' }}>
        <Rise delay={SCENE.walk - 0.4} y={0}>
          <Joy delay={SCENE.walk + 4.5}><Person happy className="h-[48px] w-[28px] [&_.leg]:[animation-delay:4.3s] [&_.leg]:[animation-iteration-count:14]" /></Joy>
        </Rise>
      </motion.div>
      <div className="absolute top-[64px] left-16">
        <Eyebrow delay={SCENE.name - 0.3} className="!text-[20px]">{slide.eyebrow}</Eyebrow>
        <h1 className="mt-3 text-[100px] leading-[1.04] font-semibold tracking-[-0.04em] text-pearl">
          <Letters text={`${profile.firstName}\n${profile.lastName}`} delay={SCENE.name} />
        </h1>
        <Rise delay={SCENE.role} duration={1.2} className="mt-5 text-[27px] font-medium text-lavender">{profile.role}</Rise>
        <h2 className="mt-9 text-[42px] leading-[1.15] font-semibold tracking-[-0.03em] text-pearl">
          <Words text={slide.heading} delay={SCENE.heading} step={0.16} duration={1.1} />
        </h2>
        <Rise delay={SCENE.heading + 0.9} className="mt-3 w-[620px] text-[19px] leading-[1.5] text-slate">{slide.text}</Rise>
      </div>
      <Rise delay={SCENE.heading + 1.4} className="absolute bottom-9 left-16 text-[15px] text-cyan">{slide.date}</Rise>
    </>
  )
}

export function Closing({ slide }) {
  return (
    <>
      <Trail points={WHOLE_CLIMB} delay={0.3} duration={2.4} />
      <Rise delay={1.9} className="absolute top-[133px] left-[1118px] text-pearl">
        <div className="absolute top-4 left-8"><Confetti delay={2.7} /></div>
        <Joy delay={2.7}><Person flag happy className="h-[104px] w-[62px]" /></Joy>
      </Rise>
      <div className="absolute top-[180px] left-16">
        <Eyebrow delay={0.3} className="!text-[20px]">{slide.eyebrow}</Eyebrow>
        <h1 className="mt-4 text-[84px] leading-[1.06] font-semibold tracking-[-0.035em] text-pearl">
          <Words text={slide.title} delay={0.6} step={0.18} duration={1.3} />
        </h1>
        <Rise delay={1.6} className="mt-7 text-[22px] text-slate">{slide.text}</Rise>
      </div>
      <Rise delay={2.1} className="absolute bottom-12 left-16 text-[16px] text-cyan">
        {profile.firstName} {profile.lastName}  /  {profile.title}
      </Rise>
    </>
  )
}

// Where I stand at each stop: 0 first, then one per stage. Each step is higher than the last.
const stops = Array.from({ length: stages.length + 1 }, (_, i) => ({ x: i ? 176 + (i - 1) * 217 : 84, y: 404 - i * 30 }))
const journeyPath = stops.reduce((d, { x, y }, i) => {
  if (i === 0) return `M${x} ${y}`
  const from = stops[i - 1]
  const middle = (from.x + x) / 2
  return `${d} C${middle} ${from.y} ${middle} ${y} ${x} ${y}`
}, '')
const WALK = { delay: 0.6, duration: 5, times: [0, 0.12, 0.34, 0.56, 0.78, 1], ease: 'linear' }
const reached = (i) => WALK.delay + WALK.duration * WALK.times[i]

export function Journey({ slide, openSlide }) {
  const still = useReducedMotionConfig()
  const top = stops[stops.length - 1]
  const walk = {
    x: stops.map((s) => s.x - 21),
    y: stops.map((s) => s.y - 96),
    scale: stops.map((_, i) => 0.5 + i * 0.14),
  }
  return (
    <>
      <Heading slide={slide} />
      <svg aria-hidden="true" viewBox="0 0 1280 720" className="absolute inset-0 fill-none stroke-[3]">
        <path d={journeyPath} className="stroke-line" />
        <motion.path d={journeyPath} className="stroke-cyan" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: WALK.delay, duration: WALK.duration, ease: 'linear' }} />
      </svg>
      {/* I start small at 0 and grow with every stage I reach. */}
      <motion.div aria-hidden="true" className="absolute top-0 left-0 z-10 origin-bottom text-pearl"
        initial={still ? false : { x: walk.x[0], y: walk.y[0], scale: walk.scale[0] }}
        animate={still ? { x: top.x - 21, y: top.y - 96, scale: 1.2 } : walk} transition={still ? { duration: 0 } : WALK}>
        {!still && <div className="absolute top-2 left-5"><Confetti delay={reached(5)} /></div>}
        <Joy delay={reached(5)}>
          <Person flag happy className="h-[70px] w-[42px] [&_.leg]:[animation-iteration-count:16]" />
        </Joy>
      </motion.div>
      {/* Every stage reached adds a skill. */}
      {!still && stages.map((stage, i) => (
        <motion.span key={stage.id} aria-hidden="true" className="absolute z-10 rounded-full bg-cyan px-3 py-1 text-[15px] font-semibold whitespace-nowrap text-night"
          style={{ left: stops[i + 1].x + 30, top: stops[i + 1].y - 58 }}
          initial={{ opacity: 0, y: 18, scale: 0.7 }} animate={{ opacity: [0, 1, 1, 0], y: [18, 0, -8, -26], scale: [0.7, 1.08, 1, 1] }}
          transition={{ delay: reached(i + 1), duration: 1.5, times: [0, 0.2, 0.75, 1] }}>
          {slide.gain}
        </motion.span>
      ))}
      <div className="absolute text-center" style={{ left: stops[0].x - 40, top: stops[0].y - 21, width: 80 }}>
        <span className="mx-auto grid size-[42px] place-items-center rounded-full border-2 border-cyan bg-deep text-[20px] font-semibold text-cyan">{slide.start[0]}</span>
        <Rise delay={0.4} className="mt-3 text-[15px] leading-[1.3] text-slate">{slide.start[1]}</Rise>
      </div>
      {stages.map((stage, i) => {
        const at = still ? 0 : reached(i + 1)
        const latest = i === stages.length - 1
        const { x, y } = stops[i + 1]
        return (
          <button key={stage.id} type="button" onClick={() => openSlide(stage.opens)}
            className="group absolute w-[190px] cursor-pointer text-left" style={{ left: x - 24, top: y - 24 }}>
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: at, duration: 0.5, ease: EASE }}
              className={`grid size-[48px] place-items-center rounded-full ${latest ? 'bg-cyan text-night' : 'bg-lavender text-night'}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[24px] fill-none stroke-current stroke-[1.7]" strokeLinecap="round" strokeLinejoin="round">
                <motion.path d={stage.icon} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: at + 0.1, duration: 0.7, ease: EASE }} />
              </svg>
            </motion.span>
            <Rise delay={at + 0.05} className="mt-3 text-[23px] leading-[1.2] font-semibold tracking-[-0.02em] text-pearl group-hover:text-cyan">{stage.name}</Rise>
            <Rise delay={at + 0.1} className="mt-1 text-[14.5px] font-medium text-cyan">{stage.period}</Rise>
            <Rise delay={at + 0.15} className="mt-2.5 text-[16px] leading-[1.42] text-slate">{stage.text}</Rise>
          </button>
        )
      })}
      <Rise delay={still ? 0 : reached(5) + 0.4} className="absolute right-16 bottom-[70px] flex items-center gap-4 text-[19px] text-pearl">
        <span aria-hidden="true" className="h-0.5 w-8 bg-lavender" />
        <span className="font-semibold">{slide.next[0]}</span>
        <span className="text-slate">{slide.next[1]}</span>
      </Rise>
    </>
  )
}

export function Testing({ slide }) {
  return (
    <>
      <Heading slide={slide} />
      <p className="absolute top-[206px] left-16 text-[38px] leading-[1.2] font-semibold tracking-[-0.02em] text-pearl">
        <Words text={slide.lead} delay={0.5} step={0.09} />
      </p>
      <Rise delay={0.9} className="absolute top-[322px] left-16 w-[470px] text-[21px] leading-[1.5] text-slate">{slide.text}</Rise>
      <div className="absolute top-[520px] left-16 flex items-center gap-5 text-[25px] font-semibold text-pearl">
        <Rise delay={1.4} className="!font-normal text-slate">{slide.from}</Rise>
        <Draw delay={1.7} className="h-0.5 w-16 bg-cyan" />
        <Rise delay={2.1}>{slide.to}</Rise>
      </div>
      {slide.points.map(([title, text], i) => (
        <div key={title} className="absolute left-[672px] w-[544px]" style={{ top: 206 + i * 134 }}>
          <Draw delay={1 + i * 0.25} className="h-px bg-line" />
          <Rise delay={1.1 + i * 0.25} className="mt-5 text-[25px] font-semibold tracking-[-0.02em] text-pearl">{title}</Rise>
          <Rise delay={1.18 + i * 0.25} className="mt-1.5 text-[18px] leading-[1.45] text-slate">{text}</Rise>
        </div>
      ))}
    </>
  )
}

// Lists side by side: the tech stack and the self-assessment.
export function Columns({ slide }) {
  const wide = slide.columns.length === 2
  return (
    <>
      <Heading slide={slide} />
      <div className="absolute inset-x-16 top-[224px] grid gap-14" style={{ gridTemplateColumns: `repeat(${slide.columns.length}, 1fr)` }}>
        {slide.columns.map(({ name, items }, c) => {
          const at = 0.45 + c * 0.25
          return (
            <div key={name}>
              <Draw delay={at} className={`h-0.5 ${c === slide.columns.length - 1 ? 'bg-cyan' : 'bg-lavender'}`} />
              <Rise delay={at + 0.1} className={`mt-5 font-semibold tracking-[-0.02em] ${wide ? 'text-[24px]' : 'text-[30px]'} text-pearl`}>{name}</Rise>
              <ul className={wide ? 'mt-3' : 'mt-4'}>
                {items.map((item, i) => (
                  <li key={item} className={`${wide ? 'py-[15px] text-[21px]' : 'py-3 text-[23px]'} text-slate`}>
                    <Rise delay={at + 0.22 + i * 0.09}>{item}</Rise>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </>
  )
}

export function Portfolio({ slide, openSlide }) {
  let n = 0
  return (
    <>
      <Heading slide={slide} />
      <div className="absolute inset-x-16 top-[226px] grid grid-cols-[2fr_1fr_1fr] gap-10">
        {groups.map(({ id, name }, g) => (
          <div key={id}>
            <Draw delay={0.45 + g * 0.15} className={`h-0.5 ${g === 1 ? 'bg-cyan' : 'bg-lavender'}`} />
            <Rise delay={0.55 + g * 0.15} className="mt-4 text-[15px] font-semibold text-cyan">{name}</Rise>
            <div className={`mt-3 grid ${g === 0 ? 'grid-flow-col grid-rows-6' : ''}`}>
              {projects.filter((p) => p.group === id).map((p) => (
                <Rise key={p.id} delay={0.65 + n++ * 0.04} y={10}>
                  <button type="button" onClick={() => openSlide(p.id)}
                    className="h-[54px] cursor-pointer text-left text-[20px] font-medium tracking-[-0.01em] text-pearl transition-colors duration-200 hover:text-cyan">
                    {p.name}
                  </button>
                </Rise>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export function Milestone({ slide }) {
  return (
    <>
      <Eyebrow className="absolute top-12 left-16">{slide.section}</Eyebrow>
      <motion.div className="absolute top-[108px] left-14 text-[250px] leading-[1.1] font-semibold tracking-[-0.06em] text-cyan"
        initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 1.4, ease: EASE }}>
        <CountUp to={slide.count} delay={0.3} />
      </motion.div>
      <h1 className="absolute top-[176px] left-[480px] text-[50px] font-semibold tracking-[-0.03em] text-pearl">
        <Words text={slide.title} delay={0.7} step={0.08} />
      </h1>
      <Rise delay={1.1} className="absolute top-[258px] left-[482px] w-[640px] text-[22px] leading-[1.5] text-slate">{slide.text}</Rise>
      <div className="absolute inset-x-16 top-[450px] grid grid-cols-3 gap-10">
        {slide.counters.map(([value, label], i) => (
          <div key={label}>
            <Draw delay={1.4 + i * 0.15} className="h-px bg-line" />
            <Rise delay={1.5 + i * 0.15} className="mt-5 text-[46px] leading-[1.1] font-semibold tracking-[-0.03em] text-pearl tabular-nums">
              <CountUp to={value} delay={1.6 + i * 0.15} duration={1} />
            </Rise>
            <Rise delay={1.6 + i * 0.15} className="mt-2 text-[17px] leading-[1.45] text-slate">{label}</Rise>
          </div>
        ))}
      </div>
    </>
  )
}

export function Compare({ slide }) {
  return (
    <>
      <Heading slide={slide} />
      <Rise delay={0.4} className="absolute top-[206px] left-16 text-[16px] font-medium text-slate">Then</Rise>
      <Rise delay={0.4} className="absolute top-[206px] left-[652px] text-[16px] font-medium text-cyan">Now</Rise>
      {slide.rows.map(([then, now], i) => {
        const at = 0.5 + i * 0.35
        return (
          <div key={then} className="absolute inset-x-16 h-[92px]" style={{ top: 246 + i * 92 }}>
            <Draw delay={at} className="h-px bg-line" />
            <Rise delay={at + 0.1} className="absolute top-[29px] left-0 text-[23px] text-slate">{then}</Rise>
            <Rise delay={at + 0.25} y={0} x={-24} className="absolute top-[33px] left-[508px] text-cyan"><Arrow className="size-7" /></Rise>
            <Rise delay={at + 0.35} className="absolute top-[27px] left-[588px] text-[26px] font-semibold tracking-[-0.02em] text-pearl">{now}</Rise>
          </div>
        )
      })}
    </>
  )
}

// Numbered steps side by side: working with clients, and the goals.
export function Steps({ slide }) {
  const last = slide.steps.length - 1
  return (
    <>
      <Heading slide={slide} />
      <div className="absolute inset-x-16 top-[240px] grid gap-10" style={{ gridTemplateColumns: `repeat(${last + 1}, 1fr)` }}>
        {slide.steps.map(([label, name, text], i) => {
          const at = 0.45 + i * 0.25
          return (
            <div key={name}>
              <Draw delay={at} className={`h-0.5 ${i === last ? 'bg-cyan' : 'bg-lavender'}`} />
              <Rise delay={at + 0.1} className={`mt-6 text-[18px] font-medium text-cyan`}>{label}</Rise>
              <h2 className={`mt-7 text-[29px] leading-[1.2] font-semibold tracking-[-0.02em] text-pearl ${last < 3 ? 'h-[70px]' : ''}`}>
                <Words text={name} delay={at + 0.18} />
              </h2>
              <Rise delay={at + 0.35} className={`mt-4 text-[20px] leading-[1.5] text-slate`}>{text}</Rise>
            </div>
          )
        })}
      </div>
    </>
  )
}

export function Lessons({ slide }) {
  return (
    <>
      <Heading slide={slide} />
      {slide.lessons.map((text, i) => (
        <div key={text} className="absolute inset-x-16 h-[142px]" style={{ top: 204 + i * 146 }}>
          <Draw delay={0.45 + i * 0.5} className={`h-px ${i === slide.lessons.length - 1 ? 'bg-cyan' : 'bg-line'}`} />
          <Rise delay={0.5 + i * 0.5} className="absolute top-9 left-0 text-[18px] font-medium text-cyan">{i + 1}</Rise>
          <p className="absolute top-7 left-[88px] w-[900px] text-[33px] leading-[1.25] font-semibold tracking-[-0.02em] text-balance text-pearl">
            <Words text={text} delay={0.55 + i * 0.5} step={0.04} />
          </p>
        </div>
      ))}
    </>
  )
}

export function Thanks({ slide }) {
  return (
    <>
      <Heading slide={slide} />
      <div className="absolute inset-x-16 top-[206px] grid grid-cols-3 gap-10">
        {slide.people.map((name, i) => (
          <div key={name}>
            <Draw delay={0.5 + i * 0.25} className="h-0.5 bg-cyan" />
            <p className="mt-6 text-[42px] leading-[1.15] font-semibold tracking-[-0.03em] text-pearl">
              <Words text={name} delay={0.6 + i * 0.25} duration={1} />
            </p>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-16 top-[350px] grid grid-cols-3 gap-10">
        {slide.thanks.map(([name, text], i) => (
          <Rise key={name} delay={1.5 + i * 0.25} className={i ? 'col-span-2' : ''}>
            <div className="text-[24px] font-semibold tracking-[-0.02em] text-pearl">{name}</div>
            <div className="mt-2 text-[20px] leading-[1.45] text-slate">{text}</div>
          </Rise>
        ))}
      </div>
      <Draw delay={2.1} duration={1.2} className="absolute inset-x-16 top-[492px] h-px bg-line" />
      <Rise delay={2.3} className="absolute top-[524px] left-16 w-[980px] text-[32px] leading-[1.3] font-semibold tracking-[-0.02em] text-cyan">
        {slide.together}
      </Rise>
    </>
  )
}
