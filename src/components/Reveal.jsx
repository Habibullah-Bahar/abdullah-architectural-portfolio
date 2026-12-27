import useReveal from '../hooks/useReveal'

// Wrap any content to fade it in when it scrolls into view.
export default function Reveal({ children, className = '', delay = 0, from = 'up' }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`reveal reveal-${from} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
