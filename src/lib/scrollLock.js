// Dialogs and route transitions can overlap. Restore the original body style
// only after every owner has released its lock, regardless of effect order.
let owners = 0
let originalOverflow = ''

export function lockDocumentScroll() {
  if (owners === 0) originalOverflow = document.body.style.overflow
  owners += 1
  document.body.style.overflow = 'hidden'
  let released = false
  return () => {
    if (released) return
    released = true
    owners -= 1
    if (owners === 0) document.body.style.overflow = originalOverflow
  }
}
