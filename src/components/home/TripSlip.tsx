import { VehicleProfile, VEHICLE_SCALE } from '@/components/fleet/VehicleProfile'
import { NumberPlate } from '@/components/ui/NumberPlate'
import { FLEET } from '@/lib/fleet'
import type { LeadFormData } from '@/lib/validators'
import { cn } from '@/lib/utils'

interface TripSlipProps {
  trip: Partial<LeadFormData>
  className?: string
}

const LONGEST = Math.max(...Object.values(VEHICLE_SCALE).map((v) => v.width))

function formatWhen(date?: string, time?: string) {
  if (!date) return null
  const day = new Date(`${date}T00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  return time ? `${day}, ${time}` : day
}

/** Live summary of the trip, laid out like the duty slip a driver carries. */
export function TripSlip({ trip, className }: TripSlipProps) {
  const vehicle = FLEET.find((f) => f.category === trip.vehicleType)
  // Bigger vehicles read bigger, without the sedan becoming a speck
  const category = vehicle?.category ?? 'SUV'
  const width = 42 + (VEHICLE_SCALE[category].width / LONGEST) * 48

  const stops = [
    { label: 'Pickup', place: trip.pickupLocation, when: formatWhen(trip.tripStartDate, trip.tripStartTime) },
    { label: 'Drop', place: trip.dropLocation, when: formatWhen(trip.tripEndDate, trip.tripEndTime) },
  ]

  return (
    <div className={cn('overflow-hidden rounded-xl bg-mist', className)}>
      <div className="flex items-center justify-between px-6 pt-5">
        <p className="font-heading text-[15px] font-bold text-navy">Your trip slip</p>
        {vehicle ? (
          <NumberPlate>{vehicle.seats} seats</NumberPlate>
        ) : (
          <p className="text-[14px] text-slate-muted">Fills in as you type</p>
        )}
      </div>

      <div className="mt-3 flex h-[132px] items-end justify-center border-b-[3px] border-navy px-6">
        <div style={{ width: `${width}%` }}>
          <VehicleProfile
            category={category}
            variant={vehicle ? 'solid' : 'outline'}
            className="block h-auto w-full"
          />
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-6 px-6 py-5">
        {stops.map((s) => (
          <div key={s.label} className="min-w-0">
            <dt className="text-[13px] text-slate-muted">{s.label}</dt>
            <dd className="mt-0.5 truncate font-heading text-[17px] font-bold text-navy">{s.place || 'Not set'}</dd>
            <dd className="text-[14px] text-slate">{s.when || 'No date yet'}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
