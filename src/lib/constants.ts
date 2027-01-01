export const NAV_LINKS = [
  { label: 'On contract', href: '/#contract' },
  { label: 'For a trip', href: '/#trip' },
  { label: 'Buy used', href: '/marketplace' },
  { label: 'Our fleet', href: '/#fleet' },
  { label: 'Company file', href: '/#file' },
  { label: 'Our story', href: '/about' },
  { label: 'Questions', href: '/#faq' },
] as const

/** Staff sign-in. Middleware sends anyone already signed in straight to the vehicle list. */
export const ADMIN_URL = '/admin/login'

export const VEHICLE_CATEGORIES = [
  'All',
  'Sedan',
  'SUV',
  'Luxury SUV',
  'Tempo Traveller',
  'Minibus',
  'Bus',
] as const

export const SEO_DEFAULTS = {
  title: 'Fleet Contracts and Vehicle Hire in Gujarat | GEOS Enterprises',
  description:
    'Family-run fleet company in Ahmedabad since 1988. Staff transport, officer cars, government fleets and fleet maintenance on contract across Gujarat.',
  keywords:
    'car rental Ahmedabad, car on rent Ahmedabad, used cars Ahmedabad, used vehicles Ahmedabad, contract hire Ahmedabad, long term car rental Ahmedabad, vehicle rental Gujarat, commercial vehicle rental Ahmedabad, taxi plated vehicles Gujarat, corporate fleet Ahmedabad, government fleet contractor Gujarat, ONGC vehicle contractor, BPCL fleet services, PSU vehicle provider India, GEOS Enterprises Ahmedabad',
  ogImage: '/images/og-image.jpg',
  url: 'https://geosenterprises.in',
} as const

export const COMPANY = {
  name: 'GEOS Enterprises',
  phone: '+91-92274-76900',
  email: 'geosenterprises@gmail.com',
  whatsapp: '919227476900',
  address: '507 Aagam Avenue, Near Adani Gas Station, Motera Cross Road, Sabarmati, Ahmedabad - 380005',
} as const

export const PHONE_HREF = `tel:+${COMPANY.phone.replace(/\D/g, '')}`

export const PORTAL_URL = 'https://portal.geosenterprises.in/login'

export const WHATSAPP_BASE = `https://wa.me/${COMPANY.whatsapp}?text=`

export function getWhatsAppInquiryUrl(vehicleName: string, listingId: string): string {
  const message = encodeURIComponent(
    `Hi GEOS Enterprises,\n\nI'm interested in the ${vehicleName} (Listing ID: ${listingId}) listed on your marketplace.\n\nPlease share more details and pricing.\n\nThank you.`,
  )
  return `${WHATSAPP_BASE}${message}`
}

export const RATE_LIMITS = {
  FORM_SUBMISSIONS: 5,
  OTP_REQUESTS: 5,
  WINDOW_MS: 3600000,
} as const
