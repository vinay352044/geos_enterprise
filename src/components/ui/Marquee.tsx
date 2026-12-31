interface MarqueeProps {
  children: React.ReactNode
  /** Seconds for one full pass */
  duration?: number
  label: string
}

/** Endless strip. Pauses under the pointer; becomes a plain scroller with reduced motion. */
export function Marquee({ children, duration = 40, label }: MarqueeProps) {
  return (
    <div
      role="group"
      aria-label={label}
      tabIndex={0}
      className="marquee"
      style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
    >
      {[0, 1, 2].map((copy) => (
        <div key={copy} className="marquee-track" aria-hidden={copy > 0}>
          {children}
        </div>
      ))}
    </div>
  )
}
