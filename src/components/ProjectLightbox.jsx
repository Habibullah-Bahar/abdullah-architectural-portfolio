import { useEffect, useRef, useState } from 'react'

// Native <dialog> keeps keyboard focus inside and closes on Escape.
export default function ProjectLightbox({ images, index, onChange, onClose }) {
  const ref = useRef(null)
  const startX = useRef(0)
  const [zoom, setZoom] = useState(false)
  const image = images[index]
  const many = images.length > 1
  const step = (n) => {
    setZoom(false)
    onChange((index + n + images.length) % images.length)
  }

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={(e) => {
        if (many && e.key === 'ArrowRight') step(1)
        if (many && e.key === 'ArrowLeft') step(-1)
      }}
      aria-label={image.alt}
      className="lightbox"
    >
      <div className="flex justify-end gap-3 p-3">
        <button type="button" className="btn btn-outline" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? 'Zoom out' : 'Zoom in'}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => ref.current.close()}>Close</button>
      </div>
      <div
        className="min-h-0 flex-1 overflow-auto px-3"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - startX.current
          if (many && !zoom && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
        }}
      >
        <img src={image.src} alt={image.alt} className={zoom ? 'w-[220%] max-w-none bg-white' : 'h-full w-full object-contain'} />
      </div>
      {many && (
        <div className="flex items-center justify-center gap-4 p-3">
          <button type="button" className="btn btn-outline" onClick={() => step(-1)}>Previous</button>
          <span>{index + 1} of {images.length}</span>
          <button type="button" className="btn btn-outline" onClick={() => step(1)}>Next</button>
        </div>
      )}
    </dialog>
  )
}
