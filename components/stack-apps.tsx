import Image from 'next/image'
import SortableGrid from '@/components/sortable-grid'
import { iconUrl, STACK } from '@/lib/stack'

export default function StackApps() {
  const apps = STACK.map(({ name, icon }) => ({
    id: icon,
    className: 'relative flex min-w-0 flex-col items-center gap-1',
    content: (
      <>
        <span className="flex size-14 items-center justify-center rounded-ui-icon bg-white shadow-ui-card">
          <Image
            src={iconUrl(icon)}
            alt=""
            width={32}
            height={32}
            unoptimized
            draggable={false}
            className="pointer-events-none"
          />
        </span>
        <span className="text-[11px] font-medium text-black">{name}</span>
      </>
    ),
  }))

  return (
    <SortableGrid
      label="Stack"
      items={apps}
      className="grid grid-cols-4 gap-y-4 px-3 pb-4 sm:grid-cols-5 lg:hidden"
    />
  )
}
