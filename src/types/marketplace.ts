export type VehicleCondition = 'Excellent' | 'Good' | 'Fair'

export interface MarketplaceListing {
  id: string
  slug: string
  make: string
  model: string
  year: number
  kmDriven: number
  registrationType: string
  insuranceValidity: string
  engineCC: number
  seatingCapacity: number
  condition: VehicleCondition
  price: number | null
  callForPrice: boolean
  taxiPlated: boolean
  description: string
  features: string[]
  images: string[]
  /** Set when images[0] is a stock photo of the model, not this vehicle: shown as a caption */
  representativePhotoCredit?: string
  specifications: Record<string, string>
}
