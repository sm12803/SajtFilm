import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from './UI'
import { lockDocumentScroll } from '../lib/scrollLock'
export default function Modal({ children, title, onClose, className = '' }) {
  const dialog = useRef(null)
  const closeRef = useRef(onClose)
  useLayoutEffect(() => { closeRef.current = onClose }, [onClose])
  useEffect(() => {
    const previous = document.activeElement
    const releaseScroll = lockDocumentScroll()
    const main = document.getElementById('root')
    main.inert = true
    dialog.current.focus()
    const keyboard = event => {
      if (event.key === 'Escape') closeRef.current()
      if (event.key !== 'Tab') return
      const elements = [...dialog.current.querySelectorAll('a[href], button:not([disabled]), input, video[controls], [tabindex="0"]')]
      const first = elements[0], last = elements.at(-1)
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog.current)) { event.preventDefault(); first?.focus() }
    }
    document.addEventListener('keydown', keyboard)
    return () => {
      releaseScroll()
      main.inert = false
      document.removeEventListener('keydown', keyboard)
      previous?.focus({ preventScroll: true })
    }
  }, [])
  return createPortal(<div className="modal-backdrop" onClick={event => { if (event.target === event.currentTarget) onClose() }}><div ref={dialog} className={`modal ${className}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1}><div className="modal-header"><h2 id="modal-title">{title}</h2><button className="round-button" onClick={onClose} aria-label="Close dialog"><Icon name="x" size={20} /></button></div>{children}</div></div>, document.body)
}
