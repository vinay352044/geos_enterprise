import { ArrowRight } from 'lucide-react'
import { RequestLink } from '@/components/ui/RequestLink'
import type { VehicleCategory } from '@/types'

const TRIPS: { title: string; text: string; vehicle: VehicleCategory }[] = [
  { title: 'Airport transfers', text: 'Pick-up or drop, at any hour.', vehicle: 'Sedan' },
  { title: 'Outstation travel', text: 'Room for family or colleagues, and their bags.', vehicle: 'SUV' },
  { title: 'Senior guests', text: 'An automatic 4x4 for executives and officials.', vehicle: 'Luxury SUV' },
  { title: 'Group tours and site visits', text: 'Twelve people in one vehicle, on push-back seats.', vehicle: 'Tempo Traveller' },
]

/** Common trips. Each one ticks its vehicle on the request slip. */
export function TripIdeas() {
  return (
    <div className="container-wide mt-12">
      <h3>Not sure which vehicle? Start from the trip</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TRIPS.map((t) => (
          <li key={t.title}>
            <RequestLink
              serviceType="trip"
              vehicleType={t.vehicle}
              className="panel flex h-full flex-col px-4 py-4 transition-colors hover:border-plate"
            >
              <strong className="font-semibold">{t.title}</strong>
              <span className="mt-1 text-[15px] text-haze">{t.text}</span>
              <span className="mt-auto flex items-center gap-2 pt-3 text-[15px] font-semibold text-glow">
                Choose {t.vehicle}
                <ArrowRight size={16} aria-hidden />
              </span>
            </RequestLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
