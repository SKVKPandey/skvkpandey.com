# skvkpandey.com

Source for [skvkpandey.com](https://skvkpandey.com), the personal site of Shashank (SKVK) Pandey: founder of Viewlo and AnsatzAlgo Technologies, and a BS in Data Science student at IIT Madras.

Two pages, plain HTML, CSS and JavaScript. No framework, no build step.

| Page | What it covers |
|---|---|
| `index.html` | Who I am, what I'm building, where I've worked, the tools I use, and education |
| `work.html` (served at `/work`) | Services, client work, terms, and questions people ask before booking |

## Built for search and AI assistants

- Headings are written as the questions people actually ask.
- JSON-LD on each page: `ProfilePage` and `Person` on the home page; `ProfessionalService`, `OfferCatalog` and `FAQPage` on the work page.
- `sitemap.xml`, `robots.txt` and `llms.txt` describe the site to crawlers and language models.

## Run it locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deploy

Served as static assets by a Cloudflare Worker (`wrangler.jsonc`), with no server code:

```bash
npx wrangler deploy
```

`_headers` sets security headers and cache times, and `404.html` is returned for unknown paths. `.htaccess` is kept from the earlier Apache hosting and is not uploaded.

## Files

```
index.html, work.html
styles.css, work.css, script.js
404.html, _headers, wrangler.jsonc
robots.txt, sitemap.xml, llms.txt
assets/images/   photos, case study images and icons
```

Fonts are Space Grotesk (headings) and Inter (body), loaded from Google Fonts.

## Licence

The code is shared so people can see how the site is built. The copy, photos and logos are not licensed for reuse.
