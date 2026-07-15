import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy (Draft) | Artist P</title>
        <meta
          name="description"
          content="Draft privacy policy for Artist P. This document is a placeholder and requires legal review before publication."
        />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '840px' }}>
          <p className="eyebrow">Privacy Policy</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Draft privacy summary
          </h1>
          <p className="page-copy">
            This page is a draft. Do not rely on it as final legal language.
            It is provided for site structure and disclosure planning only.
          </p>

          <div className="simple-card">
            <p className="page-copy">
              Artist P collects only the contact information you provide through
              the inquiry form and uses it to respond to your request. No
              payment or transaction data is collected on this site.
            </p>
            <p className="page-copy">
              The final privacy policy must be reviewed and approved by counsel
              before publication. Replace this placeholder with accurate business
              and data-handling details.
            </p>
            <p className="page-copy">
              <Link to="/contact" className="button button-secondary">
                Return to Contact
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
