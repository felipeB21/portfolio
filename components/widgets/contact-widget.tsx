import { ChevronRight } from 'lucide-react'
import Image from 'next/image'

const CONTACTS = [
  { label: 'Email', value: 'bolgarfelipe@gmail.com', href: 'mailto:bolgarfelipe@gmail.com' },
  { label: 'LinkedIn', value: 'Connect with me', href: 'https://www.linkedin.com/in/felipebolgar' },
  { label: 'GitHub', value: '@felipeb21', href: 'https://github.com/felipeb21' },
]

export default function ContactWidget() {
  return (
    <aside
      aria-label="Contact"
      className="w-full max-w-sm rounded-ui-widget bg-sys-surface p-4 shadow-ui-widget"
    >
      <div className="flex items-center gap-3">
        <Image
          src="/me.jpg"
          alt="Felipe Bolgar"
          width={48}
          height={48}
          className="size-12 shrink-0 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold">Felipe Bolgar</p>
          <p className="text-sm text-sys-label/70">Available for work</p>
        </div>
      </div>

      <ul className="mt-3 divide-y divide-sys-separator">
        {CONTACTS.map(({ label, value, href }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
              className="flex items-center justify-between gap-3 py-2.5 transition-opacity hover:opacity-60"
            >
              <div className="min-w-0">
                <p className="text-xs text-sys-label/70">{label}</p>
                <p className="truncate text-sm font-medium text-sys-blue">{value}</p>
              </div>
              <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-sys-gray-2" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
