import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { fetchChannelVideos } from './api/_feed.js'
import { fetchAlbums } from './api/_flickr.js'
import { fetchAnnouncements } from './api/_announcements.js'
import { fetchEvents } from './api/_events.js'
import { fetchClubs } from './api/_clubs.js'
import { publicTabUrl, PUBLIC_TABS } from './api/_sheet.js'
import { youtubeFeed, flickrFeed, announcementsSheet, eventsSheet, sheets } from './src/data/sources.js'

// Dev-only: serve the same /api/* endpoints the Vercel functions serve in
// production, so the Media and Photos pages auto-pull live data on localhost too.
function devApi(flickrKey) {
  return {
    name: 'dev-api',
    configureServer(server) {
      server.middlewares.use('/api/youtube', async (_req, res) => {
        res.setHeader('Content-Type', 'application/json')
        try {
          res.end(JSON.stringify({ videos: await fetchChannelVideos(youtubeFeed.channelId) }))
        } catch (err) {
          res.end(JSON.stringify({ videos: [], error: String(err && err.message || err) }))
        }
      })
      server.middlewares.use('/api/flickr', async (_req, res) => {
        res.setHeader('Content-Type', 'application/json')
        try {
          res.end(JSON.stringify({ albums: await fetchAlbums(flickrKey, flickrFeed.nsid, flickrFeed.covers) }))
        } catch (err) {
          res.end(JSON.stringify({ albums: [], error: String(err && err.message || err) }))
        }
      })
      server.middlewares.use('/api/announcements', async (_req, res) => {
        res.setHeader('Content-Type', 'application/json')
        try {
          res.end(JSON.stringify({ announcements: await fetchAnnouncements(announcementsSheet) }))
        } catch (err) {
          res.end(JSON.stringify({ announcements: [], error: String(err && err.message || err) }))
        }
      })
      server.middlewares.use('/api/events', async (_req, res) => {
        res.setHeader('Content-Type', 'application/json')
        try {
          res.end(JSON.stringify(await fetchEvents(eventsSheet)))
        } catch (err) {
          res.end(JSON.stringify({ events: [], games: [], error: String(err && err.message || err) }))
        }
      })
      server.middlewares.use('/api/clubs', async (_req, res) => {
        res.setHeader('Content-Type', 'application/json')
        try {
          res.end(JSON.stringify({ clubs: await fetchClubs(sheets.clubs) }))
        } catch (err) {
          res.end(JSON.stringify({ clubs: [], error: String(err && err.message || err) }))
        }
      })
      server.middlewares.use('/api/sheet', async (req, res) => {
        const tab = new URL(req.url, 'http://localhost').searchParams.get('tab') || ''
        if (!PUBLIC_TABS.includes(tab)) { res.statusCode = 404; return res.end('unknown tab') }
        try {
          const r = await fetch(publicTabUrl(tab), { redirect: 'follow' })
          res.setHeader('Content-Type', 'text/csv; charset=utf-8')
          res.end(await r.text())
        } catch {
          res.statusCode = 502
          res.end('')
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  // loadEnv reads .env (incl. FLICKR_API_KEY) for the dev server. Not exposed to the client.
  const env = loadEnv(mode, process.cwd(), '')
  // __BUILD_TIME__ lets the live-data caches tell whether this deploy's bundled snapshots are newer.
  return {
    plugins: [react(), devApi(env.FLICKR_API_KEY)],
    define: { __BUILD_TIME__: JSON.stringify(Date.now()) },
    // Vite 5's default browser list, kept so older phones still work (Vite 7's default drops them).
    build: { target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'] },
  }
})
