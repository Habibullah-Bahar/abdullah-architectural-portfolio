import { useEffect, useState } from 'react'
import { Phone, MessageCircle, Mail } from 'lucide-react'
import { contact } from '../data/profile'
import { services } from '../data/services'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import FacebookIcon from './FacebookIcon'

const digits = (v) => v.replace(/\D/g, '')
const empty = { name: '', email: '', type: '', land: '', message: '' }
const fields = [
  ['name', 'Full name', { placeholder: 'Your full name', autoComplete: 'name' }],
  ['email', 'Email address', { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' }],
  ['type', 'Project type', {}],
  ['land', 'Land size (optional)', { placeholder: 'For example, 3 katha' }],
  ['message', 'Message', { rows: 6, placeholder: 'Tell us about your land, rooms and ideas' }],
]

function check(v) {
  const errors = {}
  if (!v.name.trim()) errors.name = 'Enter your name'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Enter an email like you@example.com'
  if (!v.type) errors.type = 'Choose a project type'
  if (!v.message.trim()) errors.message = 'Write a short message'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [draft, setDraft] = useState(null)

  // "Discuss this service" links preselect the project type
  useEffect(() => {
    const pick = (e) => setValues((v) => ({ ...v, type: e.detail }))
    window.addEventListener('discuss', pick)
    return () => window.removeEventListener('discuss', pick)
  }, [])

  const change = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: undefined })
    setDraft(null)
  }

  // Check one field when the visitor leaves it
  const blur = (e) => {
    const key = e.target.name
    if (values[key].trim()) setErrors({ ...errors, [key]: check(values)[key] })
  }

  const submit = (e) => {
    e.preventDefault()
    const found = check(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return e.currentTarget.elements[first].focus()
    const via = e.nativeEvent.submitter?.value || (contact.whatsapp ? 'whatsapp' : 'email')
    const text = fields
      .filter(([key]) => values[key].trim())
      .map(([key, label]) => `${label.replace(' (optional)', '')}: ${values[key].trim()}`)
      .join('\n')
    const href = via === 'whatsapp'
      ? `https://wa.me/${digits(contact.whatsapp)}?text=${encodeURIComponent(text)}`
      : `mailto:${contact.email}?subject=${encodeURIComponent('Project enquiry: ' + values.type)}&body=${encodeURIComponent(text)}`
    setDraft({ href, app: via === 'whatsapp' ? 'WhatsApp' : 'your email app' })
    if (via === 'whatsapp') window.open(href, '_blank', 'noopener,noreferrer')
    else window.location.href = href
  }

  const direct = [
    contact.whatsapp && ['WhatsApp', contact.whatsapp, `https://wa.me/${digits(contact.whatsapp)}?text=${encodeURIComponent(contact.whatsappMessage)}`, MessageCircle],
    contact.phone && ['Phone', contact.phone, `tel:+${digits(contact.phone)}`, Phone],
    contact.email && ['Email', contact.email, `mailto:${contact.email}`, Mail],
    contact.facebook && ['Facebook', 'Visit profile', contact.facebook, FacebookIcon],
  ].filter(Boolean)

  return (
    <section id="contact" className="contact-dark hero-grid bg-navy py-16 md:py-24 xl:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[5fr_7fr]">
        <div>
          <SectionHeading dark title="Let’s discuss your project" intro="Contact Abdullah directly, or prepare a message with the form." />
          <ul className="mt-8 divide-y divide-gold/25 border-y border-gold/25">
            {direct.map(([label, value, href, Icon]) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex min-h-16 items-center gap-4 py-3 hover:underline">
                  <Icon size={22} aria-hidden="true" className="shrink-0 text-gold" />
                  <span className="min-w-0">
                    <span className="block text-sm text-mist">{label}</span>
                    <span className="block break-all font-bold text-offwhite">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {(contact.whatsapp || contact.email) && (
          <Reveal from="right">
          <form noValidate onSubmit={submit} className="about-sheet grid content-start gap-5 border border-gold/30 bg-navy-2/80 p-5 backdrop-blur sm:grid-cols-2 sm:p-8">
            {fields.map(([key, label, extra], index) => {
              const Tag = key === 'type' ? 'select' : key === 'message' ? 'textarea' : 'input'
              return (
                <div key={key} style={{ '--i': index }} className={`stagger ${key === 'message' ? 'sm:col-span-2' : ''}`}>
                  <label htmlFor={key} className="mb-2 block text-sm font-bold text-offwhite">{label}</label>
                  <Tag id={key} name={key} value={values[key]} onChange={change} onBlur={blur} className="field" required={key !== 'land'}
                    aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined} {...extra}>
                    {key === 'type' ? (
                      <>
                        <option value="">Choose one</option>
                        {[...services.map((s) => s.title), 'Other'].map((t) => <option key={t}>{t}</option>)}
                      </>
                    ) : undefined}
                  </Tag>
                  {errors[key] && <p id={`${key}-error`} role="alert" className="mt-1 text-sm text-[#ffb4a9]">{errors[key]}</p>}
                </div>
              )
            })}
            <div className="flex flex-wrap gap-3 sm:col-span-2">
              {contact.whatsapp && <button type="submit" value="whatsapp" className="btn btn-primary">Send on WhatsApp</button>}
              {contact.email && <button type="submit" value="email" className="btn btn-outline">Email instead</button>}
            </div>
            <p className="text-sm text-mist sm:col-span-2">This website does not send or store your message. It opens a draft, and you press send in WhatsApp or your email app.</p>
            <p role="status" className="text-sm font-bold text-gold sm:col-span-2">
              {draft && <>Your message is not sent yet. Send it from {draft.app}. <a className="underline" href={draft.href} target="_blank" rel="noopener noreferrer">Open the draft again</a></>}
            </p>
          </form>
          </Reveal>
        )}
      </div>
    </section>
  )
}
