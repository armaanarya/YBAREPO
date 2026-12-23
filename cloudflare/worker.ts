import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { postAnalytics } from '../lib/analytics-handler'
import { postSignup } from '../lib/signup-handler'
import { REGISTRATION_FORM_URL } from '../lib/registration-link'
import { securityHeaders } from '../lib/security-headers'

type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> }
  YBA_PREVIEW: '0' | '1'
  SUPABASE_URL?: string
  SUPABASE_SERVICE_ROLE_KEY?: string
}

let database: SupabaseClient | undefined

function route(request: Request, env: Env, preview: boolean): Response | Promise<Response> {
  const url = new URL(request.url)
  if (url.protocol === 'http:' && url.hostname.endsWith('joinyba.org')) {
    url.protocol = 'https:'
    return Response.redirect(url, 308)
  }
  if (url.hostname === 'www.joinyba.org') {
    url.hostname = 'joinyba.org'
    return Response.redirect(url, 307)
  }

  const { method } = request
  const pathname = url.pathname.replace(/\/$/, '')
  if (pathname === '/register' || pathname === '/podcast') {
    if (method !== 'GET' && method !== 'HEAD') return new Response(null, { status: 405 })
    if (pathname === '/register') return Response.redirect(REGISTRATION_FORM_URL, 307)
    url.pathname = '/newsletters'
    return Response.redirect(url, 308)
  }

  if (pathname === '/api/analytics' || pathname === '/api/signup') {
    if (method !== 'POST') return new Response(null, { status: 405 })
    const configured = Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY)
    // Without a database, page analytics are dropped quietly; a signup must say it was not saved.
    if (!preview && !configured && pathname === '/api/signup') {
      return Response.json({ error: 'Database configuration unavailable' }, { status: 503 })
    }

    const getDatabase = () => {
      if (preview || !configured) return null
      database ??= createClient(env.SUPABASE_URL!, env.SUPABASE_SERVICE_ROLE_KEY!, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
      return database
    }

    const handler = pathname === '/api/analytics' ? postAnalytics : postSignup
    return handler(request, request.headers.get('CF-Connecting-IP') ?? 'unknown', getDatabase)
  }

  return env.ASSETS.fetch(request)
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const preview = env.YBA_PREVIEW === '1'
    const response = await route(request, env, preview)
    const headers = new Headers(response.headers)
    for (const { key, value } of securityHeaders()) headers.set(key, value)
    // Next.js puts a content hash in these file names, so a cached copy never goes stale.
    if (response.ok && new URL(request.url).pathname.startsWith('/_next/static/')) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    }
    if (preview) headers.set('X-Robots-Tag', 'noindex')
    return new Response(response.body, { status: response.status, headers })
  },
}
