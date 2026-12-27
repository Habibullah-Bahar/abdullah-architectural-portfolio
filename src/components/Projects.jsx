import { useEffect, useRef, useState } from 'react'
import { categories, projects } from '../data/projects'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import ProjectDetail from './ProjectDetail'

const fromHash = () => projects.find((p) => window.location.hash === `#project-${p.slug}`)

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [current, setCurrent] = useState(fromHash)
  const section = useRef(null)

  useEffect(() => {
    const sync = () => {
      const next = fromHash()
      const target = !next && document.getElementById(window.location.hash.slice(1))
      if (target) requestAnimationFrame(() => target.scrollIntoView())
      setCurrent(next)
      if (next) section.current.scrollIntoView()
    }
    if (fromHash()) section.current.scrollIntoView()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    if (!current) return
    const previous = document.title
    document.title = `${current.title} | Abdullah`
    return () => {
      document.title = previous
    }
  }, [current])

  const inFilter = (p, id) => id === 'all' || p.categories.includes(id)
  const visible = projects.filter((p) => inFilter(p, filter))

  return (
    <section ref={section} id="projects" className="sheet-grid bg-offwhite py-16 md:py-24 xl:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {current ? (
          <ProjectDetail key={current.slug} project={current} />
        ) : (
          <>
            <SectionHeading title="Projects" intro="2D floor plans, 3D floor plans and residential design views." />
            <div role="group" aria-label="Filter projects by category" className="mt-10 flex flex-wrap gap-3">
              {categories
                .filter((c) => projects.some((p) => inFilter(p, c.id)))
                .map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={filter === c.id}
                    onClick={() => setFilter(c.id)}
                    className="min-h-11 rounded-[2px] border border-navy-2/30 px-4 text-sm font-bold text-navy-2 aria-pressed:border-navy-2 aria-pressed:bg-navy-2 aria-pressed:text-offwhite"
                  >
                    {c.label}
                  </button>
                ))}
            </div>
            <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((p) => (
                <li key={p.slug}><ProjectCard project={p} /></li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
