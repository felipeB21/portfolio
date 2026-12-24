import { ImageResponse } from 'next/og'
import { SITE } from '@/lib/seo'

export const alt = SITE.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 80,
        background: '#f2f2f7',
        fontSize: 72,
      }}
    >
      <div>{SITE.name}</div>
      <div style={{ color: '#007aff' }}>Full-Stack & Swift Developer</div>
      <div style={{ fontSize: 32, marginTop: 24, color: '#6e6e73' }}>felipebolgar.dev</div>
    </div>,
    size
  )
}
