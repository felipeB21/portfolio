// components/featured-projects.tsx
const PROJECTS = [
  {
    name: 'Project One',
    description: 'A SwiftUI app to practice layouts and navigation.',
    screen: 'from-sys-blue to-sys-cyan',
  },
  {
    name: 'Project Two',
    description: 'An app that saves data on device with SwiftData.',
    screen: 'from-sys-purple to-sys-pink',
  },
  {
    name: 'Project Three',
    description: 'An app that fetches live data from an API.',
    screen: 'from-sys-orange to-sys-yellow',
  },
]

function IPhoneMockup({ screen }: { screen: string }) {
  return (
    <div aria-hidden="true" className="w-36 rounded-4xl bg-black p-1.5 shadow-ui-popover">
      <div className={`relative aspect-9/19.5 rounded-[1.65rem] bg-linear-to-b ${screen}`}>
        <div className="absolute top-2 left-1/2 h-4 w-12 -translate-x-1/2 rounded-ui-pill bg-black" />
        <div className="absolute bottom-1.5 left-1/2 h-1 w-12 -translate-x-1/2 rounded-ui-pill bg-white/80" />
      </div>
    </div>
  )
}

export default function FeaturedProjects() {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold tracking-tight">Featured Projects</h2>

      <ul className="grid gap-4 md:grid-cols-3">
        {PROJECTS.map(({ name, description, screen }) => (
          <li
            key={name}
            className="flex flex-col items-center rounded-ui-widget bg-sys-surface p-5 text-center shadow-ui-widget"
          >
            <IPhoneMockup screen={screen} />
            <h3 className="mt-4 font-semibold">{name}</h3>
            <p className="mt-1 text-sm text-sys-label/70">{description}</p>
            <span className="mt-3 rounded-ui-pill bg-sys-fill-tertiary px-3 py-1 text-xs font-semibold">
              Coming soon
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
