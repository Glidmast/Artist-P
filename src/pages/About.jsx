import { Helmet } from 'react-helmet-async'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About | Artist P</title>
        <meta
          name="description"
          content="Learn about Artist P's vision for cultural elegance and curated contemporary art."
        />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '760px' }}>
          <p className="eyebrow">About Artist P</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            A platform for cultural elegance
          </h1>
          <p className="page-copy">
            Artist P exists to present contemporary art with clarity, reverence, and
            a global sensibility.
          </p>

          <div className="simple-card">
            <p className="page-copy">
              The platform is designed to connect artists, stories, and collectors
              through an experience that feels refined, spiritual, and enduring.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}