'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const MILESTONES = [
  { year: '1988', event: 'George Varghese founds GEOS in Ahmedabad. First government transport contracts.' },
  { year: '1990s', event: 'Corporate fleets. First energy sector clients in western India.' },
  { year: '2000s', event: 'Contracts with ONGC and BPCL.' },
  { year: '2010s', event: 'Vedanta, GVK EMRI and Adani. The whole fleet moves to commercial plates.' },
  { year: 'Today', event: 'Still serving government and industry, and selling retired fleet vehicles.' },
]

const LINE =
  'absolute left-[7px] top-2 h-[calc(100%-8px)] w-1 bg-[repeating-linear-gradient(180deg,currentColor_0_18px,transparent_18px_30px)] lg:left-0 lg:top-[7px] lg:h-1 lg:w-full lg:bg-[repeating-linear-gradient(90deg,currentColor_0_18px,transparent_18px_30px)]'

/** Road markings that light up as you scroll past them. */
export function StoryTimeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const hidden = useTransform(scrollYProgress, (v) => `${(1 - v) * 100}%`)

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className={`${LINE} text-line`} />
      <motion.div
        aria-hidden
        style={{ '--hidden': hidden } as unknown as React.CSSProperties}
        className={`${LINE} text-plate [clip-path:inset(0_0_var(--hidden)_0)] lg:[clip-path:inset(0_var(--hidden)_0_0)]`}
      />
      <ol className="relative grid gap-y-7 lg:grid-cols-5">
        {MILESTONES.map((m) => (
          <li key={m.year} className="relative pl-9 lg:pl-0 lg:pr-6 lg:pt-8">
            <span
              aria-hidden
              className="absolute left-0 top-2 h-[18px] w-[18px] rounded-full border-4 border-night bg-snow lg:top-0"
            />
            <h3 className="text-[34px] font-bold leading-none text-glow">{m.year}</h3>
            <p className="mt-2 text-[16px] text-mist">{m.event}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
