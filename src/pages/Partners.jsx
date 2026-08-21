import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Partners() {
  return (
    <>
      <Helmet>
        <title>Partners | Artanumis</title>
        <meta
          name="description"
          content="Partner with Artanumis for exhibitions, cultural curation, and hospitality collaborations."
        />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '840px' }}>
          <p className="eyebrow">Partners</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Partnership inquiries
          </h1>
          <p className="page-copy">
            Artanumis collaborates with hotels, hospitality groups, cultural
            organizations, collectors, and creative partners to develop exhibitions,
            curated environments, and experiences grounded in artistic integrity and
            local cultural connection.
          </p>

          <div className="simple-card">
            <p className="page-copy">
              Partnership opportunities are tailored to each setting and begin
              with a direct conversation.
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
