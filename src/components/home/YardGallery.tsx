import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

// Swap each label for a next/image of the GEOS yard once the photos arrive
const PHOTO_SLOTS = ['Fleet line-up in the yard', 'A driver with a vehicle', 'Traveller ready to leave', 'Service bay at work']

export function YardGallery() {
  return (
    <section id="yard" className="section-py">
      <div className="container-wide">
        <SectionHeading
          title="Our vehicles. Our yard. Our drivers."
          action={<ComplianceBadge label="100% Taxi Plated" />}
        />
        <Reveal className="mt-9 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <figure className="relative overflow-hidden rounded-md border border-line bg-panel">
            {/* Replace with the real yard film: same file name, then delete the caption */}
            <video
              src="/videos/yard-placeholder.mp4"
              autoPlay
              controls
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Placeholder video of a vehicle yard"
              className="aspect-video h-full w-full object-cover"
            />
            <figcaption className="pointer-events-none absolute left-3 top-3 rounded bg-night-deep/85 px-2.5 py-1 text-[13px] text-snow">
              AI-generated placeholder. Not GEOS vehicles.
            </figcaption>
          </figure>
          <ul className="grid grid-cols-2 gap-4">
            {PHOTO_SLOTS.map((label) => (
              <li
                key={label}
                className="flex aspect-square flex-col justify-end rounded-md border border-dashed border-line bg-panel p-4 lg:aspect-auto"
              >
                <span className="text-[15px] font-semibold">{label}</span>
                <span className="text-[13px] text-haze">Photo coming</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
