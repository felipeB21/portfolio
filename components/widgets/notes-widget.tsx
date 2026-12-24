import { Folder } from 'lucide-react'
import { cacheLife } from 'next/cache'

export default async function NotesWidget() {
  'use cache'
  cacheLife('hours')

  const today = new Date().toLocaleDateString('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires',
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
  })

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-ui-widget bg-sys-surface shadow-ui-widget">
      <h2 className="flex items-center gap-2 bg-sys-yellow px-4 py-2 font-semibold">
        <Folder aria-hidden="true" className="size-4" />
        Notes
      </h2>

      <div className="flex-1 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_23px,var(--color-sys-gray-4)_23px,var(--color-sys-gray-4)_24px)] px-3 text-xs leading-6">
        <p className="font-semibold">Hi, I’m Felipe 👋</p>
        <p>I’m a full-stack web developer based in Buenos Aires.</p>
        <p>I build with Next.js and TypeScript.</p>
        <p>Now learning iOS development with Swift.</p>
        <p>Next up: studying Systems Analysis.</p>
      </div>

      <p className="px-4 py-3 text-right text-xs text-sys-label/60">{today}</p>
    </article>
  )
}
