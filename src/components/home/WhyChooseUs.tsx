import { SectionHeading } from '@/components/ui/SectionHeading'
import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { Reveal } from '@/components/ui/Reveal'

const REASONS = [
  {
    figure: '100%',
    title: 'Commercially plated',
    desc: 'Every vehicle is taxi plated, insured and covered by an all-India permit, with GST invoicing on every contract.',
  },
  {
    figure: '35+',
    title: 'Years in operation',
    desc: 'Working from Ahmedabad since 1988. Clients come back because we treat a contract as a long commitment.',
  },
  {
    figure: '500+',
    title: 'Vehicles, one contact',
    desc: 'Executive sedans to 40-seat buses in any state. One person handles provisioning, paperwork and support.',
  },
  {
    figure: '2 hrs',
    title: 'To a call back',
    desc: 'Dispatch is staffed 24×7 and the fleet is GPS tracked, whether you have one vehicle on hire or a hundred.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="on-navy section-py bg-navy">
      <div className="container-wide">
        <SectionHeading
          tone="navy"
          title="Why procurement teams stay with us"
          action={<ComplianceBadge label="All India Permit" size="medium" />}
        />
        <div className="grid border-t border-white/25 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <Reveal
              key={r.title}
              delay={i * 0.06}
              className="border-b border-white/25 py-8 sm:odd:pr-8 sm:even:border-l sm:even:pl-8 lg:border-b-0 lg:px-8 lg:pb-0 lg:[&:not(:first-child)]:border-l lg:first:pl-0"
            >
              <p className="font-heading text-[52px] font-extrabold leading-none tracking-[-0.05em] text-white">
                {r.figure}
              </p>
              <h3 className="mt-5 text-white">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-white/75">{r.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
