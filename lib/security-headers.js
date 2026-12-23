// In dev, Turbopack's Fast Refresh applies hot updates via eval(), so 'unsafe-eval'
// (and a ws: source for the HMR socket) are needed there and ONLY there — the
// production policy stays strict. NODE_ENV is set automatically by next dev/build.
function securityHeaders(isDev = false) {
  return [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    {
      key: 'Content-Security-Policy',
      value: [
        "default-src 'self'",
        // Spline: the runtime compiles WebAssembly and runs the scene's motion
        // script in a blob: iframe/worker; scenes load from prod.spline.design.
        // Cloudflare Web Analytics loads its beacon from static.cloudflareinsights.com.
        `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob: https://static.cloudflareinsights.com${isDev ? " 'unsafe-eval'" : ''}`,
        "style-src 'self' 'unsafe-inline'",
        "font-src 'self'",
        "img-src 'self' data: blob: https://*.medium.com https://miro.medium.com https://cdn-images-1.medium.com",
        `connect-src 'self' https://*.supabase.co https://prod.spline.design https://*.spline.design https://unpkg.com blob: data:${isDev ? ' ws:' : ''}`,
        "worker-src 'self' blob:",
        "frame-src 'self' blob: https://*.spline.design https://www.youtube.com",
        "object-src 'none'",
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; '),
    },
  ]
}

module.exports = { securityHeaders }
