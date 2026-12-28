import { VehicleProfile } from '@/components/fleet/VehicleProfile'
import type { VehicleCategory } from '@/types'

/** Stands in for a missing photo: the vehicle drawn under a yard lamp. */
export function NightBay({ category }: { category: VehicleCategory }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-end bg-gradient-to-b from-night-2 to-panel-2">
      <div
        aria-hidden
        className="absolute inset-x-[8%] bottom-[14%] top-0 bg-gradient-to-b from-glow/20 to-glow/5 [clip-path:polygon(44%_0,56%_0,100%_100%,0_100%)]"
      />
      <VehicleProfile category={category} className="relative mx-auto -mb-[2px] block h-auto w-[70%]" />
      <div className="relative grid h-[14%] min-h-8 place-items-center border-t-2 border-[#33426a] bg-[#1c2743] text-[13px] text-haze">
        Photos on request
      </div>
    </div>
  )
}
