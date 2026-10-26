import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Icon } from './UI'

export function PartnerMark({ type }) {
  return <svg className="sponsor-mark" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    {type === 'moon' && <><path d="M69 14A40 40 0 1 0 69 86A45 45 0 0 1 69 14Z" fill="currentColor" stroke="none" /><circle cx="79" cy="24" r="3" fill="currentColor" /></>}
    {type === 'diamond' && <><path d="M50 5 95 50 50 95 5 50Z M50 20 80 50 50 80 20 50Z M50 35 65 50 50 65 35 50Z" /><path d="M5 50h90M50 5v90" /></>}
    {type === 'arch' && <><path d="M14 90V43a36 36 0 0 1 72 0v47M28 90V43a22 22 0 0 1 44 0v47M42 90V43a8 8 0 0 1 16 0v47M8 90h84" /><path d="M50 6v84" opacity=".3" /></>}
    {type === 'orbit' && <><circle cx="50" cy="50" r="39" /><circle cx="50" cy="50" r="27" /><circle cx="50" cy="50" r="15" /><path d="m20 80 60-60M20 20l60 60" /><circle cx="50" cy="50" r="3" fill="currentColor" /></>}
    {type === 'signal' && Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${10 + i * 8} ${50 - (6 - Math.abs(5 - i)) * 6}v${(6 - Math.abs(5 - i)) * 12}`} strokeWidth="2" />)}
  </svg>
}

export default function SponsorCard({ partner, index, full = false, prefix = 'sponsor' }) {
  const root = useRef(null)
  useLayoutEffect(() => {
    const card = root.current
    const media = gsap.matchMedia()
    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: 'power2.out' } })
        .to(card, { scale: 1.018, borderColor: '#c9403866', boxShadow: '0 12px 48px -20px #a52c364d' }, 0)
        .to(card.querySelector('.sponsor-logo'), { opacity: 1, y: -5 }, 0)
        .to(card.querySelector('.sponsor-card-arrow'), { x: 3, y: -3, color: '#e86c60' }, 0)
      if (!full) timeline.to(card.querySelector('.sponsor-description'), { opacity: 1, y: 0 }, 0.08)
      let hovered = false
      const update = () => hovered || card.contains(document.activeElement) ? timeline.play() : timeline.reverse()
      const enter = event => { if (event.pointerType === 'mouse') { hovered = true; update() } }
      const leave = () => { hovered = false; update() }
      card.addEventListener('pointerenter', enter)
      card.addEventListener('pointerleave', leave)
      card.addEventListener('focusin', update)
      card.addEventListener('focusout', update)
      return () => {
        card.removeEventListener('pointerenter', enter)
        card.removeEventListener('pointerleave', leave)
        card.removeEventListener('focusin', update)
        card.removeEventListener('focusout', update)
      }
    })
    return () => media.revert()
  }, [full])
  const titleId = `${prefix}-${index}`
  return <article ref={root} className={`sponsor-card${full ? ' sponsor-card--full' : ''}`} tabIndex={0} aria-labelledby={titleId} aria-describedby={`${titleId}-description`}>
    <div className="sponsor-card-top eyebrow"><span>{partner.role}</span><span>0{index + 1}</span></div>
    <div className={`sponsor-logo sponsor-logo--${partner.mark}`} aria-hidden="true"><PartnerMark type={partner.mark} /><span className="sponsor-wordmark">{partner.logo}<small>{partner.detail}</small></span></div>
    <div className="sponsor-card-copy"><div className="sponsor-card-name"><h3 id={titleId}>{partner.name}</h3><span className="sponsor-card-arrow"><Icon name="arrow-up-right" size={21} /></span></div><p className="sponsor-description" id={`${titleId}-description`}>{partner.description}</p></div>
    <span className="sponsor-card-foot eyebrow">AFTER DARK <i /> A SHARED VISION</span>
  </article>
}
