import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Each instance owns its animations. Route cleanup never kills another section's triggers.
export default function usePartnerReveals(root) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    let disposed = false
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const node = root.current
      node.querySelectorAll('[data-partner-reveal]').forEach(element => {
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
    }, root)
    document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; media.revert() }
  }, [root])
}
