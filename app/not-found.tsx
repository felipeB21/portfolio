import Link from 'next/link'
import { Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <Search aria-hidden="true" className="size-14 text-sys-gray" />

      <h1 className="mt-4 text-2xl font-bold tracking-tight">Page Not Found</h1>
      <p className="mt-2 max-w-xs text-sm text-sys-label/70">
        The page you’re looking for doesn’t exist or has been moved.
      </p>

      <Link
        href="/"
        className="mt-6 rounded-ui-pill bg-sys-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue"
      >
        Go Home
      </Link>
    </div>
  )
}
