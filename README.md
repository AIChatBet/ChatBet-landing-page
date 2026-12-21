# ChatBet landing page (chatbet.gg)

Static site. There is no build step: Amplify Hosting publishes the `site/` folder as it is (see `amplify.yml`).

## Structure

- `site/` — what gets published: `index.html` (EN/ES/PT, switched with `?lang=` and remembered in `localStorage`), `favicon.ico`, `robots.txt`, `sitemap.xml` and `assets/` (videos, posters, platform logos, favicons, Open Graph image).
- `apps-script/waitlist-apps-script.gs` — Google Apps Script behind the "Join the waitlist" form. It is not published; it is deployed from the "ChatBet – Believers waitlist" Google Sheet and its web app URL goes in the `WAITLIST_ENDPOINT` constant near the end of `site/index.html`.
- `amplify.yml` — Amplify build settings (overrides the ones in the console).

## Run locally

```bash
python -m http.server 8080 --directory site
```

Then open `http://localhost:8080/`.

## Deploy

Merging to `master` publishes the site through Amplify. After a deploy, purge the Cloudflare cache.

## Notes

- Do not change the page copy without approval: it is adjusted to Meta's policies.
- Platform logos live in `site/assets/logos/logo-1 … logo-6` (1 Digitain, 2 BETBY, 3 Kambi, 4 iSolutions, 5 Plannatech, 6 Offside Gaming). To change one, overwrite the file with the same name.
