'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { label: 'Projects', href: '/projects' },
  { label: 'About me', href: '/about' },
] as const

export default function NavLinks() {
  const pathname = usePathname()

  return (
    <div className="flex h-10 items-center gap-0.5 rounded-ui-pill bg-sys-fill-tertiary p-1">
      {NAV_LINKS.map(({ label, href }) => {
        const active = pathname.startsWith(href)

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`relative flex h-8 items-center whitespace-nowrap rounded-ui-pill px-3.5 text-sm font-medium transition active:scale-95 focus-visible:outline-2 focus-visible:outline-sys-blue ${
              active ? '' : 'hover:bg-sys-fill-tertiary'
            }`}
          >
            {active && (
              <motion.span
                layoutId="nav-glass"
                transition={{ type: 'spring', duration: 0.5, bounce: 0.25 }}
                className="absolute inset-0 rounded-ui-pill border border-white bg-white/70 shadow-ui-card backdrop-blur-xl backdrop-saturate-150"
              />
            )}
            <span className="relative">{label}</span>
          </Link>
        )
      })}
    </div>
  )
}
