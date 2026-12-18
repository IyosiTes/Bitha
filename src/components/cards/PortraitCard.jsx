function PortraitCard({ data }) {
  return (
    <article className="portrait-card" aria-label={data.label}>
      <img src={data.image.src} alt={data.image.alt} />
    </article>
  )
}

export default PortraitCard
