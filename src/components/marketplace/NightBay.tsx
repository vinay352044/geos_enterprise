import type { VehicleCategory } from '@/types'

/** Stands in for a missing photo. */
export function NightBay({ category }: { category: VehicleCategory }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-panel-2">
      <span className="font-heading text-[22px] font-semibold">{category}</span>
      <span className="text-[13px] text-haze">Photos on request</span>
    </div>
  )
}
