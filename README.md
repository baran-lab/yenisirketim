# yenisirketim.com

Static marketing site for yenisirketim.com (TR/EN/ZH), consolidated into a single
repo and a single Vercel project on 2026-12-05.

## Background

Until this migration, the live site (`yenisirketim-prod` Vercel project) served
its own top-level pages (`index.html`, `international.html`, `cn.html`,
`kvkk.html`, `cerez.html`) directly, but used Vercel `rewrites` to reverse-proxy
`/bilgi/*` and `/resources/*` to two *separate* Vercel projects
(`yenisirketim-bilgi`, `yenisirketim-resources`). None of the 5+ projects
involved were connected to a GitHub repo — all deploys happened via direct
Vercel API/CLI calls, with no version history and no easy rollback. That
fragility was the proximate cause of an earlier multi-hour outage.

This repo replaces all of that: every page (including the `/bilgi/` and
`/resources/` guide pages) now lives as a plain static file in one flat tree,
with no cross-project `rewrites` dependency. All content was pulled from the
live, verified-healthy production site on 2026-12-05 and is byte-for-byte
the same copy (not a rewrite).

## Structure

```
index.html                 Turkish homepage (root routing stays Turkish)
international.html         English page for foreign founders
cn.html                    Chinese page
kvkk.html                  KVKK (Turkish privacy notice)
cerez.html                 Çerez (cookie) policy
robots.txt
sitemap.xml
bilgi/                     Turkish knowledge-base guides
  index.html
  turkiyede-sirket-kurmak.html
  turkiye-vergi-rehberi.html
  turkiyede-is-yapma-maliyeti.html
  yatirim-tesvikleri.html
  neden-turkiye.html
resources/                 English knowledge-base guides (mirrors bilgi/)
  index.html
  company-formation-in-turkey.html
  turkey-tax-guide.html
  cost-of-doing-business-in-turkey.html
  investment-incentives-in-turkey.html
  why-invest-in-turkiye.html
```

The WhatsApp number (`905336017334`) is embedded directly in each page's
markup/JS (`WA_NUM` / `wa.me` links) — it is not read from an environment
variable or a shared config file, so changing it means editing each file.

## Deploying

This is a pure static site. The Vercel project build command is
`bash -x build.sh`, which stages the static files into `dist/`.
`vercel.json` sets `"trailingSlash": false` and `"outputDirectory": "dist"`;
Vercel's static file server handles directory index files
(`/bilgi/` → `bilgi/index.html`) automatically.

To go live with Git-based deploys (replacing the old manual-deploy
workflow):

1. Push this repo to GitHub (`github.com/baran-lab/yenisirketim` or similar).
2. In the Vercel dashboard, open the `yenisirketim-prod` project →
   Settings → Git → Connect Git Repository, and point it at this repo's
   `main` branch.
3. Remove the old `yenisirketim-home`, `yenisirketim-en`, `yenisirketim-cn`,
   `yenisirketim-bilgi` and `yenisirketim-resources` Vercel projects once the
   new deploy is confirmed healthy on all routes (they are no longer
   referenced by any rewrite).

From then on, a normal `git commit` + `git push` deploys the site.
