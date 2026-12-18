export const content = {
  pageLabel: 'Artist page collage',
  intro: {
    label: 'Artist introduction',
    name: 'Artist Name',
    role: 'Your role here',
    description: 'Your short description here.',
    nameImage: { src: '/images/avatar.svg', alt: '' },
    mainImage: {
      src: '/images/hero-main.svg',
      alt: 'Placeholder image: hero main',
    },
    insetImage: {
      src: '/images/hero-inset.svg',
      alt: 'Placeholder image: hero inset',
    },
    previews: [
      {
        src: '/images/circle-cat.svg',
        alt: 'Placeholder image: cat photo',
        photoName: 'cat',
        label: 'Open cat photo',
      },
      {
        src: '/images/circle-portrait.svg',
        alt: 'Placeholder image: portrait photo',
        photoName: 'second portrait',
        label: 'Open portrait photo',
      },
      {
        src: '/images/circle-personal.svg',
        alt: 'Placeholder image: personal photo',
        photoName: 'personal photo',
        label: 'Open personal photo',
      },
    ],
  },
  portrait: {
    image: {
      src: '/images/portrait-large.svg',
      alt: 'Placeholder image: large portrait',
    },
    label: 'Large portrait',
  },
  touch: {
    label: 'Contact links',
    title: 'Touch Me',
    links: [
      {
        platform: 'Instagram',
        icon: 'instagram',
        handle: '@your_handle',
        ariaLabel: 'Open Instagram profile for @your_handle',
        // TODO: Replace the homepage with the artist's Instagram profile URL.
        href: 'https://www.instagram.com/',
      },
      {
        platform: 'TikTok',
        icon: 'tiktok',
        handle: '@your_handle',
        ariaLabel: 'Open TikTok profile for @your_handle',
        // TODO: Replace the homepage with the artist's TikTok profile URL.
        href: 'https://www.tiktok.com/',
      },
      {
        platform: 'Telegram',
        icon: 'telegram',
        handle: '@your_handle',
        ariaLabel: 'Open Telegram profile for @your_handle',
        // TODO: Replace the homepage with the artist's Telegram profile URL.
        href: 'https://telegram.org/',
      },
      {
        platform: 'Snapchat',
        icon: 'snapchat',
        handle: '@your_handle',
        ariaLabel: 'Open Snapchat profile for @your_handle',
        // TODO: Replace the homepage with the artist's Snapchat profile URL.
        href: 'https://www.snapchat.com/',
      },
    ],
    email: {
      label: 'Email',
      ariaLabel: 'Email Artist Name',
      href: 'mailto:your-email@example.com',
    },
  },
  avatar: {
    image: {
      src: '/images/avatar.svg',
      alt: 'Placeholder image: profile avatar',
    },
    handle: '@your_handle',
    label: 'Circular profile',
  },
  note: {
    background: {
      src: '/images/note-bg-flower.svg',
      alt: '',
    },
    photos: [
      {
        src: '/images/note-circle-1.svg',
        alt: 'Placeholder image: personal photo one',
      },
      {
        src: '/images/note-circle-2.svg',
        alt: 'Placeholder image: personal photo two',
      },
    ],
    text: 'Your personal note goes here.',
    label: 'Personal note',
  },
  samples: {
    title: 'Samples',
    label: 'Artwork samples',
    groups: [
      {
        id: 'category-one',
        label: 'Category One',
        buttonLabel: 'Open Category One samples',
        thumbnail: {
          src: '/images/category-one-thumbnail.svg',
          alt: 'Placeholder thumbnail: Category One',
        },
        artworks: [
          { src: '/images/category-one-artwork-1.svg', alt: 'Placeholder artwork: Category One, image one' },
          { src: '/images/category-one-artwork-2.svg', alt: 'Placeholder artwork: Category One, image two' },
          { src: '/images/category-one-artwork-3.svg', alt: 'Placeholder artwork: Category One, image three' },
        ],
      },
      {
        id: 'category-two',
        label: 'Category Two',
        buttonLabel: 'Open Category Two samples',
        thumbnail: {
          src: '/images/category-two-thumbnail.svg',
          alt: 'Placeholder thumbnail: Category Two',
        },
        artworks: [
          { src: '/images/category-two-artwork-1.svg', alt: 'Placeholder artwork: Category Two, image one' },
          { src: '/images/category-two-artwork-2.svg', alt: 'Placeholder artwork: Category Two, image two' },
          { src: '/images/category-two-artwork-3.svg', alt: 'Placeholder artwork: Category Two, image three' },
        ],
      },
      {
        id: 'category-three',
        label: 'Category Three',
        buttonLabel: 'Open Category Three samples',
        thumbnail: {
          src: '/images/category-three-thumbnail.svg',
          alt: 'Placeholder thumbnail: Category Three',
        },
        artworks: [
          { src: '/images/category-three-artwork-1.svg', alt: 'Placeholder artwork: Category Three, image one' },
          { src: '/images/category-three-artwork-2.svg', alt: 'Placeholder artwork: Category Three, image two' },
          { src: '/images/category-three-artwork-3.svg', alt: 'Placeholder artwork: Category Three, image three' },
        ],
      },
      {
        id: 'category-four',
        label: 'Category Four',
        buttonLabel: 'Open Category Four samples',
        thumbnail: {
          src: '/images/category-four-thumbnail.svg',
          alt: 'Placeholder thumbnail: Category Four',
        },
        artworks: [
          { src: '/images/category-four-artwork-1.svg', alt: 'Placeholder artwork: Category Four, image one' },
          { src: '/images/category-four-artwork-2.svg', alt: 'Placeholder artwork: Category Four, image two' },
          { src: '/images/category-four-artwork-3.svg', alt: 'Placeholder artwork: Category Four, image three' },
        ],
      },
    ],
  },
}
