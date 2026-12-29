import type { Metadata } from 'next'
import { YardGallery } from '@/components/home/YardGallery'
import { Testimonials } from '@/components/home/Testimonials'
import { HeroSection } from '@/components/home/HeroSection'
import { ClientStrip } from '@/components/home/ClientStrip'
import { FleetLineup } from '@/components/home/FleetLineup'
import { ContractSection } from '@/components/home/ContractSection'
import { CallBasisForm } from '@/components/home/CallBasisForm'
import { MarketplacePreview } from '@/components/home/MarketplacePreview'
import { CompanyFile } from '@/components/home/CompanyFile'
import { StorySection } from '@/components/home/StorySection'
import { FaqSection } from '@/components/home/FaqSection'
import { CTABanner } from '@/components/home/CTABanner'
import { SEO_DEFAULTS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Car Rental, Contract Hire & Used Vehicles | GEOS Ahmedabad',
  description:
    'GEOS Enterprises in Ahmedabad hires out cars, Travellers and buses for trips and contracts, and sells used vehicles from its own fleet.',
  keywords: SEO_DEFAULTS.keywords,
  alternates: { canonical: SEO_DEFAULTS.url },
  openGraph: {
    title: 'Car Rental, Contract Hire & Used Vehicles | GEOS Ahmedabad',
    description:
      'GEOS Enterprises in Ahmedabad hires out cars, Travellers and buses for trips and contracts, and sells used vehicles from its own fleet.',
    url: SEO_DEFAULTS.url,
    images: [{ url: SEO_DEFAULTS.ogImage, width: 1200, height: 630, alt: 'GEOS Enterprises — Car Rental & Fleet Solutions Ahmedabad' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Car Rental, Contract Hire & Used Vehicles | GEOS Ahmedabad',
    description: 'GEOS Enterprises in Ahmedabad hires out cars, Travellers and buses for trips and contracts, and sells used vehicles from its own fleet.',
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientStrip />
      <YardGallery />
      <FleetLineup />
      <ContractSection />
      <CallBasisForm />
      <MarketplacePreview />
      <CompanyFile />
      <StorySection />
      <Testimonials />
      <FaqSection />
      <CTABanner />
    </>
  )
}
