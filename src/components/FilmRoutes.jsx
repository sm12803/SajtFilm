import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import App from '../App'
import BehindTheScenes from '../pages/BehindTheScenes'
import PartnersPage from '../pages/PartnersPage'
import CinematicImage from './CinematicImage'
import { images } from '../lib/content'
import { FilmNavigation } from '../lib/navigation'
import FilmLink from './FilmLink'
import '../cinematic.css'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function FilmRoutes() {
  const navigate = useNavigate()
  const location = useLocation()
  const overlay = useRef(null)
  const animation = useRef(null)
  const locked = useRef(false)
  const previousRoute = useRef(null)
  const hasVisitedHome = useRef(false)
  const pendingFocus = useRef(false)
  const [busy, setBusy] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  const travel = useCallback((to, source) => {
    if (locked.current || to === window.location.pathname) return
    locked.current = true
    setBusy(true)
    if (reducedMotion()) { navigate(to); return }
    const width = window.innerWidth, height = window.innerHeight
    const x = source ? Math.max(0, Math.min(width, source.left + source.width / 2)) : width / 2
    const y = source ? Math.max(0, source.top) : height * 0.25
    const bottom = source ? Math.max(0, height - source.bottom) : height * 0.25
    const half = source ? Math.min(source.width / 2, 22) : 1
    gsap.set(overlay.current, { opacity: 1, visibility: 'visible', clipPath: `inset(${y}px ${Math.max(0, width - x - half)}px ${bottom}px ${Math.max(0, x - half)}px)` })
    animation.current?.kill()
    animation.current = gsap.timeline({ onComplete: () => navigate(to) })
      .to(overlay.current, { clipPath: `inset(0px ${Math.max(0, width - x - half)}px 0px ${Math.max(0, x - half)}px)`, duration: 0.3, ease: 'power2.inOut' })
      .to(overlay.current, { clipPath: 'inset(0px 0px 0px 0px)', duration: 0.85, ease: 'power4.inOut' })
  }, [navigate])

  useLayoutEffect(() => {
    const originalRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = originalRestoration }
  }, [])

  useLayoutEffect(() => {
    if (previousRoute.current === location.key) return
    pendingFocus.current = false
    const home = location.pathname === '/'
    const partners = location.pathname === '/partners'
    document.title = home ? 'AFTER DARK — A Film by Adrian Cross' : partners ? 'THE PEOPLE BEHIND THE STORY — After Dark Partners' : 'BEHIND THE DARK — The Making of After Dark'
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const initial = previousRoute.current === null
    previousRoute.current = location.key
    if (home) hasVisitedHome.current = true
    const finish = () => {
      gsap.set(overlay.current, { opacity: 0, visibility: 'hidden', clipPath: 'inset(0)' })
      locked.current = false
      setBusy(false)
      if (!initial) {
        pendingFocus.current = true
        setAnnouncement(home ? 'After Dark. Back to the film.' : partners ? 'The people behind the story. After Dark partners.' : 'Behind the Dark. Every frame has a story.')
      }
    }
    if (initial || reducedMotion()) { finish(); return }
    // This reveal also covers browser Back/Forward without adding history entries.
    locked.current = true
    setBusy(true)
    gsap.set(overlay.current, { opacity: 1, visibility: 'visible', clipPath: 'inset(0)' })
    animation.current?.kill()
    animation.current = gsap.to(overlay.current, { opacity: 0, duration: 0.9, delay: 0.12, ease: 'power2.inOut', onComplete: finish })
    return () => animation.current?.kill()
  }, [location.key, location.pathname])

  useEffect(() => {
    if (!busy && pendingFocus.current) {
      pendingFocus.current = false
      document.querySelector('main h1')?.focus({ preventScroll: true })
    }
  }, [busy, location.key])

  useEffect(() => () => animation.current?.kill(), [])

  return <FilmNavigation.Provider value={{ travel, hasVisitedHome, transitioning: busy }}>
    <div className="route-content" inert={busy || undefined} aria-busy={busy}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/behind-the-scenes" element={<BehindTheScenes />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="*" element={<main className="lost-frame"><span className="eyebrow red">404 / A MISSING FRAME</span><h1 className="section-title" tabIndex={-1}>LOST IN<br />THE DARK.</h1><FilmLink to="/" className="text-link">RETURN TO THE FILM ↗</FilmLink></main>} />
      </Routes>
    </div>
    <div ref={overlay} className="portal-transition" aria-hidden="true"><CinematicImage src={images.making} alt="" priority atmosphere /><div className="portal-transition-light" /><span className="eyebrow">ON THE OTHER SIDE OF THE FRAME.</span></div>
    <span className="sr-only" role="status" aria-live="polite">{announcement}</span>
  </FilmNavigation.Provider>
}
