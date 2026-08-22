import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Artanumis</title>
        <meta
          name="description"
          content="The requested page could not be found. Return to Artanumis home or explore available content."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '760px' }}>
          <p className="eyebrow">404</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Page not found
          </h1>
          <p className="page-copy">
            The route you requested is not available. Please use the navigation
            above or return to the home page.
          </p>
          <Link to="/" className="button button-primary">
            Return Home
          </Link>
        </div>
      </section>
    </>
  )
}
