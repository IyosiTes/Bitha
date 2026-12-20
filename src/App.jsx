import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { content } from './data/content.js'
import IntroCard from './components/cards/IntroCard.jsx'
import Lightbox from './components/Lightbox.jsx'
import PortraitCard from './components/cards/PortraitCard.jsx'
import TouchCard from './components/cards/TouchCard.jsx'
import AvatarCard from './components/cards/AvatarCard.jsx'
import NoteCard from './components/cards/NoteCard.jsx'
import SamplesCard from './components/cards/SamplesCard.jsx'
import './styles/layout.css'
import './styles/cards.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function App() {
  const [lightbox, setLightbox] = useState(null)
  const containerRef = useRef(null)
  const openGallery = (group) => setLightbox({ images: group.artworks, index: 0 })
  const handleIndexChange = (index) => {
    setLightbox((current) => current ? { ...current, index } : current)
  }

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cardsInOrder = [
        '[data-entrance-card="intro"]',
        '[data-entrance-card="portrait"]',
        '[data-entrance-card="touch"]',
        '[data-entrance-card="avatar"]',
        '[data-entrance-card="samples"]',
        '[data-entrance-card="note"]',
      ]

      const cards = cardsInOrder.flatMap((selector) => gsap.utils.toArray(selector, containerRef.current))
      const animateCards = (targets) => {
        gsap.from(targets, {
          y: 60,
          opacity: 0,
          duration: 1.4,
          delay: 0.3,
          stagger: 0.25,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      }
      const firstScreenCards = cards.filter((card) => card.getBoundingClientRect().top < window.innerHeight * 0.88)
      const belowScreenCards = cards.filter((card) => !firstScreenCards.includes(card))

      animateCards(firstScreenCards)
      if (belowScreenCards.length > 0) {
        ScrollTrigger.batch(belowScreenCards, {
          start: 'top 88%',
          once: true,
          onEnter: animateCards,
        })
      }
    })

    return () => media.revert()
  }, { scope: containerRef })

  return (
    <main className="site-shell" ref={containerRef}>
      <section className="collage" aria-label={content.pageLabel}>
        <div className="collage-grid">
          <IntroCard data={content.intro} onOpen={(image) => setLightbox({ images: [image], index: 0 })} />
          <div className="collage-columns">
            <div className="collage-column collage-column--left">
              <PortraitCard data={content.portrait} />
              <AvatarCard data={content.avatar} />
              <SamplesCard data={content.samples} onOpen={openGallery} />
            </div>
            <div className="collage-column collage-column--right">
              <TouchCard data={content.touch} />
              <NoteCard data={content.note} />
            </div>
          </div>
        </div>
      </section>
      {lightbox && (
        <Lightbox
          images={lightbox.images}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={handleIndexChange}
        />
      )}
    </main>
  )
}

export default App
