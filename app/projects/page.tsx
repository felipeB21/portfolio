import { Hammer } from 'lucide-react'
import Link from 'next/link'
import FadeIn from '@/components/fade-in'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({ title: 'Projects', path: '/projects' })

export default function Projects() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <FadeIn className="flex flex-col items-center text-center">
        <div className="flex size-24 items-center justify-center rounded-ui-widget bg-linear-to-b from-sys-blue to-sys-indigo shadow-ui-widget">
          <Hammer aria-hidden="true" className="size-11 text-white" />
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight">Coming Soon</h1>
        <p className="mt-2 max-w-xs text-sm text-sys-label/70">
          I’m working on my first projects. Check back soon.
        </p>

        <Link
          href="/"
          className="mt-6 rounded-ui-pill bg-sys-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue"
        >
          Go Home
        </Link>
      </FadeIn>
    </div>
  )
}
