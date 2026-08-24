export const founder = {
  name: 'San Franck Pascal Coulibaly',
  role: 'Founder / Artist',
  voice: [
    'Greetings, my friends. My name is San Franck Pascal Coulibaly, and I am the founder of Artanumis LLC. I was born in a small college town in Burkina Faso—a place whose scale and sense of community remind me of Gainesville—and I am currently pursuing my BFA through the University of Florida College of the Arts.',
    'My journey from Burkina Faso to the United States has shaped both the artist and founder I have become. Returning to Burkina Faso after 13 years renewed my relationship with my heritage and sharpened my artistic vision. I work primarily through painting while exploring mixed media and photography, creating visual stories about identity, memory, belonging, presence, transformation, and human connection.',
    'I founded Artanumis to bridge original art, cultural storytelling, and the spaces where people gather. Through curated exhibitions, thoughtful art placement, and cultural experiences, my goal is to create meaningful connections among artists, collectors, hospitality partners, and communities.',
  ],
}

export const artworkSeries = {
  title: 'Absolute Boredom',
  year: '2026',
  medium: 'Edited digital photography',
  description:
    'A photographic exploration of what surfaces when distractions fall away and attention returns to the present moment.',
}

const photographyDescriptions = [
  'A monochrome outdoor photograph observing an ordinary landscape.',
  'A night photograph transformed through saturated blue and green tones.',
  'A high-contrast photographic composition in vivid green.',
  'An everyday interior transformed through deep violet and blue.',
  'Clouds and power lines observed against an open sky.',
  'An abstracted figure emerging through a textured photographic treatment.',
  'A quiet landscape reduced to muted tones and horizontal forms.',
  'An architectural scene reimagined through a cool cyan palette.',
]

export const artworks = photographyDescriptions.map((description, index) => {
  const number = String(index + 1).padStart(2, '0')

  return {
    title: `Untitled ${number}`,
    artist: founder.name,
    series: artworkSeries.title,
    medium: artworkSeries.medium,
    year: artworkSeries.year,
    image: `/images/artworks/absolute-boredom-${number}.webp`,
    imageAlt: `${description} From Absolute Boredom by ${founder.name}.`,
  }
})

export const featuredProject = {
  title: 'Threshold',
  status: 'Past Event',
  date: 'July 31, 2026',
  venue: 'Hyatt Place Gainesville Downtown',
  location: 'Gainesville, Florida',
  description:
    'An artist-led cultural gathering that brought original artwork, collaborative painting, live music, and community into a downtown Gainesville hotel.',
  outcome:
    'The event brought additional paying customers into the hotel and contributed to increased sales during the evening.',
  photoCredit: 'Friends of Artanumis',
  images: [
    {
      src: '/images/threshold/threshold-event-sign.webp',
      alt: 'Threshold event signage displayed inside the hotel.',
      caption: 'Threshold welcomed hotel guests into an evening of art and community.',
    },
    {
      src: '/images/threshold/threshold-community-painting.webp',
      alt: 'An event guest contributes to a collaborative painting.',
      caption: 'Guests became active participants in a shared artwork.',
    },
    {
      src: '/images/threshold/threshold-guest-participation.webp',
      alt: 'Two guests collaborate on a painting during Threshold.',
      caption: 'Interactive painting opened the exhibition to every visitor.',
    },
    {
      src: '/images/threshold/threshold-live-music.webp',
      alt: 'A DJ performs beside original artwork during Threshold.',
      caption: 'Live music shaped the atmosphere around the artwork.',
    },
    {
      src: '/images/threshold/threshold-founder-painting.webp',
      alt: 'Artanumis founder San Franck Pascal Coulibaly prepares paint at Threshold.',
      caption: 'Founder-led creative direction grounded the experience.',
    },
    {
      src: '/images/threshold/threshold-artists-together.webp',
      alt: 'Three Threshold participants stand together inside the hotel.',
      caption: 'Artists and collaborators gathered within the hospitality setting.',
    },
    {
      src: '/images/threshold/threshold-ceramic-detail.webp',
      alt: 'A glazed ceramic artwork displayed during Threshold.',
      caption: 'Original objects expanded the visual conversation beyond painting.',
    },
  ],
}
