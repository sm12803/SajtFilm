import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CinematicImage from '../components/CinematicImage'
import HorizontalShowcase from '../components/HorizontalShowcase'
import Modal from '../components/Modal'
import { ChapterLabel, Icon } from '../components/UI'
import FilmLink from '../components/FilmLink'
import useCinematicMotion from '../hooks/useCinematicMotion'
import { images, productionStories, setFrames, setSecrets, currentYear } from '../lib/content'
import { useFilmNavigation } from '../lib/navigation'

function SetSecrets() {
  const [active, setActive] = useState(null)
  const root = useRef(null)
  useEffect(() => {
    const animation = gsap.timeline({ onComplete: () => { if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ScrollTrigger.refresh() } })
    root.current.querySelectorAll('.secret-panel').forEach((panel, i) => {
        const open = active === i
        animation.to(panel, { height: open ? 'auto' : 0, opacity: open ? 1 : 0, duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.55, ease: 'power3.inOut', overwrite: true }, 0)
      })
    return () => animation.kill()
  }, [active])
  return <section className="secrets-section section-padding" id="secrets" aria-labelledby="secrets-title" ref={root}>
    <ChapterLabel number="04" title="SECRETS FROM THE SET" right="THERE’S ALWAYS MORE TO THE STORY" />
    <div className="section-heading"><h2 id="secrets-title" className="section-title" data-reveal>LOOK A<br />LITTLE <span className="outline-text">CLOSER.</span></h2><p className="section-intro" data-reveal>Five things you wouldn’t know<br />from watching the film.</p></div>
    <div className="secrets-list">{setSecrets.map((secret, i) => <article className={`secret-item ${active === i ? 'is-open' : ''}`} key={secret.title}>
      <h3><button aria-expanded={active === i} aria-controls={`secret-panel-${i}`} id={`secret-button-${i}`} onClick={() => setActive(active === i ? null : i)}><span className="secret-number eyebrow">0{i + 1}</span><span className="secret-name"><small className="eyebrow">{secret.label}</small>{secret.title}</span><span className="secret-toggle"><Icon name="plus" size={24} /></span></button></h3>
      <div className="secret-panel" id={`secret-panel-${i}`} role="region" aria-labelledby={`secret-button-${i}`} inert={active !== i || undefined} aria-hidden={active !== i}><p>{secret.text}</p></div>
    </article>)}</div>
    <p className="production-disclosure eyebrow">PRODUCTION JOURNAL / FICTIONAL STORIES & ILLUSTRATIVE PHOTOGRAPHY</p>
  </section>
}

