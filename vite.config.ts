import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { artworkByPath } from './src/artworks.ts'
import {
  canonicalUrl,
  directoryPath,
  defaultLang,
  hreflangEntries,
  indexedPaths,
  localizedPath,
  ogLocales,
} from './src/i18n/locale.ts'
import { languages, messages, type Lang } from './src/i18n/messages.ts'

const siteOrigin = 'https://duclems.fr'

const pageMeta = {
  '/': 'home',
  '/illustrations': 'illustrations',
  '/development': 'development',
  '/contact': 'contact',
  '/legal': 'legal',
  '/privacy': 'privacy',
  '/cookies': 'cookies',
  '/terms': 'terms',
} as const

function escapeAttr(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
}

function titleFor(lang: Lang, pagePath: string) {
  const artwork = artworkByPath(pagePath)
  if (artwork) return `Duclems - ${artwork.copy[lang].title}`
  const key = pageMeta[pagePath as keyof typeof pageMeta]
  return `Duclems - ${key ? messages[lang].nav[key] : messages[lang].notFound.nav}`
}

function descriptionFor(lang: Lang, pagePath: string | null) {
  if (!pagePath) return messages[lang].descriptions.notFound
  const artwork = artworkByPath(pagePath)
  if (artwork) return artwork.copy[lang].summary
  const key = pageMeta[pagePath as keyof typeof pageMeta]
  return key ? messages[lang].descriptions[key] : messages[lang].descriptions.notFound
}

function hreflangHtml(pagePath: string) {
  return hreflangEntries(siteOrigin, pagePath)
    .map(
      (entry) =>
        `<link rel="alternate" hreflang="${entry.lang}" href="${entry.href}" />`,
    )
    .join('\n    ')
}

function ogLocaleHtml(lang: Lang) {
  const alternates = languages
    .filter((code) => code !== lang)
    .map(
      (code) =>
        `<meta property="og:locale:alternate" content="${ogLocales[code]}" />`,
    )
    .join('\n    ')
  return `<meta property="og:locale" content="${ogLocales[lang]}" />\n    ${alternates}`
}

function htmlForPage(
  html: string,
  options: {
    lang: Lang
    title: string
    description: string
    path: string | null
    noindex?: boolean
    redirect?: boolean
  },
) {
  const pagePath = options.path ?? '/'
  const url = options.path
    ? canonicalUrl(siteOrigin, options.lang, options.path)
    : `${siteOrigin}/`
  const title = escapeAttr(options.title)
  const description = escapeAttr(options.description)
  let next = html
    .replace(/<html lang=".*?">/, `<html lang="${options.lang}">`)
    .replace(/<title>.*?<\/title>/, `<title>${options.title}</title>`)
    .replace(
      /name="description" content=".*?"/,
      `name="description" content="${description}"`,
    )
    .replace(
      /property="og:title" content=".*?"/,
      `property="og:title" content="${title}"`,
    )
    .replace(
      /property="og:description" content=".*?"/,
      `property="og:description" content="${description}"`,
    )
    .replace(
      /name="twitter:title" content=".*?"/,
      `name="twitter:title" content="${title}"`,
    )
    .replace(
      /name="twitter:description" content=".*?"/,
      `name="twitter:description" content="${description}"`,
    )
    .replace(/rel="canonical" href=".*?"/, `rel="canonical" href="${url}"`)
    .replace(/property="og:url" content=".*?"/, `property="og:url" content="${url}"`)
    .replace(
      /<link rel="alternate" hreflang="en" href=".*?" \/>\n    <link rel="alternate" hreflang="fr" href=".*?" \/>\n    <link rel="alternate" hreflang="es" href=".*?" \/>\n    <link rel="alternate" hreflang="de" href=".*?" \/>\n    <link rel="alternate" hreflang="x-default" href=".*?" \/>/,
      options.path ? hreflangHtml(pagePath) : '',
    )
    .replace(
      /<meta property="og:locale" content=".*?" \/>\n    <meta property="og:locale:alternate" content=".*?" \/>\n    <meta property="og:locale:alternate" content=".*?" \/>\n    <meta property="og:locale:alternate" content=".*?" \/>/,
      ogLocaleHtml(options.lang),
    )

  if (options.path === '/') {
    if (!next.includes('rel="preload" as="image"')) {
      next = next.replace(
        '</title>',
        `</title>\n    <link rel="preload" as="image" href="/background-1920.webp" type="image/webp" />`,
      )
    }
  }

  if (options.redirect && options.path) {
    const fallback = directoryPath(defaultLang, options.path)
    next = next.replace(
      '<meta name="viewport"',
      `<meta name="robots" content="noindex, follow" />\n    <meta http-equiv="refresh" content="0;url=${fallback}" />\n    <meta name="viewport"`,
    )
  }

  if (options.noindex) {
    next = next
      .replace(/\s*<link rel="canonical" href=".*?" \/>/, '')
      .replace(/\s*<meta property="og:url" content=".*?" \/>/, '')
      .replace(
        /<link rel="alternate" hreflang="[^"]+" href="[^"]+" \/>\n?/g,
        '',
      )
      .replace(
        '<meta name="viewport"',
        '<meta name="robots" content="noindex, nofollow" />\n    <meta name="viewport"',
      )
  }

  return next
}

