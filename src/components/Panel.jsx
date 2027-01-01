import { useEffect, useRef } from 'react'

// A full-screen block of the chip. Stays mounted, so a half-typed message
// survives closing it.
export default function Panel({ id, title, open, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) {
      dialog.showModal()
      dialog.scrollTop = 0
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-title`}
      className="panel"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="p-6 sm:p-10">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id={`${id}-title`} className="text-3xl font-bold sm:text-5xl">{title}</h2>
          <button type="button" aria-label="Close" onClick={() => ref.current.close()} className="text-4xl leading-none text-gold hover:text-white">
            ×
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
