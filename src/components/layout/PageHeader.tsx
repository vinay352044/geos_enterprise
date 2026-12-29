import { AnimatedText } from '@/components/ui/AnimatedText'

interface PageHeaderProps {
  title: string
  lead?: string
  children?: React.ReactNode
}

/** Shared opening for every page except the homepage. */
export function PageHeader({ title, lead, children }: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-night-deep">
      <div className="container-wide py-[clamp(48px,6vw,88px)]">
        <h1 className="max-w-[880px] text-[clamp(36px,4.4vw,60px)]">
          <AnimatedText text={title} />
        </h1>
        {lead && <p className="rise mt-5 max-w-[600px] text-[18px] text-mist [--rise-delay:0.12s]">{lead}</p>}
        {children && <div className="rise mt-6 [--rise-delay:0.18s]">{children}</div>}
      </div>
    </section>
  )
}
