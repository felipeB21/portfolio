import Image from 'next/image'
import BootWallpaper from '@/components/boot-wallpaper'
import FadeIn from '@/components/fade-in'
import MacIcon from '@/components/icons/mac'
import StackApps from '@/components/stack-apps'
import NotesWidget from '@/components/widgets/notes-widget'
import StackWidget from '@/components/widgets/stack-widget'
import SortableGrid from '@/components/sortable-grid'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({ title: 'About me', path: '/about' })

export default function AboutPage() {
  return (
    <FadeIn className="w-full">
      <h1 className="sr-only">About me</h1>

      <div className="mx-auto max-w-88 rounded-[3rem] bg-black p-2.5 shadow-ui-popover sm:max-w-2xl sm:rounded-[2.5rem] sm:p-4 lg:max-w-none lg:rounded-t-3xl lg:rounded-b-none lg:p-3">
        <div className="relative isolate flex min-h-168 flex-col overflow-hidden rounded-[2.4rem] sm:min-h-192 sm:rounded-3xl lg:min-h-136 lg:rounded-xl">
          <BootWallpaper />

          <div className="relative flex h-10 items-center px-6 text-sm font-semibold text-white lg:hidden">
            <span>9:41</span>
            <div className="absolute top-2 left-1/2 h-6 w-24 -translate-x-1/2 rounded-full bg-black sm:hidden" />
          </div>

          <div className="hidden items-center gap-4 bg-white/25 px-3 py-1.5 text-xs text-black backdrop-blur-xl lg:flex">
            <MacIcon className="size-3.5 fill-current" />
            <span className="font-bold">About me</span>
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span className="ml-auto font-medium">Buenos Aires</span>
          </div>

          <SortableGrid
            label="Widgets"
            className="flex flex-1 flex-col items-center gap-4 p-4 sm:flex-row sm:items-start sm:justify-between lg:p-6"
            items={[
              {
                id: 'photo',
                className:
                  'relative size-40 shrink-0 overflow-hidden rounded-ui-widget border border-white/40 shadow-ui-popover',
                content: (
                  <Image
                    src="/me.jpg"
                    alt="Felipe Bolgar"
                    fill
                    sizes="160px"
                    draggable={false}
                    loading="eager"
                    className="pointer-events-none object-cover"
                  />
                ),
              },
              { id: 'notes', className: 'relative w-full max-w-64', content: <NotesWidget /> },
            ]}
          />

          <StackApps />

          <div className="hidden px-2 pb-3 lg:block">
            <StackWidget />
          </div>

          <div
            aria-hidden="true"
            className="mx-auto mb-2 h-1 w-32 rounded-full bg-white lg:hidden"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative -mx-2 hidden h-4 rounded-b-2xl bg-linear-to-b from-sys-gray-4 to-sys-gray md:-mx-6 lg:block"
      >
        <div className="mx-auto h-1.5 w-24 rounded-b-lg bg-sys-gray-2" />
      </div>
    </FadeIn>
  )
}
