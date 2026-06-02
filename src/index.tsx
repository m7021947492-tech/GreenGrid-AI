import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './' }))

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GreenGrid AI – Smart Energy Platform</title>
  <meta name="description" content="Enterprise BESS, Solar, Wind, Carbon Credit, GIS & AI Energy Management Platform"/>
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg"/>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"/>
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"></script>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css"/>
  <link rel="stylesheet" href="/static/style.css"/>
</head>
<body>
  <div id="app"></div>
  <script src="/static/app.js"></script>
  <script src="/static/modules.js"></script>
  <script src="/static/charts.js"></script>
  <script>
    // Initialize App
    document.addEventListener('DOMContentLoaded', () => {
      App.init();
      // Auto-update time every minute
      setInterval(() => {
        const el = document.getElementById('last-updated');
        if (el) el.textContent = new Date().toLocaleTimeString();
      }, 60000);
    });
  </script>
</body>
</html>`)
})

// API endpoint for live data simulation
app.get('/api/metrics', (c) => {
  return c.json({
    energyGenerated: (4800 + Math.random() * 200).toFixed(1),
    energyStored: (1200 + Math.random() * 100).toFixed(1),
    carbonCredits: Math.floor(18000 + Math.random() * 1000),
    activeSites: 127,
    timestamp: new Date().toISOString()
  })
})

app.get('/api/alerts', (c) => {
  return c.json({
    critical: 3,
    warnings: 12,
    info: 18,
    total: 33
  })
})

export default app
