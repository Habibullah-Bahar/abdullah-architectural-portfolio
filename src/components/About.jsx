import { aboutContent } from '../data/about'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import HouseLogo from './HouseLogo'

export default function About() {
  const { intro, blocks, stats } = aboutContent

  return (
    <section id="about" className="sheet-grid bg-offwhite py-14 md:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading title="About Abdullah" intro={intro} />
          <Reveal from="fade">
            <HouseLogo className="mx-auto mt-8 max-w-[18rem] sm:max-w-[22rem]" />
          </Reveal>
        </div>

        <Reveal>
          <div className="about-sheet border border-navy-2/20 bg-white">
            <div className="divide-y divide-navy-2/15">
              {blocks
                .filter((block) => block.text)
                .map((block) => (
                  <div key={block.title} className="grid gap-2 p-5 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:p-7">
                    <h3 className="font-display text-base font-semibold text-navy-2">{block.title}</h3>
                    <p className="max-w-prose leading-relaxed text-charcoal">{block.text}</p>
                  </div>
                ))}
            </div>

            {stats.length > 0 && (
              <dl className="flex flex-wrap gap-10 border-t border-navy-2/15 p-5 sm:p-7">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="text-sm text-muted">{stat.label}</dt>
                    <dd className="font-display text-3xl text-navy-2">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
