import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'navy'
  /** Link or button shown opposite the title on wide screens */
  action?: React.ReactNode
  className?: string
}

export function SectionHeading({
  title,
  subtitle,
  align = 'left',
  tone = 'light',
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-10 flex flex-col gap-6 md:mb-12',
        action && 'md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <div className="max-w-[720px]">
        <h2 className={cn(tone === 'navy' && 'text-white')}>{title}</h2>
        {subtitle && (
          <p
            className={cn(
              'mt-4 max-w-[600px] text-[17px] leading-relaxed',
              tone === 'navy' ? 'text-white/75' : 'text-slate-muted',
              align === 'center' && 'mx-auto',
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  )
}
