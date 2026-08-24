import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { artworks, artworkSeries, founder } from '../content/siteContent'

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>{artworkSeries.title} | Artwork by {founder.name} | Artanumis</title>
        <meta
          name="description"
          content="Discover Absolute Boredom, an original edited-photography series by artist San Franck Pascal Coulibaly."
        />
        <link rel="canonical" href="https://artanumis.com/gallery" />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap">
          <p className="eyebrow">Selected artwork · {artworkSeries.year}</p>
          <h1>{artworkSeries.title}</h1>
          <p className="page-copy gallery-intro">{artworkSeries.description}</p>
          <p className="series-details">{founder.name} · {artworkSeries.medium}</p>

          <div className="art-grid gallery-grid">
            {artworks.map((work) => (
              <article className="art-card" key={work.title}>
                <div className="art-image image-frame">
                  <img src={work.image} alt={work.imageAlt} loading="lazy" />
                </div>
                <div className="art-card-details">
                  <div>
                    <h2>{work.title}</h2>
                    <p>{work.medium} · {work.year}</p>
                  </div>
                  <Link
                    className="text-link"
                    to={`/contact?type=artwork&work=${encodeURIComponent(`${work.series} — ${work.title}`)}`}
                  >
                    Inquire →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="gallery-contact">
            <h2>Interested in a work?</h2>
            <p className="page-copy">
              Contact the artist directly to discuss availability and presentation.
            </p>
            <Link to="/contact?type=artwork" className="button button-primary">
              Start an Artwork Inquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
