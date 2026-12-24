const LINKS = [
  { label: 'GitHub', href: 'https://github.com/felipeb21' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/felipebolgar' },
  { label: 'Email', href: 'mailto:bolgarfelipe@gmail.com' },
]

export default async function Footer() {
  'use cache'

  return (
    <footer className="w-full border-t border-sys-separator">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-sys-label/75 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} Felipe Bolgar</p>

        <nav aria-label="Social">
          <ul className="flex gap-4">
            {LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                  className="transition-colors hover:text-sys-blue"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
