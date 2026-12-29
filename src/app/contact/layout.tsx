import type { Metadata } from 'next'
import { SEO_DEFAULTS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact for Car Rental and Fleet Hire',
  description:
    'Call, email or visit GEOS Enterprises in Ahmedabad for car rental, contract hire or a used vehicle. Dispatch is open day and night.',
  keywords: 'contact GEOS Enterprises, car rental enquiry Ahmedabad, fleet hire Gujarat, vehicle inquiry Ahmedabad',
  alternates: { canonical: `${SEO_DEFAULTS.url}/contact` },
  openGraph: {
    title: 'Contact GEOS Enterprises — Car Rental & Fleet Services Ahmedabad',
    description: 'Reach out for car rental, contract hire or used vehicle queries. Based in Ahmedabad, serving all of Gujarat.',
    images: [SEO_DEFAULTS.ogImage],
    url: `${SEO_DEFAULTS.url}/contact`,
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
