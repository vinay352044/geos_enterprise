import type { Metadata } from 'next'
import { SEO_DEFAULTS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Used Vehicles for Sale in Ahmedabad',
  description:
    'Used cars, SUVs and Travellers for sale in Ahmedabad, direct from the GEOS fleet. Every vehicle is commercially plated. No dealer in between.',
  keywords:
    'used cars Ahmedabad, used vehicles for sale Gujarat, used SUV Ahmedabad, second hand commercial vehicle Ahmedabad, taxi plated used cars Gujarat, fleet vehicles for sale',
  alternates: { canonical: `${SEO_DEFAULTS.url}/marketplace` },
  openGraph: {
    title: 'Used Vehicles for Sale in Ahmedabad | GEOS Fleet Marketplace',
    description:
      'Quality used cars & commercial vehicles in Ahmedabad. 100% commercially plated, verified fleet vehicles direct from GEOS Enterprises.',
    images: [SEO_DEFAULTS.ogImage],
    url: `${SEO_DEFAULTS.url}/marketplace`,
  },
}

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
