'use client'

import { Circle, CircleCheck } from 'lucide-react'
import { useState } from 'react'

const REMINDERS = [
  { title: 'Swift basics', done: false },
  { title: 'SwiftUI', done: false },
  { title: 'Ship my first app', done: false },
  { title: 'Systems Analysis', done: false },
]

export default function RemindersWidget() {
  const [items, setItems] = useState(REMINDERS)
  const pending = items.filter((item) => !item.done).length

  function toggle(title: string) {
    setItems((current) =>
      current.map((item) => (item.title === title ? { ...item, done: !item.done } : item))
    )
  }

  return (
    <aside
      aria-label="Learning roadmap"
      className="h-full w-full overflow-hidden rounded-ui-widget bg-sys-surface p-4 shadow-ui-widget"
    >
      <div className="flex items-center justify-between text-sys-orange">
        <h2 className="font-semibold">Learning</h2>
        <span className="text-2xl font-bold tabular-nums">{pending}</span>
      </div>

      <ul className="mt-2 divide-y divide-sys-separator">
        {items.map(({ title, done }) => {
          const Icon = done ? CircleCheck : Circle

          return (
            <li key={title}>
              <button
                type="button"
                aria-pressed={done}
                onClick={() => toggle(title)}
                className="group flex w-full cursor-pointer items-center gap-3 py-1 text-left text-sm"
              >
                <Icon
                  aria-hidden="true"
                  className={`size-5 shrink-0 transition group-active:scale-90 ${
                    done ? 'text-sys-orange' : 'text-sys-gray-3 group-hover:text-sys-orange'
                  }`}
                />
                <span
                  className={`transition-colors ${done ? 'text-sys-label-secondary line-through' : ''}`}
                >
                  {title}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
