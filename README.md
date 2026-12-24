# Wiki Table Downloader 📊

Turn any Wikipedia **data table** into a clean **CSV, Excel (XLSX) or JSON** file in one click — free, zero sign-up, **no database**.

Built with **Next.js (App Router) + Cheerio + SheetJS**, so it runs happily on Vercel's free tier: the server fetches and parses, the browser generates the files.

Live demo: **https://wikitablesdownload.vercel.app**

## ✨ Features

- 🕸️ **Any language** — works with every `*.wikipedia.org` subdomain (`en`, `fr`, `hi`, `de`, …)
- 🧩 **Rowspan/colspan expansion** — merged Wikipedia headers come out as a uniform grid, not jumbled columns
- 🧼 **Cleanup toggles** — strip citation superscripts `[1]`, expand merged cells, or treat the first row as JSON keys
- 📥 **4 export options per table** — CSV, XLSX, JSON, and copy-as-TSV
- ⚡ **1-hour caching** — popular pages load instantly and never hammer Wikimedia's API
- 🔒 **Zero storage** — no database, no user accounts, nothing persisted
- 📱 Responsive, clean UI with live table previews

## 🚀 Quick start

```bash
npm install     # cheerio + xlsx + next
npm run dev     # → http://localhost:3000
```

Production build:

```bash
npm run build && npm run start
```

### Deploy to Vercel (free)

1. Push this repo to GitHub (already done).
2. Import it at [vercel.com/new](https://vercel.com/new).
3. The framework preset (Next.js) is detected automatically — no extra config.
4. Optional env var below.

| Variable | Purpose |
| --- | --- |
| `WIKI_USER_AGENT` | Descriptive User-Agent sent to Wikimedia (defaults to a polite one pointing at this repo's issues). |

## ⚙️ How it works

```
You paste a Wikipedia URL
        │
        ▼
POST /api/extract (Next.js Route Handler)
        │ 1. Validates wikipedia.org domain (any language subdomain)
        │ 2. MediaWiki Parse API → clean page HTML
        │    (fetch cached with revalidate: 3600 — 1 hour)
        │ 3. Cheerio parses every table.wikitable
        │    - removes [1] citations & hidden sort keys
        │    - expands rowspan/colspan into a 2D grid
        │    - ignores nested tables
        ▼
JSON: { title, tables: [{ index, caption, rows }] }
        │
        ▼
Browser (TableDownloader.tsx)
        - preview grids with sticky headers
        - SheetJS (xlsx) builds CSV / XLSX / JSON locally
```

The server **never generates files** — it returns JSON text only, which keeps responses tiny and CPU cheap on serverless.

## 🔌 API

### `POST /api/extract`

**Body**

```json
{
  "url": "https://en.wikipedia.org/wiki/List_of_countries_by_population",
  "removeCitations": true,
  "expandCells": true
}
```

`url` accepts a full Wikipedia URL **or** a bare page title (defaults to English Wikipedia).

**Response**

```json
{
  "title": "List of countries by population",
  "tables": [
    {
      "index": 1,
      "caption": "Table 1",
      "rows": [
        ["Rank", "Country", "Population"],
        ["1", "India", "1,428,627,663"]
      ]
    }
  ]
}
```

**Errors** — `400` invalid URL, `404` page/tables not found, `500` upstream failure, with a human-readable `error` message.

Quick test:

```bash
curl -s -X POST https://wikitablesdownload.vercel.app/api/extract \
  -H 'Content-Type: application/json' \
  -d '{"url":"https://en.wikipedia.org/wiki/FIFA_World_Cup"}' | jq '.tables | length'
```

## 🗺️ Roadmap ideas

- **URL-shortcut trick:** add a `next.config` rewrite so `https://yourtool.com/wiki/Page_Name` extracts that page directly (users just swap `wikipedia.org` for your domain)
- Download **all tables as a ZIP** (JSZip, still 100% client-side)
- Result deep-linking (`?url=…`) & shareable links
- Dark mode
- HTTP 429 (rate-limit) backoff + retry

## 🛡️ Notes on Wikipedia etiquette

- Requests go through the [MediaWiki API](https://www.mediawiki.org/wiki/API:Main_page) with `origin=*` and a descriptive **User-Agent** (required by [Wikimedia's policy](https://meta.wikimedia.org/wiki/User-Agent_policy)).
- Responses are cached for **1 hour**, so repeat requests never hit the API.
- This project is not affiliated with or endorsed by the Wikimedia Foundation.

## 📦 Stack

- [Next.js 15](https://nextjs.org) — App Router, Route Handlers
- [cheerio](https://cheerio.js.org) — server-side HTML parsing + cell expansion
- [SheetJS](https://sheetjs.com) — browser-side CSV / XLSX / JSON generation

## 📄 License

MIT — see [LICENSE](LICENSE).