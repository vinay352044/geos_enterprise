'use client'

import { MotionConfig } from 'framer-motion'

export function MainWrapper({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <main>{children}</main>
    </MotionConfig>
  )
}
