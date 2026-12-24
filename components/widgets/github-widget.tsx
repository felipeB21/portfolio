import { cacheLife } from 'next/cache'

const USERNAME = 'felipeb21'
const WEEKS = 26

const QUERY = `query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`

type Calendar = {
  totalContributions: number
  weeks: { contributionDays: { date: string; contributionCount: number }[] }[]
}

function getColor(count: number) {
  if (count === 0) return 'bg-sys-gray-5'
  if (count < 3) return 'bg-sys-green/40'
  if (count < 6) return 'bg-sys-green/70'
  return 'bg-sys-green'
}

async function getCalendar(): Promise<Calendar | null> {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
    body: JSON.stringify({ query: QUERY, variables: { login: USERNAME } }),
  })

  if (!res.ok) {
    console.error(`GitHub request failed: ${res.status}`)
    return null
  }

  const json = await res.json()
  return json.data?.user?.contributionsCollection.contributionCalendar ?? null
}

export default async function GitHubWidget() {
  'use cache'
  cacheLife('hours')

  const calendar = await getCalendar()

  return (
    <a
      href={`https://github.com/${USERNAME}`}
      target="_blank"
      rel="noreferrer"
      className="flex h-full flex-col justify-between overflow-hidden rounded-ui-widget bg-sys-surface p-4 shadow-ui-widget"
    >
      <div className="flex items-center justify-between">
        <p className="font-semibold">GitHub</p>
      </div>

      <div aria-hidden="true" className="flex justify-end gap-0.75 overflow-hidden">
        {calendar?.weeks.slice(-WEEKS).map((week) => (
          <div key={week.contributionDays[0].date} className="flex shrink-0 flex-col gap-0.75">
            {week.contributionDays.map((day) => (
              <span
                key={day.date}
                className={`size-3 rounded-[3px] ${getColor(day.contributionCount)}`}
              />
            ))}
          </div>
        ))}
      </div>

      <p className="text-xs text-sys-label/70">
        {calendar ? `${calendar.totalContributions} contributions` : 'Unavailable'}
      </p>
    </a>
  )
}
