import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Gallery() {
  const works = [
    {
      title: 'The Observer',
      medium: 'Acrylic on primed canvas',
      size: '24 × 30 in',
    },
    {
      title: 'Dance of the Minotaur',
    },
  ]

  return (
    <>
      <Helmet>
        <title>Gallery | Artanumis</title>
        <meta name="description" content="Explore curated works featured by Artanumis." />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap">
          <p className="eyebrow">Gallery</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Selected works
          </h1>
          <p className="page-copy">
            Original works by Pascal Coulibaly. Inquire directly about artwork
            details and availability.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.25rem',
              marginTop: '2rem',
            }}
          >
            {works.map((work) => (
              <article
                key={work.title}
                className="simple-card"
                style={{ marginTop: 0 }}
              >
                <h3 style={{ marginBottom: '0.45rem' }}>{work.title}</h3>
                <p className="page-copy">Pascal Coulibaly</p>
                {work.medium && <p className="page-copy">{work.medium}</p>}
                {work.size && <p className="page-copy">{work.size}</p>}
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
