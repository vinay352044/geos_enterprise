'use client'

import { useState } from 'react'
import { VehicleProfile, VEHICLE_SCALE } from '@/components/fleet/VehicleProfile'
import { NumberPlate } from '@/components/ui/NumberPlate'
import { RequestLink } from '@/components/ui/RequestLink'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FLEET } from '@/lib/fleet'
import { cn } from '@/lib/utils'

const ON_EVERY_VEHICLE = [
  { title: 'Yellow commercial plate', text: 'Registered to carry passengers for hire.' },
  { title: 'All India permit', text: 'Tourist permit for cars, contract carriage for Travellers and buses.' },
  { title: 'Commercial insurance', text: 'Valid cover for hired vehicles.' },
  { title: 'Air conditioning', text: 'In every class, from sedan to bus.' },
  { title: 'GPS tracking', text: 'Fitted across the hire fleet.' },
]

const LINEUP_COLUMNS = FLEET.map((f) => `${VEHICLE_SCALE[f.category].width}fr`).join(' ')

/** The yard at night. Choosing a class switches that vehicle's lights on. */
export function FleetLineup() {
  const [selected, setSelected] = useState(FLEET[1])

  return (
    <section id="fleet" className="section-py overflow-hidden bg-night-2">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Our fleet"
          title="Our vehicles. Our yard. Our drivers."
          subtitle="Six vehicle classes, drawn to one scale. Pick one to switch its lights on."
        />

        {/* Phones scroll the line-up sideways so the scale stays honest */}
        <div className="-mx-[clamp(18px,4vw,40px)] mt-8 overflow-x-auto px-[clamp(18px,4vw,40px)] lg:mx-0 lg:overflow-visible lg:px-0">
          <div className="min-w-[920px] overflow-x-clip lg:overflow-visible">
            <div className="grid items-end gap-x-4" style={{ gridTemplateColumns: LINEUP_COLUMNS }}>
              {FLEET.map((f) => {
                const active = f.category === selected.category
                return (
                  <button
                    key={f.category}
                    type="button"
                    onClick={() => setSelected(f)}
                    aria-pressed={active}
                    className="group relative flex flex-col pt-2 text-left"
                  >
                    <span
                      className={cn(
                        'mb-3 text-[14px] leading-tight transition-colors',
                        active ? 'text-snow' : 'text-haze group-hover:text-snow',
                      )}
                    >
                      <span
                        className={cn(
                          'block font-heading text-[19px] font-semibold leading-tight',
                          active && 'text-glow',
                        )}
                      >
                        {f.category}
                      </span>
                      up to {f.passengers}
                    </span>
                    <span className="relative block">
                      <span
                        aria-hidden
                        className={cn(
                          'pointer-events-none absolute left-[96%] top-[24%] h-[74%] w-[170px] origin-left bg-gradient-to-r from-glow/45 to-transparent transition-[opacity,transform] duration-300 [clip-path:polygon(0_44%,100%_0,100%_100%,0_56%)]',
                          active ? 'scale-x-100 opacity-100' : 'scale-x-50 opacity-0',
                        )}
                      />
                      <VehicleProfile
                        category={f.category}
                        variant={active ? 'lit' : 'parked'}
                        className="relative -mb-[3px] block h-auto w-full"
                      />
                    </span>
                  </button>
                )
              })}
            </div>
            <div aria-hidden className="h-6 border-y-2 border-[#33426a] bg-[#1c2743]" />
          </div>
        </div>

        <div
          aria-live="polite"
          className="panel mt-6 grid gap-x-10 gap-y-5 p-5 sm:p-6 lg:grid-cols-[auto_1fr_1.3fr_auto] lg:items-center"
        >
          <NumberPlate size="md" className="justify-self-start">Taxi Plated</NumberPlate>
          <div>
            <h3>{selected.category}, seats up to {selected.passengers}</h3>
            <p className="mt-1 text-[16px] text-haze">{selected.models.join(', ')}</p>
          </div>
          <p className="text-[16px] text-mist">
            <span className="block text-[15px] text-haze">Usually hired for</span>
            {selected.uses.join(', ')}
          </p>
          <RequestLink vehicleType={selected.category} className="btn btn-plate">
            Request this vehicle
          </RequestLink>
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
  )
}
