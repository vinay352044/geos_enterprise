'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { VehicleProfile, VEHICLE_SCALE } from '@/components/fleet/VehicleProfile'
import { NumberPlate } from '@/components/ui/NumberPlate'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useAppDispatch } from '@/store'
import { setPrefilledVehicleType } from '@/store/slices/formSlice'
import { FLEET } from '@/lib/fleet'
import { cn } from '@/lib/utils'

const LINEUP_COLUMNS = FLEET.map((f) => `${VEHICLE_SCALE[f.category].width}fr`).join(' ')

export function FleetLineup() {
  const dispatch = useAppDispatch()
  const [selected, setSelected] = useState(FLEET[1])

  const request = () => {
    dispatch(setPrefilledVehicleType(selected.category))
    document.getElementById('call-basis-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="fleet" className="section-py border-t border-line bg-mist">
      <div className="container-wide">
        <SectionHeading
          title="Five seats to forty. Pick what the job needs."
          subtitle="Our six vehicle classes, drawn to the same scale. Every one of them runs on a yellow plate."
        />

        {/* Phones scroll the line-up sideways so the scale stays honest */}
        <div className="-mx-4 overflow-x-auto px-4 pt-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0">
          <div
            className="grid min-w-[940px] items-end gap-x-5 border-b-[3px] border-navy"
            style={{ gridTemplateColumns: LINEUP_COLUMNS }}
          >
            {FLEET.map((f) => {
              const active = f.category === selected.category
              return (
                <button
                  key={f.category}
                  type="button"
                  onClick={() => setSelected(f)}
                  aria-pressed={active}
                  className="group flex flex-col text-left"
                >
                  <span
                    className={cn(
                      'mb-3 text-[14px] font-medium transition-colors lg:mb-4',
                      active ? 'text-navy' : 'text-slate-muted group-hover:text-navy',
                    )}
                  >
                    <span className={cn('block font-heading text-[15px]', active ? 'font-extrabold' : 'font-semibold')}>
                      {f.category}
                    </span>
                    {f.seats} seats
                  </span>
                  <VehicleProfile
                    category={f.category}
                    variant={active ? 'solid' : 'outline'}
                    className="block h-auto w-full"
                  />
                </button>
              )
            })}
          </div>
        </div>

        <div
          aria-live="polite"
          className="mt-6 grid gap-6 rounded-xl bg-white p-6 shadow-card lg:mt-8 lg:grid-cols-[auto_1fr_1.4fr_auto] lg:items-center lg:gap-12 lg:px-8"
        >
          <NumberPlate size="md" className="justify-self-start">
            {selected.seats} Seats
          </NumberPlate>
          <div>
            <p className="font-heading text-[22px] font-extrabold tracking-[-0.02em] text-navy">{selected.category}</p>
            <p className="mt-1 text-[15px] text-slate-muted">{selected.models.join(', ')}</p>
          </div>
          <p className="text-[15px] text-slate">
            <span className="block text-slate-muted">Usually hired for</span>
            {selected.uses.join(', ')}
          </p>
          <button type="button" onClick={request} className="btn btn-navy">
            Request this vehicle
            <ArrowRight size={16} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  )
}
