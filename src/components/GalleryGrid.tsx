import { useCallback, useEffect, useState } from 'react'
import { artworks } from '../artworks'
import { useI18n } from '../i18n/useI18n'
import { ImageLightbox } from './ImageLightbox'

const base = import.meta.env.BASE_URL

export function GalleryGrid() {
  const { lang, t } = useI18n()
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const artwork = artworks[index]
  const copy = artwork.copy[lang]
  const kindLabel = artwork.kind === 'sketch' ? t.gallery.sketch : t.gallery.colored

  const go = useCallback((next: number) => {
    setIndex((next + artworks.length) % artworks.length)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (open) return
      if (event.key === 'ArrowRight') go(index + 1)
      if (event.key === 'ArrowLeft') go(index - 1)
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
    }
  }, [go, index, open])

  return (
    <div className="gallery-carousel">
      <div className="gallery-main">
        <div className="gallery-stage">
          <button
            className="gallery-nav"
            type="button"
            onClick={() => go(index - 1)}
            aria-label={t.gallery.prev}
          >
            ‹
          </button>
          <button
            className="gallery-slide"
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`${t.gallery.open}: ${copy.title}`}
          >
            <img
              src={`${base}${artwork.image}`}
              alt={copy.alt}
              width={artwork.width}
              height={artwork.height}
              decoding="async"
            />
          </button>
          <button
            className="gallery-nav"
            type="button"
            onClick={() => go(index + 1)}
            aria-label={t.gallery.next}
          >
            ›
          </button>
        </div>
        <div className="gallery-meta">
          <p className="kicker">{kindLabel}</p>
          <p className="kicker">{t.gallery.original}</p>
        </div>
      </div>

      <span className="gallery-rule" />

      <div className="gallery-thumbs" role="tablist" aria-label={t.nav.illustrations}>
        {artworks.map((item, itemIndex) => {
          const itemCopy = item.copy[lang]
          return (
            <button
              key={item.slug}
              className={itemIndex === index ? 'gallery-thumb is-active' : 'gallery-thumb'}
              type="button"
              role="tab"
              aria-selected={itemIndex === index}
              aria-label={itemCopy.title}
              onClick={() => setIndex(itemIndex)}
            >
              <img
                src={`${base}${item.image}`}
                alt=""
                width={item.width}
                height={item.height}
                decoding="async"
              />
            </button>
          )
        })}
      </div>

      <ImageLightbox
        open={open}
        src={`${base}${artwork.image}`}
        alt={copy.alt}
        width={artwork.width}
        height={artwork.height}
        closeLabel={t.gallery.close}
        onClose={close}
      />
    </div>
  )
}
