// The theme of the deck: five stages from testing to client support.
// Used by the journey page (slide 2) and by the marker at the foot of each slide.
export const stages = [
  { id: 'testing', name: 'Testing', period: 'Kalaguragumpa, 2025', color: '#0b7a75', bright: '#5fd6cd',
    text: 'Testing this project helped me build confidence and work more effectively.',
    opens: 'Kalaguragumpa built my confidence in testing',
    icon: 'M9 4h6v3H9zM9 5H6v15h12V5h-3M9 13.5l2.2 2.2L15.5 11' },
  { id: 'frontend', name: 'Frontend', period: '2023–2024', color: '#2459c9', bright: '#8db4ff',
    text: 'Built responsive, accessible interfaces in React, Next.js and Tailwind CSS.',
    opens: 'From testing to the full stack',
    icon: 'M3 5h18v14H3zM3 9h18M10 12l-2 2 2 2M14 12l2 2-2 2' },
  { id: 'fullstack', name: 'Full stack', period: '2024–present', color: '#5630c0', bright: '#bda8ff',
    text: 'Worked across UI, backend, database and deployment.',
    opens: 'My project portfolio',
    icon: 'M12 3l9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5' },
  { id: 'uiux', name: 'UI/UX', period: 'Dec 2025–present', color: '#b02a72', bright: '#ff9ccb',
    text: 'Designing with more attention to the experience.',
    opens: 'From “Does it work?” to “Does it feel easy?”',
    icon: 'M4 20l1-4.5L16.5 4 20 7.5 8.5 19zM14 6.5l3.5 3.5' },
  { id: 'support', name: 'Client support', period: 'Today', color: '#96560a', bright: '#f9d275',
    text: 'Working alongside clients, with 11 products I actively support.',
    opens: 'Every project starts with a conversation',
    icon: 'M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4zM17 13h3v6h-3zM18.5 19c0 2-2.5 2.5-5 2.5' },
]

export function StageMarker({ current, light }) {
  return (
    <ol aria-label="Journey stage" className="mr-7 ml-auto flex items-center gap-3">
      {stages.map((s) => {
        const on = current === 'all' || current === s.id
        const color = light ? s.color : s.bright
        return (
          <li key={s.id} aria-current={current === s.id ? 'step' : undefined} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full border-2 transition-colors duration-500"
              style={{ borderColor: color, background: on ? color : 'transparent' }} />
            <span className={on ? '' : 'font-normal'} style={on ? { color } : undefined}>{s.name}</span>
          </li>
        )
      })}
    </ol>
  )
}
