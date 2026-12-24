import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import {
  canonicalUrl,
  legalItems,
  links,
  pageDescriptionForPath,
  pageTitleForPath,
  siteOrigin,
} from '../data'
import { hreflangEntries, localizedPath, ogLocales, parseLocalePath } from '../i18n/locale'
import { languages } from '../i18n/messages'
import { useI18n } from '../i18n/useI18n'

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute('content', content)
}

function upsertCanonical(url: string | null) {
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!url) {
    canonical?.remove()
    return
  }
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', url)
}

function upsertMeta(property: string, content: string | null) {
  let meta = document.querySelector(`meta[property="${property}"]`)
  if (!content) {
    meta?.remove()
    return
  }
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('property', property)
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', content)
}

function upsertHreflang(pagePath: string | null) {
  document
    .querySelectorAll('link[rel="alternate"][hreflang]')
    .forEach((node) => node.remove())
  document
    .querySelectorAll('meta[property="og:locale:alternate"]')
    .forEach((node) => node.remove())

  if (!pagePath) {
    upsertMeta('og:locale', null)
    return
  }

  for (const entry of hreflangEntries(siteOrigin, pagePath)) {
    const link = document.createElement('link')
    link.setAttribute('rel', 'alternate')
    link.setAttribute('hreflang', entry.lang)
    link.setAttribute('href', entry.href)
    document.head.appendChild(link)
  }
}

export function Layout() {
  const { pathname } = useLocation()
  const { lang, t } = useI18n()
  const parsed = parseLocalePath(pathname)
  const known = parsed.prefixed && parsed.known
  const isHome = known && parsed.pagePath === '/'

  useEffect(() => {
    const title = pageTitleForPath(pathname, lang, t.nav, t.notFound.nav)
    const description = pageDescriptionForPath(pathname, lang, t)
    const url = canonicalUrl(pathname, lang)
    document.title = title
    document.documentElement.lang = lang
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[name="twitter:title"]', title)
    setMeta('meta[name="twitter:description"]', description)
    upsertCanonical(known ? url : null)
    upsertMeta('og:url', known ? url : null)
    upsertHreflang(known ? parsed.pagePath : null)

    if (known) {
      upsertMeta('og:locale', ogLocales[lang])
      for (const code of languages) {
        if (code === lang) continue
        const meta = document.createElement('meta')
        meta.setAttribute('property', 'og:locale:alternate')
        meta.setAttribute('content', ogLocales[code])
        document.head.appendChild(meta)
      }
    }

    let robots = document.querySelector('meta[name="robots"]')
    if (!known) {
      if (!robots) {
        robots = document.createElement('meta')
        robots.setAttribute('name', 'robots')
        document.head.appendChild(robots)
      }
      robots.setAttribute('content', 'noindex, nofollow')
    } else {
      robots?.remove()
    }
  }, [known, lang, parsed.pagePath, pathname, t])

  return (
    <div className={isHome ? 'site-shell is-home' : 'site-shell'}>
      <a className="skip-link" href="#content">
        {t.skip}
      </a>
      <Header />
      <main id="content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-links">
          <a href={links.twitch} target="_blank" rel="noreferrer">
            Twitch
          </a>
          <a href={links.vgen} target="_blank" rel="noreferrer">
            VGen
          </a>
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <Link to={localizedPath(lang, '/contact')}>{t.nav.contact}</Link>
        </div>
        <nav className="footer-legal" aria-label={t.footerLegalLabel}>
          {legalItems.map((item) => (
            <Link key={item.to} to={localizedPath(lang, item.to)}>
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  )
}
