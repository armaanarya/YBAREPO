import type { SupabaseClient } from '@supabase/supabase-js'
import { rateLimit } from './rate-limit'
import { clean } from './sanitize'

export async function postSignup(req: Request, ip: string, getDatabase: () => SupabaseClient | null) {
  try {
    if (!rateLimit(`signup:${ip}`, 5, 60_000)) {
      return Response.json({ error: 'Too many requests' }, { status: 429, headers: { 'Retry-After': '60' } })
    }

    const body = await req.json()

    // Honeypot: real users never fill this hidden field.
    if (body.company) return Response.json({ ok: true })

    const name   = clean(body.name, 120)
    const email  = clean(body.email, 254).toLowerCase()
    const school = clean(body.school, 200)
    const grade  = clean(body.grade, 40)
    const build_idea = clean(body.build_idea, 2000)

    if (!name || !email || !school || !grade) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: 'Invalid email' }, { status: 400 })
    }

    const supabase = getDatabase()
    if (!supabase) return Response.json({ error: 'Signup unavailable in preview' }, { status: 503 })

    const { error } = await supabase.from('signups').insert({
      name, email, school, grade, build_idea: build_idea || null,
    })

    if (error) {
      if (error.code === '23505') return Response.json({ ok: true, duplicate: true })
      console.error('[signup]', error)
      return Response.json({ error: 'Database error' }, { status: 500 })
    }
    return Response.json({ ok: true })
  } catch (err) {
    console.error('[signup]', err)
    return Response.json({ error: 'Server error' }, { status: 500 })
  }
}
