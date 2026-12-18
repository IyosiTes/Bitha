import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import useLockScroll from '../hooks/useLockScroll.js'

function Lightbox({ images, index, onClose, onIndexChange }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const currentPropsRef = useRef({ images, index, onClose, onIndexChange })
  const image = images[index]
  const hasMultipleImages = images.length > 1
  currentPropsRef.current = { images, index, onClose, onIndexChange }

  useLockScroll(true)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const dialog = dialogRef.current
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        currentPropsRef.current.onClose()
        return
      }

      if (currentPropsRef.current.images.length > 1 && event.key === 'ArrowLeft') {
        event.preventDefault()
        currentPropsRef.current.onIndexChange(Math.max(0, currentPropsRef.current.index - 1))
      } else if (currentPropsRef.current.images.length > 1 && event.key === 'ArrowRight') {
        event.preventDefault()
        currentPropsRef.current.onIndexChange(Math.min(currentPropsRef.current.images.length - 1, currentPropsRef.current.index + 1))
      }

      if (event.key === 'Tab' && dialog) {
        const focusable = [...dialog.querySelectorAll('button:not([disabled])')]
        if (focusable.length === 0) {
          event.preventDefault()
          dialog.focus()
          return
        }

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus()
      }
    }
  }, [])

  function closeFromBackdrop(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className="lightbox-backdrop" onClick={closeFromBackdrop}>
      <div
        className="lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button className="lightbox-close" type="button" aria-label="Close photo viewer" onClick={onClose} ref={closeButtonRef}>
          <X aria-hidden="true" />
        </button>
        {hasMultipleImages && (
          <button
            className="lightbox-control lightbox-control--previous"
            type="button"
            aria-label="Previous image"
            onClick={() => onIndexChange(Math.max(0, index - 1))}
            disabled={index === 0}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
        )}
        <img className="lightbox-image" src={image.src} alt={image.alt} />
        {hasMultipleImages && (
          <output className="lightbox-counter" aria-live="polite" aria-atomic="true">
            {index + 1} / {images.length}
          </output>
        )}
        {hasMultipleImages && (
          <button
            className="lightbox-control lightbox-control--next"
            type="button"
            aria-label="Next image"
            onClick={() => onIndexChange(Math.min(images.length - 1, index + 1))}
            disabled={index === images.length - 1}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}

export default Lightbox
