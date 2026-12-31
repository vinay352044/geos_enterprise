import type { Metadata } from 'next'
import { PageHeader } from '@/components/layout/PageHeader'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { RequestLink } from '@/components/ui/RequestLink'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTABanner } from '@/components/home/CTABanner'
import { PromiseQuote } from '@/components/home/StorySection'
import { StoryTimeline } from '@/components/home/StoryTimeline'
import { SEO_DEFAULTS } from '@/lib/constants'
import { companyInfo } from '@/data/companyInfo'

export const metadata: Metadata = {
  title: 'Our Story, Since 1988',
  description:
    'Three generations of the Varghese family behind GEOS Enterprises, on the road in Gujarat since 1988.',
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
      <PageHeader title="Three generations. One promise.">
        <ComplianceBadge label="100% Taxi Plated" size="medium" />
      </PageHeader>

      <section className="section-py bg-night-2">
        <div className="container-wide grid items-start gap-x-14 gap-y-9 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="max-w-[660px] space-y-5 text-[18px] text-mist">
              <p className="font-heading text-[clamp(26px,2.6vw,34px)] font-semibold leading-[1.15] text-snow">
                Some families pass down land. Some pass down gold. Ours passed down a promise.
              </p>
              <p>
                In 1988, P. C. Varghese started GEOS Enterprises in Ahmedabad as a local transport
                contractor. The belief behind it was simple, and it has never changed: when you give
                someone your word, the vehicle is there.
              </p>
              <p>
                His son, George Varghese, carried that belief forward. Year after year the work
                grew, from local jobs to fleets for ONGC, BPCL, Vedanta and Adani. The names on the
                contracts got bigger. The promise stayed the same.
              </p>
              <p>
                Today George works beside his own son, Anish George. What a grandfather began, a
                father and a son now carry together.
              </p>
              <p>
                Their work reaches further than he could see from that first year. Across Gujarat,
                GEOS looks after 400+ Boleros for the 112 emergency service. When a family calls for
                help in the middle of the night, the vehicle that comes to them may be one we made
                ready that week. So a tyre changed on time is never a small job to us. Someone is
                waiting at the other end of that road.
              </p>
              <p>
                That is what we bring to your company too. A family that picks up the phone, knows
                your contract, and treats your work like its own name depends on it. Because it
                does.
              </p>
              <p>
                P. C. Varghese started the journey. George Varghese kept it moving. Anish George is
                taking it ahead. We would be proud to take the next mile with you.
              </p>
            </div>
            <RequestLink serviceType="contract" className="btn btn-plate mt-8">Work with us</RequestLink>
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
          <PromiseQuote />
        </div>
      </section>

      <CTABanner />
    </>
  )
}
