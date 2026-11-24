import { useEffect, useRef, useState } from 'react'
import { Icon, MagneticButton, ChapterLabel } from './components/UI'
import CinematicImage from './components/CinematicImage'
import Modal from './components/Modal'
import useCinematicMotion from './hooks/useCinematicMotion'
import { frames, images, currentYear } from './lib/content'
import { characters, film } from './lib/trecaSmena'
import HeroPortal from './components/HeroPortal'
import Partners from './components/Partners'
import { useFilmNavigation } from './lib/navigation'
import './App.css'
import './treca-smena.css'

const navItems = [['The story', 'story'], ['The characters', 'characters'], ['The partners', 'gallery']]

export default function App() {
  const { hasVisitedHome, transitioning } = useFilmNavigation()
  const root = useRef(null)
  const [intro, setIntro] = useState(() => !hasVisitedHome.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollTarget, setScrollTarget] = useState(null)
  const [activeCharacter, setActiveCharacter] = useState(0)
  const [modal, setModal] = useState(null)
  const [videoError, setVideoError] = useState(false)
  const [copied, setCopied] = useState(false)
  const motion = useCinematicMotion(root, intro, Boolean(modal) || menuOpen || transitioning)
  const character = characters[activeCharacter]

  useEffect(() => {
    if (!intro) return
    const timeout = window.setTimeout(() => setIntro(false), 2400)
    return () => window.clearTimeout(timeout)
  }, [intro])

  useEffect(() => {
    if (!menuOpen) return
    const firstLink = document.querySelector('.mobile-menu nav a')
    firstLink?.focus({ preventScroll: true })
    const close = event => {
      if (event.key === 'Escape') setMenuOpen(false)
      if (event.key !== 'Tab') return
      const links = [...document.querySelectorAll('.site-header a, .site-header button, .mobile-menu a')].filter(element => element.getClientRects().length)
      const first = links[0], last = links.at(-1)
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    const desktop = window.matchMedia('(min-width: 761px)')
    const closeOnDesktop = event => { if (event.matches) setMenuOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    window.addEventListener('keydown', close)
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      window.removeEventListener('keydown', close)
      document.querySelector('.menu-toggle')?.focus({ preventScroll: true })
    }
  }, [menuOpen])

  useEffect(() => {
    if (!scrollTarget || menuOpen || intro || modal || transitioning) return
    // Menu cleanup restores focus and restarts Lenis, which cancels an active scroll.
    // Wait until those effects finish before moving to the selected section.
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(scrollTarget)
      if (target) {
        if (motion.current) motion.current.scrollTo(`#${scrollTarget}`)
        else target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
        window.history.replaceState(window.history.state, '', `#${scrollTarget}`)
      }
      setScrollTarget(null)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [scrollTarget, menuOpen, intro, modal, transitioning, motion])

  useEffect(() => {
    if (modal?.type !== 'gallery') return
    const navigateStill = event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const direction = event.key === 'ArrowRight' ? 1 : -1
      setModal(current => ({ ...current, index: (current.index + direction + frames.length) % frames.length }))
    }
    window.addEventListener('keydown', navigateStill)
    return () => window.removeEventListener('keydown', navigateStill)
  }, [modal?.type])

  const navigate = (event, id) => {
    event.preventDefault()
    setScrollTarget(id)
    setMenuOpen(false)
  }
  const openTrailer = () => { setMenuOpen(false); setVideoError(false); setModal({ type: 'trailer' }) }
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href.split('#')[0]); setCopied(true) }
    catch { setCopied(false) }
  }

  return (
    <div ref={root} className="film-site treca-smena-home" id="top">
      <a className="skip-link" href="#story">Skip to the story</a>
      {intro && <div className="intro" aria-hidden="true">
        <CinematicImage {...film.hero} sizes="(max-aspect-ratio: 16/9) 200vh, 110vw" alt="" className="intro-image" priority atmosphere />
        <div className="intro-vignette" />
        <span className="eyebrow intro-credit">NOCTURNE PICTURES PRESENTS</span>
        <div className="intro-title" lang="sr-Latn">{film.title.split('').map((letter, i) => <span key={i} style={{ '--i': i }}>{letter === ' ' ? '\u00a0' : letter}</span>)}</div>
        <div className="intro-loading"><span>SETTING THE SCENE</span><span>{film.year}</span><i /></div>
        <button className="intro-skip" tabIndex={-1} onClick={() => setIntro(false)}>SKIP INTRO <Icon name="arrow-right" size={14} /></button>
      </div>}
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Treća smena, back to top" onClick={e => navigate(e, 'top')}>T<span className="wordmark-cut">/</span>S<span className="wordmark-dot">.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([title, id], i) => <a href={`#${id}`} key={id} onClick={e => navigate(e, id)}><span className="nav-number">0{i + 1}</span>{title}</a>)}</nav>
        <div className="header-actions"><button className="header-trailer" onClick={openTrailer}>WATCH TRAILER <Icon name="arrow-up-right" size={16} /></button><button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'x' : 'menu'} size={24} /></button></div>
      </header>
      {menuOpen && <div className="mobile-menu" id="mobile-menu"><span className="eyebrow">FIND YOUR WAY THROUGH THE DARK</span><nav aria-label="Mobile navigation">{[...navItems, ['The release', 'release']].map(([title, id], i) => <a key={id} href={`#${id}`} onClick={e => navigate(e, id)}><sup>0{i + 1}</sup>{title}<Icon name="arrow-up-right" /></a>)}</nav><span className="eyebrow muted">ONLY IN CINEMAS · {film.year}</span></div>}
      <main inert={menuOpen || undefined}>
        <section className="hero" aria-labelledby="hero-title">
          <CinematicImage {...film.hero} sizes="(max-aspect-ratio: 16/9) 200vh, 110vw" alt="Sava pred zidom sa fotografijama muzičkih legendi u filmu Treća smena" className="hero-background" priority atmosphere />
          <div className="hero-shade" />
          <div className="hero-content page-padding">
            <div className="hero-kicker"><span className="eyebrow director-credit">A FILM BY ADRIAN CROSS</span></div>
            <div className="hero-title-wrap">
              <h1 id="hero-title" className="hero-title" aria-label="Treća smena" lang="sr-Latn" tabIndex={-1}><span aria-hidden="true">{'TREĆA'.split('').map((letter, i) => <span className="hero-letter" key={i}>{letter}</span>)}</span><span className="title-gap" aria-hidden="true" /><span aria-hidden="true">{'SMENA'.split('').map((letter, i) => <span className="hero-letter" key={i}>{letter}</span>)}</span><span className="title-period" aria-hidden="true">.</span></h1>
              <HeroPortal />
            </div>
            <div className="hero-under-title"><p lang="sr-Latn">Duga <em>noć.</em></p><span className="hero-coordinates eyebrow" lang="sr-Latn" title="Centar Niša: 43.321204176620434, 21.895688522425434">43°19′16.3″ N<br />21°53′44.5″ E</span></div>
          </div>
          <div className="hero-bottom page-padding">
            <MagneticButton className="trailer-cta" onClick={openTrailer}><span className="play-disc"><Icon name="play" size={19} fill="currentColor" /></span><span>WATCH TRAILER<small>YOUR FIRST LOOK INTO THE DARK</small></span><span className="trailer-duration">PREVIEW</span></MagneticButton>
            <div className="hero-release"><span className="eyebrow">ONLY IN CINEMAS</span><span>{film.year}</span></div>
            <a className="scroll-cue eyebrow" href="#story" onClick={e => navigate(e, 'story')}><span>SCROLL TO<br />UNCOVER</span><span className="scroll-line"><Icon name="arrow-down" size={17} /></span></a>
          </div>
          <div className="hero-edge"><span>NOT EVERYTHING STAYS BURIED.</span><span>THE TRUTH HAS A DARK SIDE.</span></div>
        </section>
        <section className="story-section section-padding" id="story" aria-labelledby="story-title" tabIndex={-1}>
          <ChapterLabel number="01" title="THE STORY" right="EVERY CITY HAS ITS SECRETS" />
          <div className="story-heading"><span className="story-small eyebrow" data-reveal>THE PAST NEVER<br />REALLY LEAVES YOU.</span><h2 id="story-title" className="section-title" lang="sr-Latn" data-reveal>OVDE SVE POSTAJE<br /><span className="muted-title">ČUDNIJE I ČUDNIJE</span><br />I ČUDNIJE<span className="red-period">…</span></h2></div>
          <div className="story-layout">
            <div className="story-visual" data-mask><CinematicImage {...film.story} sizes="(max-width: 760px) 88vw, 44vw" alt="Sava ispred izloga sa dvojicom muškaraca, kadar iz filma Treća smena" className="story-image" parallax /><span className="image-cross top-left">+</span><span className="image-cross bottom-right">+</span><div className="image-caption eyebrow"><span>03:17 AM</span></div><span className="story-vertical eyebrow">SOMEWHERE BETWEEN MEMORY AND REALITY.</span></div>
            <div className="story-copy"><span className="eyebrow red" data-reveal>IT STARTED WITH A DISAPPEARANCE.</span><div className="film-synopsis" lang="sr-Latn">{film.synopsis.map((paragraph, i) => <p key={i} className={i === 0 ? 'story-lead' : 'body-copy'} data-reveal>{paragraph}</p>)}</div><a className="text-link" href="#characters" onClick={e => navigate(e, 'characters')} data-reveal>EVERYONE HAS SOMETHING TO HIDE <Icon name="arrow-down-right" size={20} /></a><div className="story-meta" data-reveal><div><span>DIRECTED BY</span><strong>Adrian Cross</strong></div><div><span>GENRE</span><strong>Psychological thriller</strong></div></div></div>
          </div>
          <div className="story-quote" data-reveal><span className="quote-mark">“</span><p>What if the one person<br />you can't trust <em>is yourself?</em></p><span className="eyebrow">— ETHAN COLE</span></div>
        </section>
        <section className="character-section section-padding" id="characters" aria-labelledby="characters-title">
          <ChapterLabel number="02" title="THE CHARACTERS" right="TWO LIVES. ONE BURIED TRUTH." />
          <div className="section-heading"><h2 id="characters-title" className="section-title" data-reveal>EVERYONE<br />CASTS A <span className="outline-text">SHADOW.</span></h2><p className="section-intro" data-reveal>No one is who they seem.<br />Get closer. Look again.</p></div>
          <div className="character-cards" onKeyDown={event => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
            event.preventDefault()
            const next = event.key === 'Home' ? 0 : event.key === 'End' ? characters.length - 1 : (activeCharacter + (event.key === 'ArrowRight' ? 1 : characters.length - 1)) % characters.length
            setActiveCharacter(next)
            event.currentTarget.querySelectorAll('button')[next]?.focus()
          }}>{characters.map((item, i) => <button key={item.name} className={`character-card ${activeCharacter === i ? 'is-active' : ''}`} aria-pressed={activeCharacter === i} aria-label={`${item.actor} kao ${item.name}`} onClick={() => setActiveCharacter(i)} onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) setActiveCharacter(i) }} onFocus={() => setActiveCharacter(i)}><CinematicImage src={item.src} srcSet={item.srcSet} sizes="(max-width: 760px) 88vw, 45vw" alt={item.alt} className="character-portrait" /><span className="character-shade" /><span className="character-index eyebrow">0{i + 1} / {item.role}</span><span className="character-card-bottom" lang="sr-Latn"><span><span className="eyebrow character-role">{item.actor} kao</span><span className="character-name">{item.name}</span></span><span className="character-arrow"><Icon name="arrow-up-right" size={24} /></span></span></button>)}</div>
          <div className="character-dossier" aria-live="polite" aria-atomic="true"><span className="dossier-label eyebrow"><i className="red-dot" />SUBJECT 0{activeCharacter + 1}<br /><span>NOTHING TO HIDE?</span></span><p key={character.name} className="character-description" lang="sr-Latn">{character.description}</p><div className="character-controls"><button className="round-button" aria-label="Previous character" onClick={() => setActiveCharacter((activeCharacter + characters.length - 1) % characters.length)}><Icon name="arrow-left" size={18} /></button><span className="eyebrow">0{activeCharacter + 1} <span className="muted">/ {String(characters.length).padStart(2, '0')}</span></span><button className="round-button" aria-label="Next character" onClick={() => setActiveCharacter((activeCharacter + 1) % characters.length)}><Icon name="arrow-right" size={18} /></button></div></div>
        </section>
        <Partners />
        <section className="trailer-section" id="trailer" aria-labelledby="trailer-title">
          <CinematicImage src={images.trailer} alt="A city disappearing into darkness and mist" className="trailer-background" parallax atmosphere /><div className="trailer-shade" />
          <div className="trailer-top page-padding eyebrow"><span>04 / THE FIRST LOOK</span><span>TURN THE LIGHTS DOWN.</span></div>
          <div className="trailer-content"><span className="eyebrow" data-reveal>SOME THINGS HAVE TO BE SEEN.</span><h2 id="trailer-title" className="section-title" data-reveal>DON'T LOOK<br /><span className="outline-text">AWAY.</span></h2><MagneticButton className="large-play" aria-label="Play the After Dark trailer preview" onClick={openTrailer}><span className="play-orbit" /><Icon name="play" size={28} fill="currentColor" /></MagneticButton><span className="eyebrow trailer-play-label">WATCH THE TRAILER <span className="muted">/ DEMO PREVIEW</span></span></div>
          <div className="trailer-bottom page-padding eyebrow"><span>YOUR NEXT OBSESSION BEGINS HERE.</span><span>SEE IT. QUESTION EVERYTHING.</span></div>
        </section>
        <section className="release-section section-padding" id="release" aria-labelledby="release-title"><ChapterLabel number="05" title="THE RELEASE" right="SOME SECRETS CAN'T STAY HIDDEN FOREVER" /><div className="release-glow" /><div className="release-content"><span className="eyebrow" data-reveal>EXPERIENCE IT IN CINEMAS</span><h2 className="section-title" id="release-title" lang="sr-Latn" data-reveal>MAJKL DŽEKSON<br /><span>JE ŽIV</span></h2><p className="release-date" data-reveal>{film.year}</p></div><div className="production-credit"><span className="studio-mark">NOCTURNE<span>PICTURES</span></span><p>A NOCTURNE PICTURES PRODUCTION · AN ADRIAN CROSS FILM<br /><strong>AFTER DARK</strong> · STORY BY JULIA STERLING · MUSIC BY DANIEL VOSS<br />DIRECTED BY <strong>ADRIAN CROSS</strong></p><span className="format-mark">EXPERIENCE<br /><strong>IN CINEMAS</strong></span></div></section>
      </main>
      <footer className="site-footer page-padding" inert={menuOpen || undefined}><div className="footer-top"><a className="footer-title" href="#top" onClick={e => navigate(e, 'top')}>{film.title}<span>.</span></a><div className="footer-socials"><button aria-label="Share After Dark on Instagram" onClick={() => { setCopied(false); setModal({ type: 'share' }) }}><Icon name="instagram" size={19} /></button><a aria-label="Share After Dark on X" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('Some secrets are better left in the dark. AFTER DARK — October 2027.')}`} target="_blank" rel="noreferrer"><Icon name="twitter" size={19} /></a><button aria-label="Watch trailer" onClick={openTrailer}><Icon name="youtube" size={21} /></button></div><a className="back-top eyebrow" href="#top" onClick={e => navigate(e, 'top')}>BACK TO TOP <span className="round-button"><Icon name="arrow-up" size={18} /></span></a></div><div className="footer-bottom"><span>© {currentYear} NOCTURNE PICTURES. A FICTIONAL FILM EXPERIENCE.</span><button onClick={() => setModal({ type: 'credits' })}>CREDITS & INFORMATION <Icon name="plus" size={12} /></button><span>SOME SECRETS ARE BETTER LEFT IN THE DARK.</span></div></footer>
      {modal && <Modal onClose={() => setModal(null)} title={modal.type === 'trailer' ? 'After Dark — Trailer preview' : modal.type === 'gallery' ? frames[modal.index].title : modal.type === 'share' ? 'Let someone in on the secret.' : 'Behind the experience'} className={`modal-${modal.type}`}>
        {modal.type === 'trailer' && <><div className="video-wrap">{videoError ? <div className="video-fallback"><Icon name="film" size={40} /><h3>THE SIGNAL WENT DARK.</h3><p>The demo video is unavailable. Please check your connection and try again.</p><button className="primary-button" onClick={() => setVideoError(false)}>TRY AGAIN <Icon name="rotate-ccw" size={18} /></button></div> : <video src="https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" controls autoPlay playsInline preload="metadata" poster={images.hero} onError={() => setVideoError(true)} aria-label="Tears of Steel demonstration video"><track kind="captions" src="/demo-captions.vtt" srcLang="en" label="Demo information" default />Your browser does not support video playback.</video>}</div><p className="modal-note">DEMONSTRATION FOOTAGE · TEARS OF STEEL · © BLENDER FOUNDATION · CC BY 3.0<br />Placeholder video for this fictional film concept.</p></>}
        {modal.type === 'gallery' && <><CinematicImage className="lightbox-image" src={frames[modal.index].image} alt={frames[modal.index].alt} atmosphere /><div className="lightbox-controls"><button className="round-button" aria-label="Previous still" onClick={() => setModal({ type: 'gallery', index: (modal.index + frames.length - 1) % frames.length })}><Icon name="arrow-left" size={20} /></button><span className="eyebrow">0{modal.index + 1} / 0{frames.length}<br /><span className="muted">{frames[modal.index].time}</span></span><button className="round-button" aria-label="Next still" onClick={() => setModal({ type: 'gallery', index: (modal.index + 1) % frames.length })}><Icon name="arrow-right" size={20} /></button></div></>}
        {modal.type === 'share' && <div className="share-content"><p>Some secrets deserve to be shared. Copy the link and send it to someone who isn't afraid of the dark.</p><label className="eyebrow" htmlFor="share-url">THE SECRET'S LOCATION</label><input id="share-url" readOnly value={window.location.href.split('#')[0]} onFocus={e => e.target.select()} /><button className="primary-button" onClick={copyLink}><span>{copied ? 'LINK COPIED' : 'COPY LINK'}</span><Icon name={copied ? 'check' : 'copy'} size={18} /></button><p className="modal-note" role="status">{copied ? 'Ready to share on Instagram or with a friend.' : 'You can also select and copy the address above.'}</p></div>}
        {modal.type === 'credits' && <div className="credits-content"><p>AFTER DARK is an original, fictional psychological thriller website concept. The film, characters, production company, and release are illustrative.</p><h3>PHOTOGRAPHY</h3><p>Atmospheric and portrait placeholder photography from <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash</a>. Portraits depict stock models, not the fictional characters or an actual cast. These are not movie promotional photographs.</p><h3>DEMO FOOTAGE</h3><p><a href="https://mango.blender.org/" target="_blank" rel="noreferrer">Tears of Steel</a>, © Blender Foundation, used as demonstration footage under <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noreferrer">CC BY 3.0</a>.</p><h3>TYPE & ICONS</h3><p>Ubuntu Sans by Canonical, under the Ubuntu Font Licence. Icons by Lucide contributors, under the ISC License.</p><h3>YOUR EXPERIENCE</h3><p>No accounts, tracking, or email collection. Your system's reduced motion preference is respected.</p></div>}
      </Modal>}
    </div>
  )
}
