import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import FilmLink from './FilmLink'
import { PartnerMark } from './SponsorCard'
import { Icon } from './UI'

export default function PartnerMarquee({ partners }) {
  const root = useRef(null)
  const track = useRef(null)
  const syncPlayback = useRef(null)
  const pausedRef = useRef(false)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useLayoutEffect(() => {
    const viewport = root.current
    const strip = track.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let loop, hovered = false, focused = false, visible = false, disposed = false
    const sync = () => {
      if (!loop) return
      if (pausedRef.current || hovered || focused || !visible || document.hidden) loop.pause()
      else loop.play()
    }
    syncPlayback.current = sync
    const rebuild = () => {
      const progress = loop?.progress() || 0
      loop?.kill()
      gsap.set(strip, { x: 0 })
      setReduced(preference.matches)
      if (preference.matches) { loop = null; return }
      const distance = strip.firstElementChild.getBoundingClientRect().width
      // A constant 24px/second. No scroll position, velocity or ScrollTrigger drives this loop.
      loop = gsap.fromTo(strip, { x: 0 }, { x: -distance, duration: distance / 24, repeat: -1, ease: 'none', paused: true })
      if (!focused) loop.progress(progress)
      sync()
    }
    const enter = event => { if (event.pointerType === 'mouse') { hovered = true; sync() } }
    const leave = () => { hovered = false; sync() }
    const focus = event => {
      if (!viewport.contains(event.target)) return
      focused = true
      loop?.pause().progress(0)
      gsap.set(strip, { x: 0 })
      const link = event.target.closest('a')
      if (link) {
        const item = link.getBoundingClientRect(), bounds = viewport.getBoundingClientRect()
        if (item.left < bounds.left || item.right > bounds.right) viewport.scrollLeft += item.left - bounds.left - (bounds.width - item.width) / 2
      }
    }
    const blur = event => {
      if (viewport.contains(event.relatedTarget)) return
      focused = false
      viewport.scrollLeft = 0
      sync()
    }
    const resize = new ResizeObserver(rebuild)
    resize.observe(strip.firstElementChild)
    const intersection = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync() })
    intersection.observe(viewport)
    viewport.addEventListener('pointerenter', enter)
    viewport.addEventListener('pointerleave', leave)
    viewport.addEventListener('focusin', focus)
    viewport.addEventListener('focusout', blur)
    document.addEventListener('visibilitychange', sync)
    preference.addEventListener('change', rebuild)
    rebuild()
    document.fonts.ready.then(() => { if (!disposed) rebuild() })
    return () => {
      disposed = true
      loop?.kill()
      gsap.set(strip, { clearProps: 'transform' })
      resize.disconnect()
      intersection.disconnect()
      viewport.removeEventListener('pointerenter', enter)
      viewport.removeEventListener('pointerleave', leave)
      viewport.removeEventListener('focusin', focus)
      viewport.removeEventListener('focusout', blur)
      document.removeEventListener('visibilitychange', sync)
      preference.removeEventListener('change', rebuild)
      syncPlayback.current = null
    }
  }, [])

  useLayoutEffect(() => { pausedRef.current = paused; syncPlayback.current?.() }, [paused])

  return <div className="partner-marquee">
    <div ref={root} className="partner-marquee-viewport" role="region" aria-label="Film partners" onPointerDown={event => { if (event.pointerType === 'touch') setPaused(true) }}>
      <div ref={track} className="partner-marquee-track">
        {[false, true].map(duplicate => <div className="partner-marquee-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
          {partners.map(partner => <FilmLink to="/partners" className={`partner-marquee-logo partner-marquee-logo--${partner.mark}`} key={partner.name} aria-label={`Explore ${partner.name}`} tabIndex={duplicate ? -1 : 0}>
            <PartnerMark type={partner.mark} /><span>{partner.logo}<small>{partner.detail}</small></span>
          </FilmLink>)}
        </div>)}
      </div>
    </div>
    <div className="partner-marquee-caption page-padding"><span className="eyebrow">FICTIONAL PARTNERS / A SHARED VISION</span><button className="partner-marquee-pause eyebrow" disabled={reduced} aria-label={reduced ? 'Logo motion disabled by reduced-motion preference' : paused ? 'Play partner logos' : 'Pause partner logos'} aria-pressed={paused || reduced} onClick={() => setPaused(value => !value)}>{reduced ? 'MOTION OFF' : paused ? 'PLAY LOGOS' : 'PAUSE LOGOS'}{paused || reduced ? <Icon name="play" size={12} /> : <span className="partner-pause-icon" aria-hidden="true" />}</button></div>
  </div>
}
