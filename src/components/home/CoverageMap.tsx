'use client'

import { MotionConfig, motion } from 'framer-motion'
import { DESTINATIONS, GUJARAT_PATH, HOME, MAP_SIZE } from '@/data/gujaratMap'

/** A curve from Ahmedabad that bows slightly, so neighbouring routes stay apart. */
const route = (x: number, y: number) =>
  `M${HOME.x} ${HOME.y}Q${(HOME.x + x) / 2 + (y - HOME.y) * 0.12} ${(HOME.y + y) / 2 - (x - HOME.x) * 0.12} ${x} ${y}`

/** Route lines redraw and pins reappear each time `drawKey` changes. */
export function CoverageMap({ drawKey }: { drawKey: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <svg
        viewBox={`0 0 ${MAP_SIZE.width} ${MAP_SIZE.height}`}
        role="img"
        aria-label={`Map of Gujarat with example routes from Ahmedabad to ${DESTINATIONS.map((d) => d.name).join(', ')}`}
        className="h-auto w-full"
      >
        <path d={GUJARAT_PATH} className="fill-panel-2 stroke-line" strokeWidth="1.5" strokeLinejoin="round" />
        <g key={drawKey}>
          {DESTINATIONS.map((d, i) => (
            <g key={d.name}>
              <motion.path
                d={route(d.x, d.y)}
                fill="none"
                className="stroke-plate"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: 'easeOut' }}
              />
              <motion.g
                initial={{ opacity: 0, y: -8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <circle cx={d.x} cy={d.y} r="5" className="fill-snow" />
                <text x={d.x} y={d.y + 20} textAnchor="middle" className="fill-mist text-[15px]">
                  {d.name}
                </text>
              </motion.g>
            </g>
          ))}
        </g>
        <circle cx={HOME.x} cy={HOME.y} r="9" className="fill-plate stroke-night" strokeWidth="3" />
        <text x={HOME.x} y={HOME.y - 16} textAnchor="middle" className="fill-snow text-[18px] font-semibold">
          {HOME.name}
        </text>
      </svg>
    </MotionConfig>
  )
}
