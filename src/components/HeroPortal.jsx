import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import FilmLink from './FilmLink'
import CinematicImage from './CinematicImage'
import { Icon } from './UI'
import { images } from '../lib/content'

export default function HeroPortal() {
  const root = useRef(null)
  const slit = useRef(null)
  const animation = useRef(null)

  useLayoutEffect(() => {
    let active = true
    const container = root.current.parentElement
    const gap = container.querySelector('.title-gap')
    const measure = () => {
      const box = container.getBoundingClientRect(), opening = gap.getBoundingClientRect()
      root.current.style.setProperty('--portal-left', `${opening.left - box.left + opening.width / 2}px`)
      root.current.style.setProperty('--portal-width', `${Math.max(12, opening.width - 6)}px`)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    observer.observe(gap)
    observer.observe(container.querySelector('.hero-title > span:first-child'))
    measure()
    document.fonts?.ready.then(() => { if (active) measure() })
    const context = gsap.context(() => {
      animation.current = gsap.timeline({ paused: true })
        .fromTo('.portal-edge', { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.55, ease: 'power3.inOut' })
        .fromTo('.portal-window', { clipPath: 'inset(50% calc(50% - 1px))' }, { clipPath: 'inset(0% 0%)', duration: 0.7, ease: 'power3.inOut' }, 0.08)
        .fromTo('.portal-label', { opacity: 0, y: -8, clipPath: 'inset(0 0 100% 0)' }, { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.45 }, 0.3)
    }, root)
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reset = () => animation.current?.pause(0)
    preference.addEventListener('change', reset)
    return () => { active = false; observer.disconnect(); preference.removeEventListener('change', reset); context.revert() }
  }, [])

  const open = () => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) animation.current?.timeScale(1).play()
  }
  const close = () => {
    if (root.current.contains(document.activeElement) || root.current.matches(':hover')) return
    animation.current?.timeScale(1.35).reverse()
  }

  return <div ref={root} className="hero-portal" onPointerEnter={open} onPointerLeave={close} onFocus={open} onBlur={close}>
    <FilmLink to="/behind-the-scenes" className="portal-trigger" portalRef={slit} aria-label="Behind the Dark — Discover how the story was made">
      <span className="portal-window" ref={slit} aria-hidden="true"><CinematicImage src={images.making} alt="" className="portal-photo" priority atmosphere /><span className="portal-photo-shade" /></span>
      <span className="portal-edge" aria-hidden="true" />
      <span className="portal-label"><span>BEHIND THE DARK <Icon name="arrow-up-right" size={15} /></span><small>Discover how the story was made</small></span>
      <span className="portal-mobile-mark" aria-hidden="true"><i />ENTER</span>
    </FilmLink>
  </div>
}
