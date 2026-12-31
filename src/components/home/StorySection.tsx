import Link from 'next/link'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function PromiseQuote() {
  return (
    <Reveal>
      <figure className="panel rounded-md p-[clamp(22px,3.4vw,44px)]">
        <blockquote className="max-w-[980px] font-heading text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.08]">
          “Every contract is a promise: to our clients, our drivers, and our nation.”
        </blockquote>
        <figcaption className="mt-3.5 text-right text-haze">George Varghese, Managing Partner</figcaption>
      </figure>
    </Reveal>
  )
}

export function StorySection() {
  return (
    <section id="story" className="section-py">
      <div className="container-wide">
        <SectionHeading
          title="Three generations. One promise."
          subtitle="P. C. Varghese started GEOS in 1988. His son George Varghese carried it forward, and today he runs it with his own son, Anish George."
          action={<Link href="/about" className="btn btn-line">Read our story</Link>}
        />
      </div>
    </section>
  )
}
