import { SectionHeading } from '@/components/ui/SectionHeading'
import { StepList } from '@/components/ui/StepList'

const STEPS = [
  { title: 'Ask about the vehicle', text: 'Message us on WhatsApp or call. Give the vehicle name and its year.' },
  { title: 'See it in person', text: 'Arrange a time with us to look it over before you decide.' },
  { title: 'Check its papers', text: 'Registration, insurance, permit and service records.' },
  { title: 'Transfer the ownership', text: 'The registration moves to your name at the transport office (RTO).' },
]

/** What happens between liking a listing and owning the vehicle. */
export function BuyingGuide() {
  return (
    <section className="section-py bg-night-2">
      <div className="container-wide">
        <SectionHeading
          title="How buying from us works"
          subtitle="You deal with GEOS, the owner of the vehicle. There is no dealer in between."
        />
        <StepList steps={STEPS} className="mt-9" />
        <p className="panel mt-9 max-w-[820px] p-5 text-mist">
          <strong className="font-semibold text-snow">Buying for private use?</strong> These vehicles are registered as
          commercial. To drive one as a private car, its registration has to be changed at the RTO first. Ask your RTO
          about the steps and tax before you buy.
        </p>
      </div>
    </section>
  )
}
