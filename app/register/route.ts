import { NextResponse } from 'next/server'
import { REGISTRATION_FORM_URL } from '@/lib/registration-link'

export function GET() {
  // Old bookmarks may contain personal details. Never copy their query string.
  return NextResponse.redirect(REGISTRATION_FORM_URL, 307)
}
