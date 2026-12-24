import { Link } from 'react-router-dom'
import { localizedPath } from '../i18n/locale'
import type { Lang } from '../i18n/messages'

const tokenPattern = /\[([^\]]+)\]\(([^)]+)\)/g

export function RichText({ text, lang }: { text: string; lang: Lang }) {
  const nodes: Array<string | { label: string; href: string }> = []
  let lastIndex = 0

  for (const match of text.matchAll(tokenPattern)) {
    const index = match.index ?? 0
    if (index > lastIndex) nodes.push(text.slice(lastIndex, index))
    nodes.push({ label: match[1], href: match[2] })
    lastIndex = index + match[0].length
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))

  return (
    <>
      {nodes.map((node, index) => {
        if (typeof node === 'string') return <span key={index}>{node}</span>
        if (node.href.startsWith('/')) {
          return (
            <Link key={index} to={localizedPath(lang, node.href)}>
              {node.label}
            </Link>
          )
        }
        const external = node.href.startsWith('http')
        return (
          <a
            key={index}
            href={node.href}
            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            {node.label}
          </a>
        )
      })}
    </>
  )
}
