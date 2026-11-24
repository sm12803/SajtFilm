import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Each instance owns its animations. Route cleanup never kills another section's triggers.
export default function usePartnerReveals(root, introReady = true) {
  const heroIntro = useRef(null)
  const ready = useRef(introReady)
  useLayoutEffect(() => {
    ready.current = introReady
    if (introReady) heroIntro.current?.play()
  }, [introReady])

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    let disposed = false
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const node = root.current
      const hero = node.querySelector('.partners-hero')
      if (hero) {
        // Start with the route reveal, rather than playing unseen behind its cover.
        const timeline = gsap.timeline({ paused: true })
          .fromTo(hero.querySelector('.partners-hero-kicker'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.22)
          .fromTo(hero.querySelectorAll('.sponsor-mask > span'), { yPercent: 105 }, { yPercent: 0, duration: 0.85, stagger: 0.08, ease: 'power3.out' }, 0.25)
          .fromTo(hero.querySelector('.partners-hero-summary'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, 0.45)
          .fromTo(node.querySelectorAll('.partners-header, .partners-hero-bottom, .partners-hero-edge'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.04, ease: 'power2.out' }, 0.38)
        heroIntro.current = timeline
        if (ready.current) timeline.play()
      }
      node.querySelectorAll('[data-partner-reveal]').forEach(element => {
        if (hero?.contains(element)) return
        const lines = element.querySelectorAll('.sponsor-mask > span')
        const trigger = { trigger: element, start: 'top 92%', once: true }
        if (lines.length) {
          gsap.fromTo(lines, { yPercent: 115, rotate: 2 }, { yPercent: 0, rotate: 0, stagger: 0.11, duration: 1.15, ease: 'power4.out', scrollTrigger: trigger })
        } else {
          gsap.fromTo(element, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: trigger })
        }
      })
      node.querySelectorAll('[data-partner-cards]').forEach(group => {
        gsap.fromTo(group.children, { opacity: 0, y: 42 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: group, start: 'top 90%', once: true } })
      })
      return () => { heroIntro.current = null }
    }, root)
    document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; media.revert() }
  }, [root])
}
