// Original monogram: an "A" set inside the corner of a floor plan
export default function Logo({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M26 2H2v36h36V14" stroke="#C9A45C" strokeWidth="2.5" />
      <path d="M38 14A12 12 0 0 1 26 2v12h12" stroke="#C9A45C" strokeWidth="1" />
      <path d="M10 31 20 10l10 21M14 24h12" stroke="#F5F4F0" strokeWidth="2.5" />
    </svg>
  )
}
