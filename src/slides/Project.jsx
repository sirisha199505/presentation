import { motion } from 'motion/react'
import { projectById } from '../data.js'
import { Arrow, Browser, Draw, Eyebrow, Fact, Rise, Status, Words } from '../components.jsx'
import { EASE } from '../motion.jsx'

const Title = ({ children, className = 'text-[42px] text-pearl' }) => (
  <h1 className={`leading-[1.08] font-semibold tracking-[-0.03em] ${className}`}>
    <Words text={children} delay={0.1} />
  </h1>
)

const Label = ({ children }) => <div className="text-[13px] font-semibold text-cyan">{children}</div>

// What I did: the part the audience should remember, so it leads and is the largest.
function Contribution({ children, delay }) {
  return (
    <Rise delay={delay} x={-20} y={0} className="flex items-center gap-3.5">
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-cyan text-night">
        <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
        </svg>
      </span>
      <div>
        <Label>My contribution</Label>
        <div className="text-[18px] leading-[1.3] font-semibold tracking-[-0.01em] text-pearl">{children}</div>
      </div>
    </Rise>
  )
}

// Each feature is ticked off in turn.
function Features({ project: p, delay }) {
  return (
    <div>
      <Rise delay={delay} y={8}><Label>{p.heading ?? 'Key features'}</Label></Rise>
      <ul className="mt-1.5 grid gap-1">
        {p.features.map((feature, i) => {
          const at = delay + 0.15 + i * 0.18
          return (
            <li key={feature}>
              <Rise delay={at} x={-14} y={0} className="flex items-center gap-2.5 text-[16.5px] leading-[1.4] font-medium text-pearl">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 fill-none stroke-cyan stroke-2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="10" cy="10" r="9" className="fill-cyan/15 stroke-none" />
                  <motion.path d="M6 10.4l2.8 2.8L14.2 7.4" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: at + 0.2, duration: 0.45 }} />
                </svg>
                {feature}
              </Rise>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// One chip for each technology.
function Stack({ children, delay }) {
  return (
    <div>
      <Rise delay={delay} y={8}><Label>Technology stack</Label></Rise>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {children.split(', ').map((name, i) => (
          <motion.li key={name} className="rounded-md border border-line bg-deep px-2.5 py-[3px] text-[14px] font-medium text-pearl"
            initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: delay + 0.1 + i * 0.09, duration: 0.5, ease: EASE }}>
            {name}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function Learnt({ children, delay }) {
  return (
    <Rise delay={delay} className="flex gap-3 rounded-xl border border-lavender/35 bg-note px-4 py-3">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 size-6 shrink-0 fill-none stroke-lavender stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" />
      </svg>
      <div>
        <div className="text-[13px] font-semibold text-lavender">What I learnt</div>
        <div className="mt-0.5 text-[16.5px] leading-[1.35] font-medium text-pearl">{children}</div>
      </div>
    </Rise>
  )
}

export function Project({ slide }) {
  const { project: p } = slide
  if (p.screens.length > 1) return <TwoScreens slide={slide} />
  return (
    <>
      <Eyebrow className="absolute top-10 left-16">{slide.section}</Eyebrow>
      <div className="absolute top-[78px] left-16 flex h-[574px] w-[400px] flex-col justify-center gap-[13px]">
        <Title>{p.name}</Title>
        <div><Status status={p.status} delay={0.3} /></div>
        <Rise delay={0.4} className="text-[17px] leading-[1.45] text-slate">{p.text}</Rise>
        <Contribution delay={0.6}>{p.status.contribution}</Contribution>
        <Features project={p} delay={0.85} />
        {p.stack && <Stack delay={1.5}>{p.stack}</Stack>}
        <Learnt delay={2}>{p.learnt}</Learnt>
      </div>
      <div className="absolute top-[78px] right-16 flex h-[574px] w-[728px] items-center">
        <Browser screen={p.screens[0]} name={p.name} className="w-full" />
      </div>
    </>
  )
}

function TwoScreens({ slide }) {
  const { project: p } = slide
  return (
    <>
      <Eyebrow className="absolute top-10 left-16">{slide.section}</Eyebrow>
      <div className="absolute inset-x-16 top-[70px] flex items-center gap-5">
        <Title>{p.name}</Title>
        <Status status={p.status} delay={0.3} />
      </div>
      <Rise delay={0.4} className="absolute top-[126px] left-16 text-[19px] text-slate">{p.text}</Rise>
      <div className="absolute inset-x-16 top-[178px] flex justify-between">
        {p.screens.map((screen, i) => (
          <Browser key={screen.label} screen={screen} name={p.name} delay={0.3 + i * 0.25} className="w-[528px]" />
        ))}
      </div>
      <div className="absolute inset-x-16 top-[598px] grid grid-cols-[1fr_1.45fr_1.45fr] gap-8 [&_div]:!leading-[1.3]">
        <Fact label="My contribution" delay={0.9}>{p.status.contribution}</Fact>
        <Fact label="Key features" delay={1}>{p.features.join(', ')}</Fact>
        <Fact accent label="What I learnt" delay={1.1}>{p.learnt}</Fact>
      </div>
    </>
  )
}

export function FirstProject({ slide, openSlide }) {
  const { project: p } = slide
  return (
    <>
      <Eyebrow className="absolute top-10 left-16">{slide.section}</Eyebrow>
      <div className="absolute top-[78px] left-16 flex h-[574px] w-[400px] flex-col justify-center gap-5">
        <Title className="text-[50px] text-pearl">{p.name}</Title>
        <div><Status status={p.status} delay={0.3} /></div>
        <Rise delay={0.4} className="text-[21px] leading-[1.4] font-medium text-pearl">{p.text}</Rise>
        <Features project={p} delay={0.55} />
        <Stack delay={1.2}>{p.stack}</Stack>
        <Learnt delay={1.7}>{p.learnt}</Learnt>
      </div>
      <Rise delay={0.3} y={28} className="absolute top-[100px] right-16 h-[530px] w-[728px] rounded-xl border border-line bg-deep/85 px-14 pt-14">
        <Eyebrow delay={0.7}>The turning point</Eyebrow>
        <p className="mt-6 text-[50px] leading-[1.12] font-semibold tracking-[-0.03em] text-pearl">
          <Words text={p.turningPoint} delay={0.8} step={0.08} />
        </p>
        <Rise delay={1.5} className="mt-7 text-[22px] text-slate">{p.turningText}</Rise>
        <Draw delay={1.8} duration={1.2} className="mt-14 h-px bg-line" />
        <div className="mt-8 flex items-center gap-5 text-[23px] font-medium text-pearl">
          {p.next.map((id, i) => (
            <div key={id} className="flex items-center gap-5">
              {i > 0 && <Rise delay={1.9 + i * 0.3} y={0} x={-16} className="text-cyan"><Arrow /></Rise>}
              <Rise delay={2 + i * 0.3}>
                <button type="button" onClick={() => openSlide(id)} className="cursor-pointer hover:text-cyan">{projectById[id].name}</button>
              </Rise>
            </div>
          ))}
        </div>
      </Rise>
    </>
  )
}

// Srinishtha Demo: my own idea, so it gets its own stage.
export function Initiative({ slide }) {
  const { project: p } = slide
  return (
    <>
      <Eyebrow className="absolute top-10 left-16">{slide.section}</Eyebrow>
      <div className="absolute top-[78px] left-16 flex h-[400px] w-[420px] flex-col justify-center gap-6">
        <div><Status status={p.status} delay={0.2} /></div>
        <Title className="text-[54px] text-pearl">{p.name}</Title>
        <Rise delay={0.6} className="text-[23px] leading-[1.45] text-pearl">{p.text}</Rise>
        <Rise delay={0.9} className="text-[17px] leading-[1.5] text-slate">
          <span className="font-semibold text-cyan">What I learnt  </span>{p.learnt}
        </Rise>
      </div>
      <div className="absolute top-[78px] right-16 flex h-[400px] w-[680px] items-center">
        <Browser screen={p.screens[0]} name={p.name} delay={0.5} className="w-full" />
      </div>
      <div className="absolute inset-x-16 top-[520px] grid grid-cols-4 gap-8">
        {p.strengths.map(([name, text], i) => (
          <div key={name}>
            <Draw delay={1.3 + i * 0.2} className="h-0.5 bg-cyan" />
            <Rise delay={1.4 + i * 0.2} className="mt-4 text-[20px] font-semibold tracking-[-0.01em] text-pearl">{name}</Rise>
            <Rise delay={1.48 + i * 0.2} className="mt-1 text-[16px] leading-[1.4] text-slate">{text}</Rise>
          </div>
        ))}
      </div>
    </>
  )
}
