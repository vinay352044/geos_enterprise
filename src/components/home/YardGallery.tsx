import Image from 'next/image'

import { ComplianceBadge } from '@/components/ui/ComplianceBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const PHOTOS = [
  { src: '/images/yard/xuv700-front.jpg', caption: 'XUV700, front', alt: 'White Mahindra XUV700 from the front, with a yellow taxi number plate' },
  { src: '/images/yard/xuv700-rear.jpg', caption: 'XUV700, rear', alt: 'White Mahindra XUV700 from the rear, with a yellow taxi number plate' },
  { src: '/images/yard/xuv700-left.jpg', caption: 'XUV700, left', alt: 'White Mahindra XUV700 from the front left, parked on a road' },
  { src: '/images/yard/xuv700-right.jpg', caption: 'XUV700, right', alt: 'White Mahindra XUV700 from the right side, parked on a road' },
]

export function YardGallery() {
  return (
    <section id="yard" className="section-py">
      <div className="container-wide">
        <SectionHeading
          title="Run from Ahmedabad, working across Gujarat"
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
            {PHOTOS.map(({ src, caption, alt }) => (
              <li
                key={src}
                className="relative aspect-square overflow-hidden rounded-md border border-line bg-panel lg:aspect-auto"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-cover object-[50%_90%] lg:object-[50%_65%]"
                />
                <span className="absolute bottom-2 left-2 rounded bg-night-deep/85 px-2 py-0.5 text-[13px] font-semibold text-snow">
                  {caption}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
