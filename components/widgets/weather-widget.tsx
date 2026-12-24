// components/weather-widget.tsx
import { cacheLife } from 'next/cache'
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Navigation,
  Sun,
  type LucideIcon,
} from 'lucide-react'

const API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=-34.6&longitude=-58.38' +
  '&current=temperature_2m,weather_code,is_day' +
  '&hourly=temperature_2m,weather_code,is_day' +
  '&daily=temperature_2m_max,temperature_2m_min' +
  '&timezone=auto&forecast_days=1&forecast_hours=12'

const HOUR_STEP = 2

type Weather = {
  current: { temperature_2m: number; weather_code: number; is_day: number }
  hourly: {
    time: string[]
    temperature_2m: number[]
    weather_code: number[]
    is_day: number[]
  }
  daily: { temperature_2m_max: number[]; temperature_2m_min: number[] }
}

type Condition = { label: string; Icon: LucideIcon; bg: string }

function getCondition(code: number, isDay: boolean): Condition {
  const gray = isDay ? 'from-[#5f6f82] to-[#8d9aab]' : 'from-[#232a36] to-[#465061]'
  const clear = isDay ? 'from-[#2f7fd8] to-[#72b7ee]' : 'from-[#0b1026] to-[#2b3561]'

  if (code >= 95)
    return { label: 'Thunderstorms', Icon: CloudLightning, bg: 'from-[#2c3140] to-[#575f73]' }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { label: 'Snow', Icon: CloudSnow, bg: gray }
  if (code >= 61) return { label: 'Rain', Icon: CloudRain, bg: gray }
  if (code >= 51) return { label: 'Drizzle', Icon: CloudDrizzle, bg: gray }
  if (code >= 45) return { label: 'Fog', Icon: CloudFog, bg: gray }
  if (code === 3) return { label: 'Cloudy', Icon: Cloud, bg: gray }
  if (code === 2) return { label: 'Partly Cloudy', Icon: isDay ? CloudSun : CloudMoon, bg: clear }

  return { label: isDay ? 'Sunny' : 'Clear', Icon: isDay ? Sun : Moon, bg: clear }
}

function formatHour(time: string) {
  const hour = Number(time.slice(11, 13))
  return `${hour % 12 || 12} ${hour < 12 ? 'AM' : 'PM'}`
}

export default async function WeatherWidget() {
  'use cache'
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 })

  const res = await fetch(API_URL)
  if (!res.ok) throw new Error('Weather request failed')
  const { current, hourly, daily }: Weather = await res.json()

  const { label, Icon, bg } = getCondition(current.weather_code, current.is_day === 1)

  return (
    <aside
      aria-label="Weather in Buenos Aires"
      className={`flex w-full max-w-88 shrink-0 flex-col gap-4 rounded-ui-widget bg-linear-to-b p-4 text-white shadow-ui-widget ${bg}`}
    >
      <div className="flex justify-between">
        <div>
          <p className="flex items-center gap-1 text-sm font-semibold">
            Buenos Aires <Navigation className="size-3 fill-current" />
          </p>
          <p className="text-5xl font-light">{Math.round(current.temperature_2m)}°</p>
        </div>

        <div className="flex flex-col items-end text-xs font-semibold">
          <Icon className="mb-1 size-5 fill-current" />
          <p>{label}</p>
          <p>
            H:{Math.round(daily.temperature_2m_max[0])}° L:
            {Math.round(daily.temperature_2m_min[0])}°
          </p>
        </div>
      </div>

      <ul className="flex justify-between text-center">
        {hourly.time.map((time, i) => {
          if (i % HOUR_STEP !== 0) return null

          const hour = getCondition(hourly.weather_code[i], hourly.is_day[i] === 1)

          return (
            <li key={time} className="flex flex-col items-center gap-1.5">
              <span className="whitespace-nowrap text-[11px] font-semibold text-white/70">
                {i === 0 ? 'Now' : formatHour(time)}
              </span>
              <hour.Icon aria-label={hour.label} className="size-5 fill-current" />
              <span className="text-sm font-semibold">{Math.round(hourly.temperature_2m[i])}°</span>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
