import useHeroPointer from '../hooks/useHeroPointer'
import BlueprintPlan from './BlueprintPlan'

const specialities = ['2D floor plans', '3D visualization', 'Duplex house design', 'Interior planning']

export default function Hero() {
  const heroRef = useHeroPointer()

  return (
    <section
      ref={heroRef}
      id="home"
      tabIndex={-1}
      className="hero-grid relative flex flex-col overflow-hidden bg-navy pt-16 text-offwhite lg:min-h-[min(100svh,900px)] lg:pt-[72px]"
    >
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-depth" aria-hidden="true" />
      <div className="hero-spot" aria-hidden="true">
        <div className="hero-spot-grid" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 py-10 min-[375px]:px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
        <div className="min-w-0">
          <h1 className="hero-title font-display text-[2.125rem] font-semibold leading-[1.08] tracking-tight min-[375px]:text-[2.5rem] md:text-[3.5rem] xl:text-[4.5rem]">
            <span className="md:block">
              <span className="lg:block">Designing </span>
              <span className="lg:block">Spaces. </span>
            </span>
            <span className="md:block">
              <span className="lg:block">Engineering </span>
              <span className="lg:block">Dreams.</span>
            </span>
          </h1>

          <p className="mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-mist sm:text-lg">
            Professional 2D Floor Plans, 3D Architectural Visualization &amp; Residential Design
            Solutions.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn btn-primary">Explore Projects</a>
            <a href="#contact" className="btn btn-outline">Let&apos;s Discuss Your Project</a>
          </div>
        </div>

        <figure className="relative mx-auto w-full min-w-0 max-w-[640px]">
          <svg className="float-deco -left-6 bottom-10 w-14" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 4v6M22 13 11 42M26 13l11 29M16 31q8 5 16 0" />
            <circle cx="24" cy="12" r="3" />
          </svg>
          <svg className="float-deco float-deco-b -right-3 top-1/2 w-12" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M6 6v36h36zM13 23v12h12z" />
          </svg>
          <BlueprintPlan className="h-auto w-full" />
          <figcaption className="mt-2 text-center text-xs text-mist">
            Duplex concept, ground floor. Illustration only, not for construction.
          </figcaption>
        </figure>
      </div>

      <ul className="relative mx-auto grid w-full max-w-7xl grid-cols-2 border-t border-white/10 lg:grid-cols-4">
        {specialities.map((item) => (
          <li key={item} className="border-b border-r border-white/10 lg:border-b-0 lg:last:border-r-0">
            <a
              href="#services"
              className="flex min-h-[72px] items-center justify-center px-3 text-center text-sm text-mist transition-colors hover:bg-navy-2 hover:text-offwhite"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
