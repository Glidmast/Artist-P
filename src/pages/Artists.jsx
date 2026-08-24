import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { founder } from '../content/siteContent'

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
          <p className="page-copy">A first-person introduction from the founder of Artanumis.</p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
              gap: '1.25rem',
              marginTop: '2rem',
            }}
          >
            <div className="simple-card" style={{ marginTop: 0 }}>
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
