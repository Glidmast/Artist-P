import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { featuredProject } from '../content/siteContent'

export default function Events() {
  return (
    <>
      <Helmet>
        <title>Events | Artanumis Cultural Experiences</title>
        <meta
          name="description"
          content="Explore Artanumis cultural events, including Threshold at Hyatt Place Gainesville Downtown, featuring original art, collaborative painting, and live music."
        />
        <link rel="canonical" href="https://artanumis.com/events" />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap">
          <p className="eyebrow">Artist-led cultural experiences</p>
          <h1>Events</h1>
          <p className="eyebrow">{featuredProject.status} · {featuredProject.date}</p>
          <h2>{featuredProject.title}</h2>
          <p className="page-copy event-intro">{featuredProject.description}</p>
          <p className="series-details">
            {featuredProject.venue} · {featuredProject.location}
          </p>

          <div className="event-grid">
            {featuredProject.images.map((image, index) => (
              <figure className={`event-photo${index === 0 ? ' event-photo-featured' : ''}`} key={image.src}>
                <div className="image-frame event-image">
                  <img src={image.src} alt={image.alt} loading={index === 0 ? 'eager' : 'lazy'} />
                </div>
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="image-credit">Event photography: {featuredProject.photoCredit}</p>

          <div className="event-outcome">
            <p className="eyebrow">Hospitality impact</p>
            <h2>A cultural experience with commercial value.</h2>
            <p className="page-copy">{featuredProject.outcome}</p>
            <Link to="/contact?type=hospitality" className="button button-primary">
              Bring an Experience to Your Space
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
