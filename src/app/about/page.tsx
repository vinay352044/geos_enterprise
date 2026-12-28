import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ClientRegister } from '@/components/home/ClientRegister'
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
        eyebrow="Our story"
        title="On the road since 1988"
        lead="From government departments to the energy sector, GEOS Enterprises has supplied compliant fleets for over three decades."
        vehicle="Tempo Traveller"
      >
        <ComplianceBadge label="100% Taxi Plated" size="medium" />
      </PageHeader>

      <section className="section-py bg-night-2">
        <div className="container-wide grid items-start gap-x-14 gap-y-9 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2>Three decades of contract transport</h2>
            <div className="mt-6 max-w-[620px] space-y-4 text-[18px] text-mist">
              <p>
                In 1988, <strong className="font-semibold text-snow">George Varghese</strong> founded GEOS Enterprises
                with one conviction: India&apos;s growing infrastructure needed fleet partners it could rely on.
              </p>
              <p>
                What began as a local transport contractor grew into government and corporate fleet provisioning, with
                long-standing relationships across India&apos;s energy, mining and infrastructure sectors.
              </p>
              <p>
                Today the company runs a fully commercially plated fleet, from executive cars to 40-seat buses, and
                sells its retired vehicles directly to the public.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <dl className="panel rounded-2xl px-6 py-2">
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

      <ClientRegister />
      <CTABanner />
    </>
  )
}
