import { ArrowUp } from 'lucide-react'
import { navLinks } from '../data/navigation'
import { profile, contact, socials } from '../data/profile'
import HouseLogo from './HouseLogo'
import { services } from '../data/services'

const link = 'inline-block py-1.5 text-charcoal decoration-gold decoration-2 underline-offset-4 hover:text-navy hover:underline'
const box = 'min-w-0 border-b border-r border-navy/15 p-6'
const head = 'mb-3 font-bold text-navy'

export default function Footer() {
  return (
    <footer id="footer" className="bg-offwhite text-sm [&_a:focus-visible]:outline-navy">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid border-l border-t border-navy/15 sm:grid-cols-2 lg:grid-cols-4">
          <div className={box}>
            <p className="font-display text-xl font-semibold text-navy">{profile.name}</p>
            <HouseLogo className="mt-4 max-w-48" />
            <p className="mt-4 text-charcoal">{profile.title}</p>
          </div>
          <nav aria-label="Footer navigation" className={box}>
            <p className={head}>Quick links</p>
            <ul>{navLinks.map((l) => <li key={l.id}><a className={link} href={`#${l.id}`}>{l.label}</a></li>)}</ul>
          </nav>
          <div className={box}>
            <p className={head}>Services</p>
            <ul>{services.map((s) => <li key={s.id}><a className={link} href="#services">{s.title}</a></li>)}</ul>
          </div>
          <div className={`${box} break-words`}>
            <p className={head}>Contact</p>
            <ul>
              {contact.phone && <li><a className={link} href={`tel:${contact.phone}`}>{contact.phone}</a></li>}
              {contact.email && <li><a className={`${link} break-all`} href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              {socials.facebook && <li><a className={link} href={socials.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-charcoal">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a href="#home" className="inline-flex min-h-11 items-center gap-2 text-navy decoration-gold decoration-2 underline-offset-4 hover:underline">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}
