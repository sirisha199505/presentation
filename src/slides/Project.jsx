import { motion } from 'motion/react'
import { Draw, EASE, Pop, Rise, Words } from '../motion.jsx'

const TONES = {
  green: 'bg-[#e2f3e9] text-leaf',
  amber: 'bg-[#fcebd5] text-[#8f5209]',
  violet: 'bg-[#eee6fc] text-[#633bbb]',
}

const bare = (url) => url.replace('https://', '')

function Status({ status, delay }) {
  return (
    <Rise delay={delay} y={0} x={-16} className={`inline-block rounded-lg px-4 py-1.5 text-[14.7px] font-bold ${TONES[status.tone]}`}>
      {status.label}
    </Rise>
  )
}

function Browser({ image, label, url, name, delay, className }) {
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 1600 }}
      initial={{ opacity: 0, y: 70, rotateX: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      transition={{ delay, duration: 1, ease: EASE }}
    >
      <div className="overflow-hidden rounded-lg border border-[#d5cfe1] bg-white shadow-[8px_8px_0_#211a361f]">
        <div className="flex h-[35px] items-center gap-1.5 bg-[#f1eef6] px-3">
          {['bg-[#e28d87]', 'bg-[#dfbc61]', 'bg-[#82bfa3]'].map((dot, i) => (
            <Pop key={dot} delay={delay + 0.4 + i * 0.08} className={`size-[7px] rounded-full ${dot}`} />
          ))}
          <Rise delay={delay + 0.6} y={0} x={-10} className="ml-2 text-[14.7px] text-[#665f78]">
            {label ?? bare(url)}
          </Rise>
        </div>
        {/* The page wipes down as if it were loading. */}
        <motion.img
          src={image}
          alt={`Screenshot of ${name}`}
          className="block w-full"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ delay: delay + 0.45, duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
      {url && (
        <Rise delay={delay + 1.2} y={8} className="mt-3 text-[14.7px] font-bold">
          <a href={url} target="_blank" rel="noreferrer" className="text-violet underline-offset-4 hover:underline">
            {bare(url)}
          </a>
        </Rise>
      )}
    </motion.div>
  )
}

export default function Project({ project: p, number, total }) {
  const section = `PROJECT ${String(number).padStart(2, '0')} OF ${total}  /  ${p.tag}`

  if (p.screens) {
    return (
      <>
        <Rise y={0} x={-16} className="absolute top-10 left-14 text-[14.7px] font-bold text-violet">{section}</Rise>
        <h1 className="absolute top-[77px] left-14 text-[45px] leading-[1.15] font-bold text-ink">
          <Words text={p.name} delay={0.1} />
        </h1>
        <div className="absolute top-[76px] right-14"><Status status={p.status} delay={0.3} /></div>
        <Rise delay={0.3} className="absolute top-[141px] left-14 text-[24px] text-muted">{p.text}</Rise>
        {p.screens.map((s, i) => (
          <Browser key={s.url} {...s} name={`${p.name}, ${s.label}`} delay={0.4 + i * 0.35}
            className={`absolute top-[200px] w-[562px] ${i ? 'left-[662px]' : 'left-14'}`} />
        ))}
      </>
    )
  }

  return (
    <>
      <Rise y={0} x={-16} className="absolute top-10 left-14 text-[14.7px] font-bold text-violet">{section}</Rise>
      <div className="absolute top-[99px] left-14 w-[408px]">
        <h1 className="text-[45px] leading-[1.1] font-bold text-ink">
          <Words text={p.name} delay={0.1} />
        </h1>
        <div className="mt-4"><Status status={p.status} delay={0.35} /></div>
        <Rise delay={0.45} className="mt-5 text-[21.5px] leading-[1.25] text-muted">{p.text}</Rise>
        <Rise delay={0.6} className="mt-7 text-[16px] font-bold text-violet">{p.heading ?? 'KEY FEATURES'}</Rise>
        <ul className="mt-2">
          {p.features.map((f, i) => (
            <li key={f} className="flex items-center gap-3.5 py-2 text-[19.3px] font-bold text-ink">
              <Pop delay={0.75 + i * 0.14} className="size-[7px] shrink-0 rounded-full bg-violet" />
              <Rise delay={0.75 + i * 0.14} y={0} x={-18}>{f}</Rise>
            </li>
          ))}
        </ul>
        {p.stack && (
          <Rise delay={1.25} className="mt-4">
            <div className="text-[14.7px] font-bold text-violet">BUILT WITH</div>
            <div className="mt-1.5 text-[17.3px] leading-[1.3] text-muted">{p.stack}</div>
          </Rise>
        )}
      </div>
      {/* Centred in the space beside the text, whatever the screenshot's shape. */}
      <div className="absolute top-[86px] right-14 flex h-[570px] w-[720px] items-center">
        <Browser image={p.image} label={p.caption} url={p.url} name={p.name} delay={0.3} className="w-full" />
      </div>
    </>
  )
}

