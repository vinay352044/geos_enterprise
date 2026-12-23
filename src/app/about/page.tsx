import { PageHeader } from '@/components/layout/PageHeader'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTABanner } from '@/components/home/CTABanner'

const milestones = [
  {
    year: '1988',
    event: 'Founded by George Varghese in Ahmedabad, Gujarat. First government transport contracts awarded.',
  },
  {
    year: 'Mid 1990s',
    event: 'Expanded into corporate fleet solutions. Secured first energy sector clients in the western India corridor.',
  },
  {
    year: '2000s',
    event: 'Partnered with ONGC and BPCL for large-scale fleet provisioning across infrastructure projects.',
  },
  {
    year: '2010s',
    event: 'Onboarded Vedanta, GVK EMRI, and Adani Group. Fleet expanded to 100% commercial plating compliance.',
  },
  {
    year: 'Present',
    event: 'Continuing to serve government and corporate clients while expanding into used vehicle sales — offering quality fleet vehicles directly to the public.',
  },
]

const credentials = [
  { label: 'GST registration', value: '24AASFG7969G1ZQ' },
  { label: 'In operation since', value: '1988' },
  { label: 'Headquarters', value: 'Ahmedabad, Gujarat' },
  { label: 'Cover', value: 'All India Permit, commercial insurance' },
]

// Ellis Bridge, Ahmedabad
const BRIDGE = 'https://images.unsplash.com/photo-1722141124707-e89eb8f6cf51?w=1600&q=75&auto=format'

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Moving India’s public sector from Ahmedabad since 1988"
        lead="From government departments to the energy sector, GEOS Enterprises has supplied compliant fleets for over three decades."
        photo={{ src: BRIDGE, alt: 'Ellis Bridge in Ahmedabad', position: '60% 60%' }}
      >
        <ComplianceBadge label="100% Taxi Plated" size="medium" />
      </PageHeader>

      <section className="section-py bg-white">
        <div className="container-wide grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <Reveal>
            <h2>Three decades of contract transport</h2>
            <div className="mt-7 max-w-[620px] space-y-5 text-[17px] leading-relaxed">
              <p>
                In 1988, <strong className="text-navy">George Varghese</strong> founded GEOS Enterprises with a
                singular conviction: India&apos;s growing infrastructure needed fleet partners it could rely on.
              </p>
              <p>
                What began as a local transport contractor grew into government and corporate fleet provisioning,
                with long-standing relationships across India&apos;s energy, mining and infrastructure sectors.
              </p>
              <p>
                Today the company runs a fully commercially plated, verified fleet, from executive car hire to
                heavy-duty logistics support, and a growing marketplace for quality used commercial vehicles.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:self-end">
            <figure className="border-l-[5px] border-crimson pl-7">
              <blockquote className="font-heading text-[22px] font-semibold leading-[1.45] tracking-[-0.01em] text-navy">
                Built on integrity and driven by the belief that every contract is a promise — to our clients, our
                drivers, and our nation.
              </blockquote>
              <figcaption className="mt-5">
                <span className="block font-bold text-navy">George Varghese</span>
                <span className="text-slate-muted">Founder and Chairman</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section-py border-t border-line bg-mist">
        <div className="container-wide">
          <SectionHeading title="The road so far" />
          <ol className="grid gap-x-8 lg:grid-cols-5">
            {milestones.map((m, i) => (
              <li
                key={m.year}
                className="relative border-l-[3px] border-navy pb-9 pl-6 lg:border-l-0 lg:border-t-[3px] lg:pb-0 lg:pl-0 lg:pt-7"
              >
                <span
                  aria-hidden
                  className="absolute -left-[9px] top-1 h-[15px] w-[15px] rotate-45 bg-crimson lg:-top-[9px] lg:left-0"
                />
                <Reveal delay={i * 0.06}>
                  <h3 className="text-[22px] font-extrabold">{m.year}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{m.event}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <dl className="container-wide grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c) => (
            <div key={c.label}>
              <dt className="text-[14px] text-slate-muted">{c.label}</dt>
              <dd className="mt-1 font-heading text-[18px] font-bold text-navy">{c.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CTABanner />
    </>
  )
}