export default function BehindTheScenes() {
  const { transitioning } = useFilmNavigation()
  const root = useRef(null)
  const [selected, setSelected] = useState(null)
  const motion = useCinematicMotion(root, false, selected !== null || transitioning)
  const scrollTo = event => { event.preventDefault(); motion.current?.scrollTo('#making'); window.history.replaceState(window.history.state, '', '#making') }
  useEffect(() => {
    if (selected === null) return
    const keyboard = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
      event.preventDefault()
      setSelected(index => (index + (event.key === 'ArrowRight' ? 1 : -1) + setFrames.length) % setFrames.length)
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  }, [selected])

  return <div className="film-site behind-site" ref={root} id="top">
    <a className="skip-link" href="#making">Skip to the making of</a>
    <header className="site-header behind-header"><FilmLink to="/" className="wordmark" aria-label="After Dark — return to the film">A<span className="wordmark-cut">/</span>D<span className="wordmark-dot">.</span></FilmLink><span className="eyebrow behind-header-label">AN AFTER DARK PRODUCTION JOURNAL</span><FilmLink to="/" className="header-trailer">BACK TO THE FILM <Icon name="arrow-up-right" size={16} /></FilmLink></header>
    <main>
      <section className="hero behind-hero" aria-labelledby="behind-title">
        <CinematicImage src={images.making} alt="A film reel and camera, an invitation into the craft of filmmaking" priority atmosphere className="hero-background behind-background" />
        <div className="hero-shade" />
        <div className="behind-hero-content page-padding"><span className="hero-kicker eyebrow"><i className="red-dot" />ON THE OTHER SIDE OF THE FRAME</span><h1 className="behind-title" id="behind-title" tabIndex={-1} aria-label="Behind the Dark">{['BEHIND', 'THE DARK'].map(word => <span className="behind-title-line" key={word} aria-hidden="true">{word.split('').map((letter, i) => <span className="hero-letter" key={i}>{letter === ' ' ? '\u00a0' : letter}</span>)}</span>)}</h1><div className="hero-under-title"><p>Every frame has a story.</p><span className="eyebrow">THE PEOPLE. THE PROCESS.<br />THE THINGS YOU NEVER SAW.</span></div></div>
        <div className="behind-hero-bottom page-padding hero-bottom"><span className="eyebrow muted">A FILM BY ADRIAN CROSS<br />A WORLD BUILT TOGETHER.</span><a href="#making" className="scroll-cue eyebrow" onClick={scrollTo}>STEP INSIDE <span className="scroll-line"><Icon name="arrow-down" size={17} /></span></a></div>
        <div className="hero-edge"><span>AFTER DARK / THE MAKING OF</span><span>PRODUCTION JOURNAL — VOL. 01</span></div>
      </section>

      <section className="making-section section-padding" id="making" aria-labelledby="making-title">
        <ChapterLabel number="01" title="THE MAKING OF" right="BEFORE THERE WAS A FIRST FRAME" />
        <div className="section-heading"><h2 id="making-title" className="section-title" data-reveal>FIRST, THERE<br />WAS A <span className="outline-text">FEELING.</span></h2><p className="section-intro" data-reveal>A few fragments of an idea.<br />An entire world waiting inside.</p></div>
        {productionStories.map(story => <article className="making-story" key={story.number}>
          <div className="making-visual" data-mask><CinematicImage src={story.image} alt={story.alt} parallax /><div className="image-caption eyebrow"><span>PRODUCTION STUDY / {story.number}</span><span>AFTER DARK</span></div><span className="image-cross top-left">+</span></div>
          <div className="making-copy"><span className="eyebrow red" data-reveal>{story.number} / {story.kicker}</span><h3 data-reveal>{story.title.split('\n').map((line, i) => <span key={i}>{line}</span>)}</h3><p className="story-lead" data-reveal>{story.copy}</p><p className="body-copy" data-reveal>{story.detail}</p></div>
        </article>)}
      </section>

      <HorizontalShowcase id="on-set" number="02" chapter="ON SET" right="THE MOMENTS BETWEEN THE TAKES" title={<>OUTSIDE<br />THE <span className="outline-text">FRAME.</span></>} intro={<>A location. A light. A moment.<br />The world before the story.</>} label="on-set photograph" footer="THE ORIGINAL FRAGMENTS / LOCATION & ATMOSPHERE STUDIES" motion={motion} className="on-set-section">
        {setFrames.map((frame, i) => <button className={`gallery-frame gallery-frame-${i + 1}`} key={frame.title} onClick={() => setSelected(i)} aria-label={`Enlarge ${frame.caption.toLowerCase()}`}><div className="gallery-image-wrap" data-mask><CinematicImage src={frame.image} alt={frame.alt} className="gallery-image" /><span className="frame-view"><Icon name="expand" size={20} /></span><span className="frame-time eyebrow">{frame.note}</span></div><span className="frame-caption"><span><small>0{i + 1} /</small>{frame.caption}</span><Icon name="arrow-up-right" size={18} /></span></button>)}
      </HorizontalShowcase>

      <section className="director-section section-padding" id="director" aria-labelledby="director-title">
        <ChapterLabel number="03" title="DIRECTOR’S NOTES" right="IN CONVERSATION WITH ADRIAN CROSS" />
        <div className="director-layout"><div className="director-visual" data-mask><CinematicImage src={images.director} alt="A recording studio with carefully arranged sound equipment, illustrating the director’s creative workspace" parallax /><span className="director-photo-caption eyebrow">THE WORKSPACE / WHERE THE SILENCE TAKES SHAPE</span></div><div className="director-copy"><span className="eyebrow red" data-reveal>A NOTE FROM THE DIRECTOR</span><h2 className="section-title" id="director-title" data-reveal>“DARKNESS<br />IS A WAY<br />OF <span className="outline-text">SEEING.</span>”</h2><p className="story-lead" data-reveal>“I wanted to make a film that stays with you on the walk home. Not because of what you saw. Because of what you almost saw.”</p><p className="body-copy" data-reveal>“We talked a lot about restraint. Where to leave the camera. When to let a room remain empty. How much of a face you need to see before you start inventing the rest. For me, the audience is always the last collaborator.”</p><div className="director-signoff" data-reveal><span>Adrian Cross</span><small className="eyebrow">WRITER OF SHADOWS. DIRECTOR OF AFTER DARK.</small></div></div></div>
      </section>

      <SetSecrets />

      <section className="back-to-film" aria-labelledby="continue-title"><CinematicImage src={images.hero} alt="" atmosphere className="return-background" parallax /><div className="return-shade" /><div className="back-to-film-content"><span className="eyebrow" data-reveal>NOW YOU KNOW WHAT LIVES BETWEEN THE FRAMES.</span><h2 className="section-title" id="continue-title" data-reveal>THE STORY<br /><span className="outline-text">CONTINUES.</span></h2><FilmLink to="/" className="return-link" data-reveal><span>RETURN TO THE DARK</span><span className="return-arrow"><Icon name="arrow-up-right" size={26} /></span></FilmLink><span className="eyebrow muted" data-reveal>SOME SECRETS ARE BETTER LEFT IN THE DARK.</span></div><div className="hero-edge"><span>© {currentYear} NOCTURNE PICTURES</span><span>A FICTIONAL FILM EXPERIENCE.</span></div></section>
    </main>
    {selected !== null && <Modal title={setFrames[selected].caption} onClose={() => setSelected(null)} className="modal-gallery"><CinematicImage src={setFrames[selected].image} alt={setFrames[selected].alt} className="lightbox-image" atmosphere /><div className="lightbox-controls"><button className="round-button" aria-label="Previous photograph" onClick={() => setSelected((selected + setFrames.length - 1) % setFrames.length)}><Icon name="arrow-left" size={20} /></button><span className="eyebrow">0{selected + 1} / 0{setFrames.length}<br /><span className="muted">{setFrames[selected].note}</span></span><button className="round-button" aria-label="Next photograph" onClick={() => setSelected((selected + 1) % setFrames.length)}><Icon name="arrow-right" size={20} /></button></div><p className="modal-note">CONCEPT PHOTOGRAPHY / {setFrames[selected].title}</p></Modal>}
  </div>
}
