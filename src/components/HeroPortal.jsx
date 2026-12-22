import { useRef } from 'react'
import FilmLink from './FilmLink'
import { Icon } from './UI'
import { film } from '../lib/trecaSmena'

export default function HeroPortal() {
  const slit = useRef(null)
  return (
    <div className="hero-portal">
      <FilmLink to="/behind-the-scenes" className="portal-trigger" portalRef={slit}>
        <span className="portal-window" ref={slit} aria-hidden="true">
          <img src={film.trailer.src} alt="" />
        </span>
        <span className="portal-label">
          <span>Radno vreme <Icon name="arrow-up-right" size={16} /></span>
          <small>BTS filma Treća smena</small>
        </span>
      </FilmLink>
    </div>
  )
}
