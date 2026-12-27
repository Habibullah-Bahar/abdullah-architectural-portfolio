import { skillGroups } from '../data/skills'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Skills() {
  const groups = skillGroups.filter((g) => g.items.length)
  if (!groups.length) return null
  return (
    <section id="skills" className="hatch bg-charcoal py-16 md:py-24 xl:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading dark title="Skills & Expertise" />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <Reveal key={g.title}>
              <h3 className="border-t border-gold pt-4 font-display text-xl font-semibold text-offwhite">{g.title}</h3>
              <ul className="mt-4 space-y-3 text-mist">
                {g.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
