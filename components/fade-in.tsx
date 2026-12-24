'use client'

import { MotionConfig, motion } from 'motion/react'

type FadeInProps = {
  children: React.ReactNode
  delay?: number
  className?: string
}

export default function FadeIn({ children, delay = 0, className }: FadeInProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', duration: 0.7, bounce: 0.2, delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
