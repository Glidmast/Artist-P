import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Partners() {
  return (
    <>
      <Helmet>
        <title>Partners | Artist P</title>
        <meta
          name="description"
          content="Partner with Artist P for collector connections, curatorial collaboration, and cultural production."
        />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '840px' }}>
          <p className="eyebrow">Partners</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Partnership inquiries
          </h1>
          <p className="page-copy">
            Artist P works with collectors, curators, hospitality operators, and
            cultural partners to shape thoughtful presentations and collaborative
            experiences.
          </p>

          <div className="simple-card">
            <p className="page-copy">
              This page is intentionally provisional. Final partner offerings,
              benefits, and terms are pending business direction.
            </p>
            <p className="page-copy">
              For partnership inquiries, please use the contact form or send a
              note through the inquiry page.
            </p>
            <p className="page-copy">
              <Link to="/contact" className="button button-primary">
                Contact Partnerships
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
