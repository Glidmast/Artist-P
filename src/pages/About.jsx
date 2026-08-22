import { Helmet } from 'react-helmet-async'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About | Artanumis</title>
        <meta
          name="description"
          content="Learn about Artanumis and its vision for cultural curation and contemporary art."
        />
        <link rel="canonical" href="https://artanumis.com/about" />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '760px' }}>
          <p className="eyebrow">About Artanumis</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Contemporary art with cultural purpose
          </h1>
          <p className="page-copy">
            Artanumis connects original artwork, cultural storytelling, and
            thoughtful experiences for collectors, hospitality spaces, and
            communities.
          </p>

          <div className="simple-card">
            <p className="page-copy">
              Founded by artist Pascal Coulibaly, Artanumis brings an artist-led
              perspective to exhibitions, artwork placement, and cultural
              gatherings grounded in human connection.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
