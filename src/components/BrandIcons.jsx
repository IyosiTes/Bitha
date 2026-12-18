const iconProps = {
  'aria-hidden': 'true',
  className: 'brand-icon',
  fill: 'none',
  focusable: 'false',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeWidth: '1.8',
  viewBox: '0 0 24 24',
}

export function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.6" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function TikTokIcon() {
  return (
    <svg {...iconProps}>
      <path d="M14 3v11.1a4.1 4.1 0 1 1-3.4-4.05" />
      <path d="M14 3c.35 2.5 1.85 4.15 4.5 4.6" />
    </svg>
  )
}

export function TelegramIcon() {
  return (
    <svg {...iconProps}>
      <path d="m3 11 17-7-5.3 17-3.1-6.2L3 11Z" />
      <path d="m11.6 14.8 4.3-5.2" />
    </svg>
  )
}

export function SnapchatIcon() {
  return (
    <svg {...iconProps}>
      <path d="M12 3.2c-2.7 0-4.1 2-4.1 4.8v3.1c-.8.8-1.7 1.2-2.8 1.3.2 1 1.2 1.5 2.1 1.7-.2 1.2-1.1 2-2.4 2.4.9.8 2.1 1.1 3.3 1.1.7 1.2 2 1.8 3.9 1.8s3.2-.6 3.9-1.8c1.2 0 2.4-.3 3.3-1.1-1.3-.4-2.2-1.2-2.4-2.4.9-.2 1.9-.7 2.1-1.7-1.1-.1-2-.5-2.8-1.3V8c0-2.8-1.4-4.8-4.1-4.8Z" />
    </svg>
  )
}

export function BrandIcon({ platform }) {
  const icons = {
    instagram: InstagramIcon,
    tiktok: TikTokIcon,
    telegram: TelegramIcon,
    snapchat: SnapchatIcon,
  }
  const Icon = icons[platform]

  return Icon ? <Icon /> : null
}
