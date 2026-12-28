import { motion } from 'motion/react'
import { CountUp, Draw, EASE, Heading, Pop, Rise, Words } from '../motion.jsx'

export function Cover() {
  return (
    <>
      <Draw delay={0.2} className="absolute top-[52px] left-14 h-[5px] w-16 bg-amber" />
      <Rise delay={0.35} className="absolute top-[76px] left-14 text-[18.7px] font-bold text-[#cdbefc]">HELLO, I’M</Rise>
      <h1 className="absolute top-[148px] left-14 text-[83px] leading-[1.15] font-bold text-white">
        <Words text={'Sirisha\nLakhanapuram'} delay={0.5} step={0.16} duration={1.1} />
      </h1>
      <Rise delay={1.1} className="absolute top-[375px] left-[60px] text-[33px] text-[#dfd7f3]">
        Full Stack Developer and UI/UX enthusiast
      </Rise>
      <Rise delay={1.3} className="absolute top-[445px] left-[60px] w-[880px] text-[28px] leading-[1.25] text-[#d2c9e4]">
        My journey from testing to thoughtful design, the products I build, and what I’ve learned from clients.
      </Rise>
      <Rise delay={1.6} className="absolute top-[651px] left-[60px] text-[17.3px] font-bold text-[#f4d98b]">
        Self-assessment  /  2026
      </Rise>
    </>
  )
}

const TESTING = [
  ['Test with care', 'I learned to spot bugs, edge cases and usability issues.'],
  ['Build with a QA mindset', 'I think about how users experience each feature as I develop it.'],
  ['Own the quality', 'I test the applications I build before client handover.'],
]

export function Testing() {
  return (
    <>
      <Heading dark section="WHERE IT STARTED" title="Kalaguragumpa built my confidence in testing" />
      <p className="absolute top-[198px] left-14 text-[49px] leading-[1.18] font-bold text-white">
        <Words text={'My journey started\nwith Kalaguragumpa.'} delay={0.5} step={0.1} />
      </p>
      <Rise delay={1} className="absolute top-[370px] left-14 w-[540px] text-[28px] leading-[1.3] text-[#dbd5e8]">
        Testing Kalaguragumpa made me more confident and effective. Today, I develop and test my own applications.
      </Rise>
      {TESTING.map(([title, text], i) => (
        <div key={title} className="absolute left-[650px] flex gap-6" style={{ top: 197 + i * 131 }}>
          <Draw vertical delay={1.1 + i * 0.3} className={`mt-1 h-[95px] w-1 shrink-0 ${i === 2 ? 'bg-amber' : 'bg-lilac'}`} />
          <div>
            <Rise delay={1.2 + i * 0.3} y={0} x={30} className="text-[29.3px] font-bold text-white">{title}</Rise>
            <Rise delay={1.3 + i * 0.3} y={0} x={30} className="mt-1 w-[500px] text-[22.7px] leading-[1.25] text-[#c5bed7]">{text}</Rise>
          </div>
        </div>
      ))}
    </>
  )
}

const STACK = [
  ['Frontend', ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'HTML5 / CSS3']],
  ['Backend', ['Ruby (Roda)', 'REST APIs']],
  ['Data & tools', ['PostgreSQL', 'Git', 'Vite']],
]

