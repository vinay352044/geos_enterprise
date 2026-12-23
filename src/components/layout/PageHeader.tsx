import Image from 'next/image'

interface PageHeaderProps {
  title: string
  lead?: string
  /** Optional photo behind the right half */
  photo?: { src: string; alt: string; position?: string }
  children?: React.ReactNode
}

/** Shared opening for every page except the homepage. */
export function PageHeader({ title, lead, photo, children }: PageHeaderProps) {
  return (
    <section className="on-navy relative overflow-hidden bg-navy">
      {photo && (
        <div className="absolute inset-y-0 right-0 w-full overflow-hidden opacity-35 lg:w-[56%] lg:opacity-100">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="scale-[1.12] object-cover"
            style={{ objectPosition: photo.position }}
          />
          <div
            aria-hidden
            className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-navy)_0%,rgb(13_43_94/0.75)_18%,rgb(13_43_94/0.3)_45%,rgb(13_43_94/0.1)_100%)] lg:block"
          />
        </div>
      )}
      <div className="container-wide relative py-12 lg:py-20">
        <h1 className="max-w-[820px] text-[clamp(32px,3.8vw,52px)] text-white">{title}</h1>
        {lead && <p className="mt-5 max-w-[560px] text-[18px] leading-relaxed text-white/85">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
