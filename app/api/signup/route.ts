import { postSignup } from '../../../lib/signup-handler'
import { clientIp } from '../../../lib/rate-limit'
import { supabaseServer } from '../../../lib/supabase-server'

export function POST(req: Request) {
  return postSignup(req, clientIp(req), () => supabaseServer)
}
