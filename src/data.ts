import { artworkByPath } from './artworks'
import {
  canonicalUrl as localeCanonicalUrl,
  isLang,
  normalizePathname,
  parseLocalePath,
} from './i18n/locale'
import type { Lang, Messages } from './i18n/messages'

export const siteOrigin = 'https://duclems.fr'

export const navItems = [
  { to: '/', key: 'home' },
  { to: '/illustrations', key: 'illustrations' },
  { to: '/development', key: 'development' },
  { to: '/contact', key: 'contact' },
] as const

export const legalItems = [
  { to: '/legal', key: 'legal' },
  { to: '/privacy', key: 'privacy' },
  { to: '/cookies', key: 'cookies' },
  { to: '/terms', key: 'terms' },
] as const

export const pageItems = [...navItems, ...legalItems] as const

export { normalizePathname }

export function isKnownPath(pathname: string) {
  const parsed = parseLocalePath(pathname)
  return parsed.known
}

export function canonicalUrl(pathname: string, lang?: Lang) {
  const parsed = parseLocalePath(pathname)
  const resolvedLang = parsed.lang ?? (isLang(lang) ? lang : null)
  if (!resolvedLang || !parsed.known) {
    return `${siteOrigin}/`
  }
  return localeCanonicalUrl(siteOrigin, resolvedLang, parsed.pagePath)
}

export function pageTitleForPath(
  pathname: string,
  lang: Lang,
  labels: Record<(typeof pageItems)[number]['key'], string>,
  notFoundLabel: string,
) {
  const parsed = parseLocalePath(pathname)
  const artwork = parsed.known ? artworkByPath(parsed.pagePath) : undefined
  if (artwork) return `Duclems - ${artwork.copy[lang].title}`
  const item = parsed.known
    ? pageItems.find((entry) => entry.to === parsed.pagePath)
    : undefined
  return `Duclems - ${item ? labels[item.key] : notFoundLabel}`
}

export function pageDescriptionForPath(pathname: string, lang: Lang, t: Messages) {
  const parsed = parseLocalePath(pathname)
  const artwork = parsed.known ? artworkByPath(parsed.pagePath) : undefined
  if (artwork) return artwork.copy[lang].summary
  const item = parsed.known
    ? pageItems.find((entry) => entry.to === parsed.pagePath)
    : undefined
  return item ? t.descriptions[item.key] : t.descriptions.notFound
}

export const links = {
  twitch: 'https://www.twitch.tv/duclems',
  keoblabla: 'https://www.twitch.tv/keola/about',
  nejda: 'https://www.twitch.tv/nejda',
  mnzucchini: 'https://www.twitch.tv/mnzucchini',
  vgen: 'https://vgen.co/duclems',
  hichatStore: 'https://apps.microsoft.com/detail/9NZJC0KVW494',
  duclemsStore: 'https://apps.microsoft.com/search/publisher?name=Duclems',
  github: 'https://github.com/Duclems',
  email: 'mailto:duclems@gmail.com',
} as const
