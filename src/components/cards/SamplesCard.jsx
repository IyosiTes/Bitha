function SamplesCard({ data, onOpen }) {
  return (
    <article className="samples-card" data-entrance-card="samples" aria-label={data.label}>
      <h2>{data.title}</h2>
      <div className="samples-card__mosaic">
        {data.groups.map((group) => (
          <button
            className="samples-card__tile"
            type="button"
            aria-label={`Open gallery: ${group.label}`}
            onClick={() => onOpen(group)}
            key={group.id}
          >
            <img src={group.thumbnail.src} alt={group.thumbnail.alt} />
            <span>{group.label}</span>
          </button>
        ))}
      </div>
    </article>
  )
}

export default SamplesCard
