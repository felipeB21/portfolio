import type { Metadata } from 'next'

export const SITE = {
  url: 'https://felipebolgar.dev',
  name: 'Felipe Bolgar',
  title: 'Felipe Bolgar | Full-Stack & Swift Developer',
  description:
    'Felipe Bolgar is a full-stack developer in Buenos Aires building with Next.js and TypeScript, and learning iOS development with Swift. Open to remote work.',
  github: 'https://github.com/felipeb21',
  linkedin: 'https://www.linkedin.com/in/felipebolgar',
}

export function createMetadata({
  title,
  description = SITE.description,
  path,
}: {
  title?: string
  description?: string
  path: string
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE.name}` : SITE.title
  const images = [{ url: '/opengraph-image', width: 1200, height: 630, alt: SITE.title }]

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  }
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}/me.jpg`,
  jobTitle: 'Full-Stack Developer',
  address: { '@type': 'PostalAddress', addressLocality: 'Buenos Aires', addressCountry: 'AR' },
  knowsAbout: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Swift', 'iOS development'],
  sameAs: [SITE.github, SITE.linkedin],
}
