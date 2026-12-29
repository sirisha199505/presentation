import { memo, useEffect, useState } from 'react'
import { Arrow } from './components.jsx'

const IDLE_AFTER = 2500

// True once the mouse has been still for a moment. Kept in here so that
// showing or hiding the controls never redraws the slide.
function useIdle() {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    let timer
    const wake = () => {
      setIdle(false)
      clearTimeout(timer)
      timer = setTimeout(() => setIdle(true), IDLE_AFTER)
    }
    wake()
    const events = ['pointermove', 'pointerdown', 'focusin']
    events.forEach((name) => addEventListener(name, wake))
    return () => {
      clearTimeout(timer)
      events.forEach((name) => removeEventListener(name, wake))
    }
  }, [])
  useEffect(() => {
    document.documentElement.toggleAttribute('data-idle', idle)
  }, [idle])
  return idle
}

export default memo(function Controls({ first, last, start, previous, next, toggle, fullscreen, moving, toggleMotion, toggleTheme }) {
  const idle = useIdle()
  const button = `grid h-9 min-w-9 cursor-pointer place-items-center rounded-md px-2 text-[13px] whitespace-nowrap font-medium disabled:cursor-default disabled:opacity-30 text-pearl enabled:hover:bg-slate/20`
  return (
    <nav
      aria-label="Presentation controls"
      // After a mouse click, give the keyboard back to the slides.
      onClick={(e) => { if (e.detail) document.activeElement?.blur() }}
      className={`absolute bottom-3 left-[42.2%] flex -translate-x-1/2 gap-0.5 rounded-lg border p-1 transition-opacity duration-300 border-line bg-deep ${idle ? 'pointer-events-none opacity-0' : ''}`}
    >
      <button type="button" className={button} onClick={start} disabled={first} aria-label="Back to the start">Start</button>
      <button type="button" className={button} onClick={previous} disabled={first} aria-label="Previous slide"><Arrow className="size-4 rotate-180" /></button>
      <button type="button" className={button} onClick={next} disabled={last} aria-label="Next slide"><Arrow className="size-4" /></button>
      <button type="button" className={button} onClick={() => toggle('overview')}>Slides</button>
      <button type="button" className={button} onClick={() => toggle('notes')}>Notes</button>
      <button type="button" className={button} onClick={fullscreen}>Full screen</button>
      <button type="button" className={`${button} ${moving ? '' : 'line-through opacity-60'}`} onClick={toggleMotion} aria-label={moving ? 'Motion on' : 'Motion off'}>Motion</button>
      <button type="button" className={button} onClick={toggleTheme} aria-label="Change theme">Theme</button>
    </nav>
  )
})
