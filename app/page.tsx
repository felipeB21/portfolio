import { Suspense } from 'react'
import FadeIn from '@/components/fade-in'
import FeaturedProjects from '@/components/featured-projects'
import Hero from '@/components/hero'
import GitHubWidget from '@/components/widgets/github-widget'
import RemindersWidget from '@/components/widgets/reminders-widget'
import SpotifyWidget from '@/components/widgets/spotify-widget'
import WeatherWidget from '@/components/widgets/weather-widget'
import CalendarWidget from '@/components/widgets/calendar-widget'
import { createMetadata } from '@/lib/seo'

export const metadata = createMetadata({ path: '/' })

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <FadeIn>
          <Hero />
        </FadeIn>
        <div className="flex w-full gap-4 md:w-88 md:shrink-0">
          <FadeIn delay={0.1} className="w-full max-w-88 min-w-0">
            <WeatherWidget />
          </FadeIn>
          <FadeIn delay={0.15} className="hidden flex-1 sm:block md:hidden">
            <CalendarWidget />
          </FadeIn>
        </div>
      </div>

      <div className="grid auto-rows-48 grid-cols-2 gap-4 md:grid-cols-[1fr_12rem_12rem]">
        <FadeIn delay={0.2} className="col-span-2 md:col-span-1">
          <RemindersWidget />
        </FadeIn>
        <FadeIn delay={0.3}>
          <GitHubWidget />
        </FadeIn>
        <FadeIn delay={0.4}>
          <Suspense
            fallback={<div className="h-full animate-pulse rounded-ui-widget bg-sys-gray-5" />}
          >
            <SpotifyWidget />
          </Suspense>
        </FadeIn>
      </div>

      <FadeIn delay={0.5}>
        <FeaturedProjects />
      </FadeIn>
    </div>
  )
}
