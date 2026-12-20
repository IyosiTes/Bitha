function AvatarCard({ data }) {
  return (
    <section className="avatar-card" data-entrance-card="avatar" aria-label={data.label}>
      <img src={data.image.src} alt={data.image.alt} />
      <p>{data.handle}</p>
    </section>
  )
}

export default AvatarCard
