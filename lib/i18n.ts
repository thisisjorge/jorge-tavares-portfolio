export const locales = ['pt', 'en'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'pt'
export const localeCookie = 'portfolio_locale'

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

export function localePath(locale: Locale, path = '') {
  const normalized = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  return `/${locale}${normalized}`
}

export function htmlLang(locale: Locale) {
  return locale === 'pt' ? 'pt-BR' : 'en'
}

export function ogLocale(locale: Locale) {
  return locale === 'pt' ? 'pt_BR' : 'en_US'
}
