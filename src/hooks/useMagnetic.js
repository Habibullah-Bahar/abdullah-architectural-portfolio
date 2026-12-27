import { useEffect } from 'react'

// Buttons (.btn) lean a few pixels toward the mouse. One delegated listener.
export default function useMagnetic() {
  useEffect(() => {
    const allow = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let button = null
    let rect = null
    let frame = 0

    const reset = () => {
      cancelAnimationFrame(frame)
      if (button) button.style.translate = ''
      button = null
    }
    const move = (e) => {
      const next = allow.matches ? e.target.closest?.('.btn') : null
      if (next !== button) {
        reset()
        button = next
        rect = button?.getBoundingClientRect()
      }
      if (!button) return
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (button) button.style.translate = `${dx}px ${dy}px`
      })
    }

    document.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', reset, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    return () => {
      reset()
      document.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [])
}
