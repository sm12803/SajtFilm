import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import FilmLink from './FilmLink'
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
    let loop,
      drag = null,
      distance = 0,
      suppressClick = false
    let hovered = false,
      focused = false,
      visible = false,
      disposed = false
    const sync = () => {
      if (!loop) return
      if (pausedRef.current || hovered || focused || drag || !visible || document.hidden) loop.pause()
      else loop.play()
    }
    syncPlayback.current = sync
    const rebuild = () => {
      const progress = loop?.progress() || 0
      loop?.kill()
      gsap.set(strip, { x: 0 })
      setReduced(preference.matches)
      if (preference.matches) {
        loop = null
        return
      }
      distance = strip.firstElementChild.getBoundingClientRect().width
      // A constant 24px/second. No scroll position, velocity or ScrollTrigger drives this loop.
      loop = gsap.fromTo(
        strip,
        { x: 0 },
        { x: -distance, duration: distance / 24, repeat: -1, ease: 'none', paused: true },
      )
      if (!focused) loop.progress(progress)
      sync()
    }
    const enter = (event) => {
      if (event.pointerType === 'mouse') {
        hovered = true
        sync()
      }
    }
    const leave = () => {
      hovered = false
      sync()
    }
    const pointerDown = (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || !event.isPrimary) return
      // Keep a mouse press from resetting the strip through the keyboard focus handler.
      event.preventDefault()
      suppressClick = false
      drag = {
        id: event.pointerId,
        startX: event.clientX,
        progress: loop?.progress() || 0,
        scrollLeft: viewport.scrollLeft,
        moved: false,
      }
      sync()
    }
    const pointerMove = (event) => {
      if (!drag || event.pointerId !== drag.id) return
      const delta = event.clientX - drag.startX
      if (!drag.moved) {
        if (Math.abs(delta) < 5) return
        drag.moved = true
        suppressClick = true
        focused = false
        viewport.dataset.dragging = 'true'
        viewport.setPointerCapture(event.pointerId)
      }
      if (loop && distance > 0) {
        // Wrap in either direction so dragging shares the same seamless loop as autoplay.
        viewport.scrollLeft = 0
        loop.progress(gsap.utils.wrap(0, 1, drag.progress + (drag.scrollLeft - delta) / distance))
      } else {
        viewport.scrollLeft = drag.scrollLeft - delta
      }
    }
    const pointerEnd = (event) => {
      if (!drag || event.pointerId !== drag.id) return
      drag = null
      delete viewport.dataset.dragging
      if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId)
      hovered = viewport.matches(':hover')
      sync()
    }
    const click = (event) => {
      if (!suppressClick || event.detail === 0) return
      suppressClick = false
      event.preventDefault()
      event.stopPropagation()
    }
    const preventNativeDrag = (event) => event.preventDefault()
    const focus = (event) => {
      if (!viewport.contains(event.target)) return
      focused = true
      loop?.pause().progress(0)
      gsap.set(strip, { x: 0 })
      const link = event.target.closest('a')
      if (link) {
        const item = link.getBoundingClientRect(),
          bounds = viewport.getBoundingClientRect()
        if (item.left < bounds.left || item.right > bounds.right)
          viewport.scrollLeft += item.left - bounds.left - (bounds.width - item.width) / 2
      }
    }
    const blur = (event) => {
      if (viewport.contains(event.relatedTarget)) return
      focused = false
      viewport.scrollLeft = 0
      sync()
    }
    const resize = new ResizeObserver(rebuild)
    resize.observe(strip.firstElementChild)
    const intersection = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      sync()
    })
    intersection.observe(viewport)
    viewport.addEventListener('pointerenter', enter)
    viewport.addEventListener('pointerleave', leave)
    viewport.addEventListener('pointerdown', pointerDown)
    window.addEventListener('pointermove', pointerMove)
    window.addEventListener('pointerup', pointerEnd)
    window.addEventListener('pointercancel', pointerEnd)
    viewport.addEventListener('lostpointercapture', pointerEnd)
    viewport.addEventListener('click', click, true)
    viewport.addEventListener('dragstart', preventNativeDrag)
    viewport.addEventListener('focusin', focus)
    viewport.addEventListener('focusout', blur)
    document.addEventListener('visibilitychange', sync)
    preference.addEventListener('change', rebuild)
    rebuild()
    document.fonts.ready.then(() => {
      if (!disposed) rebuild()
    })
    return () => {
      disposed = true
      loop?.kill()
      gsap.set(strip, { clearProps: 'transform' })
      resize.disconnect()
      intersection.disconnect()
      viewport.removeEventListener('pointerenter', enter)
      viewport.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointermove', pointerMove)
      window.removeEventListener('pointerup', pointerEnd)
      window.removeEventListener('pointercancel', pointerEnd)
      viewport.removeEventListener('lostpointercapture', pointerEnd)
      if (drag && viewport.hasPointerCapture(drag.id)) viewport.releasePointerCapture(drag.id)
      delete viewport.dataset.dragging
      viewport.removeEventListener('pointerdown', pointerDown)
      viewport.removeEventListener('click', click, true)
      viewport.removeEventListener('dragstart', preventNativeDrag)
      viewport.removeEventListener('focusin', focus)
      viewport.removeEventListener('focusout', blur)
      document.removeEventListener('visibilitychange', sync)
      preference.removeEventListener('change', rebuild)
      syncPlayback.current = null
    }
  }, [])

  useLayoutEffect(() => {
    pausedRef.current = paused
    syncPlayback.current?.()
  }, [paused])

  return (
    <div className="partner-marquee">
      <div
        ref={root}
        className="partner-marquee-viewport"
        role="region"
        aria-label="Partneri filma"
        onPointerDown={(event) => {
          if (event.pointerType === 'touch') setPaused(true)
        }}
      >
        <div ref={track} className="partner-marquee-track">
          {[false, true].map((duplicate) => (
            <div className="partner-marquee-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {partners.map((partner) => (
                <FilmLink
                  to="/partners"
                  className={`partner-marquee-logo partner-marquee-logo--${partner.mark}`}
                  key={partner.name}
                  aria-label={`Partneri — ${partner.name}`}
                  tabIndex={duplicate ? -1 : 0}
                >
                  <img src={partner.src} alt={partner.name} draggable="false" loading="lazy" />
                </FilmLink>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="partner-marquee-caption page-padding">
        <button
          className="partner-marquee-pause eyebrow"
          disabled={reduced}
          aria-label={
            reduced ? 'Kretanje je isključeno' : paused ? 'Pokreni traku partnera' : 'Pauziraj traku partnera'
          }
          aria-pressed={paused || reduced}
          onClick={() => setPaused((value) => !value)}
        >
          {reduced ? 'KRETANJE ISKLJUČENO' : paused ? 'POKRENI' : 'PAUZA'}
          {paused || reduced ? (
            <Icon name="play" size={12} />
          ) : (
            <span className="partner-pause-icon" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  )
}