export function Stack() {
  return (
    <>
      <Heading section="WHAT I BUILD WITH" title="From testing to the full stack"
        subtitle="Today I handle projects from UI design through deployment" />
      {STACK.map(([name, items], c) => (
        <div key={name} className="absolute top-[235px] w-[362px]" style={{ left: 56 + c * 395 }}>
          <Draw delay={0.5 + c * 0.25} className={`h-[5px] ${c === 2 ? 'bg-amber' : 'bg-violet'}`} />
          <Rise delay={0.6 + c * 0.25} className="mt-4 text-[32px] font-bold text-ink">{name}</Rise>
          <ul className="mt-5">
            {items.map((t, i) => (
              <li key={t} className="overflow-hidden py-2.5 text-[26.7px] text-muted">
                <Rise delay={0.75 + c * 0.25 + i * 0.12} y={44}>{t}</Rise>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )
}

const GROUPS = [
  { title: 'DEVELOPED / SUPPORT', line: 'bg-leaf', text: 'text-leaf', box: 'left-14 w-[528px]', cols: 'grid-flow-col grid-rows-6',
    names: ['CraveBetter', 'SohamQuiz', 'Daikin Inventory', 'Soham Main', 'Tenju Tofu', 'Comfort Cool Systems', 'Himalayan Furniture Mart', 'PlotOwl', 'Srinishtha', 'Sri Rama Navami', 'Subasri Bio'] },
  { title: 'BUILDS / INITIATIVE', line: 'bg-amber', text: 'text-[#8f5209]', box: 'left-[636px] w-[278px]', cols: '',
    names: ['Srinishtha Demo', 'THIS: Thoda Hatke', 'Arashanapalli Traders'] },
  { title: 'TEMPLATE / DEMOS', line: 'bg-violet', text: 'text-violet', box: 'left-[951px] w-[278px]', cols: '',
    names: ['RotiCraft', 'Vaachaka Lekhini', 'PanditSeva'] },
]

export function Portfolio({ openSlide }) {
  let n = 0
  return (
    <>
      <Heading section="PRODUCTS I BUILD AND SUPPORT" title="My project portfolio"
        subtitle="Development, support, my own initiative, templates and demo applications" />
      {GROUPS.map((g, c) => (
        <div key={g.title} className={`absolute top-[218px] ${g.box}`}>
          <Draw delay={0.5 + c * 0.2} className={`h-[3px] ${g.line}`} />
          <Rise delay={0.6 + c * 0.2} className={`mt-3 text-[16px] font-bold ${g.text}`}>{g.title}</Rise>
          <div className={`mt-6 grid ${g.cols}`}>
            {g.names.map((name) => (
              <Rise key={name} delay={0.75 + n++ * 0.05} y={16}>
                <button type="button" onClick={() => openSlide(name)}
                  className="h-[53px] cursor-pointer text-left text-[20.7px] font-bold text-ink transition-[color,translate] duration-200 hover:translate-x-1.5 hover:text-violet">
                  {name}
                </button>
              </Rise>
            ))}
          </div>
        </div>
      ))}
    </>
  )
}

export function Milestone() {
  return (
    <>
      <Rise y={0} x={-16} className="absolute top-[59px] left-14 text-[18.7px] font-bold text-[#f8d476]">2026 MILESTONE</Rise>
      <motion.div
        className="absolute top-[185px] left-[52px] text-[197px] leading-[1.15] font-bold text-gold tabular-nums"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 1.3, ease: EASE }}
      >
        <CountUp to={11} delay={0.3} />
      </motion.div>
      <h1 className="absolute top-[230px] left-[490px] text-[51px] font-bold text-white">
        <Words text="Products I actively support" delay={0.9} step={0.1} />
      </h1>
      <Rise delay={1.4} className="absolute top-[340px] left-[492px] w-[650px] text-[30.7px] leading-[1.25] text-[#eee5ff]">
        Stores, portals and platforms kept running and improving, while new products are still being built.
      </Rise>
      <Rise delay={1.8} className="absolute top-[503px] left-[492px] text-[22.7px] font-bold text-gold">
        In progress: Thoda Hatke and Arashanapalli Traders
      </Rise>
    </>
  )
}

const SHIFTS = [
  ['Does it work?', 'Does it feel easy and clear?'],
  ['Build what’s on the screen', 'Ask why the user needs it'],
  ['One screen size', 'Responsive on every device'],
  ['Static pages', 'Smooth motion and clear feedback'],
]

export function ThenNow() {
  return (
    <>
      <Heading section="HOW MY UI/UX GREW" title="From “Does it work?” to “Does it feel easy?”" />
      <Rise delay={0.4} className="absolute top-[212px] left-14 text-[18.7px] font-bold text-violet">THEN</Rise>
      <Rise delay={0.4} className="absolute top-[212px] left-[665px] text-[18.7px] font-bold text-violet">NOW</Rise>
      {SHIFTS.map(([then, now], i) => {
        const at = 0.55 + i * 0.45
        return (
          <div key={then} className="absolute inset-x-14 h-[84px]" style={{ top: 255 + i * 84 }}>
            <Draw delay={at} className="h-px bg-[#dcd7e7]" />
            <Rise delay={at + 0.1} y={12} className="absolute top-[26px] left-0 text-[26.7px] text-muted">{then}</Rise>
            <Rise delay={at + 0.3} y={0} x={-90} className="absolute top-[22px] left-[540px] text-[32px] leading-none font-bold text-violet">→</Rise>
            <Rise delay={at + 0.45} y={0} x={-30} className="absolute top-[25px] left-[609px] text-[28px] font-bold text-ink">{now}</Rise>
          </div>
        )
      })}
    </>
  )
}

const STEPS = [
  ['Listen', 'Hear the client’s goals, audience and concerns.'],
  ['Understand', 'Ask why and learn how customers actually use the product.'],
  ['Show early', 'Share designs and prototypes before code is set.'],
  ['Refine together', 'Turn feedback into changes and check back.'],
]

export function Clients() {
  return (
    <>
      <Heading dark section="MEETING CLIENTS" title="Every project starts with a conversation" />
      {STEPS.map(([name, text], i) => {
        const at = 0.5 + i * 0.4
        return (
          <div key={name} className="absolute top-[222px] w-[270px]" style={{ left: 56 + i * 300 }}>
            <Draw delay={at} duration={0.6} className={`h-1 w-[260px] ${i === 3 ? 'bg-amber' : 'bg-lilac'}`} />
            <div className="mt-5 text-[61px] leading-[1.15] font-bold text-amber"><Words text={`0${i + 1}`} delay={at + 0.1} /></div>
            <Rise delay={at + 0.2} className="mt-6 text-[30.7px] font-bold text-white">{name}</Rise>
            <Rise delay={at + 0.3} className="mt-3 w-[262px] text-[24px] leading-[1.3] text-[#d6cfe4]">{text}</Rise>
          </div>
        )
      })}
    </>
  )
}

const LESSONS = [
  'Clients know their customers better than any specification does.',
  'Showing a quick prototype often resolves a long discussion.',
  'Clear, regular updates build trust throughout development.',
]

export function Lessons() {
  return (
    <>
      <Heading section="WHAT CLIENTS TAUGHT ME" title="Lessons from the meeting room" />
      {LESSONS.map((text, i) => (
        <div key={text} className="absolute left-[57px] flex h-[88px] items-center gap-[29px]" style={{ top: 209 + i * 136 }}>
          <Draw vertical delay={0.5 + i * 0.6} duration={0.6} className={`h-full w-1.5 shrink-0 ${i === 2 ? 'bg-amber' : 'bg-violet'}`} />
          <p className="w-[1070px] text-[37px] text-balance leading-[1.18] font-bold text-ink"><Words text={text} delay={0.6 + i * 0.6} /></p>
        </div>
      ))}
    </>
  )
}

const ASSESSMENT = [
  { title: 'STRENGTHS', bar: 'bg-lilac', text: 'text-lilac',
    points: ['Testing and developing my own applications', 'Clean, responsive UIs in React and Tailwind', 'End-to-end delivery from design to deployment', 'Ongoing support for live products'] },
  { title: 'WHERE I’M GROWING', bar: 'bg-amber', text: 'text-amber',
    points: ['Leading client meetings with more confidence', 'Backend architecture and performance', 'Estimating and planning larger projects', 'Automated tests for my own code', 'Mobile apps with React Native and Flutter'] },
]

export function Assessment() {
  return (
    <>
      <Heading dark section="SELF-ASSESSMENT" title="Where I stand today" />
      {ASSESSMENT.map((g, c) => {
        const at = 0.45 + c * 0.8
        return (
          <div key={g.title} className="absolute top-[207px] w-[558px]" style={{ left: 56 + c * 600 }}>
            <Draw delay={at} className={`h-1 ${g.bar}`} />
            <Rise delay={at + 0.1} className={`mt-[18px] text-[22.7px] font-bold ${g.text}`}>{g.title}</Rise>
            <ul className="mt-3">
              {g.points.map((t, i) => (
                <li key={t} className="flex h-[75px] items-center gap-4 text-[25.3px] leading-[1.2] text-white">
                  <Pop delay={at + 0.25 + i * 0.14} className={`size-2 shrink-0 rounded-full ${g.bar}`} />
                  <Rise delay={at + 0.25 + i * 0.14} y={0} x={-20}>{t}</Rise>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </>
  )
}

const GOALS = [
  ['Launch Thoda Hatke and Arashanapalli', 'Take both platforms live and provide ongoing support.'],
  ['Bring users in earlier', 'Hold short client and user sessions before each new feature is designed.'],
  ['Grow on the backend', 'Build stronger APIs and improve database design and performance.'],
]

export function Goals() {
  return (
    <>
      <Heading section="WHAT’S NEXT" title="My goals for the coming year" />
      {GOALS.map(([name, text], i) => {
        const at = 0.5 + i * 0.4
        return (
          <div key={name} className="absolute top-[225px] w-[360px]" style={{ left: 56 + i * 395 }}>
            <Draw delay={at} className={`h-[5px] ${i === 2 ? 'bg-amber' : 'bg-violet'}`} />
            <Rise delay={at + 0.1} className="mt-5 text-[21.3px] font-bold text-violet">Goal {i + 1}</Rise>
            <h2 className="mt-7 h-[105px] text-[33.3px] leading-[1.18] font-bold text-ink"><Words text={name} delay={at + 0.2} /></h2>
            <Rise delay={at + 0.45} className="mt-4 w-[348px] text-[25.3px] leading-[1.28] text-muted">{text}</Rise>
          </div>
        )
      })}
    </>
  )
}

export function Closing() {
  return (
    <>
      <Draw delay={0.2} className="absolute top-[52px] left-14 h-[5px] w-16 bg-amber" />
      <Rise delay={0.35} className="absolute top-[76px] left-14 text-[18.7px] font-bold text-[#cdbefc]">THANK YOU</Rise>
      <h1 className="absolute top-[183px] left-14 text-[77px] leading-[1.15] font-bold text-white">
        <Words text={'Thoughts and\nfeedback welcome'} delay={0.5} step={0.14} duration={1.1} />
      </h1>
      <Rise delay={1.2} className="absolute top-[411px] left-[60px] text-[32px] text-[#dfd7f3]">
        From testing to thoughtful design, and I’m still learning every day
      </Rise>
      <Rise delay={1.5} className="absolute top-[650px] left-[60px] text-[18.7px] font-bold text-[#f4d98b]">
        Sirisha Lakhanapuram  /  Full Stack Developer
      </Rise>
    </>
  )
}
