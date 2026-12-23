/** @type {import('next').NextConfig} */
const { securityHeaders } = require('./lib/security-headers')
const staticExport = process.env.YBA_STATIC_EXPORT === '1'

const nextConfig = {
  turbopack: { root: __dirname },
  ...(staticExport ? {
    output: 'export',
    images: { unoptimized: true },
  } : {
    async redirects() {
      return [{ source: '/podcast', destination: '/newsletters', permanent: true }]
    },
    async headers() {
      return [{ source: '/:path*', headers: securityHeaders(process.env.NODE_ENV !== 'production') }]
    },
  }),
}
module.exports = nextConfig