export function RotiCraft() {
  const next = ['CraveBetter', 'Soham Quiz', 'Daikin']
  return (
    <>
      <Rise y={0} x={-16} className="absolute top-10 left-14 text-[14.7px] font-bold text-violet">
        PROJECT 01 OF 17  /  FOOD ORDERING / DEMO
      </Rise>
      <div className="absolute top-[100px] left-14 w-[410px]">
        <h1 className="text-[53px] leading-[1.1] font-bold text-ink"><Words text="RotiCraft" delay={0.1} /></h1>
        <div className="mt-4"><Status status={{ label: 'My first demo project', tone: 'violet' }} delay={0.3} /></div>
        <Rise delay={0.4} className="mt-6 text-[28px] leading-[1.2] font-bold text-ink">
          My first full-stack demo helped me grow from testing into development.
        </Rise>
        <Rise delay={0.55} className="mt-8 text-[16px] font-bold text-violet">WHAT I BUILT</Rise>
        <ul className="mt-2">
          {['Product catalogue and cart', 'User login', 'Order management'].map((f, i) => (
            <li key={f} className="flex items-center gap-3 py-2 text-[21.3px] font-bold text-ink">
              <Pop delay={0.7 + i * 0.14} className="size-2 shrink-0 rounded-full bg-violet" />
              <Rise delay={0.7 + i * 0.14} y={0} x={-18}>{f}</Rise>
            </li>
          ))}
        </ul>
        <Rise delay={1.2} className="mt-6 text-[17.3px] text-muted">React, Ruby (Roda), PostgreSQL, Tailwind CSS</Rise>
      </div>
      <motion.div
        className="absolute top-[100px] right-14 h-[532px] w-[729px] rounded-lg bg-white/75 px-[42px] pt-11"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
      >
        <Draw delay={0.8} className="h-[5px] w-[55px] bg-violet" />
        <Rise delay={0.85} className="mt-[18px] text-[17.3px] font-bold text-violet">THE TURNING POINT</Rise>
        <p className="mt-6 text-[48px] leading-[1.15] font-bold text-ink">
          <Words text="The project that gave me confidence in development" delay={0.95} step={0.09} />
        </p>
        <Rise delay={1.7} className="mt-6 text-[26.7px] text-muted">From my first full-stack demo to real products</Rise>
        <Draw delay={1.9} duration={1.2} className="mt-10 h-0.5 bg-[#c7b9e9]" />
        <div className="mt-6 flex items-center gap-5 text-[26.7px] font-bold text-violet">
          {next.map((name, i) => (
            <div key={name} className="flex items-center gap-5">
              {i > 0 && <Rise delay={2 + i * 0.35} y={0} x={-24}>→</Rise>}
              <Rise delay={2.1 + i * 0.35}>{name}</Rise>
            </div>
          ))}
        </div>
      </motion.div>
    </>
  )
}
