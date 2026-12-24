const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons'

export const STACK = [
  { name: 'Swift', icon: 'swift' },
  { name: 'Xcode', icon: 'xcode' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Rust', icon: 'rust' },
  { name: 'Python', icon: 'python' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Tailwind', icon: 'tailwindcss' },
]

export const iconUrl = (icon: string) => `${CDN}/${icon}/${icon}-original.svg`
