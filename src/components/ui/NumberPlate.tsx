import { cn } from '@/lib/utils'

interface NumberPlateProps {
  children: React.ReactNode
  size?: 'sm' | 'md'
  className?: string
}

const SIZES = {
  sm: { plate: 'rounded-[4px] border', ind: 'px-[5px] text-[8px]', text: 'px-2 py-1 text-[14px]' },
  md: { plate: 'rounded-md border-[1.5px]', ind: 'px-1.5 text-[10px]', text: 'px-3 py-1.5 text-[19px]' },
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
        'inline-flex items-stretch overflow-hidden border-night bg-plate font-heading font-bold uppercase leading-none text-night',
        s.plate,
        className,
      )}
    >
      <span aria-hidden className={cn('flex items-end bg-signal pb-[3px] font-semibold leading-none text-white', s.ind)}>
        IND
      </span>
      <span className={cn('flex items-center whitespace-nowrap leading-none tracking-[0.06em]', s.text)}>
        {children}
      </span>
    </span>
  )
}
