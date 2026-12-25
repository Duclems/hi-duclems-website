import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const serverEntry = resolve(root, 'dist-ssr/entry-server.js')
const languages = ['en', 'fr', 'es', 'de']
const pagePaths = [
  '/',
  '/illustrations',
  '/illustrations/sketch-jump',
  '/illustrations/sketch-dance',
  '/illustrations/sketch-creature',
  '/illustrations/colored-jump',
  '/illustrations/chibi-scarf',
  '/illustrations/chibi-smile',
  '/illustrations/chibi-flower',
  '/illustrations/chibi-keola',
  '/development',
  '/contact',
  '/legal',
  '/privacy',
  '/cookies',
  '/terms',
]

if (!existsSync(serverEntry)) {
  throw new Error('Missing SSR bundle. Run the SSR build before prerendering.')
}

const { render } = await import(pathToFileURL(serverEntry).href)

function localizedFile(lang, pagePath) {
  if (pagePath === '/') return `${lang}/index.html`
  return `${lang}${pagePath}/index.html`
}

function localizedUrl(lang, pagePath) {
  if (pagePath === '/') return `/${lang}`
  return `/${lang}${pagePath}`
}

const pages = [
  ...languages.flatMap((lang) =>
    pagePaths.map((pagePath) => ({
      file: localizedFile(lang, pagePath),
      url: localizedUrl(lang, pagePath),
    })),
  ),
  { file: '404.html', url: '/404' },
]

for (const page of pages) {
  const filePath = resolve(dist, page.file)
  const html = readFileSync(filePath, 'utf8')
  const rendered = await render(page.url)
  const resourceHints = []
  const app = rendered.replace(/<link\b[^>]*>/g, (tag) => {
    resourceHints.push(tag)
    return ''
  })
  if (!html.includes('<div id="root"></div>')) {
    throw new Error(`Could not find empty root in ${page.file}`)
  }
  let next = html.replace('<div id="root"></div>', `<div id="root">${app}</div>`)
  if (resourceHints.length) {
    next = next.replace('</head>', `    ${resourceHints.join('\n    ')}\n  </head>`)
  }
  mkdirSync(dirname(filePath), { recursive: true })
  writeFileSync(filePath, next)
}
