import { useState } from 'react'
import { artworks, artworkBySlug } from '../artworks'
import { GalleryGrid } from '../components/GalleryGrid'
import { PageBanner } from '../components/PageBanner'
import { TwitchButton } from '../components/TwitchButton'
import { VgenButton } from '../components/VgenButton'
import { useI18n } from '../i18n/useI18n'

export function IllustrationsPage() {
  const { t } = useI18n()
  const copy = t.illustrations
  const [slug, setSlug] = useState(artworks[0].slug)
  const artwork = artworkBySlug(slug)

  return (
    <section className="page">
      <PageBanner />
      <div className="page-hero">
        <p className="kicker">{copy.kicker}</p>
        <h1>{copy.title}</h1>
      </div>

      <GalleryGrid onArtworkChange={setSlug} />

      <div className="gallery-cta">
        {artwork?.twitch ? (
          <TwitchButton href={artwork.twitch} label={t.development.open} />
        ) : null}
        <VgenButton />
      </div>
    </section>
  )
}
