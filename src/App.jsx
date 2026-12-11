import './styles/layout.css'

function App() {
  return (
    <main className="site-shell">
      <section className="collage" aria-label="Artist page layout preview">
        <div className="collage-grid">
          <div className="layout-box layout-box--intro">1 · Intro</div>
          <div className="collage-column collage-column--left">
            <div className="layout-box layout-box--portrait">2 · Large portrait</div>
            <div className="layout-box layout-box--avatar">4 · Circular profile</div>
            <div className="layout-box layout-box--samples">6 · Samples</div>
          </div>
          <div className="collage-column collage-column--right">
            <div className="layout-box layout-box--touch">3 · Touch Me</div>
            <div className="layout-box layout-box--note">5 · Personal note</div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
