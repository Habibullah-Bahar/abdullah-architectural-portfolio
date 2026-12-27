import { useEffect, useId, useRef } from 'react'
import './HouseLogo.css'

// Animated architectural house mark: a duplex front elevation on a drawing sheet.
// Pass a `label` if it carries meaning; without one it is treated as decoration.

// Outline, drawn in this order (main volumes, then roof, then ground)
const walls = ['M140 232V140.4M264 232V140.4M140 188H264', 'M140 160H76V166H140M84 166V232']
const roof = ['M128 149L202 96L276 149', 'M236 120.4V102H248V129']
const ground = ['M60 232H300']

// Gold details that pulse: gable window, upper window, entrance
const glazing = ['M166 156H238V180H166Z', 'M210 232V196H236V232', 'M96 178H128V214H96Z']
const mullions = 'M190 156V180M214 156V180M223 196V232M106.7 178V214M117.3 178V214M202 119V141M191 130H213'
const lowerWindow = 'M154 198H196V220H154ZM175 198V220'

// Drafting lines: extension lines and dimension ticks
const dimensions =
  'M84 238V258M140 238V258M264 238V258M84 252H264M80 256l8-8M136 256l8-8M260 256l8-8' +
  'M270 232H298M214 96H298M292 96V232M288 100l8-8M288 236l8-8'
const construction = 'M202 96L228 77.4M202 96L176 77.4M128 149L112 160.5M276 149L292 160.5'

export default function HouseLogo({ className = '', label }) {
  const svg = useRef(null)
  const id = useId()
  const grid = `${id}grid`
  const fade = `${id}fade`
  const mask = `${id}mask`

  // Only animate while on screen, so the drawing starts when the visitor gets there
  useEffect(() => {
    const element = svg.current
    if (!element || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('is-paused', !entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      ref={svg}
      viewBox="0 0 360 320"
      className={`house-logo ${className}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <defs>
        <pattern id={grid} width="20" height="20" patternUnits="userSpaceOnUse">
          <path className="hl-grid" d="M20 0H0V20" />
        </pattern>
        <radialGradient id={fade}>
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id={mask}>
          <circle cx="180" cy="160" r="146" fill={`url(#${fade})`} />
        </mask>
      </defs>

      <rect width="360" height="320" fill={`url(#${grid})`} mask={`url(#${mask})`} />

      {/* Orbit: a compass circle with a gold dot travelling around it */}
      <g transform="translate(180 160)">
        <circle className="hl-orbit-path" r="146" />
        <path className="hl-fine" d="M-152 0h12M140 0h12M0-152v12M0 140v12" />
        <g className="hl-orbit">
          <circle className="hl-orbit-halo" cy="-146" r="9" />
          <circle className="hl-orbit-dot" cy="-146" r="4" />
        </g>
      </g>

      <path className="hl-axis" d="M202 68V270" />
      <path className="hl-fine" d={construction} />
      <path className="hl-fine" d={dimensions} />

      {/* Off-white wall faces */}
      <path className="hl-face" d="M140 232V140.4L202 96L264 140.4V232ZM84 232V166H140V232Z" />

      {/* Faint pencil layer keeps the house visible between drawing cycles */}
      <path className="hl-pencil" d={[...walls, ...roof, ...ground].join('')} />

      {[
        ['hl-wall', walls],
        ['hl-roof', roof],
        ['hl-ground', ground],
      ].map(([name, paths]) => (
        <g key={name} className={name}>
          {paths.map((d) => <path key={d} className="hl-draw" pathLength="1" d={d} />)}
        </g>
      ))}

      <g className="hl-glow">
        {glazing.map((d) => <path key={d} d={d} />)}
        <circle cx="202" cy="130" r="11" />
      </g>
      <path className="hl-detail" d={mullions} />
      <path className="hl-detail hl-detail-navy" d={lowerWindow} />
    </svg>
  )
}
