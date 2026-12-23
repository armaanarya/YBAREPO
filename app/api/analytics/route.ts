import { postAnalytics } from '../../../lib/analytics-handler'
import { clientIp } from '../../../lib/rate-limit'
import { supabaseServer } from '../../../lib/supabase-server'

export function POST(req: Request) {
  return postAnalytics(req, clientIp(req), () => supabaseServer)
}
