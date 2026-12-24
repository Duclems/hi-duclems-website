import { artworkPaths } from '../artworks.ts'
import { languages, type Lang } from './messages.ts'

export const defaultLang: Lang = 'en'

export const pagePaths = [
  '/',
  '/illustrations',
  '/development',
  '/contact',
  '/legal',
  '/privacy',
  '/cookies',
  '/terms',
] as const

export const indexedPaths = [...pagePaths, ...artworkPaths] as const

export type PagePath = (typeof pagePaths)[number]
export type IndexedPath = (typeof indexedPaths)[number]

export const ogLocales: Record<Lang, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  es: 'es_ES',
  de: 'de_DE',
}

export function isLang(value: string | null | undefined): value is Lang {
  return languages.includes(value as Lang)
}

export function normalizePathname(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1)
  }
  return pathname || '/'
}

export function isPagePath(pathname: string): pathname is PagePath {
  return pagePaths.includes(normalizePathname(pathname) as PagePath)
}

export function isIndexedPath(pathname: string): pathname is IndexedPath {
  return indexedPaths.includes(normalizePathname(pathname) as IndexedPath)
}

export function parseLocalePath(pathname: string) {
  const path = normalizePathname(pathname)
  const parts = path === '/' ? [] : path.slice(1).split('/')
  const maybeLang = parts[0]
  if (isLang(maybeLang)) {
    const pagePath = parts.length === 1 ? '/' : `/${parts.slice(1).join('/')}`
    return {
      lang: maybeLang,
      pagePath,
      known: isIndexedPath(pagePath),
      prefixed: true,
    }
  }
  return {
    lang: null,
    pagePath: path,
    known: isIndexedPath(path),
    prefixed: false,
  }
}

export function localizedPath(lang: Lang, pagePath: string) {
  const path = normalizePathname(pagePath)
  return path === '/' ? `/${lang}/` : `/${lang}${path}`
}

export function switchLangPath(pathname: string, next: Lang) {
  const parsed = parseLocalePath(pathname)
  if (parsed.prefixed) {
    const rest = parsed.pagePath === '/' ? '/' : parsed.pagePath
    return `/${next}${rest}`
  }
  if (parsed.known) return localizedPath(next, parsed.pagePath)
  return localizedPath(next, '/')
}

export function canonicalPath(lang: Lang, pagePath: string) {
  const localized = localizedPath(lang, pagePath)
  if (pagePath === '/' || normalizePathname(pagePath) === '/') {
    return localized.endsWith('/') ? localized : `${localized}/`
  }
  return localized
}

export function directoryPath(lang: Lang, pagePath: string) {
  const path = canonicalPath(lang, pagePath)
  return path.endsWith('/') ? path : `${path}/`
}

export function canonicalUrl(
  origin: string,
  lang: Lang,
  pagePath: string,
) {
  return `${origin}${canonicalPath(lang, pagePath)}`
}

export function hreflangEntries(origin: string, pagePath: string) {
  return [
    ...languages.map((lang) => ({
      lang,
      href: canonicalUrl(origin, lang, pagePath),
    })),
    {
      lang: 'x-default',
      href: canonicalUrl(origin, defaultLang, pagePath),
    },
  ]
}
