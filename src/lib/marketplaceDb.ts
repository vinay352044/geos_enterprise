import fs from 'fs'
import path from 'path'
import { MarketplaceListing } from '@/types'

const DB_PATH = path.join(process.cwd(), 'data', 'marketplace-db.json')

// Seed data from static file on first run
const SEED: MarketplaceListing[] = [
  {
    id: 'm001',
    slug: 'used-innova-crysta-2019',
    make: 'Toyota',
    model: 'Innova Crysta 2.4 GX',
    year: 2019,
    kmDriven: 145000,
    registrationType: 'Commercial / Taxi Plate',
    insuranceValidity: 'December 2025',
    engineCC: 2393,
    seatingCapacity: 7,
    condition: 'Good',
    price: 1350000,
    callForPrice: false,
    taxiPlated: true,
    description: 'Well-maintained Innova Crysta from our own fleet. Service records available. All documents clean.',
    features: ['Dual Zone AC', 'GPS Tracker', 'First Aid Kit', 'Fire Extinguisher'],
    images: ['https://imgd.aeplcdn.com/664x374/n/cw/ec/51435/innova-crysta-exterior-right-front-three-quarter-2.jpeg'],
    specifications: { Make: 'Toyota', Model: 'Innova Crysta 2.4 GX', Year: '2019', 'KMs Driven': '1,45,000 km', Registration: 'Commercial/Taxi Plate', Insurance: 'Valid till Dec 2025', Engine: '2393cc Diesel', Seating: '7 Passengers', Condition: 'Good', 'Service History': 'Available' },
  },
  {
    id: 'm002',
    slug: 'used-fortuner-2020',
    make: 'Toyota',
    model: 'Fortuner 4x2 MT',
    year: 2020,
    kmDriven: 98000,
    registrationType: 'Commercial / Taxi Plate',
    insuranceValidity: 'March 2026',
    engineCC: 2755,
    seatingCapacity: 7,
    condition: 'Excellent',
    price: null,
    callForPrice: true,
    taxiPlated: true,
    description: 'Lightly used Fortuner with full service history. Premium condition.',
    features: ['Leather Seats', 'Sunroof', 'JBL Audio', 'GPS', 'Reverse Camera'],
    images: ['https://imgd.aeplcdn.com/664x374/n/cw/ec/44709/fortuner-exterior-right-front-three-quarter-2.jpeg'],
    specifications: { Make: 'Toyota', Model: 'Fortuner 4x2 MT', Year: '2020', 'KMs Driven': '98,000 km', Registration: 'Commercial/Taxi Plate', Insurance: 'Valid till Mar 2026', Engine: '2755cc Diesel', Seating: '7 Passengers', Condition: 'Excellent' },
  },
  {
    id: 'm003',
    slug: 'used-tempo-traveller-2020',
    make: 'Force',
    model: 'Traveller 12 Seater',
    year: 2020,
    kmDriven: 210000,
    registrationType: 'Commercial / Contract Carriage',
    insuranceValidity: 'August 2025',
    engineCC: 2596,
    seatingCapacity: 12,
    condition: 'Good',
    price: 850000,
    callForPrice: false,
    taxiPlated: true,
    description: 'High roof 12-seater with push-back seats. Suitable for corporate groups.',
    features: ['Roof AC', 'Push Back Seats', 'Music System', 'Curtains'],
    images: ['https://imgd.aeplcdn.com/664x374/n/cw/ec/136871/traveller-exterior-right-front-three-quarter-3.jpeg'],
    specifications: { Make: 'Force', Model: 'Traveller 3350', Year: '2020', 'KMs Driven': '2,10,000 km', Registration: 'Commercial/Contract Carriage', Insurance: 'Valid till Aug 2025', Engine: '2596cc Diesel', Seating: '12 + Driver', Condition: 'Good' },
  },
]

function ensureDb(): void {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true })
    fs.writeFileSync(DB_PATH, JSON.stringify(SEED, null, 2))
  }
}

export function getAllListings(): MarketplaceListing[] {
  ensureDb()
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'))
}

// Taken down at the client's request. They stay in the database and the admin panel;
// anything added in the admin panel from now on is public straight away.
const HIDDEN_IDS = ['m001', 'm002', 'm003', 'm1773912901015']

/** Every listing, with whether visitors can see it. */
export function getAdminListings(): (MarketplaceListing & { hidden: boolean })[] {
  return getAllListings().map((l) => ({ ...l, hidden: HIDDEN_IDS.includes(l.id) }))
}

/** Listings visitors may see. */
export function getPublicListings(): MarketplaceListing[] {
  return getAllListings().filter((l) => !HIDDEN_IDS.includes(l.id))
}

export function getListingById(id: string): MarketplaceListing | undefined {
  return getAllListings().find(l => l.id === id)
}

export function getListingBySlug(slug: string): MarketplaceListing | undefined {
  return getPublicListings().find(l => l.slug === slug)
}

export function createListing(data: Omit<MarketplaceListing, 'id' | 'slug'>): MarketplaceListing {
  const listings = getAllListings()
  const id = `m${Date.now()}`
  const slug = `${data.make.toLowerCase()}-${data.model.toLowerCase().replace(/\s+/g, '-')}-${data.year}-${id.slice(-4)}`
  const listing: MarketplaceListing = { id, slug, ...data }
  listings.push(listing)
  fs.writeFileSync(DB_PATH, JSON.stringify(listings, null, 2))
  return listing
}

export function updateListing(id: string, data: Partial<MarketplaceListing>): MarketplaceListing | null {
  const listings = getAllListings()
  const idx = listings.findIndex(l => l.id === id)
  if (idx === -1) return null
  listings[idx] = { ...listings[idx], ...data }
  fs.writeFileSync(DB_PATH, JSON.stringify(listings, null, 2))
  return listings[idx]
}

export function deleteListing(id: string): boolean {
  const listings = getAllListings()
  const filtered = listings.filter(l => l.id !== id)
  if (filtered.length === listings.length) return false
  fs.writeFileSync(DB_PATH, JSON.stringify(filtered, null, 2))
  return true
}
