'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CoverageMap } from '@/components/home/CoverageMap'
import { NumberPlate } from '@/components/ui/NumberPlate'
import { RequestLink } from '@/components/ui/RequestLink'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { vehicles } from '@/data/vehicles'
import { FLEET } from '@/lib/fleet'
import { cn } from '@/lib/utils'

const ON_EVERY_VEHICLE = [
  { title: 'Yellow commercial plate', text: 'Legal to hire. A private white plate is not.' },
  { title: 'All India permit', text: 'All India Tourist Permit, for trips across state borders.' },
  { title: 'Commercial insurance', text: 'Covered for carrying hired passengers.' },
  { title: 'Air conditioning', text: 'Sedan to 40-seat bus, no exceptions.' },
  { title: 'GPS tracking', text: 'So dispatch can locate a vehicle on duty.' },
]

const slug = (category: string) => category.toLowerCase().replace(/ /g, '-')
const imageOf = (category: string) => `/images/fleet/${slug(category)}.png`
const featuresOf = (category: string) =>
  [...new Set(vehicles.filter((v) => v.category === category).flatMap((v) => v.features))].slice(0, 5)

/** Showroom: choose a class, drag or use the arrows to move between them. */
export function FleetLineup() {
  const [index, setIndex] = useState(1)
  const selected = FLEET[index]
  const step = (by: number) => setIndex((i) => (i + by + FLEET.length) % FLEET.length)

  const still = useReducedMotion()
  const tiltX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const tiltY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    tiltY.set(((e.clientX - box.left) / box.width - 0.5) * 12)
    tiltX.set((0.5 - (e.clientY - box.top) / box.height) * 8)
  }
  const level = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <MotionConfig reducedMotion="user">
    <section id="fleet" className="section-py overflow-hidden bg-night-2">
      <div className="container-wide">
        <SectionHeading
          title="From 4 passengers to 40"
          subtitle="Pick a vehicle. Drag it or use the arrows to see the next one."
        />

        <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
          {FLEET.map((f, i) => (
            <button
              key={f.category}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              className={cn(
                'min-h-11 flex-shrink-0 rounded border px-4 text-[15px] font-semibold transition-colors',
                i === index ? 'border-plate bg-plate text-night' : 'border-line text-mist hover:border-plate',
              )}
            >
              {f.category}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="[perspective:1100px]">
            <motion.div
              onPointerMove={tilt}
              onPointerLeave={level}
              style={{ rotateX: tiltX, rotateY: tiltY }}
              className="relative aspect-[16/10] overflow-hidden rounded-md border border-line bg-[radial-gradient(70%_60%_at_50%_62%,var(--color-panel-2),var(--color-night))]"
            >
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={selected.category}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.5}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 60) step(info.offset.x < 0 ? 1 : -1)
                  }}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
                >
                  <Image
                    src={imageOf(selected.category)}
                    alt={`Illustration of a ${selected.category.toLowerCase()}`}
                    fill
                    draggable={false}
                    sizes="(min-width: 1024px) 700px, 100vw"
                    className="pointer-events-none object-contain p-6"
                  />
                </motion.div>
              </AnimatePresence>
              <p className="pointer-events-none absolute bottom-2 left-3 text-[12px] text-haze">
                Illustrative AI image. Not a GEOS vehicle.
              </p>
              {[-1, 1].map((by) => (
                <button
                  key={by}
                  type="button"
                  onClick={() => step(by)}
                  aria-label={by < 0 ? 'Previous vehicle' : 'Next vehicle'}
                  className={cn(
                    'absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded border border-line bg-night/80 hover:border-plate',
                    by < 0 ? 'left-3' : 'right-3',
                  )}
                >
                  {by < 0 ? <ChevronLeft size={22} aria-hidden /> : <ChevronRight size={22} aria-hidden />}
                </button>
              ))}
            </motion.div>
          </div>

          <div aria-live="polite" className="panel flex flex-col gap-5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <NumberPlate size="md">Taxi Plated</NumberPlate>
              <span className="text-[15px] font-semibold text-glow">Up to {selected.passengers} passengers</span>
            </div>
            <div>
              <h3 className="text-[28px]">{selected.category}</h3>
              <p className="mt-1 text-mist">{selected.models.join(', ')}</p>
            </div>
            <dl className="space-y-4 text-[15px]">
              <div>
                <dt className="font-semibold">Equipment</dt>
                <dd className="text-haze">{featuresOf(selected.category).join(', ')}</dd>
              </div>
              <div>
                <dt className="font-semibold">Used for</dt>
                <dd className="text-haze">{selected.uses.join(', ')}</dd>
              </div>
            </dl>
            <RequestLink vehicleType={selected.category} className="btn btn-plate mt-auto">
              Request this vehicle
            </RequestLink>
          </div>
        </div>

        <div className="panel mt-5 grid items-center gap-8 p-6 lg:grid-cols-[1.35fr_1fr]">
          <CoverageMap drawKey={selected.category} />
          <div>
            <h3 className="text-[28px]">Where your {selected.category === 'SUV' ? 'SUV' : selected.category.toLowerCase()} can go</h3>
            <p className="mt-3 text-mist">
              Booked from Ahmedabad, across Gujarat and beyond it on an All India Tourist Permit.
            </p>
            <p className="mt-2 text-[14px] text-haze">The routes shown are examples of destinations, not depots.</p>
            <div className="relative mt-4 aspect-[16/9]">
              <Image src={imageOf(selected.category)} alt="" fill sizes="420px" className="object-contain" />
            </div>
          </div>
        </div>

        <h3 className="mt-10">On every vehicle, whichever you pick</h3>
        <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
          {ON_EVERY_VEHICLE.map((item) => (
            <li key={item.title} className="border-t border-line pt-3">
              <strong className="block font-semibold">{item.title}</strong>
              <span className="text-[15px] text-haze">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
    </MotionConfig>
  )
}
