import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

type ImageLightboxProps = {
  open: boolean
  src: string
  alt: string
  width?: number
  height?: number
  closeLabel: string
  onClose: () => void
}

export function ImageLightbox({
  open,
  src,
  alt,
  width,
  height,
  closeLabel,
  onClose,
}: ImageLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return

    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onCloseRef.current()
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    document.addEventListener('keydown', onKey, true)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey, true)
      previousFocus.current?.focus()
    }
  }, [open])

  if (!open) return null

  return createPortal(
    <div className="image-lightbox" role="presentation" onClick={onClose}>
      <div
        className="image-lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={alt}
      >
        <button
          ref={closeRef}
          className="image-lightbox-close"
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onClose()
          }}
          aria-label={closeLabel}
        >
          ×
        </button>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          decoding="async"
          onClick={(event) => event.stopPropagation()}
        />
      </div>
    </div>,
    document.body,
  )
}
