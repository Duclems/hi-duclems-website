import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { artworkBySlug, artworkKindLabel } from '../artworks'
import { ImageLightbox } from '../components/ImageLightbox'
import { PageBanner } from '../components/PageBanner'
import { TwitchButton } from '../components/TwitchButton'
import { links } from '../data'
import { localizedPath } from '../i18n/locale'
import { useI18n } from '../i18n/useI18n'
import { NotFoundPage } from './NotFoundPage'

const base = import.meta.env.BASE_URL

export function ArtworkPage() {
  const { slug } = useParams()
  const { lang, t } = useI18n()
  const artwork = artworkBySlug(slug)
  const [open, setOpen] = useState(false)

  if (!artwork) return <NotFoundPage />

  const copy = artwork.copy[lang]

  return (
    <section className="page">
      <PageBanner />
      <div className="page-hero">
        <p className="kicker">{artworkKindLabel(artwork.kind, t.gallery)}</p>
        <h1>{copy.title}</h1>
        <p>{copy.summary}</p>
      </div>
      <div className="artwork-body">
        <button
          className="artwork-image-button"
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`${t.gallery.open}: ${copy.title}`}
        >
          <img
            className="artwork-image"
            src={`${base}${artwork.image}`}
            alt={copy.alt}
            width={artwork.width}
            height={artwork.height}
            decoding="async"
          />
        </button>
        <article className="info-card">
          <h2>{t.gallery.about}</h2>
          <p>{copy.description}</p>
          <div className="button-row">
            <Link className="cta cta-dark" to={localizedPath(lang, '/illustrations')}>
              {t.gallery.back}
            </Link>
            {artwork.twitch ? (
              <TwitchButton href={artwork.twitch} label={t.development.open} />
            ) : null}
            <a className="text-link" href={links.vgen} target="_blank" rel="noreferrer">
              {t.illustrations.openVgen}
            </a>
          </div>
        </article>
      </div>
      <ImageLightbox
        open={open}
        src={`${base}${artwork.image}`}
        alt={copy.alt}
        width={artwork.width}
        height={artwork.height}
        closeLabel={t.gallery.close}
        onClose={() => setOpen(false)}
      />
    </section>
  )
}
