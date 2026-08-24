import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { founder, featuredProject } from '../content/siteContent'

export default function Artists() {
  return (
    <>
      <Helmet>
        <title>Artist | Artanumis</title>
        <meta
          name="description"
          content="Read the Founder’s Voice and discover the artistic practice of San Franck Pascal Coulibaly."
        />
        <link rel="canonical" href="https://artanumis.com/artist" />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap">
          <p className="eyebrow">Artist</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            The founding artist
          </h1>
          <div className="founder-layout">
            <div className="founder-image-wrap">
              <div className="image-frame founder-image">
                <img
                  src={featuredProject.images[4].src}
                  alt={featuredProject.images[4].alt}
                />
              </div>
              <p className="image-credit">Photography: {featuredProject.photoCredit}</p>
            </div>
            <div className="founder-story">
              <h2>{founder.name}</h2>
              {founder.voice.map((paragraph) => (
                <p key={paragraph} className="page-copy">{paragraph}</p>
              ))}
              <Link to="/gallery" className="button button-primary">
                Explore Selected Works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
