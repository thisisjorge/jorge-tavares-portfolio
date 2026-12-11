import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, isLocale, localeCookie, type Locale } from '@/lib/i18n'

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value
  if (saved && isLocale(saved)) return saved
  return defaultLocale
}

export function proxy(request: NextRequest) {
  const host = request.headers.get('host')?.toLowerCase()
  if (host === 'www.jorgetavares.dev') {
    const url = request.nextUrl.clone()
    url.host = 'jorgetavares.dev'
    url.protocol = 'https:'
    url.port = ''
    return NextResponse.redirect(url, 308)
  }

  const { pathname } = request.nextUrl
  const hasLocale = pathname.split('/')[1]
  if (hasLocale && isLocale(hasLocale)) return NextResponse.next()

  if (
    pathname === '/' ||
    pathname === '/labs' ||
    pathname.startsWith('/labs/') ||
    pathname === '/portfolio' ||
    pathname.startsWith('/portfolio/')
  ) {
    const locale = preferredLocale(request)
    const url = request.nextUrl.clone()
    url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
    const status = request.cookies.get(localeCookie)?.value ? 307 : 308
    return NextResponse.redirect(url, status)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
}
