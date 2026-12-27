import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Domain-dependent SEO. Set VITE_SITE_URL (for example in .env.production) once the domain exists.
const seo = (site) => ({
  name: 'seo-files',
  transformIndexHtml(html) {
    if (!site) return html
    return html
      .replaceAll('content="/images/', `content="${site}/images/`)
      .replace('</head>', `<link rel="canonical" href="${site}/" />\n<meta property="og:url" content="${site}/" />\n</head>`)
  },
  generateBundle() {
    const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
    emit('robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`)
    if (site) emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n`)
  },
})

export default defineConfig(({ mode }) => {
  const site = (loadEnv(mode, process.cwd()).VITE_SITE_URL || '').replace(/\/$/, '')
  return { plugins: [react(), tailwindcss(), seo(site)] }
})
