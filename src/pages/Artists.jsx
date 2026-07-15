import { Helmet } from 'react-helmet-async'

export default function Artists() {
  return (
    <>
      <Helmet>
        <title>Artists | Artist P</title>
        <meta
          name="description"
          content="Discover featured artists, bios, and curated artistic voices on Artist P."
        />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap">
          <p className="eyebrow">Artists</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Voices carried through form
          </h1>
          <p className="page-copy">
            This page will hold featured artist bios, statements, and links into
            artist-specific works.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.25rem',
              marginTop: '2rem',
            }}
          >
            <div className="simple-card" style={{ marginTop: 0 }}>
              <h3>Featured Artist One</h3>
              <p className="page-copy">
                Bio, statement, and selected works will appear here.
              </p>
            </div>

            <div className="simple-card" style={{ marginTop: 0 }}>
              <h3>Featured Artist Two</h3>
              <p className="page-copy">
                A future profile space for curated presentation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}