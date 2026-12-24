import SpotifyIcon from '../icons/spotify'
import { cacheLife } from 'next/cache'
import Image from 'next/image'
import { connection } from 'next/server'
import sharp from 'sharp'

type Track = {
  name: string
  artists: { name: string }[]
  album: { name: string; images: { url: string }[] }
  external_urls: { spotify: string }
}

async function getAccessToken() {
  'use cache'
  cacheLife({ stale: 300, revalidate: 1800, expire: 3000 })

  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${btoa(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`)}`,
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: SPOTIFY_REFRESH_TOKEN!,
    }),
  })
  if (!res.ok) throw new Error(`Spotify auth failed: ${res.status}`)
  return (await res.json()).access_token as string
}

async function getTrack(): Promise<{ track: Track; playing: boolean } | null> {
  const headers = { Authorization: `Bearer ${await getAccessToken()}` }
  const api = 'https://api.spotify.com/v1/me/player'

  const now = await fetch(`${api}/currently-playing`, { headers })
  if (now.status === 200) {
    const data = await now.json()
    if (data.is_playing && data.item) return { track: data.item, playing: true }
  }

  const recent = await fetch(`${api}/recently-played?limit=1`, { headers })
  if (!recent.ok) throw new Error(`Spotify request failed: ${recent.status}`)
  const track = (await recent.json()).items[0]?.track
  return track ? { track, playing: false } : null
}

async function getCoverColor(url: string) {
  'use cache'
  cacheLife('days')

  try {
    const res = await fetch(url)
    if (!res.ok) return null

    const { dominant } = await sharp(Buffer.from(await res.arrayBuffer())).stats()
    const { r, g, b } = dominant
    return `rgb(${r}, ${g}, ${b})`
  } catch {
    return null
  }
}

function getIconColor(color: string) {
  const [r, g, b] = color.match(/\d+/g)!.map((value) => {
    const channel = (Number(value) * 0.75) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b

  if (luminance < 0.03) return 'text-[#1db954]'
  if (luminance > 0.25) return 'text-black'
  return 'text-white'
}

const SHELL =
  'flex h-full min-w-0 flex-col justify-between rounded-ui-widget p-4 text-white shadow-ui-widget'

export default async function SpotifyWidget() {
  await connection()
  const result = await getTrack().catch((error) => {
    console.error(error)
    return null
  })

  if (!result) return <aside className={`${SHELL} bg-sys-gray`}>Spotify unavailable</aside>

  const { track, playing } = result
  const cover = track.album.images[0]?.url
  const color = (cover && (await getCoverColor(cover))) || 'rgb(29, 185, 84)'

  return (
    <a
      href={track.external_urls.spotify}
      target="_blank"
      rel="noreferrer"
      className={SHELL}
      style={{
        background: `linear-gradient(to bottom, color-mix(in srgb, ${color} 75%, black), color-mix(in srgb, ${color} 40%, black))`,
      }}
    >
      <div className="flex items-start justify-between">
        {cover && (
          <Image
            src={cover}
            width={64}
            height={64}
            alt={`${track.album.name} cover`}
            className="size-16 rounded-ui-md"
          />
        )}
        <SpotifyIcon className={`ml-auto size-6 ${getIconColor(color)}`} />
        <span className="sr-only">Spotify</span>
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-white/70">
          {playing ? 'Now Playing' : 'Recently Played'}
        </p>
        <p className="truncate text-sm font-semibold">{track.name}</p>
        <p className="truncate text-xs text-white/80">
          {track.artists.map((artist) => artist.name).join(', ')}
        </p>
      </div>
    </a>
  )
}
