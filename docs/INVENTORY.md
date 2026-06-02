# Property inventory — wiring plan

The current micasamo.com / corcoranmicasamo.com site is built on **Open-Realty** (open-source PHP real-estate CMS). Listings live in a MySQL database administered through `/admin/`. Our redesign needs to read from that same source of truth — we should **not** copy the listings into our codebase.

## How we know it's Open-Realty

| Signal | Evidence |
|---|---|
| URL pattern | `index.php?action=searchresults&cur_page=N&sortby=listingsdb_last_modified&sorttype=DESC` |
| Detail URL | `index.php?action=listingview&listingID={id}` → rewritten to `{slug}-{id}.html` |
| Field naming | `listingsdb_*` column prefix (e.g. `listingsdb_ref`, `listingsdb_last_modified`) |
| Admin panel | Reachable at `/admin/` — running the **Orodha** Open-Realty admin template, version 3.0 |
| robots.txt | Disallows `/index.php?action=searchresults*` and `/index.php?cur_page*` |

## Reference-code prefixes seen in the wild

The `listingsdb_ref` codes hint at multiple feeds being ingested:

- `N…` — internal listings entered by Micasamo staff
- `DIA…` — partner-agency or aggregator (likely DIA Inmobiliaria network)
- `LMC…` — direct feed from La Manga Club resort

So whatever we build needs to handle a heterogenous reference space.

## Wiring options for the Next.js redesign

Three viable paths, ordered by lift:

### 1. Read Open-Realty's existing search endpoint (lowest lift)

Open-Realty's `index.php?action=searchresults` returns HTML, but the same endpoint with `&output=xml` or `&output=json` returns structured data on most installs. We could:

- Build a thin `lib/inventory.ts` adapter that calls `https://www.corcoranmicasamo.com/index.php?action=searchresults&output=json`
- Cache responses with Next.js `fetch` (revalidate every N minutes) or ISR
- No backend changes required

**Open question**: confirm `output=json` (or `output=xml`) is enabled on this install. If not, we'd need backend access to enable it or fall back to scraping the HTML (fragile, not recommended).

### 2. XML portal feed (most stable)

Open-Realty ships an XML exporter for the major Spanish/European portals (Kyero, Idealista, Thinkspain, Resales-Online, etc.) — typically at `/feeds/kyero.xml` or similar.

- Discover the live feed URL via admin
- Pull it server-side at build time or on a cron (every 15-60 min)
- Normalize into our internal `Property` type and serve from Next

Most resilient because portal feeds are designed to be consumed by third parties.

### 3. Headless re-platform (highest lift, best DX)

Replace Open-Realty as the system of record with a headless CMS (Sanity, Strapi, Supabase) and migrate listing data over. Long-term cleanest but biggest project — only worth it if Open-Realty is genuinely on the way out.

## Our current placeholder

To keep building the design without depending on the real feed, we keep **one canonical example listing** in `app/data.ts` as `exampleProperty`. Every property surface (home featured, portfolio, detail page) renders against this single record. Replace it with a real adapter when wiring is ready.

## Next decisions for the user

1. Do we already have admin access to the Open-Realty install, or do we need to ask the current devs?
2. Is `output=json` / `output=xml` enabled? If yes, run option 1 today.
3. If not, which portal feed format is already configured? (Kyero, Idealista, Resales-Online…)
4. What's the long-term plan for Open-Realty itself — keep, wrap, or replace?
