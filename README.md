# JaySoftTools.github.io

Landing page for [JaySoftTools](https://github.com/JaySoftTools).

## Local preview

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Files

- `index.html` — landing page, structured data, social meta
- `404.html` — custom not-found page
- `robots.txt`, `sitemap.xml` — crawler directives
- `analytics.js` — optional visit tracking (disabled until configured)
- `icon.svg`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`
- `og.svg`, `og.png` — social share image (1200×630)
- `site.webmanifest` — installable app metadata

## Deploy

Pushes to `main` are published by GitHub Pages from the repository root.

## Analytics

Edit `analytics.js` and set one provider:

```js
const ANALYTICS = {
  provider: "cloudflare",
  id: "YOUR_TOKEN"
};
```

Supported providers:

| Provider | `provider` | `id` | Where to get it |
| --- | --- | --- | --- |
| Cloudflare Web Analytics | `cloudflare` | Beacon token | Cloudflare dashboard → Analytics & Logs → Web Analytics → Add a site |
| Google Analytics 4 | `ga4` | `G-XXXXXXXXXX` | analytics.google.com → Admin → Data Streams → Web |
| GoatCounter | `goatcounter` | Site code (e.g. `jaysofttools`) | goatcounter.com signup |

Use exactly one provider. Leave `provider` empty to disable tracking. Analytics cannot count visits blocked by ad blockers or bots; Search Console shows Google-indexed traffic separately.

## Search Console

After pushing, verify the site in [Google Search Console](https://search.google.com/search-console) using a Domain property (DNS TXT record) or the HTML file method, then submit `sitemap.xml`.

SEO does not guarantee ranking; it makes the site indexable, fast, and machine-readable.

## Custom domain

1. Add a `CNAME` file containing the domain (for example `jaysofttools.com`).
2. Point DNS to GitHub Pages:
   - Apex: `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`: `CNAME` to `JaySoftTools.github.io`
3. Set the custom domain in **Settings → Pages** and enable HTTPS.
4. Replace `https://jaysofttools.github.io` in `index.html`, `robots.txt`, and `sitemap.xml` with the custom domain.
