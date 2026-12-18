import { useState } from 'react'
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

function App() {
  const [lightbox, setLightbox] = useState(null)
  const openGallery = (group) => setLightbox({ images: group.artworks, index: 0 })
  const handleIndexChange = (index) => {
    setLightbox((current) => current ? { ...current, index } : current)
  }

  return (
    <main className="site-shell">
      <section className="collage" aria-label={content.pageLabel}>
        <div className="collage-grid">
          <IntroCard data={content.intro} onOpen={(image) => setLightbox({ images: [image], index: 0 })} />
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
