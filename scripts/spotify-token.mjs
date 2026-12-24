import { createServer } from 'node:http'

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env

if (!id || !secret) {
  console.error('Faltan SPOTIFY_CLIENT_ID o SPOTIFY_CLIENT_SECRET en .env.local')
  process.exit(1)
}

const redirect_uri = 'http://127.0.0.1:8888/callback'
const state = crypto.randomUUID()

const auth = new URLSearchParams({
  client_id: id,
  response_type: 'code',
  redirect_uri,
  state,
  scope: 'user-read-currently-playing user-read-recently-played',
})

const server = createServer(async (req, res) => {
  const url = new URL(req.url, redirect_uri)
  const code = url.searchParams.get('code')
  if (!code || url.searchParams.get('state') !== state) return res.end()

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}` },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri }),
  })
  const data = await response.json()

  if (response.ok) console.log(`\nSPOTIFY_REFRESH_TOKEN=${data.refresh_token}`)
  else console.error('Error de Spotify:', data)

  res.end('Listo, volvé a la terminal.')
  server.close()
})

server.listen(8888, '127.0.0.1', () =>
  console.log(`Abrí este link:\nhttps://accounts.spotify.com/authorize?${auth}`)
)
