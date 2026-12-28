import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: string
  eyebrow?: string
  subtitle?: string
  /** Link or button shown opposite the title on wide screens */
  action?: React.ReactNode
  className?: string
}

export function SectionHeading({ title, eyebrow, subtitle, action, className }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        action && 'md:flex-row md:items-end md:justify-between md:gap-10',
        className,
      )}
    >
      <div className="max-w-[760px]">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2>{title}</h2>
        {subtitle && <p className="mt-3.5 max-w-[640px] text-mist">{subtitle}</p>}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  )
}
