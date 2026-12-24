// app/about/page.tsx
import Image from 'next/image'
import { Desktop, DraggableWidget } from '@/components/desktop'
import FadeIn from '@/components/fade-in'
import MacIcon from '@/components/icons/mac'
import NotesWidget from '@/components/widgets/notes-widget'
import StackWidget from '@/components/widgets/stack-widget'

export default function AboutPage() {
  return (
    <FadeIn className="w-full">
      <h1 className="sr-only">About me</h1>

      <div className="rounded-t-3xl bg-black p-2 shadow-ui-popover md:p-3">
        <div className="relative isolate flex min-h-136 flex-col overflow-hidden rounded-xl">
          <Image
            src="/mac-wallpaper.jpg"
            alt=""
            fill
            quality={100}
            sizes="(min-width: 1024px) 2048px, 200vw"
            preload
            className="-z-10 object-cover"
          />

          <div className="flex items-center gap-4 bg-white/25 px-3 py-1.5 text-xs text-black backdrop-blur-xl">
            <MacIcon className="size-3.5 fill-current" />
            <span className="font-bold">About me</span>
            <span className="hidden sm:inline">File</span>
            <span className="hidden sm:inline">Edit</span>
            <span className="hidden sm:inline">View</span>
            <span className="ml-auto font-medium">Buenos Aires</span>
          </div>

          {/* Escritorio */}
          <Desktop>
            <DraggableWidget className="relative size-40 overflow-hidden rounded-ui-widget border border-white/40 shadow-ui-popover">
              <Image
                src="/me.jpg"
                alt="Felipe Bolgar"
                fill
                sizes="160px"
                draggable={false}
                className="pointer-events-none object-cover"
              />
            </DraggableWidget>

            <DraggableWidget className="w-full max-w-64">
              <NotesWidget />
            </DraggableWidget>
          </Desktop>

          {/* Dock */}
          <div className="px-2 pb-3">
            <StackWidget />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative -mx-2 h-4 rounded-b-2xl bg-linear-to-b from-sys-gray-4 to-sys-gray md:-mx-6"
      >
        <div className="mx-auto h-1.5 w-24 rounded-b-lg bg-sys-gray-2" />
      </div>
    </FadeIn>
  )
}
