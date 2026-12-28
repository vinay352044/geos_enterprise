import { ChevronDown } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FAQ_GROUPS } from '@/data/faqs'
import { PHONE_HREF } from '@/lib/constants'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export function FaqSection() {
  return (
    <section id="faq" className="section-py bg-night-2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="container-wide grid items-start gap-x-14 gap-y-6 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-28">
          <SectionHeading eyebrow="Questions" title="Good to know" />
          <p className="mt-3.5 text-mist">
            Something else?{' '}
            <a href={PHONE_HREF} className="font-semibold text-glow hover:underline">Call dispatch</a>, day or night.
          </p>
        </div>
        <div className="space-y-9">
          {FAQ_GROUPS.map((group, g) => (
            <div key={group.title}>
              <h3 className="mb-3 text-glow">{group.title}</h3>
              <div className="border-t border-line">
                {group.items.map((f, i) => (
                  <details key={f.q} name="faq" open={g === 0 && i === 0} className="group border-b border-line">
                    <summary className="flex min-h-[60px] list-none items-center justify-between gap-4 py-2 text-[18px] font-semibold leading-snug transition-colors hover:text-glow [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronDown
                        size={22}
                        aria-hidden
                        className="flex-shrink-0 text-plate transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>
                    <p className="max-w-[640px] pb-5 text-mist">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
