import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FilmLink from '../components/FilmLink'
import SponsorCard from '../components/SponsorCard'
import { ChapterLabel, Icon } from '../components/UI'
import { partners, currentYear } from '../lib/content'
import { useFilmNavigation } from '../lib/navigation'
import usePartnerReveals from '../hooks/usePartnerReveals'
import '../App.css'
import '../partners.css'

function PartnerGroup({ title, id, number, label, intro, items, offset }) {
  return <section className="partner-group section-padding" id={id} aria-labelledby={`${id}-title`}>
    <ChapterLabel number={number} title={label} right="A SHARED VISION / AFTER DARK" />
    <div className="partner-group-heading"><h2 className="sponsor-title" id={`${id}-title`} data-partner-reveal><span className="sponsor-mask"><span>{title}</span></span></h2><p data-partner-reveal>{intro}</p></div>
    <div className={`partner-page-grid ${items.length === 2 ? 'partner-page-grid--main' : ''}`} data-partner-cards>{items.map((partner, i) => <div key={partner.name}><SponsorCard partner={partner} index={i + offset} prefix={id} full /></div>)}</div>
  </section>
}

export default function PartnersPage() {
  const root = useRef(null)
  const smooth = useRef(null)
  const { transitioning, transitionPhase } = useFilmNavigation()
  const suspended = useRef(transitioning)
  usePartnerReveals(root, transitionPhase !== 'covering')
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let disposed = false, lenis, ticker
      import('lenis').then(({ default: Lenis }) => {
        if (disposed) return
        lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: false, anchors: true })
        smooth.current = lenis
        lenis.on('scroll', ScrollTrigger.update)
        ticker = time => lenis.raf(time * 1000)
        gsap.ticker.add(ticker)
        if (suspended.current) lenis.stop()
      }).catch(() => { /* Native scrolling remains available if smooth scrolling cannot load. */ })
      gsap.fromTo('.partners-hero-beam', { xPercent: -30, opacity: 0.45 }, { xPercent: 30, opacity: 0.8, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      return () => { disposed = true; if (ticker) gsap.ticker.remove(ticker); lenis?.destroy(); smooth.current = null }
    }, root)
    return () => media.revert()
  }, [])
  useEffect(() => {
    suspended.current = transitioning
    if (transitioning) smooth.current?.stop()
    else smooth.current?.start()
  }, [transitioning])

  return <div className="film-site partners-page" ref={root} id="top">
    <a className="skip-link" href="#main-sponsors">Skip to the partners</a>
    <header className="partners-header page-padding"><FilmLink to="/" className="wordmark" aria-label="After Dark — return to homepage">A<span className="wordmark-cut">/</span>D<span className="wordmark-dot">.</span></FilmLink><span className="eyebrow">INDEPENDENT CINEMA. COLLECTIVE BELIEF.</span><FilmLink to="/" className="header-trailer">BACK TO THE FILM <Icon name="arrow-up-right" size={17} /></FilmLink></header>
    <main>
      <section className="partners-hero page-padding" aria-labelledby="partners-page-title">
        <div className="partners-hero-aperture" aria-hidden="true"><div className="partners-hero-beam" /><span>AD / 03</span></div>
        <div className="partners-hero-content"><span className="eyebrow partners-hero-kicker" data-partner-reveal><i className="red-dot" />THE BELIEVERS / AFTER DARK</span><h1 className="partners-page-title" id="partners-page-title" tabIndex={-1} data-partner-reveal>{['THE PEOPLE', 'BEHIND THE', 'STORY'].map((line, i) => <span className={`sponsor-mask${i === 2 ? ' partners-story-line' : ''}`} key={line}><span>{line}{i === 2 && <b>.</b>}</span></span>)}</h1><div className="partners-hero-summary" data-partner-reveal><p>Every story begins with<br />those who believe in it.</p><span className="eyebrow">BEFORE THE FIRST FRAME.<br />BEYOND THE FINAL CREDIT.</span></div></div>
        <div className="partners-hero-bottom"><span className="eyebrow">A FILM IS NEVER<br />MADE ALONE.</span><a href="#main-sponsors" className="sponsor-explore">MEET THE BELIEVERS <Icon name="arrow-down" size={20} /></a></div>
        <div className="partners-hero-edge eyebrow"><span>AFTER DARK / WITH GRATITUDE</span><span>01 — 05</span></div>
      </section>
      <PartnerGroup id="main-sponsors" number="01" label="MAIN SPONSORS" title="THE FIRST BELIEVERS." intro="They saw a world in the shadows. And helped us bring it to the screen." items={partners.slice(0, 2)} offset={0} />
      <PartnerGroup id="supporting-partners" number="02" label="SUPPORTING PARTNERS" title="EVERY DETAIL MATTERS." intro="The craft, the care, the quiet contributions that make a story whole." items={partners.slice(2)} offset={2} />
      <section className="partners-thanks section-padding" aria-labelledby="partners-thanks-title"><ChapterLabel number="03" title="WITH GRATITUDE" right="EVERY NAME BELONGS IN THE STORY" /><div className="partners-thanks-content"><span className="eyebrow red" data-partner-reveal>TO EVERYONE WHO BELIEVED.</span><h2 className="sponsor-title" id="partners-thanks-title" data-partner-reveal><span className="sponsor-mask"><span>YOU HELPED US</span></span><span className="sponsor-mask"><span>FIND THE <em>LIGHT.</em></span></span></h2><p data-partner-reveal>To our donors, our creative partners, and every person who stood behind this story: thank you. Your belief gave us the freedom to take a risk, stay curious, and follow the film into the dark.</p><span className="partners-signature" data-partner-reveal>The AFTER DARK team</span><FilmLink to="/" className="sponsor-explore" data-partner-reveal>RETURN TO HOMEPAGE <Icon name="arrow-up-right" size={21} /></FilmLink></div></section>
    </main>
    <footer className="partners-page-footer page-padding"><span className="eyebrow">© {currentYear} AFTER DARK / A FICTIONAL FILM EXPERIENCE</span><p>All sponsor names and original marks shown here are fictional placeholders, created for this film concept. No real company affiliation is implied.</p></footer>
  </div>
}
