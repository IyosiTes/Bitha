function IntroCard({ data, onOpen }) {
  return (
    <article className="intro-card" data-entrance-card="intro" aria-label={data.label}>
      <div className="intro-card__stage">
        <img className="intro-card__main-image" src={data.mainImage.src} alt={data.mainImage.alt} />
        <div className="intro-card__inset">
          <img src={data.insetImage.src} alt={data.insetImage.alt} />
        </div>
        <div className="intro-card__name-pill">
          <img src={data.nameImage.src} alt="" />
          <span>
            <strong>{data.name}</strong>
            <small>{data.role}</small>
          </span>
        </div>
      </div>
      <div className="intro-card__summary">
        <div className="intro-card__previews">
          {data.previews.map((preview) => (
            <button
              className="intro-card__preview"
              type="button"
              aria-label={`Open photo: ${preview.photoName}`}
              onClick={() => onOpen({ src: preview.src, alt: preview.alt })}
              key={preview.src}
            >
              <img src={preview.src} alt={preview.alt} />
            </button>
          ))}
        </div>
        <div className="intro-card__copy">
          <h1>{data.name}</h1>
          <p>{data.description}</p>
        </div>
      </div>
    </article>
  )
}

export default IntroCard
