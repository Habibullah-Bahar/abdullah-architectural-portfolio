import { services } from '../data/services'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Icon from './Icon'

export default function Services() {
  return (
    <section id="services" className="bg-white py-16 md:py-24 xl:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Services"
          intro="Planning, layout and visualization for homes and residential buildings."
        />

        <ul className="mt-10 grid border-l border-t border-navy-2/15 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id} className="border-b border-r border-navy-2/15">
              <Reveal className="h-full">
                <article className="service-card group flex h-full flex-col p-7 lg:p-9">
                  <Icon name={service.icon} size={36} strokeWidth={1.25} className="service-icon text-blueprint" />
                  <h3 className="mt-8 font-display text-xl font-semibold text-navy-2">{service.title}</h3>
                  <p className="mt-3 grow leading-relaxed text-charcoal">{service.description}</p>
                  <a
                    href="#contact"
                    onClick={() => window.dispatchEvent(new CustomEvent('discuss', { detail: service.title }))}
                    aria-label={`Discuss ${service.title}`}
                    className="btn btn-dark mt-3"
                  >
                    Discuss this service
                  </a>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
