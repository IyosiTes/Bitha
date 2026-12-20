import { Mail } from 'lucide-react'
import { BrandIcon } from '../BrandIcons.jsx'

function TouchCard({ data }) {
  return (
    <article className="touch-card" data-entrance-card="touch" aria-label={data.label}>
      <div className="touch-card__panel">
        <h2>{data.title}</h2>
        <ul className="touch-card__links">
          {data.links.map((link) => (
            <li key={link.platform}>
              <a href={link.href} aria-label={link.ariaLabel} target="_blank" rel="noopener noreferrer">
                <BrandIcon platform={link.icon} />
                <span className="touch-card__link-copy">
                  <strong>{link.platform}</strong>
                  <small>{link.handle}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {data.email.href && (
        <div className="touch-card__email-strip">
          <a href={data.email.href} aria-label={data.email.ariaLabel}>
            <Mail className="touch-card__mail-icon" aria-hidden="true" />
            {data.email.label}
          </a>
        </div>
      )}
    </article>
  )
}

export default TouchCard
