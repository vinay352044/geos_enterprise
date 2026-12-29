import { AnimatedText } from '@/components/ui/AnimatedText'
import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTABanner } from '@/components/home/CTABanner'
import { FounderQuote } from '@/components/home/StorySection'
import { StoryTimeline } from '@/components/home/StoryTimeline'
import { SEO_DEFAULTS } from '@/lib/constants'
import { companyInfo } from '@/data/companyInfo'

export const metadata: Metadata = {
  title: 'Our Story, Since 1988',
  description:
    'George Varghese founded GEOS Enterprises in Ahmedabad in 1988. Commercially plated fleets for government, energy and infrastructure clients ever since.',
  alternates: { canonical: `${SEO_DEFAULTS.url}/about` },
  openGraph: { title: 'GEOS since 1988', url: `${SEO_DEFAULTS.url}/about`, images: [SEO_DEFAULTS.ogImage] },
}

const CREDENTIALS = [
  { label: 'GST registration', value: companyInfo.gst },
  { label: 'In operation since', value: '1988' },
  { label: 'Head office', value: 'Ahmedabad, Gujarat' },
  { label: 'Permits and cover', value: 'All India Permit, commercial insurance' },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="GEOS since 1988"
        lead="George Varghese started GEOS in Ahmedabad. It runs cars, Travellers and buses for government and industry."
      >
        <ComplianceBadge label="100% Taxi Plated" size="medium" />
      </PageHeader>

      <section className="section-py bg-night-2">
        <div className="container-wide grid items-start gap-x-14 gap-y-9 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2>
              <AnimatedText text="How a local contractor came to run government fleets" />
            </h2>
            <div className="mt-6 max-w-[620px] space-y-4 text-[18px] text-mist">
              <p>
                In 1988, <strong className="font-semibold text-snow">George Varghese</strong> founded GEOS Enterprises
                in Ahmedabad as a local transport contractor.
              </p>
              <p>
                The work grew into contract fleets for government bodies and companies in energy, mining and
                infrastructure.
              </p>
              <p>
                Today every vehicle we run has a commercial plate, from sedans to 40-seat buses. When we retire one, we
                sell it to the public ourselves.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <dl className="panel rounded-md px-6 py-2">
              {CREDENTIALS.map((c) => (
                <div key={c.label} className="border-b border-line py-4 last:border-0">
                  <dt className="text-[15px] text-haze">{c.label}</dt>
                  <dd className="mt-0.5 break-words font-heading text-[22px] font-semibold leading-tight">{c.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section-py">
        <div className="container-wide">
          <SectionHeading title="The road so far" />
          <div className="mb-11 mt-9">
            <StoryTimeline />
          </div>
          <FounderQuote />
        </div>
      </section>

      <CTABanner />
    </>
  )
}
