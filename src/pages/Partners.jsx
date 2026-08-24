import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { featuredProject } from '../content/siteContent'

export default function Partners() {
  return (
    <>
      <Helmet>
        <title>Hospitality & Cultural Partnerships | Artanumis</title>
        <meta
          name="description"
          content="Explore curated artwork installations, artist-led events, and cultural programming for hospitality spaces."
        />
        <link rel="canonical" href="https://artanumis.com/partners" />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '840px' }}>
          <p className="eyebrow">Hospitality & Cultural Partnerships</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Art experiences shaped around your space
          </h1>
          <p className="page-copy">
            Artanumis develops curated artwork installations, artist-led events,
            and culturally relevant programming for hotels, guest-facing spaces,
            and community partners.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))',
              gap: '1.25rem',
              marginTop: '2rem',
            }}
          >
            <article className="simple-card" style={{ marginTop: 0 }}>
              <h2>Curated artwork</h2>
              <p className="page-copy">
                Thoughtful selections and installations for lobbies, lounges,
                and other guest-facing environments.
              </p>
            </article>
            <article className="simple-card" style={{ marginTop: 0 }}>
              <h2>Artist-led gatherings</h2>
              <p className="page-copy">
                Intimate cultural events that bring original artwork, local
                artists, and conversation into your space.
              </p>
            </article>
            <article className="simple-card" style={{ marginTop: 0 }}>
              <h2>Cultural programming</h2>
              <p className="page-copy">
                Collaborations developed around the character of your setting
                and the community it serves.
              </p>
            </article>
          </div>

          <div className="simple-card">
            <p className="eyebrow">{featuredProject.status}</p>
            <h2>{featuredProject.title}</h2>
            <p className="page-copy">
              {featuredProject.date} · {featuredProject.location}
            </p>
            <p className="page-copy">
              {featuredProject.description}
            </p>
            <h3>Hospitality outcome</h3>
            <p className="page-copy">{featuredProject.outcome}</p>
            <Link to="/contact?type=hospitality" className="button button-primary">
              Discuss Your Space
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
