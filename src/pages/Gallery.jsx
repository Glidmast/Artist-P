import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { artworks, founder } from '../content/siteContent'

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Gallery | Artanumis</title>
        <meta name="description" content="Explore curated works featured by Artanumis." />
        <link rel="canonical" href="https://artanumis.com/gallery" />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap">
          <p className="eyebrow">Gallery</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Selected works
          </h1>
          <p className="page-copy">
            Original works by {founder.name}. Inquire directly about artwork
            details and availability.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
              gap: '1.25rem',
              marginTop: '2rem',
            }}
          >
            {artworks.map((work) => (
              <article
                key={work.title}
                className="simple-card"
                style={{ marginTop: 0 }}
              >
                <h3 style={{ marginBottom: '0.45rem' }}>{work.title}</h3>
                <p className="page-copy">{work.artist}</p>
                {work.medium && <p className="page-copy">{work.medium}</p>}
                {work.size && <p className="page-copy">{work.size}</p>}
                <p className="page-copy">{work.description}</p>
                <Link
                  className="button button-primary"
                  to={`/contact?type=artwork&work=${encodeURIComponent(work.title)}`}
                >
                  Inquire About This Work
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
