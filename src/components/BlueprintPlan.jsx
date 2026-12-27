// Decorative concept floor plan (40'-0" x 32'-0", 13px = 1ft).
// Not a construction drawing. Each <g> can be animated on its own.

const interiorWalls = [
  'M60 252H200M239 252H290M324 252H375M414 252H580',
  'M255 70V100M255 132V252M359 70V252M255 161H359',
  'M60 304H110M175 304H216M320 304H400M540 304H580',
  'M216 304V486M320 304V486',
]

const doors = [
  'M239 252V213A39 39 0 0 0 200 252', // bedroom 1
  'M324 252V218A34 34 0 0 0 290 252', // bath 1
  'M375 252V213A39 39 0 0 1 414 252', // bedroom 2
  'M255 132H287A32 32 0 0 0 255 100', // bath 2
  'M345 486V444A42 42 0 0 1 387 486', // entrance
]

// [x, y, length, vertical]
const windows = [
  [110, 70, 70], [285, 70, 45], [440, 70, 70], [105, 486, 65], [450, 486, 90],
  [60, 130, 70, true], [580, 120, 70, true], [580, 360, 70, true],
]

const furniture = [
  'M75 90h66v82h-66zM75 112h66M82 96h22v11H82zM112 96h22v11h-22z', // bed 1
  'M482 90h72v86h-72zM482 113h72M490 96h24v11h-24zM522 96h24v11h-24z', // bed 2
  'M68 474V325h24v126h88v23zM74 350h12v20H74z', // kitchen counter
  'M548 395h24v78h-78v-24h54zM490 415h36v20h-36z', // sofa and table
  'M350 345h52v32h-52zM358 335h12v7h-12zM382 335h12v7h-12zM358 380h12v7h-12zM382 380h12v7h-12z', // dining
  'M325 78h26v34h-26zM262 78h22v14h-22zM325 171h26v34h-26zM262 225h22v18h-22z', // baths
]

const rooms = [
  ['bedroom-1', 'Bedroom 1', "15'-0\" × 14'-0\"", 157, 205],
  ['bath-2', 'Bath 2', "8'-0\" × 7'-0\"", 318, 136],
  ['bath-1', 'Bath 1', "8'-0\" × 7'-0\"", 295, 192],
  ['bedroom-2', 'Bedroom 2', "17'-0\" × 14'-0\"", 470, 210],
  ['kitchen', 'Kitchen', "12'-0\" × 14'-0\"", 143, 390],
  ['stair', 'Stair', '', 268, 322],
  ['living', 'Living / dining', "20'-0\" × 14'-0\"", 440, 398],
]

// Hover / tap areas, matched to the wall coordinates
const zone = (x, y, width, height) => ({ x, y, width, height })
const zones = {
  'bedroom-1': zone(60, 70, 195, 182),
  'bath-2': zone(255, 70, 104, 91),
  'bath-1': zone(255, 161, 104, 91),
  'bedroom-2': zone(359, 70, 221, 182),
  kitchen: zone(60, 304, 156, 182),
  stair: zone(216, 304, 104, 182),
  living: zone(320, 304, 260, 182),
}

const tick = (x, y) => `M${x - 4} ${y + 4}l8-8`

export default function BlueprintPlan({ className = '' }) {
  return (
    <svg
      viewBox="0 0 610 575"
      className={`blueprint ${className}`}
      role="img"
      aria-label="Concept floor plan with two bedrooms, two bathrooms, kitchen, living and dining room, and staircase"
    >
      <g className="fp-furniture">
        {furniture.map((d) => <path key={d} d={d} />)}
      </g>

      <g className="fp-walls fp-walls-exterior">
        <path className="draw" pathLength="1" d="M387 486H580V70H60V486H345" />
      </g>

      <g className="fp-walls fp-walls-interior">
        {interiorWalls.map((d) => <path key={d} className="draw" pathLength="1" d={d} />)}
      </g>

      <g className="fp-stair">
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} className="draw" pathLength="1" style={{ animationDelay: `${2.1 + i * 0.04}s` }} d={`M228 ${336 + i * 13}H308`} />
        ))}
        <path className="fp-stair-arrow draw" pathLength="1" d="M268 462V340m-6 9 6-9 6 9" />
      </g>

      <g className="fp-doors">
        {doors.map((d) => <path key={d} className="draw" pathLength="1" d={d} />)}
      </g>

      <g className="fp-windows">
        {windows.map(([x, y, len, vertical]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})${vertical ? ' rotate(90)' : ''}`}>
            <rect className="draw" pathLength="1" y="-4" width={len} height="8" />
            <path className="draw" pathLength="1" d={`M0 0H${len}`} />
          </g>
        ))}
      </g>

      <g className="fp-labels">
        {rooms.map(([id, name, size, x, y]) => (
          <g key={id} className="fp-room" data-room={id}>
            <rect className="fp-zone" {...zones[id]} />
            <text x={x} y={y}>{name}</text>
            <text className="fp-size" x={x} y={y + 16}>{size}</text>
          </g>
        ))}
      </g>

      <g className="fp-dimensions">
        <path className="draw" pathLength="1" d={`M60 40H580M60 30V60M580 30V60${tick(60, 40)}${tick(580, 40)}`} />
        <text x="320" y="31">40&apos;-0&quot;</text>
        <path className="draw" pathLength="1" d={`M30 70V486M20 70H50M20 486H50${tick(30, 70)}${tick(30, 486)}`} />
        <text transform="translate(21 278) rotate(-90)">32&apos;-0&quot;</text>
        <g className="fp-detail">
          <path className="draw" pathLength="1" d={`M60 512H580M60 496V520M216 496V520M320 496V520M580 496V520${[60, 216, 320, 580].map((x) => tick(x, 512)).join('')}`} />
          <text x="138" y="530">12&apos;-0&quot;</text>
          <text x="268" y="530">8&apos;-0&quot;</text>
          <text x="450" y="530">20&apos;-0&quot;</text>
        </g>
      </g>

      <g className="fp-annotations fp-detail">
        {/* 10 ft scale bar and north arrow */}
        <path className="draw" pathLength="1" d="M60 558H190M60 552v12M125 552v12M190 552v12" />
        <text x="215" y="562">10 ft</text>
        <path className="draw" pathLength="1" d="M560 567v-30m-7 11 7-11 7 11" />
        <text x="540" y="562">N</text>
      </g>
    </svg>
  )
}
