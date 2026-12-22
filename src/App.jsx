import { useEffect, useRef, useState } from 'react'
import { Icon, ChapterLabel } from './components/UI'
import CinematicImage from './components/CinematicImage'
import Modal from './components/Modal'
import useCinematicMotion from './hooks/useCinematicMotion'
import { characters, film } from './lib/trecaSmena'
import HeroPortal from './components/HeroPortal'
import Partners from './components/Partners'
import { useFilmNavigation } from './lib/navigation'
import './App.css'
import './treca-smena.css'

const navItems = [
  ['Priča', 'story'],
  ['Likovi', 'characters'],
  ['Partneri', 'gallery'],
]

function Credits() {
  return (
    <p>
      CDC STUDIO · {film.authors}
      <br />
      Priča Ognjena Randjelovića · Muzika {film.music} · Režija {film.director}
    </p>
  )
}

export default function App() {
  const { hasVisitedHome, transitioning } = useFilmNavigation()
  const root = useRef(null)
  const [intro, setIntro] = useState(
    () => !hasVisitedHome.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollTarget, setScrollTarget] = useState(null)
  const [activeCharacter, setActiveCharacter] = useState(0)
  const [modal, setModal] = useState(null)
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
    const close = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
      if (event.key !== 'Tab') return
      const links = [...document.querySelectorAll('.site-header a, .site-header button, .mobile-menu a')].filter(
        (element) => element.getClientRects().length,
      )
      const first = links[0],
        last = links.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 761px)')
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false)
    }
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
        else
          target.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          })
        window.history.replaceState(window.history.state, '', `#${scrollTarget}`)
      }
      setScrollTarget(null)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [scrollTarget, menuOpen, intro, modal, transitioning, motion])

  const navigate = (event, id) => {
    event.preventDefault()
    setScrollTarget(id)
    setMenuOpen(false)
  }
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href.split('#')[0])
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div ref={root} className="film-site treca-smena-home" id="top">
      <a className="skip-link" href="#story">
        Pređi na priču
      </a>
      {intro && (
        <div className="intro">
          <CinematicImage
            {...film.hero}
            sizes="(max-aspect-ratio: 16/9) 200vh, 110vw"
            alt=""
            className="intro-image"
            priority
            atmosphere
          />
          <div className="intro-vignette" />
          <span className="eyebrow intro-credit">CDC STUDIO PREDSTAVLJA</span>
          <div className="intro-title">
            <img src={film.logo} alt="" />
          </div>
          <div className="intro-loading">
            <span>TREĆA SMENA</span>
            <span>{film.year}</span>
            <i />
          </div>
          <button className="intro-skip" onClick={() => setIntro(false)}>
            PRESKOČI <Icon name="arrow-right" size={14} />
          </button>
        </div>
      )}
      <header className="site-header" inert={intro || undefined}>
        <a className="wordmark" href="#top" aria-label="Treća smena, na vrh" onClick={(e) => navigate(e, 'top')}>
          <img src={film.logo} alt="" />
        </a>
        <nav className="desktop-nav" aria-label="Glavna navigacija">
          {navItems.map(([title, id], i) => (
            <a href={`#${id}`} key={id} onClick={(e) => navigate(e, id)}>
              <span className="nav-number">0{i + 1}</span>
              {title}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-trailer" href="#trailer" onClick={(e) => navigate(e, 'trailer')}>
            TRAILER USKORO <Icon name="arrow-down-right" size={16} />
          </a>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? 'Zatvori meni' : 'Otvori meni'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={24} />
          </button>
        </div>
      </header>
      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <span className="eyebrow">TREĆA SMENA</span>
          <nav aria-label="Mobilna navigacija">
            {[...navItems, ['Trejler', 'trailer'], ['Uskoro', 'release']].map(([title, id], i) => (
              <a key={id} href={`#${id}`} onClick={(e) => navigate(e, id)}>
                <sup>0{i + 1}</sup>
                {title}
                <Icon name="arrow-up-right" />
              </a>
            ))}
          </nav>
          <span className="eyebrow muted">STIŽE · {film.year}</span>
        </div>
      )}
      <main inert={intro || menuOpen || undefined}>
        <section className="hero" aria-labelledby="hero-title">
          <CinematicImage
            {...film.hero}
            sizes="(max-aspect-ratio: 16/9) 200vh, 110vw"
            alt="Sava pred zidom sa fotografijama muzičkih legendi u filmu Treća smena"
            className="hero-background"
            priority
            atmosphere
          />
          <div className="hero-shade" />
          <div className="hero-content page-padding">
            <div className="hero-kicker">
              <span className="eyebrow director-credit">{film.authors}</span>
            </div>
            <div className="hero-title-wrap">
              <h1 id="hero-title" className="hero-title" tabIndex={-1}>
                <img
                  className="title-first"
                  src={film.titleLogo}
                  width="3002"
                  height="453"
                  alt="Treća smena"
                  fetchPriority="high"
                />
                <img className="title-second" src={film.titleLogo} width="3002" height="453" alt="" />
              </h1>
              <HeroPortal />
            </div>
            <div className="hero-under-title">
              <p lang="sr-Latn">
                Duga <em>noć.</em>
              </p>
              <span
                className="hero-coordinates eyebrow"
                lang="sr-Latn"
                title="Centar Niša: 43.321204176620434, 21.895688522425434"
              >
                43°19′16.3″ N<br />
                21°53′44.5″ E
              </span>
            </div>
          </div>
          <div className="hero-bottom page-padding">
            <a className="trailer-cta" href="#trailer" onClick={(e) => navigate(e, 'trailer')}>
              <span className="round-button">
                <Icon name="film" size={20} />
              </span>
              TRAILER USKORO
            </a>
            <div className="hero-release">
              <span className="eyebrow">STIŽE</span>
              <span>{film.year}</span>
            </div>
            <a className="scroll-cue eyebrow" href="#story" onClick={(e) => navigate(e, 'story')}>
              <span>
                OTKRIJ
                <br />
                PRIČU
              </span>
              <span className="scroll-line">
                <Icon name="arrow-down" size={17} />
              </span>
            </a>
          </div>
        </section>
        <section className="story-section section-padding" id="story" aria-labelledby="story-title" tabIndex={-1}>
          <ChapterLabel number="01" title="PRIČA" />
          <div className="story-heading">
            <span className="story-small eyebrow" data-reveal>
              ŠTA JE TVOJ LEGAT?
            </span>
            <h2 id="story-title" className="section-title" lang="sr-Latn" data-reveal>
              OVDE SVE POSTAJE
              <br />
              <span className="muted-title">ČUDNIJE I ČUDNIJE</span>
              <br />I ČUDNIJE<span className="red-period">…</span>
            </h2>
          </div>
          <div className="story-layout">
            <div className="story-visual" data-mask>
              <CinematicImage
                {...film.story}
                sizes="(max-width: 760px) 88vw, 44vw"
                alt="Sava ispred izloga sa dvojicom muškaraca, kadar iz filma Treća smena"
                className="story-image"
                parallax
              />
              <span className="image-cross top-left">+</span>
              <span className="image-cross bottom-right">+</span>
              <div className="image-caption eyebrow">
                <span>03:17</span>
              </div>
            </div>
            <div className="story-copy">
              <div className="film-synopsis" lang="sr-Latn">
                {film.synopsis.map((paragraph, i) => (
                  <p key={i} className={i === 0 ? 'story-lead' : 'body-copy'} data-reveal>
                    {paragraph}
                  </p>
                ))}
              </div>
              <a className="text-link" href="#characters" onClick={(e) => navigate(e, 'characters')} data-reveal>
                nisu mrtvi, kriju se. <Icon name="arrow-down-right" size={20} />
              </a>
              <div className="story-meta" data-reveal>
                <div>
                  <span>Režija</span>
                  <strong>{film.director}</strong>
                </div>
                <div>
                  <span>Žanr</span>
                  <strong>{film.genre}</strong>
                </div>
              </div>
            </div>
          </div>
          <div className="story-quote" data-reveal>
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <p>Svi smo mi ludi ovde</p>
          </div>
        </section>
        <section className="character-section section-padding" id="characters" aria-labelledby="characters-title">
          <ChapterLabel number="02" title="LIKOVI" right="OD DVOJE ŽIVIH, JEDAN MRTAV" />
          <div className="section-heading">
            <h2 id="characters-title" className="section-title" data-reveal>
              LEGAT I <span className="outline-text">ZVEZDA</span>
            </h2>
            <p className="section-intro" data-reveal>
              Niko nije onakav kakvim se čini
            </p>
          </div>
          <div
            className="character-cards"
            onKeyDown={(event) => {
              if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
              event.preventDefault()
              const next =
                event.key === 'Home'
                  ? 0
                  : event.key === 'End'
                    ? characters.length - 1
                    : (activeCharacter + (event.key === 'ArrowRight' ? 1 : characters.length - 1)) %
                      characters.length
              setActiveCharacter(next)
              event.currentTarget.querySelectorAll('button')[next]?.focus()
            }}
          >
            {characters.map((item, i) => (
              <button
                key={item.name}
                className={`character-card ${activeCharacter === i ? 'is-active' : ''}`}
                aria-pressed={activeCharacter === i}
                aria-label={`${item.actor} kao ${item.name}`}
                onClick={() => setActiveCharacter(i)}
                onMouseEnter={() => {
                  if (window.matchMedia('(hover: hover)').matches) setActiveCharacter(i)
                }}
                onFocus={() => setActiveCharacter(i)}
              >
                <CinematicImage
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes="(max-width: 760px) 88vw, 45vw"
                  alt={item.alt}
                  className="character-portrait"
                />
                <span className="character-shade" />
                <span className="character-index eyebrow">
                  0{i + 1} / {item.role}
                </span>
                <span className="character-card-bottom" lang="sr-Latn">
                  <span>
                    <span className="eyebrow character-role">{item.actor} kao</span>
                    <span className="character-name">{item.name}</span>
                  </span>
                  <span className="character-arrow">
                    <Icon name="arrow-up-right" size={24} />
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div className="character-dossier" aria-live="polite" aria-atomic="true">
            <span className="dossier-label eyebrow">
              <i className="red-dot" />
              LIK 0{activeCharacter + 1}
            </span>
            <p key={character.name} className="character-description" lang="sr-Latn">
              {character.description}
            </p>
            <div className="character-controls">
              <button
                className="round-button"
                aria-label="Prethodni lik"
                onClick={() => setActiveCharacter((activeCharacter + characters.length - 1) % characters.length)}
              >
                <Icon name="arrow-left" size={18} />
              </button>
              <span className="eyebrow">
                0{activeCharacter + 1}{' '}
                <span className="muted">/ {String(characters.length).padStart(2, '0')}</span>
              </span>
              <button
                className="round-button"
                aria-label="Sledeći lik"
                onClick={() => setActiveCharacter((activeCharacter + 1) % characters.length)}
              >
                <Icon name="arrow-right" size={18} />
              </button>
            </div>
          </div>
        </section>
        <Partners />
        <section className="trailer-section" id="trailer" aria-labelledby="trailer-title">
          <CinematicImage
            {...film.trailer}
            sizes="100vw"
            alt="Noćni saobraćaj na osvetljenoj ulici"
            className="trailer-background"
            parallax
            atmosphere
          />
          <div className="trailer-shade" />
          <div className="trailer-top page-padding eyebrow">
            <span>04 / TREJLER</span>
          </div>
          <div className="trailer-content">
            <h2 id="trailer-title" className="section-title" data-reveal>
              TRAILER
              <br />
              <span className="outline-text">USKORO</span>
            </h2>
          </div>
          <div className="trailer-bottom page-padding eyebrow">
            <span>smena počinje</span>
            <span>ništa niste videli</span>
          </div>
        </section>
        <section className="release-section section-padding" id="release" aria-labelledby="release-title">
          <ChapterLabel number="05" title="USKORO" />
          <div className="release-glow" />
          <div className="release-content">
            <h2 className="section-title" id="release-title" data-reveal>
              MAJKL DŽEKSON
              <br />
              <span>JE ŽIV</span>
            </h2>
            <p className="release-date" data-reveal>
              {film.year}
            </p>
          </div>
          <div className="production-credit">
            <img src={film.studioLogo} alt="CDC Studio" loading="lazy" />
            <Credits />
          </div>
        </section>
      </main>
      <footer className="site-footer page-padding" inert={intro || menuOpen || undefined}>
        <div className="footer-top">
          <a className="footer-title" href="#top" onClick={(e) => navigate(e, 'top')}>
            <img src={film.logo} alt="Treća smena" />
          </a>
          <div className="footer-socials">
            <button
              aria-label="Kopiraj link za Instagram ili druge mreže"
              onClick={() => {
                setCopied(false)
                setModal('share')
              }}
            >
              <Icon name="instagram" size={19} />
            </button>
            <a
              aria-label="Podeli film na mreži X"
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(film.title + ' — ' + film.tagline + ' ' + film.year)}&url=${encodeURIComponent(window.location?.origin || '')}`}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="twitter" size={19} />
            </a>
          </div>
          <a className="back-top eyebrow" href="#top" onClick={(e) => navigate(e, 'top')}>
            NA VRH{' '}
            <span className="round-button">
              <Icon name="arrow-up" size={18} />
            </span>
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {film.year} CDC STUDIO</span>
          <button onClick={() => setModal('credits')}>
            O FILMU <Icon name="plus" size={12} />
          </button>
          <span>NOĆAS SE NIŠTA NIJE DOGODILO</span>
        </div>
      </footer>
      {modal && (
        <Modal
          onClose={() => setModal(null)}
          title={modal === 'share' ? 'Podeli film' : 'Treća smena'}
          className={`modal-${modal}`}
        >
          {modal === 'share' ? (
            <div className="share-content">
              <label className="eyebrow" htmlFor="share-url">
                LINK DO FILMA
              </label>
              <input
                id="share-url"
                readOnly
                value={window.location.href.split('#')[0]}
                onFocus={(e) => e.target.select()}
              />
              <button className="primary-button" onClick={copyLink}>
                <span>{copied ? 'KOPIRANO' : 'KOPIRAJ LINK'}</span>
                <Icon name={copied ? 'check' : 'copy'} size={18} />
              </button>
              <p className="modal-note" role="status">
                {copied ? 'Link je kopiran.' : 'Link možeš i ručno da označiš i kopiraš.'}
              </p>
            </div>
          ) : (
            <div className="credits-content">
              <Credits />
              <h3>ULOGE</h3>
              {characters.map((item) => (
                <p key={item.name}>
                  {item.actor} kao {item.name}
                </p>
              ))}
              <h3>ŽANR</h3>
              <p>{film.genre}</p>
            </div>
          )}
        </Modal>
      )}
    </div>
  )
}
