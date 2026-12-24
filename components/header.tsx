import Link from 'next/link'
import MacIcon from './icons/mac'
import NavLinks from './nav-links'

const BUTTON_BASE =
  'rounded-ui-pill px-3.5 py-1.5 text-sm font-medium transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue'

export default function Header() {
  return (
    <header className="w-full border-b border-sys-separator">
      <div className="mx-auto flex min-h-16 w-full max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <Link href="/" className=" tracking-tight transition-opacity hover:opacity-70">
          <MacIcon className="size-6 fill-current" />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-2">
          <NavLinks />

          <Link
            href="/contact"
            className="flex h-10 items-center rounded-ui-pill bg-sys-blue px-3.5 text-sm font-medium text-white shadow-ui-card transition hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sys-blue"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
