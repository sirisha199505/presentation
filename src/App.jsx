import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { CareerTrack } from './components.jsx'
import Controls from './Controls.jsx'
import Aurora from './Aurora.jsx'
import Landscape from './Landscape.jsx'
import { profile, slides } from './data.js'
import { EASE } from './motion.jsx'
import Slide from './slides/index.jsx'

const LAST = slides.length - 1
const clamp = (i) => Math.min(Math.max(i, 0), LAST)
const fromHash = () => clamp((parseInt(location.hash.slice(1), 10) || 1) - 1)

const fullscreen = () =>
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()

// Slides are laid out on a 1280 x 720 (16:9) stage that scales to fit the window.
function useScale() {
  const get = () => Math.min(innerWidth / 1280, innerHeight / 720)
  const [scale, setScale] = useState(get)
  useEffect(() => {
    const update = () => setScale(get())
    addEventListener('resize', update)
    return () => removeEventListener('resize', update)
  }, [])
  return scale
}

// A choice between two values, remembered on this computer.
function useChoice(name, options, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(name)
      if (options.includes(saved)) return saved
    } catch { /* storage can be blocked for local files */ }
    return initial()
  })
  useLayoutEffect(() => {
    document.documentElement.dataset[name] = value
    try { localStorage.setItem(name, value) } catch { /* not saved */ }
  }, [name, value])
  const swap = useCallback(() => setValue((now) => options.find((o) => o !== now)), [options])
  return [value, swap]
}
const MOTION = ['on', 'off']
const THEMES = ['sunrise', 'aurora']
// Motion follows the computer's own animation setting until it is changed here.
const systemMotion = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on')
const firstTheme = () => THEMES[0]

