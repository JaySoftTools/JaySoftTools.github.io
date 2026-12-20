# JaySoftTools.github.io

Landing page for [JaySoftTools](https://github.com/JaySoftTools).

## Local preview

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Deploy

Pushes to `main` are published by GitHub Pages.

## Custom domain

1. Add a `CNAME` file containing the domain (for example `jaysofttools.com`).
2. Point DNS to GitHub Pages:
   - Apex: `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`: `CNAME` to `JaySoftTools.github.io`
3. Set the custom domain in **Settings → Pages** and enable HTTPS.
