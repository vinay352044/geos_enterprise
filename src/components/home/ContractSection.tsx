import { Check } from 'lucide-react'
import { RequestLink } from '@/components/ui/RequestLink'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StepList } from '@/components/ui/StepList'
import { FLEET } from '@/lib/fleet'

const SERVICES = [
  { title: 'Employee transportation', text: 'Daily pick-up and drop for staff.' },
  { title: 'Government and emergency fleet', text: 'Vehicles kept ready for public service.' },
  { title: 'Travellers for teams', text: 'Tempo Travellers and minibuses for crews.' },
  { title: 'Cars with assured drivers', text: 'Sedans and SUVs for officers and guests.' },
]

const REASONS = ['Commercially plated', 'Since 1988', '500+ vehicles, one contact', 'A call within 2 hours']

const STEPS = [
  { title: 'Tell us the job', text: 'Where the vehicles will work, how many you need and from when.' },
  { title: 'We call you', text: 'A fleet manager, within 2 hours, to go through routes and shifts.' },
  { title: 'Agree the terms', text: 'Vehicles, duration and price, with the company papers you need.' },
  { title: 'Vehicles report for duty', text: 'Commercially plated, permitted and insured. You keep one contact.' },
]

const headCell = 'border-b-2 border-plate py-3 pr-3.5 text-[14px] font-semibold uppercase tracking-[0.08em] text-glow'

export function ContractSection() {
  return (
    <section id="contract" className="section-py">
      <div className="container-wide grid items-start gap-x-14 gap-y-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="01 · Long-term"
            title="Vehicles on contract"
            subtitle="One vehicle or a hundred, in any state. One person handles provisioning, paperwork and support."
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <Reveal className="panel h-full px-4 py-3">
                  <strong className="block font-semibold">{s.title}</strong>
                  <span className="text-[15px] text-haze">{s.text}</span>
                </Reveal>
              </li>
            ))}
          </ul>

          <h3 className="mb-2.5 mt-7">Why procurement teams stay</h3>
          <ul className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
            {REASONS.map((r) => (
              <li key={r} className="flex items-center gap-2.5">
                <Check size={20} strokeWidth={2.6} className="flex-shrink-0 text-plate" aria-hidden />
                {r}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <RequestLink serviceType="contract" className="btn btn-plate">Request vehicles on contract</RequestLink>
            <a href="#file" className="text-link">See the company file</a>
          </div>
        </div>

        <div className="panel rounded-2xl p-[clamp(18px,2.4vw,28px)]">
          <h3 className="text-[28px]">Vehicle classes</h3>
          <p className="mb-3 mt-0.5 text-[15px] text-haze">All on yellow commercial plates.</p>
          <table className="w-full border-separate border-spacing-0 text-left text-[16px]">
            <thead>
              <tr>
                <th scope="col" className={`${headCell} w-[32%]`}>Class</th>
                <th scope="col" className={`${headCell} w-[44%]`}>Models</th>
                <th scope="col" className={`${headCell} w-[24%]`}>Seats</th>
              </tr>
            </thead>
            <tbody className="[&>tr:last-child>*]:border-b-0 [&>tr>*]:border-b [&>tr>*]:border-line [&>tr>*]:py-3 [&>tr>*]:pr-3.5 [&>tr>*]:align-top">
              {FLEET.map((f) => (
                <tr key={f.category}>
                  <th scope="row" className="font-semibold">{f.category}</th>
                  <td className="text-mist">{f.models.join(', ')}</td>
                  <td className="whitespace-nowrap text-mist">up to {f.passengers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="container-wide mt-14">
        <h3>How a contract starts</h3>
        <StepList steps={STEPS} className="mt-5" />
      </div>
    </section>
  )
}
