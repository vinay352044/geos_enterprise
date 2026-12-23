import { Plus } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { GEOS_FAQ, INDIA_FAQ, type Faq } from '@/data/faq'

// ponytail: native <details> accordion, keyboard + screen-reader support for free
function Group({ title, items }: { title: string; items: Faq[] }) {
  return (
    <div>
      <h3 className="text-lg text-navy">{title}</h3>
      <div className="mt-4 divide-y divide-line rounded-2xl bg-white ring-1 ring-line">
        {items.map((f) => (
          <details key={f.q} className="group px-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              {f.q}
              <Plus
                size={18}
                aria-hidden
                className="shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
              />
            </summary>
            <p className="pb-5 leading-relaxed text-slate-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

export function FAQ() {
  return (
    <section id="faq" className="bg-mist py-16 lg:py-24" aria-labelledby="faq-title">
      <div className="container-wide">
        <Reveal>
          <h2 id="faq-title" className="text-navy">
            FAQs
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <Group title="About GEOS" items={GEOS_FAQ} />
          <Group title="Fleet hire in India" items={INDIA_FAQ} />
        </div>
      </div>
    </section>
  )
}