function writeHtml(filePath: string, html: string) {
  mkdirSync(resolve(filePath, '..'), { recursive: true })
  writeFileSync(filePath, html)
}

function sitemapXml() {
  const urls = languages.flatMap((lang) =>
    indexedPaths.map((pagePath) => {
      const loc = canonicalUrl(siteOrigin, lang, pagePath)
      const links = hreflangEntries(siteOrigin, pagePath)
        .map(
          (entry) =>
            `    <xhtml:link rel="alternate" hreflang="${entry.lang}" href="${entry.href}" />`,
        )
        .join('\n')
      return `  <url>\n    <loc>${loc}</loc>\n${links}\n  </url>`
    }),
  )

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

let isSsrBuild = false

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    {
      name: 'spa-github-pages-404',
      apply: 'build',
      configResolved(config) {
        isSsrBuild = Boolean(config.build.ssr)
      },
      closeBundle() {
        if (isSsrBuild) return
        const dist = resolve(import.meta.dirname, 'dist')
        const indexPath = resolve(dist, 'index.html')
        let builtHtml: string
        try {
          builtHtml = readFileSync(indexPath, 'utf8')
        } catch {
          return
        }

        const sitemap = sitemapXml()
        writeFileSync(resolve(dist, 'sitemap.xml'), sitemap)
        writeFileSync(resolve(import.meta.dirname, 'public/sitemap.xml'), sitemap)

        writeFileSync(
          indexPath,
          htmlForPage(builtHtml, {
            lang: defaultLang,
            title: titleFor(defaultLang, '/'),
            description: descriptionFor(defaultLang, '/'),
            path: '/',
            redirect: true,
          }),
        )

        writeFileSync(
          resolve(dist, '404.html'),
          htmlForPage(builtHtml, {
            lang: defaultLang,
            title: 'Duclems - 404',
            description: messages.en.descriptions.notFound,
            path: null,
            noindex: true,
          }),
        )

        for (const pagePath of indexedPaths) {
          if (pagePath !== '/') {
            const legacyDir = resolve(dist, pagePath.slice(1))
            writeHtml(
              resolve(legacyDir, 'index.html'),
              htmlForPage(builtHtml, {
                lang: defaultLang,
                title: titleFor(defaultLang, pagePath),
                description: descriptionFor(defaultLang, pagePath),
                path: pagePath,
                redirect: true,
              }),
            )
          }

          for (const lang of languages) {
            const localized = localizedPath(lang, pagePath)
            const dir = resolve(dist, localized.slice(1))
            writeHtml(
              resolve(dir, 'index.html'),
              htmlForPage(builtHtml, {
                lang,
                title: titleFor(lang, pagePath),
                description: descriptionFor(lang, pagePath),
                path: pagePath,
              }),
            )
          }
        }
      },
    },
  ],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: true,
    port: 5173,
    strictPort: true,
  },
})
