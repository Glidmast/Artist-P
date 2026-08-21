import { Helmet } from 'react-helmet-async'

export default function Artists() {
  return (
    <>
      <Helmet>
        <title>Artists | Artanumis</title>
        <meta
          name="description"
          content="Discover the artistic practice of Artanumis founder Pascal Coulibaly."
        />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap">
          <p className="eyebrow">Artists</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Voices carried through form
          </h1>
          <p className="page-copy">
            Meet the founding artist behind Artanumis.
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
              <h3>Pascal Coulibaly</h3>
              <p className="page-copy">
                Born in Burkina Faso, Pascal Coulibaly is an artist whose
                immigrant journey to the United States shapes a practice rooted
                in identity, memory, and belonging. Returning to Burkina Faso
                after 13 years renewed his connection to his heritage and
                sharpened his artistic vision. Working primarily through
                painting and exploring mixed media, he creates visual stories
                that bridge cultures and invite reflection on presence,
                transformation, and human connection.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
