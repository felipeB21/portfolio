// components/widgets/stack-widget.tsx
'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import Image from 'next/image'
import { useRef } from 'react'

const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons'

const STACK = [
  { name: 'Swift', icon: 'swift' },
  { name: 'Xcode', icon: 'xcode' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Rust', icon: 'rust' },
  { name: 'Python', icon: 'python' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Tailwind', icon: 'tailwindcss' },
]

type DockIconProps = {
  name: string
  icon: string
  mouseX: MotionValue<number>
}

function DockIcon({ name, icon, mouseX }: DockIconProps) {
  const ref = useRef<HTMLLIElement>(null)
  const reduceMotion = useReducedMotion()

  const distance = useTransform(mouseX, (x) => {
    const rect = ref.current?.getBoundingClientRect()
    return rect ? x - (rect.left + rect.width / 2) : Infinity
  })
  const target = useTransform(distance, [-120, 0, 120], [48, reduceMotion ? 48 : 76, 48])
  const size = useSpring(target, { mass: 0.1, stiffness: 170, damping: 14 })

  return (
    <motion.li
      ref={ref}
      style={{ width: size, height: size }}
      className="group relative flex shrink-0 items-center justify-center rounded-ui-icon bg-white shadow-ui-card"
    >
      <Image
        src={`${CDN}/${icon}/${icon}-original.svg`}
        alt={name}
        width={32}
        height={32}
        unoptimized
        className="size-2/3"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 rounded-ui-sm bg-black/75 px-2 py-1 text-xs whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100"
      >
        {name}
      </span>
    </motion.li>
  )
}

export default function StackWidget() {
  const mouseX = useMotionValue(Infinity)

  return (
    <ul
      aria-label="Stack"
      onPointerMove={(e) => e.pointerType === 'mouse' && mouseX.set(e.clientX)}
      onPointerLeave={() => mouseX.set(Infinity)}
      className="mx-auto mt-10 flex w-fit max-w-full flex-wrap items-end justify-center gap-2 rounded-ui-widget border border-white/60 bg-white/50 p-3 shadow-ui-widget backdrop-blur-xl backdrop-saturate-150 md:h-18.5 md:flex-nowrap"
    >
      {STACK.map((item) => (
        <DockIcon key={item.name} {...item} mouseX={mouseX} />
      ))}
    </ul>
  )
}
