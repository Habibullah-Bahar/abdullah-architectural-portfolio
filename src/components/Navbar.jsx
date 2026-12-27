import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { headerLinks } from '../data/navigation'
import { profile } from '../data/profile'
import Logo from './Logo'

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the menu is open: lock scroll, trap focus, close on Escape or desktop width
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const desktop = window.matchMedia('(min-width: 1024px)')
    root.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current.focus()
        return
      }
      if (e.key !== 'Tab') return
      const items = [...headerRef.current.querySelectorAll('a[href], button')].filter(
        (el) => el.offsetParent !== null,
      )
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    const onResize = () => desktop.matches && setOpen(false)

    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      root.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  const close = () => {
    document.documentElement.style.overflow = '' // unlock before the anchor jump
    setOpen(false)
  }

  const linkProps = (id) => ({
    href: `#${id}`,
    onClick: close,
    'aria-current': active === id ? 'location' : undefined,
  })

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-white/10 bg-navy' : 'border-transparent bg-transparent'
      }`}
    >
      <a href="#home" className="skip-link">Skip to content</a>

      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:h-[72px] lg:px-12"
      >
        <a href="#home" onClick={close} className="flex items-center gap-3">
          <Logo className="h-9 w-9 shrink-0" />
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold text-offwhite">
              {profile.name}
            </span>
            <span className="hidden text-xs text-mist min-[375px]:block">Architectural design</span>
          </span>
        </a>

        <ul className="hidden items-center gap-5 lg:flex xl:gap-8">
          {headerLinks.map((link) => (
            <li key={link.id}>
              <a {...linkProps(link.id)} className="nav-link">{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contact" onClick={close} className="btn btn-outline hidden !min-h-11 sm:inline-flex">
            Let&apos;s Talk
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center text-offwhite lg:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
          id="mobile-menu"
          inert={!open}
          className={`mobile-menu ${open ? 'is-open' : ''} hero-grid fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-navy px-4 py-6 sm:px-8 lg:hidden`}
        >
          <ul>
            {headerLinks.map((link) => (
              <li key={link.id}>
                <a
                  {...linkProps(link.id)}
                  className={`flex min-h-14 items-center border-b border-white/10 text-2xl ${
                    active === link.id ? 'text-gold' : 'text-offwhite'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={close} className="btn btn-primary mt-8 w-full">
            Let&apos;s Talk
          </a>
      </div>
    </header>
  )
}
