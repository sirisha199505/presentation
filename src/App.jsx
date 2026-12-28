import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import Background from './Background.jsx'
import { EASE } from './motion.jsx'
import { StageMarker } from './stages.jsx'
import { slides } from './slides/index.jsx'

const fromHash = () => Math.min(Math.max(parseInt(location.hash.slice(1), 10) || 1, 1), slides.length) - 1

// Slides are laid out on a 1280 x 720 stage that scales to fit the window.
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

export default function App() {
  const [[index, direction], setPosition] = useState(() => [fromHash(), 1])
  const [panel, setPanel] = useState(null) // null, 'overview' or 'notes'
  const [controls, setControls] = useState(true)
  const scale = useScale()
  const touch = useRef(null)
  const slide = slides[index]
  const light = slide.tone === 'light'

  const go = useCallback((to) => {
    setPosition(([from, dir]) => {
      const next = Math.min(Math.max(typeof to === 'function' ? to(from) : to, 0), slides.length - 1)
      return next === from ? [from, dir] : [next, next > from ? 1 : -1]
    })
  }, [])
  const next = useCallback(() => go((i) => i + 1), [go])
  const previous = useCallback(() => go((i) => i - 1), [go])
  const toggle = (name) => setPanel((open) => (open === name ? null : name))
  const fullscreen = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())

  // Keep the address in step, so a reload stays on the same slide.
  useEffect(() => history.replaceState(null, '', `#${index + 1}`), [index])
  useEffect(() => {
    const onHash = () => go(fromHash())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [go])

  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === 'Escape') return setPanel(null)
      if (key === 'o') return toggle('overview')
      if (key === 'n') return toggle('notes')
      if (key === 'f') return fullscreen()
      if (panel === 'overview') return
      if (key === ' ' || key === 'Enter') {
        if (e.target.closest?.('button, a')) return // let the focused control work
        e.preventDefault()
        return next()
      }
      if (key === 'ArrowRight' || key === 'ArrowDown' || key === 'PageDown') next()
      else if (key === 'ArrowLeft' || key === 'ArrowUp' || key === 'PageUp') previous()
      else if (key === 'Home') go(0)
      else if (key === 'End') go(slides.length - 1)
      else return
      e.preventDefault()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [panel, next, previous, go])

  // The buttons and pointer hide when the mouse has been still for a moment.
  useEffect(() => {
    let timer
    const wake = () => {
      setControls(true)
      clearTimeout(timer)
      timer = setTimeout(() => setControls(false), 2500)
    }
    wake()
    const events = ['pointermove', 'pointerdown', 'focusin']
    events.forEach((name) => addEventListener(name, wake))
    return () => {
      clearTimeout(timer)
      events.forEach((name) => removeEventListener(name, wake))
    }
  }, [])

  const button = `grid h-9 min-w-9 cursor-pointer place-items-center rounded-md px-2.5 text-sm font-bold disabled:cursor-default disabled:opacity-35 ${light ? 'text-ink hover:bg-ink/10' : 'text-white hover:bg-white/15'}`

  return (
    <MotionConfig reducedMotion="user">
      <main
        className={`relative h-full overflow-hidden font-sans ${controls ? '' : 'cursor-none'}`}
        onTouchStart={(e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY] }}
        onTouchEnd={(e) => {
          if (!touch.current || panel === 'overview') return
          const dx = e.changedTouches[0].clientX - touch.current[0]
          const dy = e.changedTouches[0].clientY - touch.current[1]
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : previous)()
        }}
      >
        {/* The solid colour blends from slide to slide while the scenes on top cross-fade. */}
        <motion.div className="absolute inset-0" initial={false} animate={{ backgroundColor: slide.base }} transition={{ duration: 0.6 }} />
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            aria-hidden="true"
            data-background
            className="absolute inset-0 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Its own presence, so scenes also play on the first slide. */}
            <AnimatePresence>
              <Background key="scene" scene={slide.scene} colors={slide.colors} />
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        <div
          className="absolute top-1/2 left-1/2 h-[720px] w-[1280px] whitespace-pre-wrap"
          style={{ transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={index}
              aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.title}`}
              className="absolute inset-0"
              custom={direction}
              variants={{ exit: (d) => ({ opacity: 0, x: d * -60, transition: { duration: 0.22, ease: 'easeIn' } }) }}
              exit="exit"
            >
              <slide.View openSlide={(title) => go(slides.findIndex((s) => s.title === title))} />
            </motion.section>
          </AnimatePresence>

          {slide.tone !== 'cover' && (
            <footer className={`absolute inset-x-14 top-[665px] flex h-[25px] items-center text-[12px] font-bold ${light ? 'text-muted' : 'text-[#e4dcf7]'}`}>
              <div className={`mr-2.5 h-[3px] w-[29px] ${light ? 'bg-violet' : 'bg-amber'}`} />
              SIRISHA LAKHANAPURAM   /   2026 SELF-ASSESSMENT
              <StageMarker current={slide.stage} light={light} />
              <span className="text-[13.3px]">{String(index + 1).padStart(2, '0')}</span>
            </footer>
          )}
        </div>

        <motion.div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-1 w-full origin-left bg-amber"
          initial={false}
          animate={{ scaleX: (index + 1) / slides.length }}
          transition={{ duration: 0.6, ease: EASE }}
        />

        <nav
          aria-label="Presentation controls"
          // After a mouse click, give the keyboard back to the slides.
          onClick={(e) => { if (e.detail) document.activeElement?.blur() }}
          className={`absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1 rounded-lg p-1 backdrop-blur transition-opacity duration-300 ${light ? 'bg-white/80' : 'bg-black/30'} ${controls ? '' : 'pointer-events-none opacity-0'}`}
        >
          <button type="button" className={button} onClick={previous} disabled={index === 0} aria-label="Previous slide">←</button>
          <button type="button" className={button} onClick={next} disabled={index === slides.length - 1} aria-label="Next slide">→</button>
          <button type="button" className={button} onClick={() => toggle('overview')}>Slides</button>
          <button type="button" className={button} onClick={() => toggle('notes')}>Notes</button>
          <button type="button" className={button} onClick={fullscreen}>Full screen</button>
        </nav>

        <AnimatePresence>
          {panel === 'notes' && (
            <motion.aside
              key="notes"
              aria-label="Speaker notes"
              className="absolute top-4 right-4 max-h-[60%] w-[min(420px,calc(100%-2rem))] overflow-auto rounded-lg bg-night p-5 text-base leading-relaxed whitespace-pre-line text-white shadow-2xl"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {slide.notes}
            </motion.aside>
          )}
          {panel === 'overview' && (
            <motion.div
              key="overview"
              role="dialog"
              aria-label="All slides"
              className="absolute inset-0 overflow-auto bg-night/95 p-6 sm:p-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <button type="button" onClick={() => setPanel(null)} className="mb-5 cursor-pointer rounded-md px-3 py-2 font-bold text-white hover:bg-white/15">
                Close
              </button>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-4">
                {slides.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    autoFocus={i === index}
                    onClick={() => { go(i); setPanel(null) }}
                    style={{ background: s.colors ? `linear-gradient(135deg, ${s.base}, ${s.colors[0]}66), ${s.base}` : s.base }}
                    className={`relative flex aspect-video cursor-pointer flex-col justify-between overflow-hidden rounded-md p-3 text-left text-sm font-bold transition-transform hover:scale-[1.03] ${s.tone === 'light' ? 'text-ink' : 'text-white'} ${i === index ? 'ring-4 ring-amber' : ''}`}
                  >
                    {s.image && <img src={s.image} alt="" className="absolute inset-0 size-full object-cover object-top" />}
                    <span className="relative self-start rounded bg-night px-1.5 text-xs leading-5 text-white">{i + 1}</span>
                    <span className={`relative ${s.image ? 'self-start rounded bg-paper px-1.5 py-0.5' : ''}`}>{s.title}</span>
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
