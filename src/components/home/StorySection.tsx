import Link from 'next/link'
import { StoryTimeline } from '@/components/home/StoryTimeline'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function FounderQuote() {
  return (
    <Reveal>
      <figure className="panel rounded-2xl p-[clamp(22px,3.4vw,44px)]">
        <blockquote className="max-w-[980px] font-heading text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.08]">
          “Every contract is a promise: to our clients, our drivers, and our nation.”
        </blockquote>
        <figcaption className="mt-3.5 text-haze">George Varghese, founder and chairman</figcaption>
      </figure>
    </Reveal>
  )
}

export function StorySection() {
  return (
    <section id="story" className="section-py">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Our story"
          title="On the road since 1988"
          action={<Link href="/about" className="text-link">Read the full story</Link>}
        />
        <div className="mb-11 mt-9">
          <StoryTimeline />
        </div>
        <FounderQuote />
      </div>
    </section>
  )
}
