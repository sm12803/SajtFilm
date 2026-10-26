import { useRef } from 'react'
import { Icon } from './UI'
import FilmLink from './FilmLink'
import PartnerMarquee from './PartnerMarquee'
import usePartnerReveals from '../hooks/usePartnerReveals'
import { partners } from '../lib/content'
import '../partners.css'
import '../partners-panel.css'

export default function Partners() {
  const root = useRef(null)
  usePartnerReveals(root)
  return <section ref={root} className="partners-panel" id="gallery" aria-labelledby="believers-title">
    <svg className="partners-panel-signature" viewBox="0 0 1600 650" fill="none" aria-hidden="true">
      <g transform="translate(-60 110) rotate(-15 650 260)" stroke="currentColor" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M80 375C135 280 350 20 370 52C402 102 224 326 158 413C302 164 473 88 417 202C400 237 314 287 245 315C418 202 465 266 353 348C229 438 95 503 58 463C18 421 105 326 151 304" />
        <path d="M420 348C504 315 542 254 505 254C469 255 420 347 465 365C494 379 553 327 587 290" />
        <path d="M548 360C592 271 727 31 712 7C694-22 631 98 606 158C577 227 551 316 573 343C590 363 624 339 652 309" />
        <path d="M641 351L693 264M713 225L718 215" />
        <path d="M685 345C766 310 802 252 767 252C733 252 684 347 731 360C759 369 808 327 837 292" />
        <path d="M827 268C812 293 806 326 813 349C832 341 882 290 917 253" />
        <path d="M901 339C981 303 1025 247 989 246C952 243 899 336 946 352C975 363 1031 320 1064 281" />
        <path d="M1047 341L1104 252C1088 289 1108 292 1148 262" />
        <path d="M1160 244C1093 282 1157 295 1158 314C1157 339 1096 359 1096 337M80 513C289 445 752 385 1090 390" />
      </g>
    </svg>
    <div className="partners-panel-heading page-padding">
      <h2 className="partners-panel-title" id="believers-title" aria-label="The people behind the dark" data-partner-reveal><span className="sponsor-mask"><span>THE PEOPLE</span></span><span className="sponsor-mask"><span>BEHIND THE DARK</span></span></h2>
      <div className="partners-panel-copy" data-partner-reveal><p>Every story begins with those who believe in it. Meet the people who helped bring AFTER DARK to life.</p><FilmLink to="/partners" className="partners-panel-link">EXPLORE OUR PARTNERS <Icon name="arrow-up-right" size={18} /></FilmLink></div>
    </div>
    <PartnerMarquee partners={partners} />
  </section>
}