export default function App() {
  const [motionChoice, toggleMotion] = useChoice('motion', MOTION, systemMotion)
  const [theme, toggleTheme] = useChoice('theme', THEMES, firstTheme)
  const moving = motionChoice === 'on'
  const [index, setIndex] = useState(fromHash)
  const [panel, setPanel] = useState(null) // null, 'overview' or 'notes'
  const scale = useScale()
  const touch = useRef(null)
  const slide = slides[index]
  const dark = slide.tone === 'dark'
  const look = theme === 'aurora' ? 'aurora' : dark ? 'night' : 'day'

  const next = useCallback(() => setIndex((i) => clamp(i + 1)), [])
  const previous = useCallback(() => setIndex((i) => clamp(i - 1)), [])
  const start = useCallback(() => setIndex(0), [])
  const openSlide = useCallback((id) => setIndex(slides.findIndex((s) => s.id === id)), [])
  const toggle = useCallback((name) => setPanel((open) => (open === name ? null : name)), [])

  // Keep the address in step, so a reload stays on the same slide.
  useEffect(() => history.replaceState(null, '', `#${index + 1}`), [index])
  useEffect(() => {
    const onHash = () => setIndex(fromHash())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const move = {
      ArrowRight: next, ArrowDown: next, PageDown: next, ' ': next, Enter: next,
      ArrowLeft: previous, ArrowUp: previous, PageUp: previous,
      Home: start, End: () => setIndex(LAST),
    }
    const always = { Escape: () => setPanel(null), o: () => toggle('overview'), n: () => toggle('notes'), f: fullscreen, m: toggleMotion, t: toggleTheme }
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (always[key]) return always[key]()
      if (!move[key] || panel === 'overview') return
      // Let a focused button or link respond to its own keys.
      if ((key === ' ' || key === 'Enter') && e.target.closest?.('button, a')) return
      e.preventDefault()
      move[key]()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [panel, start, next, previous, toggle, toggleMotion, toggleTheme])

  return (
    <MotionConfig reducedMotion={moving ? 'never' : 'always'}>
      <main
        data-look={look}
        className="relative h-full overflow-hidden bg-night font-sans text-pearl"
        onTouchStart={(e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY] }}
        onTouchEnd={(e) => {
          if (!touch.current || panel === 'overview') return
          const dx = e.changedTouches[0].clientX - touch.current[0]
          const dy = e.changedTouches[0].clientY - touch.current[1]
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : previous)()
        }}
      >
        <div className="absolute top-1/2 left-1/2 h-[720px] w-[1280px] text-pretty whitespace-pre-wrap"
          style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
          {theme === 'aurora'
            ? <Aurora index={index} last={LAST} />
            : <Landscape index={index} last={LAST} dark={dark} colors={slide.colors} />}
          <AnimatePresence mode="wait">
            <motion.section
              data-look={look} // kept here too, so a leaving slide keeps its colours
              // A new key replays the slide when motion is switched on or off.
              key={`${slide.id}-${moving}`}
              aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.title}`}
              className="absolute inset-0 text-pearl"
              initial={{ scale: 0.985 }}
              animate={{ scale: 1, transition: { duration: 0.9, ease: EASE } }}
              exit={{ opacity: 0, scale: 1.012, transition: { duration: 0.25, ease: 'easeIn' } }}
            >
              <Slide slide={slide} openSlide={openSlide} />
            </motion.section>
          </AnimatePresence>

          {slide.stage && (
            <footer className={`absolute inset-x-16 top-[672px] flex h-5 items-center justify-between text-[12.5px] text-slate`}>
              <button type="button" onClick={start} title="Back to the start" className="cursor-pointer hover:text-cyan">{profile.footer}</button>
              <div className="flex items-center gap-8">
                <CareerTrack stage={slide.stage} />
                <span className="tabular-nums">{index + 1} / {slides.length}</span>
              </div>
            </footer>
          )}
        </div>

        <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-[3px] bg-line`}>
          <motion.div className={`h-full origin-left bg-cyan`} initial={false}
            animate={{ scaleX: (index + 1) / slides.length }} transition={{ duration: 0.6, ease: EASE }} />
        </div>

        <Controls first={index === 0} last={index === LAST} start={start} previous={previous} next={next} toggle={toggle} fullscreen={fullscreen} moving={moving} toggleMotion={toggleMotion} toggleTheme={toggleTheme} />

        <AnimatePresence>
          {panel === 'notes' && (
            <motion.aside key="notes" aria-label="Speaker notes"
              className={`absolute top-4 right-4 max-h-[60%] w-[min(420px,calc(100%-2rem))] overflow-auto rounded-xl border p-6 text-base leading-relaxed whitespace-pre-line border-line bg-deep text-pearl`}
              initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.3, ease: EASE }}>
              {slide.notes}
            </motion.aside>
          )}
          {panel === 'overview' && (
            <motion.div key="overview" role="dialog" aria-label="All slides" className="absolute inset-0 overflow-auto bg-night p-6 sm:p-10"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <button type="button" onClick={() => setPanel(null)} className="mb-5 cursor-pointer rounded-md px-3 py-2 font-medium text-pearl hover:bg-slate/20">
                Close
              </button>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-x-4 gap-y-5">
                {slides.map((s, i) => (
                  <button key={s.id} type="button" autoFocus={i === index} onClick={() => { setIndex(i); setPanel(null) }}
                    className="group flex cursor-pointer flex-col justify-start text-left text-[14px] font-medium text-pearl">
                    <span className={`flex aspect-video overflow-hidden rounded-md border border-line bg-deep text-pearl ${i === index ? 'ring-3 ring-cyan' : 'group-hover:ring-2 group-hover:ring-white/50'}`}>
                      {s.project?.screens
                        ? <img src={s.project.screens[0].image} alt="" className="size-full object-contain" />
                        : <span aria-hidden="true" className="m-auto px-4 text-center leading-snug whitespace-pre-line">{s.title}</span>}
                    </span>
                    <span className="mt-2 block"><span className="text-slate tabular-nums">{i + 1}  </span>{s.title}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  )
}
