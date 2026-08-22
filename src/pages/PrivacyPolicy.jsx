import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Notice | Artanumis</title>
        <meta
          name="description"
          content="Learn how Artanumis handles information submitted through its website inquiry form."
        />
        <link rel="canonical" href="https://artanumis.com/privacy-policy" />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '840px' }}>
          <p className="eyebrow">Privacy Notice</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Artanumis privacy notice
          </h1>
          <p className="page-copy">Last updated: August 22, 2026</p>
          <p className="page-copy">
            Artanumis respects your privacy and uses personal information submitted
            through this website to respond to inquiries and manage related
            communications.
          </p>

          <div className="simple-card">
            <h2>Information you provide</h2>
            <p className="page-copy">
              When you use our contact form, we collect the information you choose
              to submit, which may include your name, email address, inquiry type,
              message, and confirmation that you have reviewed this privacy notice.
            </p>

            <h2>How we use your information</h2>
            <p className="page-copy">
              We use submitted information to respond to requests concerning
              artwork, commissions, exhibitions, cultural programming, hospitality
              collaborations, partnerships, and other Artanumis services. We may
              also use information as reasonably necessary to maintain website
              security, prevent abuse, and comply with applicable obligations.
            </p>

            <h2>Service providers</h2>
            <p className="page-copy">
              Our website and inquiry forms may be supported by third-party
              hosting, infrastructure, or communications providers that process
              information on our behalf. These providers receive information only
              as needed to support relevant website or communication functions.
            </p>

            <h2>Sharing and disclosure</h2>
            <p className="page-copy">
              Artanumis does not sell information submitted through its inquiry
              form. We may disclose information to service providers supporting
              website operations, when required by law, or when reasonably
              necessary to protect legal rights, prevent misuse, or respond to
              legitimate inquiries.
            </p>

            <h2>Retention</h2>
            <p className="page-copy">
              We retain inquiry information for as long as reasonably necessary
              to respond to your request, maintain relevant business records,
              comply with applicable requirements, or resolve disputes.
            </p>

            <h2>Your choices</h2>
            <p className="page-copy">
              You may contact Artanumis to ask questions about information you
              submitted or request that we review, update, or delete it, subject
              to applicable legal and operational requirements.
            </p>

            <h2>Third-party websites</h2>
            <p className="page-copy">
              Our website may link to external websites or platforms. Their
              privacy practices are governed by their own policies.
            </p>

            <h2>Updates</h2>
            <p className="page-copy">
              We may update this notice as our website, services, or data
              practices change. The updated version will be posted on this page
              with a revised publication date.
            </p>

            <h2>Contact</h2>
            <p className="page-copy">
              For privacy-related questions or requests, contact Artanumis at{' '}
              <a href="mailto:reachartanumis@outlook.com">
                reachartanumis@outlook.com
              </a>.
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
