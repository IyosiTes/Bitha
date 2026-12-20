function NoteCard({ data }) {
  return (
    <article className="note-card" data-entrance-card="note" aria-label={data.label}>
      <div className="note-card__frame">
        <img className="note-card__background" src={data.background.src} alt={data.background.alt} />
        <div className="note-card__photos">
          {data.photos.map((photo) => (
            <img src={photo.src} alt={photo.alt} key={photo.src} />
          ))}
        </div>
        <p className="note-card__text">{data.text}</p>
      </div>
    </article>
  )
}

export default NoteCard
