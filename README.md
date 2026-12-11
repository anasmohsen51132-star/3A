# 3A website

Source code of the 3A company website. Live site: https://inkstreamly-server.inkstreamly-server.workers.dev/

3A builds digital products. Its first project is **Inkstreamly**, a pen-first notes app for Android
(write on pages, PDF and PowerPoint, present with a laser and disappearing ink, draw over any app).

| File | Page |
|---|---|
| `src/landing.ts` | Home `/`: laptop intro that zooms in on scroll, particle "3A", projects, how we work |
| `src/site.ts` | `/inkstreamly` (project page with app screens), `/contact`, `/privacy`, 404 |
| `src/web.ts` | `/account` (sign in / account) and `/admin` |

The pages are HTML strings served by a Cloudflare Worker (Hono). Arabic and English, dark theme
(graphite, white and vermilion `#ff4d2e`).
