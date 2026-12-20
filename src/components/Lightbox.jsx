import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import useLockScroll from '../hooks/useLockScroll.js'

function Lightbox({ images, index, onClose, onIndexChange }) {
  const backdropRef = useRef(null)
  const dialogRef = useRef(null)
  const imageRef = useRef(null)
  const closeButtonRef = useRef(null)
  const closeAnimationRef = useRef(null)
  const isClosingRef = useRef(false)
  const currentPropsRef = useRef({ images, index, onClose, onIndexChange, requestClose: null })
  const image = images[index]
  const hasMultipleImages = images.length > 1
  currentPropsRef.current = { images, index, onClose, onIndexChange, requestClose }

  useLockScroll(true)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(backdropRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: 'power1.out',
      })
      gsap.from(imageRef.current, {
        opacity: 0,
        scale: 0.96,
        duration: 0.5,
        ease: 'power2.out',
      })
    })

    return () => {
      media.revert()
      closeAnimationRef.current?.kill()
    }
  }, { scope: backdropRef })

  function requestClose() {
    if (isClosingRef.current) return
    isClosingRef.current = true

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      onClose()
      return
    }

    gsap.killTweensOf([backdropRef.current, imageRef.current])
    closeAnimationRef.current = gsap.timeline({ onComplete: onClose })
      .to(backdropRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.in',
      }, 0)
      .to(imageRef.current, {
        opacity: 0,
        scale: 0.96,
        duration: 0.35,
        ease: 'power2.in',
      }, 0)
  }

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const dialog = dialogRef.current
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        currentPropsRef.current.requestClose()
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
    if (event.target === event.currentTarget) requestClose()
  }

  return (
    <div className="lightbox-backdrop" onClick={closeFromBackdrop} ref={backdropRef}>
      <div
        className="lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button className="lightbox-close" type="button" aria-label="Close photo viewer" onClick={requestClose} ref={closeButtonRef}>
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
        <img className="lightbox-image" src={image.src} alt={image.alt} ref={imageRef} />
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
