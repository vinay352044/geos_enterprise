import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/utils'

const REASONS = [
  { title: 'One person to call', text: 'You get one contact for vehicles, papers and problems.' },
  {
    title: 'Maintenance taken care of',
    text: 'Service, repairs, tyres and batteries are handled by us, so your team can get on with its work.',
  },
  {
    title: 'Everything on record',
    text: 'Services, repairs and fuel are logged in our own app with photos, time and place.',
  },
  { title: 'Papers in order', text: 'GST invoices, permits and commercial insurance, ready for your tender file.' },
  {
    title: 'A family behind the name',
    text: 'Three generations have run this company. Our name is on every contract.',
  },
]

export function WhyGeosSection() {
  return (
    <section id="why" className="section-py bg-night-2">
      <div className="container-wide">
        <SectionHeading title="Why companies work with GEOS" />
        <ul className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
          {REASONS.map((r, i) => (
            <li key={r.title} className={cn('border-t border-line pt-5', i < 2 ? 'lg:col-span-3' : 'lg:col-span-2')}>
              <Reveal>
                <h3 className="text-[24px]">{r.title}</h3>
                <p className="mt-2 max-w-[460px] text-mist">{r.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
