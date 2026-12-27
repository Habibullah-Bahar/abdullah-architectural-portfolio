# Abdullah Belal: architectural portfolio (frontend only)

React 19, Vite, Tailwind CSS v4. No backend: the contact form opens a WhatsApp or email draft.

## Run (Node.js 20.19+ or 22.12+)

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview

## Edit content

Everything is in `src/data/`. The name, contact details and title are also repeated in `index.html` (meta tags and JSON-LD).

## After buying the domain

- Copy `.env.example` to `.env.production`, set `VITE_SITE_URL=https://your-domain`, rebuild. This adds canonical, og:url, absolute og:image, sitemap.xml and the robots.txt sitemap line.
- Add `"url"` and `"image"` to the JSON-LD in `index.html`.
- Verify the domain in Google Search Console and submit the sitemap.
- Test the share preview, structured data and Lighthouse on the live site.

## Known SEO limit

Projects use `#project-slug` links, which search engines treat as part of the home page. Separate indexable project pages need path routing plus prerendering.
