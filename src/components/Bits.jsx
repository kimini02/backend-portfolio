/* Small hand-drawn bits used around the site. */
export function Squiggle({ className = '' }) {
  return (
    <svg className={`squiggle ${className}`} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 14 C 30 2, 50 24, 80 12 S 130 2, 160 13 S 215 24, 245 11 S 285 4, 298 12" pathLength="1" />
    </svg>
  )
}

export function Arrow({ className = '' }) {
  return (
    <svg className={`hand-arrow ${className}`} viewBox="0 0 120 80" aria-hidden="true">
      <path d="M6 10 C 40 4, 86 18, 100 60" pathLength="1" />
      <path d="M86 52 L 101 64 L 108 46" pathLength="1" />
    </svg>
  )
}

export function Spark({ className = '' }) {
  return (
    <svg className={`spark ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.8 6.4 3.6 9.6 12 12-8.4 2.4-11.2 5.6-12 12-.8-6.4-3.6-9.6-12-12C8.4 9.6 11.2 6.4 12 0z" />
    </svg>
  )
}

/** A graduation cap drawn like crayon: wobbly outline and a grainy fill. */
export function GradCap({ className = '' }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 220 180" aria-hidden="true">
      <defs>
        <filter id="crayon" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="5" result="shape" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.75" result="holes" />
          <feComposite in="shape" in2="holes" operator="in" />
        </filter>
      </defs>
      <g filter="url(#crayon)">
        <path className="doodle-fill" d="M62 98 L62 134 C 82 154, 138 154, 158 134 L158 98" />
        <path className="doodle-fill" d="M110 34 L204 76 L110 118 L16 76 Z" />
        <path d="M110 76 L178 90 L178 128" />
        <path d="M178 128 L171 150 M178 128 L178 152 M178 128 L185 150" />
      </g>
    </svg>
  )
}
