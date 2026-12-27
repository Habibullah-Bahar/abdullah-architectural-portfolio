export default function ProjectCard({ project }) {
  const cover = project.images[0]
  return (
    <article className="h-full">
      <a href={`#project-${project.slug}`} className="project-card group flex h-full flex-col border border-navy-2/15 bg-white">
        <span className="block aspect-4/3 overflow-hidden">
          <img
            src={cover.small || cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            loading="lazy"
            decoding="async"
            className={`h-full w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.03] ${cover.plan ? 'object-contain p-4' : 'object-cover'}`}
          />
        </span>
        <span className="block border-t border-navy-2/15 p-5">
          <h3 className="font-display text-lg font-semibold text-navy-2 group-hover:underline">{project.title}</h3>
          <span className="mt-2 block text-sm leading-relaxed text-charcoal">{project.summary}</span>
          <span className="btn btn-dark mt-4">View details</span>
        </span>
      </a>
    </article>
  )
}
