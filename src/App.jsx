import { content } from './data/content.js'
import IntroCard from './components/cards/IntroCard.jsx'
import PortraitCard from './components/cards/PortraitCard.jsx'
import TouchCard from './components/cards/TouchCard.jsx'
import AvatarCard from './components/cards/AvatarCard.jsx'
import NoteCard from './components/cards/NoteCard.jsx'
import SamplesCard from './components/cards/SamplesCard.jsx'
import './styles/layout.css'
import './styles/cards.css'

function App() {
  return (
    <main className="site-shell">
      <section className="collage" aria-label={content.pageLabel}>
        <div className="collage-grid">
          <IntroCard data={content.intro} />
          <div className="collage-column collage-column--left">
            <PortraitCard data={content.portrait} />
            <AvatarCard data={content.avatar} />
            <SamplesCard data={content.samples} />
          </div>
          <div className="collage-column collage-column--right">
            <TouchCard data={content.touch} />
            <NoteCard data={content.note} />
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
