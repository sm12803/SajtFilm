import { Link } from 'react-router-dom'
import { useFilmNavigation } from '../lib/navigation'

export default function FilmLink({ to, children, className = '', portalRef, ...props }) {
  const { travel } = useFilmNavigation()
  return <Link to={to} className={className} {...props} onClick={event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    travel(to, portalRef?.current?.getBoundingClientRect(), event.currentTarget)
  }}>{children}</Link>
}
