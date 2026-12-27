import { useState } from 'react'
import { categories, projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectLightbox from './ProjectLightbox'

export default function ProjectDetail({ project }) {
  const [open, setOpen] = useState(null)
  const specs = Object.entries(project.specs)
  const related = projects
    .filter((p) => p.slug !== project.slug && p.categories.some((c) => project.categories.includes(c)))
    .slice(0, 3)
  const labels = categories.filter((c) => project.categories.includes(c.id)).map((c) => c.label)

  return (
    <article>
      <a href="#projects" className="inline-flex min-h-11 items-center font-bold text-[#7d5f24] hover:underline">
        Back to all projects
      </a>
      <h2 className="mt-4 font-display text-3xl font-semibold text-navy-2 lg:text-5xl">{project.title}</h2>
      <p className="mt-3 text-muted">{labels.join(', ')}</p>

      <div className="mt-8 grid gap-4">
        {project.images.map((image, i) => (
          <button key={image.src} type="button" onClick={() => setOpen(i)} aria-label={`Enlarge: ${image.alt}`} className="border border-navy-2/15 bg-white">
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} className="mx-auto h-auto max-h-[75vh] w-full object-contain" />
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-xl font-semibold text-navy-2">Design overview</h3>
          <p className="mt-3 max-w-prose leading-relaxed text-charcoal">{project.overview}</p>
        </div>
        {specs.length > 0 && (
          <dl className="divide-y divide-navy-2/15 border-y border-navy-2/15">
            {specs.map(([key, value]) => (
              <div key={key} className="flex justify-between gap-4 py-3">
                <dt className="text-muted">{key}</dt>
                <dd className="text-right tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <nav aria-label="Previous and next project" className="mt-10 flex flex-wrap justify-between gap-4">
        {[['Previous', -1], ['Next', 1]].map(([label, step]) => {
          const p = projects[(projects.indexOf(project) + step + projects.length) % projects.length]
          return <a key={label} href={`#project-${p.slug}`} className="btn btn-dark">{label} project<span className="sr-only">: {p.title}</span></a>
        })}
      </nav>

      {related.length > 0 && (
        <>
          <h3 className="mt-16 font-display text-2xl font-semibold text-navy-2">Related projects</h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </>
      )}

      {open !== null && (
        <ProjectLightbox images={project.images} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </article>
  )
}
