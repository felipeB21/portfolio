import { cacheLife } from 'next/cache'

export default async function CalendarWidget() {
  'use cache'
  cacheLife('minutes')

  const today = new Date()
  const format = (options: Intl.DateTimeFormatOptions) =>
    today.toLocaleDateString('en-US', {
      timeZone: 'America/Argentina/Buenos_Aires',
      ...options,
    })

  return (
    <aside className="flex h-full flex-col justify-center rounded-ui-widget bg-sys-surface p-4 shadow-ui-widget">
      <p className="text-sm font-semibold text-sys-red uppercase">{format({ weekday: 'long' })}</p>
      <p className="text-6xl font-light">{format({ day: 'numeric' })}</p>
      <p className="text-sm text-sys-label/70">{format({ month: 'long' })}</p>
    </aside>
  )
}
