import { cn } from '@/lib/utils'

interface RevealProps {
  children: React.ReactNode
  className?: string
}

/**
 * Single entrance used across the site: a short rise as the block scrolls in.
 * CSS only (.reveal in globals.css), so content is never hidden waiting for script.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={cn('reveal', className)}>{children}</div>
}
