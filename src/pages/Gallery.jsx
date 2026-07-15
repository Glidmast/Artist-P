import { Helmet } from 'react-helmet-async'

export default function Gallery() {
  const works = [
    {
      title: 'The Observer',
      year: '2025',
      medium: 'Acrylic on primed canvas',
      size: '24 × 30 in',
    },
    {
      title: 'Threshold Study I',
      year: '2025',
      medium: 'Ink and acrylic',
      size: '18 × 24 in',
    },
    {
      title: 'Dreaming Without Want',
      year: '2026',
      medium: 'Mixed media',
      size: '30 × 40 in',
    },
  ]

  return (
    <>
      <Helmet>
        <title>Gallery | Artist P</title>
        <meta name="description" content="Explore curated works featured by Artist P." />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap">
          <p className="eyebrow">Gallery</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Selected works
          </h1>
          <p className="page-copy">
            A provisional gallery layout for featured pieces. These will later come
            from your CMS.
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
                <div
                  style={{
                    minHeight: '260px',
                    borderRadius: '18px',
                    background: 'linear-gradient(145deg, #2b241d, #16120f)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    marginBottom: '1rem',
                  }}
                />
                <h3 style={{ marginBottom: '0.45rem' }}>{work.title}</h3>
                <p className="page-copy">{work.year}</p>
                <p className="page-copy">{work.medium}</p>
                <p className="page-copy">{work.size}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}