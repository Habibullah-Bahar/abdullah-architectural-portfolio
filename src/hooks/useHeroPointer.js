import { useEffect, useRef } from 'react'

// Spotlight and grid depth. The rAF loop stops as soon as the pointer settles.
export default function useHeroPointer() {
  const ref = useRef(null)

  useEffect(() => {
    const hero = ref.current
    const spot = hero.querySelector('.hero-spot')
    const grid = hero.querySelector('.hero-spot-grid')
    const depth = hero.querySelector('.hero-depth')
    const allow = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let frame = 0
    let x = 0, y = 0, tx = 0, ty = 0, w = 0, h = 0

    const tick = () => {
      x += (tx - x) * 0.14
      y += (ty - y) * 0.14
      const sx = x - 180
      const sy = y - 180
      spot.style.transform = `translate3d(${sx}px, ${sy}px, 0)`
      grid.style.transform = `translate3d(${-sx}px, ${-sy}px, 0)` // keeps grid still
      depth.style.transform = `translate3d(${(x / w - 0.5) * -16}px, ${(y / h - 0.5) * -16}px, 0)`
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0
    }

    const move = (e) => {
      if (!allow.matches || e.pointerType === 'touch') return
      const r = hero.getBoundingClientRect()
      tx = e.clientX - r.left
      ty = e.clientY - r.top
      w = r.width
      h = r.height
      if (!spot.classList.contains('is-on')) {
        x = tx
        y = ty
        spot.classList.add('is-on')
      }
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const leave = () => spot.classList.remove('is-on')

    // Pause the floating decorations when the hero is off screen
    const observer = new IntersectionObserver(([entry]) => {
      hero.classList.toggle('is-offscreen', !entry.isIntersecting)
    })
    observer.observe(hero)
    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', leave)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
    }
  }, [])

  return ref
}
