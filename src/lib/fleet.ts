import { vehicles } from '@/data/vehicles'
import type { MarketplaceListing, VehicleCategory } from '@/types'

const CATEGORY_ORDER: VehicleCategory[] = ['Sedan', 'SUV', 'Luxury SUV', 'Tempo Traveller', 'Minibus', 'Bus']

export interface FleetCategory {
  category: VehicleCategory
  seats: number
  /** Seats left for passengers: the driver takes one in a car */
  passengers: number
  models: string[]
  uses: string[]
}

/** The rental fleet grouped by category, smallest vehicle first. */
export const FLEET: FleetCategory[] = CATEGORY_ORDER.flatMap((category) => {
  const inCategory = vehicles.filter((v) => v.category === category)
  if (inCategory.length === 0) return []
  const seats = Math.max(...inCategory.map((v) => v.seatingCapacity))
  return [
    {
      category,
      seats,
      passengers: seats <= 8 ? seats - 1 : seats,
      models: inCategory.map((v) => v.name),
      uses: [...new Set(inCategory.flatMap((v) => v.availableFor))].slice(0, 4),
    },
  ]
})

/** Marketplace listings carry no category field, so read it from model and seats. */
export function getListingCategory(listing: MarketplaceListing): VehicleCategory {
  const { seatingCapacity: seats, model } = listing
  if (seats > 30) return 'Bus'
  if (seats > 17) return 'Minibus'
  if (seats > 8) return 'Tempo Traveller'
  if (/fortuner|endeavour|gloster|land cruiser/i.test(model)) return 'Luxury SUV'
  if (seats > 5) return 'SUV'
  return 'Sedan'
}
