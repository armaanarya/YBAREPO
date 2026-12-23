import type { SupabaseClient } from '@supabase/supabase-js'
import { rateLimit } from './rate-limit'
import { clean, clampJson } from './sanitize'

const VALID_EVENTS = new Set([
  'page_view', 'button_click', 'form_start', 'form_submit', 'officer_click',
])

export async function postAnalytics(req: Request, ip: string, getDatabase: () => SupabaseClient | null) {
  try {
    if (!rateLimit(`analytics:${ip}`, 60, 60_000)) {
      return Response.json({ ok: true }) // silently drop; never disrupt UX
    }

    const body = await req.json()
    const event_type = clean(body.event_type, 40)
    if (!VALID_EVENTS.has(event_type)) {
      return Response.json({ error: 'Invalid event_type' }, { status: 400 })
    }

    const supabase = getDatabase()
    if (!supabase) return new Response(null, { status: 204 })

    const { error } = await supabase.from('analytics').insert({
      event_type,
      page: body.page ? clean(body.page, 80) : null,
      metadata: clampJson(body.metadata, 4096),
    })
    if (error) {
      console.error('[analytics]', error)
      return Response.json({ error: 'Database error' }, { status: 500 })
    }
    return Response.json({ ok: true })
  } catch (err) {
    console.error('[analytics]', err)
    return Response.json({ error: 'Server error' }, { status: 500 })
  }
}
