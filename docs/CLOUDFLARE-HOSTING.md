# YBA on Cloudflare Workers

The public site is a native Next.js static export. A Cloudflare Worker serves those assets and handles redirects, security headers and the existing Supabase API endpoints. The normal Vercel build uses the same Next.js application and keeps its original server entry points.

## Preview

With Node 24, npm and Cloudflare CLI authentication for the YBA account:

```sh
npm ci
npm run typecheck
npm run cloudflare:build -- --mode preview
npm run cloudflare:deploy -- --mode preview --dry-run
npm run cloudflare:deploy -- --mode preview
```

The preview Worker and hostname are defined in `cloudflare.config.ts`. Preview responses carry `X-Robots-Tag: noindex`, while canonical URLs, robots.txt and sitemap continue to point to the public site. Analytics requests are validated, then dropped in preview. The legacy signup API validates input and cannot insert preview records. The website's signup links always go to the existing Google Form.

The Worker runs for pages, redirects and the API. Cloudflare serves scripts, styles, fonts, images and `.txt` payloads directly, so they do not count toward the daily Worker request limit. `runWorkerFirst` in `cloudflare.config.ts` sets which paths skip the Worker, and `cloudflare/export.mjs` writes the `_headers` file that gives them their security and caching headers.

The export builds only the public application and uploads only the resulting HTML, React Server Component payloads, and other static assets. In this build Next.js serves original site images instead of using the Vercel image optimizer. It still bundles the fonts and client code through the existing Next build.

## Production

`joinyba.org` and `www.joinyba.org` moved from Vercel to the `yba-website` Worker on 2026-12-23. Both are Worker Custom Domains, listed in `cloudflare.config.ts`. Merging to `main` deploys them through `.github/workflows/cloudflare.yml`. To deploy by hand, use an up-to-date `main`:

```sh
npm ci
npm run typecheck
npm run cloudflare:build -- --mode production
npm run cloudflare:deploy -- --mode production
```

No database is connected: the current Supabase project will be replaced by a new backend. Until then the Worker drops analytics events and `/api/signup` returns HTTP 503. The site's signup links go to the Google Form, so they are unaffected.

## Rollback

If a new version is at fault, return the Worker to its previous version. To go back to Vercel, which still builds `main`:

1. Remove the hostname from `domains` in `cloudflare.config.ts` and detach its custom domain from the Worker.
2. Recreate its DNS record: `CNAME` to `2b8bffdd5ac3a2ea.vercel-dns-017.com`, DNS only (not proxied), automatic TTL. The same target serves both hostnames.
3. Check HTTPS on both hostnames. This only works while the Vercel project and its domain assignments exist.

[Cloudflare Custom Domains setup and CNAME constraints](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

## Automatic deployment

`.github/workflows/cloudflare.yml` typechecks, builds and dry-runs every pull request without credentials. A push to `main` runs the same steps, then deploys that build. To run it again, use **Run workflow** on the Actions tab, from `main`.

The GitHub environment `cloudflare-production` accepts only `main` and holds:

- `CLOUDFLARE_API_TOKEN` (secret): a token limited to Workers Scripts Edit on this account and Workers Routes Edit on `joinyba.org`.
- `CLOUDFLARE_ACCOUNT_ID` (variable).

The build writes `.cloudflare/output/v1`, which `cf deploy --prebuilt` consumes. Deploy with the same mode that was used to build. Keep credentials out of repository files, build artifacts and logs.

[Cloudflare CLI in CI](https://developers.cloudflare.com/cf/ci/)
