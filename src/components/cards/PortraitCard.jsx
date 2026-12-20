function PortraitCard({ data }) {
  return (
    <article className="portrait-card" data-entrance-card="portrait" aria-label={data.label}>
      <img src={data.image.src} alt={data.image.alt} />
    </article>
  )
}

export default PortraitCard
