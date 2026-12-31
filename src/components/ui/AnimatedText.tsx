'use client'

import { Fragment } from 'react'
import { MotionConfig, motion } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  /** Extra words set in the accent colour, after the main text */
  accent?: string
}

const word = {
  hidden: { y: '105%', opacity: 0 },
  shown: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const } },
}

/** Heading text that rises word by word the first time it scrolls into view. */
export function AnimatedText({ text, accent }: AnimatedTextProps) {
  const words = [
    ...text.split(' ').map((w) => ({ w, accent: false })),
    ...(accent ? accent.split(' ').map((w) => ({ w, accent: true })) : []),
  ]

  return (
    <MotionConfig reducedMotion="user">
      <motion.span
        className="block"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.07 }}
      >
        {words.map((item, i) => (
          <Fragment key={i}>
            {/* The padding keeps descenders from being clipped by the mask */}
            <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span variants={word} className={item.accent ? 'inline-block text-glow' : 'inline-block'}>
                {item.w}
              </motion.span>
            </span>{' '}
          </Fragment>
        ))}
      </motion.span>
    </MotionConfig>
  )
}
