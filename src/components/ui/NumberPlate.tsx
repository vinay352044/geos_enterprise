import { cn } from '@/lib/utils'

interface NumberPlateProps {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZES = {
  sm: { plate: 'rounded-[4px] border', ind: 'px-[5px] text-[7px]', text: 'px-2 py-[3px] text-[12px]' },
  md: { plate: 'rounded-md border-[1.5px]', ind: 'px-1.5 text-[9px]', text: 'px-3 py-1 text-[17px]' },
  lg: {
    plate: 'rounded-lg border-2',
    ind: 'px-2 text-[11px] sm:text-[13px]',
    text: 'px-4 py-1.5 text-[26px] sm:px-5 sm:text-[38px]',
  },
} as const

/**
 * Yellow Indian commercial registration plate. Yellow with black lettering is
 * what legally marks a vehicle as taxi plated, so this is the brand's proof mark.
 */
export function NumberPlate({ children, size = 'sm', className }: NumberPlateProps) {
  const s = SIZES[size]
  return (
    <span
      className={cn(
        'inline-flex items-stretch overflow-hidden border-navy-deep bg-plate font-plate font-bold uppercase leading-none text-navy-deep',
        s.plate,
        className,
      )}
    >
      <span aria-hidden className={cn('flex items-end bg-accent pb-[3px] leading-none text-white', s.ind)}>
        IND
      </span>
      <span className={cn('flex items-center whitespace-nowrap leading-none tracking-[0.05em]', s.text)}>
        {children}
      </span>
    </span>
  )
}
