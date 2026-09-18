import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, isLocale, localeCookie, type Locale } from '@/lib/i18n'

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value
  if (saved && isLocale(saved)) return saved

  const country = request.headers.get('x-vercel-ip-country')?.toUpperCase()
  if (!country) return defaultLocale
  return country === 'BR' ? 'pt' : 'en'
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasLocale = pathname.split('/')[1]
  if (hasLocale && isLocale(hasLocale)) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = `/${preferredLocale(request)}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
}
