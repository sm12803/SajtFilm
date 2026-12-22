import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import App from '../App'
import PosterPage from '../pages/PosterPage'
import CinematicImage from './CinematicImage'
import { film } from '../lib/trecaSmena'
import { FilmNavigation } from '../lib/navigation'
import { lockDocumentScroll } from '../lib/scrollLock'
import FilmLink from './FilmLink'
import '../cinematic.css'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const captureHomePosition = (trigger) => {
  const section = trigger?.closest('section[id]')
  const href = trigger?.getAttribute('href')
  const links = href
    ? [...document.querySelectorAll('.route-content a[href]')].filter((link) => link.getAttribute('href') === href)
    : []
  return {
    x: window.scrollX,
    y: window.scrollY,
    hash: window.location.hash,
    sectionId: section?.id,
    sectionTop: section?.getBoundingClientRect().top,
    href,
    linkIndex: links.indexOf(trigger),
  }
}

const restorePosition = (position) => {
  const section = position?.sectionId ? document.getElementById(position.sectionId) : null
  const top = section
    ? window.scrollY + section.getBoundingClientRect().top - position.sectionTop
    : position?.y || 0
  window.scrollTo({ top, left: position?.x || 0, behavior: 'instant' })
}

export default function FilmRoutes() {
  const navigate = useNavigate()
  const location = useLocation()
  const overlay = useRef(null)
  const animation = useRef(null)
  const locked = useRef(false)
  const previousRoute = useRef(null)
  const previousPath = useRef(null)
  const homePosition = useRef(location.state?.returnToFilm || null)
  const returnPosition = useRef(null)
  const hasVisitedHome = useRef(Boolean(location.state?.returnToFilm))
  const pendingFocus = useRef(false)
  const [transitionPhase, setTransitionPhase] = useState('idle')
  const busy = transitionPhase !== 'idle'
  const [announcement, setAnnouncement] = useState('')

  const travel = useCallback(
    (to, source, trigger) => {
      if (locked.current || to === window.location.pathname) return
      if (window.location.pathname === '/') homePosition.current = captureHomePosition(trigger)
      const savedPosition = homePosition.current
      const arrive = () =>
        navigate(to === '/' && savedPosition ? `/${savedPosition.hash}` : to, {
          state: savedPosition ? { returnToFilm: savedPosition } : null,
        })
      locked.current = true
      setTransitionPhase('covering')
      if (reducedMotion()) {
        arrive()
        return
      }
      animation.current?.kill()
      if (to === '/partners' || window.location.pathname === '/partners') {
        overlay.current.dataset.transition = 'partners'
        gsap.set(overlay.current, { autoAlpha: 1, clipPath: 'inset(0)', yPercent: 100 })
        animation.current = gsap.to(overlay.current, {
          yPercent: 0,
          duration: 0.42,
          ease: 'power3.inOut',
          onComplete: arrive,
        })
        return
      }
      const cover = overlay.current
      delete cover.dataset.transition
      const { width, height } = cover.getBoundingClientRect()
      // The browser shortens symmetric inset() values. Tween all four edges
      // numerically so a centered opening cannot jump left between stages.
      const edges = {
        top: source ? Math.max(0, source.top) : height / 4,
        right: source ? Math.max(0, width - source.right) : width / 2 - 1,
        bottom: source ? Math.max(0, height - source.bottom) : height / 4,
        left: source ? Math.max(0, source.left) : width / 2 - 1,
      }
      const drawCover = () => {
        cover.style.clipPath = `inset(${edges.top}px ${edges.right}px ${edges.bottom}px ${edges.left}px)`
      }
      drawCover()
      gsap.set(cover, { autoAlpha: 1, yPercent: 0 })
      animation.current = gsap
        .timeline({ onUpdate: drawCover, onComplete: arrive })
        .to(edges, { top: 0, bottom: 0, duration: 0.3, ease: 'power2.inOut' })
        .to(edges, { right: 0, left: 0, duration: 0.85, ease: 'power4.inOut' })
    },
    [navigate],
  )

  useLayoutEffect(() => {
    const originalRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = originalRestoration
    }
  }, [])

  useEffect(() => {
    if (location.pathname !== '/') return
    const remember = () => {
      if (!locked.current) homePosition.current = captureHomePosition()
    }
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [location.pathname])

  useLayoutEffect(() => {
    if (busy) return lockDocumentScroll()
  }, [busy])

  useLayoutEffect(() => {
    if (previousRoute.current === location.key) return
    pendingFocus.current = false
    const home = location.pathname === '/'
    const partners = location.pathname === '/partners'
    if (!home && location.state?.returnToFilm) homePosition.current = location.state.returnToFilm
    const savedPosition = home ? homePosition.current : null
    returnPosition.current = savedPosition
    const label = home
      ? 'Treća smena'
      : partners
        ? 'Ljudi iz senke'
        : location.pathname === '/behind-the-scenes'
          ? 'Radno vreme'
          : 'Stranica nije pronađena'
    document.title = home ? `${film.title} — ${film.tagline} | ${film.year}` : `${label} — Treća smena`
    restorePosition(savedPosition)
    const initial = previousRoute.current === null
    const partnersTransition = !initial && (partners || previousPath.current === '/partners')
    previousRoute.current = location.key
    previousPath.current = location.pathname
    if (home) hasVisitedHome.current = true
    const finish = () => {
      restorePosition(savedPosition)
      gsap.set(overlay.current, { opacity: 0, visibility: 'hidden', clipPath: 'inset(0)', yPercent: 0 })
      delete overlay.current.dataset.transition
      locked.current = false
      setTransitionPhase('idle')
      if (!initial) {
        pendingFocus.current = true
        setAnnouncement(label)
      }
    }
    if (initial || reducedMotion()) {
      finish()
      return
    }
    // This reveal also covers browser Back/Forward without adding history entries.
    locked.current = true
    setTransitionPhase('revealing')
    animation.current?.kill()
    if (partnersTransition) {
      overlay.current.dataset.transition = 'partners'
      gsap.set(overlay.current, { autoAlpha: 1, yPercent: 0, clipPath: 'inset(0)' })
      animation.current = gsap.to(overlay.current, {
        yPercent: -100,
        duration: 0.58,
        ease: 'power3.inOut',
        onComplete: finish,
      })
    } else {
      delete overlay.current.dataset.transition
      gsap.set(overlay.current, { opacity: 1, visibility: 'visible', yPercent: 0, clipPath: 'inset(0)' })
      animation.current = gsap.to(overlay.current, {
        opacity: 0,
        duration: 0.9,
        delay: 0.12,
        ease: 'power2.inOut',
        onComplete: finish,
      })
    }
    return () => animation.current?.kill()
  }, [location.key, location.pathname, location.state])

  useEffect(() => {
    if (!busy && pendingFocus.current) {
      pendingFocus.current = false
      // Lenis and the page's reveal effects have resumed by this point.
      restorePosition(returnPosition.current)
      const saved = returnPosition.current
      const links = saved?.href
        ? [...document.querySelectorAll('.route-content a[href]')].filter(
            (link) => link.getAttribute('href') === saved.href,
          )
        : []
      const origin = links[saved?.linkIndex]
      const focus =
        origin && !origin.closest('[aria-hidden="true"]')
          ? origin
          : links.find((link) => !link.closest('[aria-hidden="true"]'))
      const destination = focus || document.querySelector('main h1')
      destination?.focus({ preventScroll: true })
    }
  }, [busy, location.key])

  useEffect(() => () => animation.current?.kill(), [])

  return (
    <FilmNavigation.Provider value={{ travel, hasVisitedHome, transitioning: busy, transitionPhase }}>
      <div className="route-content" inert={busy || undefined} aria-busy={busy}>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/behind-the-scenes" element={<PosterPage title="Radno vreme" />} />
          <Route path="/partners" element={<PosterPage title="Ljudi iz senke" />} />
          <Route
            path="*"
            element={
              <main className="lost-frame">
                <span className="eyebrow red">404</span>
                <h1 className="section-title" tabIndex={-1}>
                  STRANICA NIJE
                  <br />
                  PRONAĐENA
                </h1>
                <FilmLink to="/" className="text-link">
                  POVRATAK NA FILM ↗
                </FilmLink>
              </main>
            }
          />
        </Routes>
      </div>
      <div ref={overlay} className="portal-transition" aria-hidden="true">
        <CinematicImage src={film.trailer.src} alt="" atmosphere />
        <div className="portal-transition-light" />
        <span className="eyebrow">TREĆA SMENA</span>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </FilmNavigation.Provider>
  )
}
