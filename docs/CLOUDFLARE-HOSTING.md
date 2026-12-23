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

The export builds only the public application and uploads only the resulting HTML, React Server Component payloads, and other static assets. In this build Next.js serves original site images instead of using the Vercel image optimizer. It still bundles the fonts and client code through the existing Next build.

## Production after preview sign-off

1. Build in production mode with `npm run cloudflare:build -- --mode production`. The production Worker has a separate name from preview and is initially built with no public addresses. Deploy it with `npm run cloudflare:deploy -- --mode production`, so the Worker exists before its secrets are set. This attaches no public address.
2. Set the existing Supabase project URL and server-only credential as the production Worker's `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` secrets. Use `cf` and a protected secret source, outside the project tree. Production API responses fail closed with HTTP 503 when the bindings are missing. Confirm access and credential configuration before accepting production traffic.
3. Record the two existing DNS records, including targets, proxy settings and TTLs. Keep the current Vercel deployment and its domain assignments available for rollback.
4. After approval, attach `joinyba.org` and `www.joinyba.org` as Worker Custom Domains. Existing CNAMEs must be removed for the matching hostname. Replace and verify one hostname at a time. Begin with the apex so `www` can continue redirecting to it during the change. Verify HTTPS on both hosts, check that plain HTTP redirects to HTTPS, and preserve the path and query in the `www` redirect. Verify direct Google Form signup, redirect query stripping, deploy headers without preview noindex, and key pages on both domains.
5. If the apex or www does not pass, detach the affected Worker custom domains and restore the saved DNS records. Verify HTTPS against Vercel again. If only a later Worker version regresses, its previous version is another rollback option.

[Cloudflare Custom Domains setup and CNAME constraints](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

## Repeatable deployment

The build writes `.cloudflare/output/v1`, which `cf deploy --prebuilt` consumes. Reuse the exact mode used at build time. To add GitHub delivery after rollout, build and typecheck without credentials in pull requests. Use a protected GitHub environment to deploy the validated production build from main. Give its account-scoped Cloudflare token only the Worker deployment permissions it needs and manage the one-time DNS cutover separately. Keep Supabase secrets on the production Worker and out of repository files, build artifacts, GitHub workflow logs, and preview.

[Cloudflare CLI in CI](https://developers.cloudflare.com/cf/ci/)
