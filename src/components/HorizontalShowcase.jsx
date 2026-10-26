import { useRef } from 'react'
import { ChapterLabel, Icon } from './UI'

export default function HorizontalShowcase({ id, number, chapter, right, title, intro, label, footer, motion, children, className = '' }) {
  const root = useRef(null)
  const cursor = useRef(null)
  const move = direction => motion.current?.moveGallery(direction)
  return <section ref={root} className={`gallery-section ${className}`} id={id} aria-labelledby={`${id}-title`}>
    <div className="gallery-stage section-padding">
      <ChapterLabel number={number} title={chapter} right={right} />
      <div className="section-heading gallery-heading">
        <h2 id={`${id}-title`} className="section-title" data-reveal>{title}</h2>
        <div className="gallery-heading-aside"><p className="section-intro" data-reveal>{intro}</p><div className="gallery-arrows"><button className="round-button" aria-label={`Previous ${label}`} onClick={() => move(-1)}><Icon name="arrow-left" size={18} /></button><button className="round-button" aria-label={`Next ${label}`} onClick={() => move(1)}><Icon name="arrow-right" size={18} /></button></div></div>
      </div>
      <div className="gallery-window" onPointerMove={event => {
        if (event.pointerType !== 'mouse') return
        const box = event.currentTarget.getBoundingClientRect()
        cursor.current.style.transform = `translate3d(${event.clientX - box.left}px, ${event.clientY - box.top}px, 0)`
      }}>
        <div className="gallery-track" data-lenis-prevent tabIndex={0} role="region" aria-label={`${label}. Swipe or use Left and Right arrow keys.`} onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1) }
        }}>{children}</div>
        <span ref={cursor} className="showcase-cursor" aria-hidden="true"><span><Icon name="arrow-left" size={14} />EXPLORE<Icon name="arrow-right" size={14} /></span></span>
      </div>
      <div className="gallery-bottom eyebrow"><span><i className="red-dot" />{footer}</span><span className="gallery-scroll-hint">SCROLL TO EXPLORE <Icon name="move-right" size={18} /></span></div>
      <div className="gallery-progress"><span /></div>
    </div>
  </section>
}
