import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger as scrollTrigger } from 'gsap/ScrollTrigger'
import { lockDocumentScroll } from '../lib/scrollLock'

export default function useCinematicMotion(root, intro, suspended) {
  const controller = useRef(null)
  const lenisRef = useRef(null)
  const pausedRef = useRef(intro || suspended)
  const introRef = useRef(intro)
  const titleMotion = useRef(null)
  useLayoutEffect(() => {
    pausedRef.current = intro || suspended
    introRef.current = intro
    if (!intro) titleMotion.current?.play()
  }, [intro, suspended])

  useEffect(() => {
    const node = root.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const track = node.querySelector('.gallery-track')
    const slides = [...(track?.querySelectorAll('.gallery-frame') || [])]
    const progress = node.querySelector('.gallery-progress span')
    const header = node.querySelector('.site-header')
    let disposed = false, frame = 0, gsapContext, lenis, ticker, galleryTween, gsapActive = false
    const cleanups = []

    const nativeScroll = target => {
      const element = typeof target === 'string' ? document.querySelector(target) : target
      if (!element) return
      const top = element.getBoundingClientRect().top + window.scrollY - (target === '#top' ? 0 : 72)
      window.scrollTo({ top, behavior: reduced.matches ? 'instant' : 'smooth' })
    }
    controller.current = {
      scrollTo: nativeScroll,
      moveGallery: direction => {
        track?.scrollBy({ left: direction * track.clientWidth * 0.72, behavior: reduced.matches ? 'instant' : 'smooth' })
      },
    }

    const galleryProgress = () => {
      if (!track || !progress) return
      const max = track.scrollWidth - track.clientWidth
      progress.style.transform = `scaleX(${max > 0 ? 0.08 + (track.scrollLeft / max) * 0.92 : 1})`
      const width = track.clientWidth
      if (!width) return
      slides.forEach(slide => {
        const center = slide.offsetLeft + slide.offsetWidth / 2 - track.scrollLeft
        const edge = Math.max(0, Math.min(1, (Math.abs(center - width / 2) - width * 0.25) / (width * 0.65)))
        slide.style.setProperty('--slide-opacity', reduced.matches ? 1 : 1 - edge * 0.35)
        slide.style.setProperty('--slide-scale', reduced.matches ? 1 : 1 - edge * 0.025)
      })
    }
    track?.addEventListener('scroll', galleryProgress, { passive: true })
    cleanups.push(() => track?.removeEventListener('scroll', galleryProgress))
    galleryProgress()

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })
    if (!reduced.matches) {
      node.querySelectorAll('[data-reveal], [data-mask]').forEach(element => {
        element.classList.add('reveal-ready')
        observer.observe(element)
      })
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        header.classList.toggle('is-scrolled', window.scrollY > 70)
        if (!gsapActive && !reduced.matches) {
          const hero = node.querySelector('.hero-background')
          if (window.scrollY < window.innerHeight * 1.4) hero.style.transform = `translateY(${window.scrollY * 0.16}px) scale(1.06)`
        }
        frame = 0
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const restoreMotion = () => {
      titleMotion.current = null
      gsapContext?.revert()
      gsapContext = null
      if (ticker) gsap.ticker.remove(ticker)
      lenis?.destroy()
      lenis = null
      lenisRef.current = null
      node.querySelectorAll('.reveal-ready').forEach(element => element.classList.add('is-revealed'))
      node.querySelector('.hero-background').style.transform = ''
      node.classList.remove('has-gsap')
      gsapActive = false
      controller.current = {
        scrollTo: nativeScroll,
        moveGallery: direction => track?.scrollBy({ left: direction * track.clientWidth * 0.72, behavior: reduced.matches ? 'instant' : 'smooth' }),
      }
    }

    const initialize = async () => {
      const modules = await Promise.allSettled([import('lenis')])
      if (disposed || reduced.matches || gsapContext) return
      gsap.registerPlugin(scrollTrigger)
      gsapActive = true
      node.classList.add('has-gsap')
      observer.disconnect()
      // GSAP owns the reveal now. Do not run the fallback CSS transitions on each frame.
      node.querySelectorAll('.reveal-ready').forEach(element => element.classList.remove('reveal-ready'))
      if (modules[0].status === 'fulfilled') {
        const Lenis = modules[0].value.default
        lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: false, anchors: false, prevent: element => element.closest?.('.modal-backdrop, .gallery-track') })
        lenisRef.current = lenis
        lenis.on('scroll', scrollTrigger.update)
        ticker = time => lenis.raf(time * 1000)
        gsap.ticker.add(ticker)
        gsap.ticker.lagSmoothing(0)
        if (pausedRef.current) lenis.stop()
      }
      gsapContext = gsap.context(() => {
        const media = gsap.matchMedia()
        media.add('(prefers-reduced-motion: no-preference)', () => {
          const heroTimeline = gsap.timeline({ paused: introRef.current })
          titleMotion.current = heroTimeline
          heroTimeline.fromTo('.hero-title',
            { yPercent: 100, clipPath: 'inset(0 0 100%)', opacity: 0 },
            { yPercent: 0, clipPath: 'inset(0 0 0%)', opacity: 1, duration: 1, ease: 'power4.out' })
            .fromTo('.hero-kicker, .hero-under-title, .hero-bottom', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, '-=0.7')
          if (node.querySelector('.intro-title')) {
            gsap.fromTo('.intro-title img', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'power3.out' })
          }
          // Lenis already smooths the scroll. A second delay makes the photo drift after it stops.
          gsap.fromTo('.hero-background', { scale: 1.12, yPercent: 0 }, {
            scale: 1.03, yPercent: 16, ease: 'none',
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
          })
          // Set the starting styles before the first visible frame, even on a fast menu scroll.
          const reveal = (element, from, to) => {
            gsap.fromTo(element, from, {
              ...to,
              immediateRender: true,
              scrollTrigger: { trigger: element, start: 'top bottom', once: true },
            })
          }
          gsap.utils.toArray('[data-reveal]').forEach(element => {
            reveal(element, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' })
          })
          gsap.utils.toArray('[data-mask]').forEach(element => {
            reveal(element, { clipPath: 'inset(16% 0px)' }, { clipPath: 'inset(0% 0px)', ease: 'power2.out', duration: 1.6 })
          })
          gsap.utils.toArray('[data-parallax]').forEach(element => {
            const target = element.querySelector('img') || element.querySelector('.image-fallback')
            gsap.fromTo(target, { yPercent: -7, scale: 1.14 }, { yPercent: 7, scale: 1.14, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true } })
          })
          if (node.querySelector('.release-date')) gsap.fromTo('.release-date', { letterSpacing: '0.12em' }, { letterSpacing: '0.025em', ease: 'none', scrollTrigger: { trigger: '.release-content', start: 'top 85%', end: 'center center', scrub: 1 } })
        })
        media.add('(min-width: 1000px) and (min-height: 780px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
          if (!track) return
          node.classList.add('has-pinned-gallery')
          const distance = () => track.scrollWidth - track.clientWidth
          galleryTween = gsap.to(track, {
            scrollLeft: distance, ease: 'none',
            scrollTrigger: {
              trigger: '.gallery-stage', start: 'top top', end: () => `+=${distance() * 1.05}`,
              pin: true, scrub: 0.8, invalidateOnRefresh: true,
              onUpdate: self => { progress.style.transform = `scaleX(${0.08 + self.progress * 0.92})` },
            },
          })
          return () => { galleryTween = null; node.classList.remove('has-pinned-gallery') }
        })
      }, node)
      controller.current = {
        scrollTo: target => { if (lenis) lenis.scrollTo(target, { offset: target === '#top' ? 0 : -72, duration: 1.4, force: true }); else nativeScroll(target) },
        moveGallery: direction => {
          const trigger = galleryTween?.scrollTrigger
          if (trigger) {
            const next = Math.max(0, Math.min(1, trigger.progress + direction / (node.querySelectorAll('.gallery-frame').length - 1)))
            const position = trigger.start + next * (trigger.end - trigger.start)
            if (lenis) lenis.scrollTo(position, { duration: 1.2 }); else window.scrollTo({ top: position, behavior: 'smooth' })
          } else track?.scrollBy({ left: direction * track.clientWidth * 0.72, behavior: reduced.matches ? 'instant' : 'smooth' })
        },
      }
      document.fonts.ready.then(() => { if (!disposed) scrollTrigger.refresh(true) })
      node.querySelectorAll('img').forEach(image => {
        // A synchronous refresh cancels native smooth scrolling when a lazy image loads.
        const refresh = () => scrollTrigger.refresh(true)
        image.addEventListener('load', refresh, { once: true })
        cleanups.push(() => image.removeEventListener('load', refresh))
      })
    }
    const fallback = error => {
      if (import.meta.env.DEV) console.warn('Cinematic motion is using native scrolling.', error)
      restoreMotion()
    }
    initialize().catch(fallback)
    const handlePreference = () => { galleryProgress(); if (reduced.matches) restoreMotion(); else initialize().catch(fallback) }
    reduced.addEventListener('change', handlePreference)
    return () => {
      disposed = true
      observer.disconnect()
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      reduced.removeEventListener('change', handlePreference)
      cleanups.forEach(cleanup => cleanup())
      restoreMotion()
      controller.current = null
    }
  }, [root])

  useEffect(() => {
    const releaseScroll = suspended ? lockDocumentScroll() : null
    if (suspended || intro) lenisRef.current?.stop()
    else lenisRef.current?.start()
    return () => releaseScroll?.()
  }, [suspended, intro])

  return controller
}
