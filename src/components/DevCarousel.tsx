import { useCallback, useEffect, useState } from 'react'
import { useI18n } from '../i18n/useI18n'
import { ImageLightbox } from './ImageLightbox'

const base = import.meta.env.BASE_URL

export type DevProjectId =
  | 'keoblabla'
  | 'nejda'
  | 'mnzucchini'
  | 'duclems'
  | 'duclaunchstream'
  | 'hichat'

const slides = [
  {
    projectId: 'keoblabla',
    image: 'dev/keoblabla.webp',
    width: 1024,
    height: 768,
    contain: true,
  },
  {
    projectId: 'nejda',
    image: 'dev/overlay-scene.webp',
    width: 1280,
    height: 720,
    contain: false,
  },
  {
    projectId: 'mnzucchini',
    image: 'dev/mnzucchini.webp',
    width: 1024,
    height: 575,
    contain: false,
  },
  {
    projectId: 'duclems',
    image: 'dev/duclems-overlay.webp',
    width: 1024,
    height: 575,
    contain: false,
  },
  {
    projectId: 'duclaunchstream',
    image: 'dev/duc-launch-stream.webp',
    width: 1024,
    height: 575,
    contain: false,
  },
  {
    projectId: 'hichat',
    image: 'dev/hichat.webp',
    width: 1024,
    height: 575,
    contain: false,
  },
] as const

type DevCarouselProps = {
  onProjectChange?: (project: DevProjectId) => void
}

export function DevCarousel({ onProjectChange }: DevCarouselProps) {
  const { t } = useI18n()
  const copy = t.development
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const slide = slides[index]
  const project = copy.projects[slide.projectId]

  const go = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
  }, [])

  useEffect(() => {
    onProjectChange?.(slide.projectId)
  }, [onProjectChange, slide.projectId])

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
    <div className="gallery-carousel dev-carousel">
      <div className="gallery-main">
        <div className="gallery-stage">
          <button
            className="gallery-nav"
            type="button"
            onClick={() => go(index - 1)}
            aria-label={copy.prev}
          >
            ‹
          </button>
          <button
            className="gallery-slide"
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`${t.gallery.open}: ${project.title}`}
          >
            <img
              className={slide.contain ? 'is-contain' : undefined}
              src={`${base}${slide.image}`}
              alt={project.alts[0]}
              width={slide.width}
              height={slide.height}
              decoding="async"
            />
          </button>
          <button
            className="gallery-nav"
            type="button"
            onClick={() => go(index + 1)}
            aria-label={copy.next}
          >
            ›
          </button>
        </div>
        <div className="gallery-meta">
          <p className="kicker">{project.tag}</p>
          <p className="kicker">{project.title}</p>
        </div>
      </div>

      <span className="gallery-rule" />

      <div className="dev-thumbs" role="tablist" aria-label={t.nav.development}>
        {slides.map((entry, itemIndex) => {
          const entryProject = copy.projects[entry.projectId]
          return (
            <button
              key={entry.image}
              className={itemIndex === index ? 'gallery-thumb is-active' : 'gallery-thumb'}
              type="button"
              role="tab"
              aria-selected={itemIndex === index}
              aria-label={entryProject.title}
              onClick={() => setIndex(itemIndex)}
            >
              <img
                className={entry.contain ? 'is-contain' : undefined}
                src={`${base}${entry.image}`}
                alt=""
                width={entry.width}
                height={entry.height}
                decoding="async"
              />
            </button>
          )
        })}
      </div>

      <ImageLightbox
        open={open}
        src={`${base}${slide.image}`}
        alt={project.alts[0]}
        width={slide.width}
        height={slide.height}
        closeLabel={t.gallery.close}
        onClose={close}
      />
    </div>
  )
}
