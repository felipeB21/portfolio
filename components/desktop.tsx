// components/desktop.tsx
'use client'

import { motion } from 'motion/react'
import { createContext, useContext, useRef, type RefObject } from 'react'

const DesktopContext = createContext<RefObject<HTMLDivElement | null> | null>(null)

export function Desktop({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <DesktopContext value={ref}>
      <div
        ref={ref}
        className="relative flex flex-1 flex-col items-start gap-4 p-4 md:flex-row md:justify-between md:p-6"
      >
        {children}
      </div>
    </DesktopContext>
  )
}

export function DraggableWidget({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const constraints = useContext(DesktopContext)

  return (
    <motion.div
      drag
      dragConstraints={constraints ?? undefined}
      dragElastic={0.1}
      dragMomentum={false}
      whileDrag={{ scale: 1.04, zIndex: 20 }}
      className={`cursor-grab select-none active:cursor-grabbing ${className}`}
    >
      {children}
    </motion.div>
  )
}
