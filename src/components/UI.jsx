import { createContext, useContext, useEffect, useRef, useState } from 'react'
// Lucide's ISC-licensed SVG paths provide a small offline fallback.
const paths = {
  'arrow-right': ['M5 12h14', 'm12 5 7 7-7 7'],
  'arrow-left': ['M19 12H5', 'm12 19-7-7 7-7'],
  'arrow-up': ['M12 19V5', 'm5 12 7-7 7 7'],
  'arrow-down': ['M12 5v14', 'm19 12-7 7-7-7'],
  'arrow-up-right': ['M7 17 17 7', 'M7 7h10v10'],
  'arrow-down-right': ['m7 7 10 10', 'M17 7v10H7'],
  'move-right': ['M18 8 22 12 18 16', 'M2 12h20'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  x: ['M18 6 6 18', 'm6 6 12 12'],
  play: ['m9 5 12 7-12 7V5Z'],
  plus: ['M12 5v14', 'M5 12h14'],
  check: ['m20 6-11 11-5-5'],
  expand: ['M8 3H5a2 2 0 0 0-2 2v3', 'M16 3h3a2 2 0 0 1 2 2v3', 'M21 16v3a2 2 0 0 1-2 2h-3', 'M8 21H5a2 2 0 0 1-2-2v-3'],
  'rotate-ccw': ['M3 11a9 9 0 1 1 2.7 6.4', 'M3 4v7h7'],
  copy: ['M9 9h11v11H9z', 'M5 15H4V4h11v1'],
  film: ['M4 3h16v18H4z', 'M4 8h16', 'M4 16h16', 'M8 3v18', 'M16 3v18'],
  instagram: ['M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z', 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z', 'M17.5 6.5h.01'],
  twitter: ['M4 4 20 20', 'M20 4 4 20'],
  youtube: ['M2.5 7.1a2 2 0 0 1 1.4-1.4C5.7 5.2 12 5.2 12 5.2s6.3 0 8.1.5a2 2 0 0 1 1.4 1.4 21 21 0 0 1 .5 4.9 21 21 0 0 1-.5 4.9 2 2 0 0 1-1.4 1.4c-1.8.5-8.1.5-8.1.5s-6.3 0-8.1-.5a2 2 0 0 1-1.4-1.4A21 21 0 0 1 2 12a21 21 0 0 1 .5-4.9Z', 'm10 9 5 3-5 3V9Z'],
}
const IconContext = createContext(null)
export function IconProvider({ children }) {
  const [library, setLibrary] = useState(null)
  useEffect(() => {
    let live = true
    import('../lib/icons').then(module => { if (live) setLibrary(module.default) }).catch(() => {})
    return () => { live = false }
  }, [])
  return <IconContext.Provider value={library}>{children}</IconContext.Provider>
}
export function Icon({ name, size = 24, ...props }) {
  const library = useContext(IconContext)
  const Component = library?.[name]
  if (Component) return <Component size={size} strokeWidth={1.5} aria-hidden="true" {...props} />
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{(paths[name] || paths['arrow-right']).map((path, i) => <path key={i} d={path} />)}</svg>
}
export function MagneticButton({ className = '', children, ...props }) {
  const ref = useRef(null)
  const move = event => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const box = event.currentTarget.getBoundingClientRect()
    ref.current.style.setProperty('--magnetic-x', `${(event.clientX - box.left - box.width / 2) * 0.12}px`)
    ref.current.style.setProperty('--magnetic-y', `${(event.clientY - box.top - box.height / 2) * 0.16}px`)
  }
  const reset = () => { ref.current.style.setProperty('--magnetic-x', '0px'); ref.current.style.setProperty('--magnetic-y', '0px') }
  return <button ref={ref} className={`magnetic-button ${className}`} onPointerMove={move} onPointerLeave={reset} onBlur={reset} {...props}>{children}</button>
}
export function ChapterLabel({ number, title, right }) {
  return <div className="chapter-label eyebrow"><span><i className="chapter-cross">+</i><span className="chapter-number">{number} /</span>{title}</span><span>{right}</span></div>
}
