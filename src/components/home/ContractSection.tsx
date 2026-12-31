import { RequestLink } from '@/components/ui/RequestLink'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StepList } from '@/components/ui/StepList'

const SERVICES = [
  { title: 'Staff transport', text: 'Shift-time pick-up and drop for plants and offices.' },
  { title: 'Officer and guest cars', text: 'Sedans and SUVs with drivers, by the day, week or month.' },
  { title: 'Government fleets', text: 'Boleros for 112 and vans for Khilkhilat, across Gujarat.' },
  { title: 'Fleet maintenance', text: 'Service, repairs, tyres, batteries and records for large fleets.' },
]

const STEPS = [
  { title: 'Tell us the job', text: 'Site, shift timings, number of vehicles and start date.' },
  { title: 'We call you', text: 'Within 2 hours, a fleet manager goes through routes and shifts.' },
  { title: 'Agree the terms', text: 'Vehicles, duration and price, with GSTIN, permit and insurance papers.' },
  { title: 'Vehicles report for duty', text: 'On your start date, plated, permitted and insured.' },
]

export function ContractSection() {
  return (
    <section id="contract" className="section-py">
      <div className="container-wide grid items-start gap-x-14 gap-y-10 lg:grid-cols-2">
        <div>
          <SectionHeading title="What we do on contract" />

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <RequestLink serviceType="contract" className="btn btn-plate">Get a contract quote</RequestLink>
            <a href="#file" className="text-link">See the company file</a>
          </div>
        </div>

          <ul className="divide-y divide-line border-y border-line">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <Reveal className="py-3.5">
                  <strong className="block font-semibold">{s.title}</strong>
                  <span className="text-[15px] text-haze">{s.text}</span>
                </Reveal>
              </li>
            ))}
          </ul>
      </div>

      <div className="container-wide mt-14">
        <h3>How a contract starts</h3>
        <StepList steps={STEPS} className="mt-5" />
      </div>
    </section>
  )
}
