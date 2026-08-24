import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { artworks, artworkSeries, featuredProject, founder } from '../content/siteContent'

export default function Home() {
  const featuredArtwork = artworks[4]

  return (
    <main>
      <Helmet>
        <title>Artanumis | Art, culture, and hospitality</title>
        <meta
          name="description"
          content="Original artwork, artist-led cultural experiences, and thoughtful hospitality partnerships in Gainesville, Florida."
        />
        <link rel="canonical" href="https://artanumis.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Artanumis',
            url: 'https://artanumis.com',
            email: 'reachartanumis@outlook.com',
            founder: { '@type': 'Person', name: founder.name },
          })}
        </script>
      </Helmet>

      <section className="hero page-wrap">
        <div className="hero-copy">
          <p className="eyebrow">Artist-led cultural production · Gainesville, Florida</p>
          <h1>Art gives a place its presence.</h1>
          <p className="page-copy hero-description">
            Original artwork, considered exhibitions, and cultural experiences
            connecting artists, collectors, and hospitality spaces.
          </p>
          <div className="button-group">
            <Link to="/gallery" className="button button-primary">Explore the Work</Link>
            <Link to="/partners" className="button button-secondary">Partner With Us</Link>
          </div>
        </div>
        <figure className="hero-artwork image-frame">
          <img src={featuredArtwork.image} alt={featuredArtwork.imageAlt} fetchPriority="high" />
          <figcaption>{artworkSeries.title} · {founder.name}</figcaption>
        </figure>
      </section>

      <section className="page-section section-divider">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected artwork</p>
              <h2>{artworkSeries.title}</h2>
              <p className="page-copy">{artworkSeries.description}</p>
            </div>
            <Link to="/gallery" className="text-link">View the complete series →</Link>
          </div>
          <div className="art-grid art-grid-preview">
            {artworks.slice(0, 3).map((work) => (
              <Link className="art-preview" key={work.title} to="/gallery">
                <div className="art-image image-frame">
                  <img src={work.image} alt={work.imageAlt} loading="lazy" />
                </div>
                <span>{work.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section section-divider">
        <div className="page-wrap case-study-preview">
          <div className="image-frame case-study-image">
            <img
              src={featuredProject.images[1].src}
              alt={featuredProject.images[1].alt}
              loading="lazy"
            />
          </div>
          <div>
            <p className="eyebrow">Documented experience · {featuredProject.date}</p>
            <h2>{featuredProject.title}</h2>
            <p className="page-copy">{featuredProject.description}</p>
            <p className="page-copy">{featuredProject.venue}</p>
            <Link to="/events" className="button button-secondary">Explore Events</Link>
            <p className="image-credit">Photography: {featuredProject.photoCredit}</p>
          </div>
        </div>
      </section>

      <section className="page-section section-divider">
        <div className="page-wrap split-content">
          <div>
            <p className="eyebrow">For hospitality partners</p>
            <h2>Make your space part of the cultural conversation.</h2>
            <p className="page-copy">
              Curated art, artist-led gatherings, and guest experiences developed
              around your setting and the community it serves.
            </p>
            <Link to="/partners" className="button button-primary">Discuss Your Space</Link>
          </div>
          <div className="founder-excerpt">
            <p className="eyebrow">The founder’s voice</p>
            <h3>{founder.name}</h3>
            <p className="page-copy">{founder.voice[0]}</p>
            <Link to="/artist" className="text-link">Meet the founder →</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
