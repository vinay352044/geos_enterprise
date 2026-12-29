import { RequestLink } from '@/components/ui/RequestLink'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StepList } from '@/components/ui/StepList'

const SERVICES = [
  { title: 'Employee transportation', text: 'Shift-time pick-up and drop for plant and office staff.' },
  { title: 'Government and emergency fleet', text: 'Ambulances and pink vans run for government services.' },
  { title: 'Travellers for teams', text: '12 to 26 seat Force Travellers for site visits and events.' },
  { title: 'Cars with assured drivers', text: 'Etios, Ciaz, Innova Crysta or Fortuner for officers and guests.' },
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
          <SectionHeading
            title="Vehicles on contract"
            subtitle="One vehicle or a hundred, in Gujarat or outside it. You get one person to call about vehicles, papers and problems."
          />

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <RequestLink serviceType="contract" className="btn btn-plate">Request vehicles on contract</RequestLink>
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
