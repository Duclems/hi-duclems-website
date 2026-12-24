import { GalleryGrid } from '../components/GalleryGrid'
import { PageBanner } from '../components/PageBanner'
import { VgenButton } from '../components/VgenButton'
import { useI18n } from '../i18n/useI18n'

export function IllustrationsPage() {
  const { t } = useI18n()
  const copy = t.illustrations

  return (
    <section className="page">
      <PageBanner />
      <div className="page-hero">
        <p className="kicker">{copy.kicker}</p>
        <h1>{copy.title}</h1>
      </div>

      <GalleryGrid />

      <div className="gallery-cta">
        <VgenButton />
      </div>
    </section>
  )
}
