import { processSteps } from '../data/process'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Process() {
  return (
    <section id="process" className="hero-grid bg-navy py-16 md:py-24 xl:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading dark title="Design Process" />
        <Reveal className="process mt-12">
          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, i) => (
              <li key={step.title} className="relative pl-14 lg:pl-0 lg:pt-16">
                <span aria-hidden="true" className="absolute left-0 top-0 z-10 grid size-9 place-items-center rounded-full border border-gold bg-navy text-sm tabular-nums text-gold">{i + 1}</span>
                <h3 className="font-display text-lg font-semibold text-offwhite">{step.title}</h3>
                <p className="mt-2 text-mist">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
