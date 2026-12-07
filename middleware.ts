import { NextResponse, type NextRequest } from 'next/server'

/** Set by the secret staff gesture (5 quick taps on the GCMA logo). */
export const STAFF_COOKIE = 'gcma-staff'

/**
 * The admin pages are hidden from the public: without the staff cookie (or an
 * existing admin login) they show the normal "page not found".
 */
export function middleware(request: NextRequest) {
  const isStaff = request.cookies.has(STAFF_COOKIE) || request.cookies.has('admin-auth')
  if (isStaff) return NextResponse.next()
  return NextResponse.rewrite(new URL('/__not-found', request.url))
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
}
