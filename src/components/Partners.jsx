import { useRef } from 'react'
import { Icon } from './UI'
import FilmLink from './FilmLink'
import PartnerMarquee from './PartnerMarquee'
import usePartnerReveals from '../hooks/usePartnerReveals'
import { partners } from '../lib/trecaSmena'
import '../partners-panel.css'

export default function Partners() {
  const root = useRef(null)
  usePartnerReveals(root)
  return (
    <section ref={root} className="partners-panel" id="gallery" aria-labelledby="partners-title">
      <div className="partners-panel-heading page-padding">
        <h2 className="partners-panel-title" id="partners-title" data-partner-reveal>
          LJUDI IZ SENKE
        </h2>
        <div className="partners-panel-copy" data-partner-reveal>
          <p>Upoznajte ljude koji su pomogli da se Treća smena realizuje</p>
          <FilmLink to="/partners" className="partners-panel-link">
            PARTNERI FILMA <Icon name="arrow-up-right" size={18} />
          </FilmLink>
        </div>
      </div>
      <PartnerMarquee partners={partners} />
    </section>
  )
}
