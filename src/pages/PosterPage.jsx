import FilmLink from '../components/FilmLink'
import { Icon } from '../components/UI'
import { film } from '../lib/trecaSmena'

export default function PosterPage({ title }) {
  return (
    <main className="poster-page">
      <h1 className="sr-only" tabIndex={-1}>
        {title}
      </h1>
      <img
        src={film.poster}
        alt="Poternica — Traži se Majkl Džekson. Da li ste videli ovog stvora? Poslednji put viđen 25. juna."
        width="1320"
        height="1876"
        fetchPriority="high"
      />
      <FilmLink to="/" className="back-to-film eyebrow">
        <Icon name="arrow-left" size={18} /> POVRATAK NA FILM
      </FilmLink>
    </main>
  )
}
