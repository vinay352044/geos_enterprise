import type { Metadata } from 'next'
import { YardGallery } from '@/components/home/YardGallery'
import { Testimonials } from '@/components/home/Testimonials'
import { HeroSection } from '@/components/home/HeroSection'
import { ClientStrip } from '@/components/home/ClientStrip'
import { FleetLineup } from '@/components/home/FleetLineup'
import { ReadySection } from '@/components/home/ReadySection'
import { WhyGeosSection } from '@/components/home/WhyGeosSection'
import { ContractSection } from '@/components/home/ContractSection'
import { CallBasisForm } from '@/components/home/CallBasisForm'
import { MarketplacePreview } from '@/components/home/MarketplacePreview'
import { CompanyFile } from '@/components/home/CompanyFile'
import { StorySection } from '@/components/home/StorySection'
import { FaqSection } from '@/components/home/FaqSection'
import { CTABanner } from '@/components/home/CTABanner'
import { SEO_DEFAULTS } from '@/lib/constants'

export const metadata: Metadata = {
  title: SEO_DEFAULTS.title,
  description: SEO_DEFAULTS.description,
  keywords: SEO_DEFAULTS.keywords,
  alternates: { canonical: SEO_DEFAULTS.url },
  openGraph: {
    title: SEO_DEFAULTS.title,
    description: SEO_DEFAULTS.description,
    url: SEO_DEFAULTS.url,
    images: [{ url: SEO_DEFAULTS.ogImage, width: 1200, height: 630, alt: 'GEOS Enterprises, Ahmedabad' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_DEFAULTS.title,
    description: SEO_DEFAULTS.description,
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientStrip />
      <ReadySection />
      <WhyGeosSection />
      <ContractSection />
      <CompanyFile />
      <StorySection />
      <FleetLineup />
      <YardGallery />
      <CallBasisForm />
      <Testimonials />
      <FaqSection />
      <MarketplacePreview />
      <CTABanner />
    </>
  )
}
