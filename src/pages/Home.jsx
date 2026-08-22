import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

export default function Home() {
  const artworks = [
    {
      title: 'The Observer',
      artist: 'Pascal Coulibaly',
      medium: 'Acrylic on primed canvas',
      size: '24 x 30 in',
      note: 'A work centered on presence, witnessing, and the quiet power of attention.',
    },
    {
      title: 'Dance of the Minotaur',
      artist: 'Pascal Coulibaly',
      note: 'A dynamic study of myth, movement, and cultural memory.',
    },
  ];

  const artists = [
    {
      name: 'Pascal Coulibaly',
      role: 'Founder / Artist',
      bio: 'Born in Burkina Faso, Pascal Coulibaly is an artist whose immigrant journey to the United States shapes a practice rooted in identity, memory, and belonging. Returning to Burkina Faso after 13 years renewed his connection to his heritage and sharpened his artistic vision. Working primarily through painting and exploring mixed media, he creates visual stories that bridge cultures and invite reflection on presence, transformation, and human connection.',
    },
  ];

  return (
    <main
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top left, rgba(212,175,55,0.12), transparent 36%), #080808',
        color: '#f7f1e5',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <Helmet>
        <title>Artanumis | Where culture meets curation</title>
        <meta
          name="description"
          content="Discover original artwork, curated exhibitions, and cultural programming for collectors and hospitality spaces."
        />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Artanumis",
            "url": "https://artanumis.com",
            "description": "Original artwork, curated exhibitions, and cultural programming for collectors and hospitality spaces."
          }`}
        </script>
      </Helmet>

      <section style={heroStyle}>
        <div>
          <p style={eyebrowStyle}>Artanumis</p>
          <h1 style={heroTitleStyle}>Where culture meets curation.</h1>
          <p style={bodyTextStyle}>
            Original artwork, curated exhibitions, and cultural experiences for
            collectors, hospitality spaces, and communities.
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/gallery" style={primaryButtonStyle}>Explore Artwork</Link>
            <Link to="/partners" style={secondaryButtonStyle}>Hospitality Partnerships</Link>
          </div>
        </div>

        <div style={heroCardStyle}>
          <p style={eyebrowStyle}>Art for the spaces people remember</p>
          <h2 style={cardTitleStyle}>Original work. Thoughtful placement.</h2>
          <p style={mutedTextStyle}>
            From collector inquiries to artist-led gatherings, each experience
            begins with the work, the people, and the place.
          </p>
        </div>
      </section>

      <section id="gallery" style={sectionStyle}>
        <p style={eyebrowStyle}>Gallery</p>
        <h2 style={sectionTitleStyle}>Featured Works</h2>
        <p style={bodyTextStyle}>
          Original works by Pascal Coulibaly, with direct access to the artist.
        </p>

        <div style={gridStyle}>
          {artworks.map((work) => (
            <article key={work.title} style={artCardStyle}>
              <h3 style={itemTitleStyle}>{work.title}</h3>
              <p style={mutedTextStyle}>{work.artist}</p>
              {work.medium && <p style={smallTextStyle}>{work.medium}</p>}
              {work.size && <p style={smallTextStyle}>{work.size}</p>}

              <div style={chalkBoxStyle}>
                <strong>About the work</strong>
                <p style={smallTextStyle}>{work.note}</p>
              </div>

              <Link
                to={`/contact?type=artwork&work=${encodeURIComponent(work.title)}`}
                style={primaryButtonStyle}
              >
                Inquire About This Work
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="artists" style={sectionStyle}>
        <p style={eyebrowStyle}>Artist</p>
        <h2 style={sectionTitleStyle}>Founding Voice</h2>

        <div style={gridStyle}>
          {artists.map((artist) => (
            <article key={artist.name} style={artistCardStyle}>
              <p style={eyebrowStyle}>{artist.role}</p>
              <h3 style={itemTitleStyle}>{artist.name}</h3>
              <p style={mutedTextStyle}>{artist.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="collectors" style={sectionStyle}>
        <div style={wideCardStyle}>
          <p style={eyebrowStyle}>For Collectors</p>
          <h2 style={sectionTitleStyle}>Discover original work with a direct connection to the artist.</h2>
          <p style={bodyTextStyle}>
            Learn the story behind each work, review its confirmed details,
            and begin a personal conversation about acquisition.
          </p>
          <Link to="/contact?type=artwork" style={primaryButtonStyle}>
            Discuss an Artwork
          </Link>
        </div>
      </section>

      <section id="hospitality" style={sectionStyle}>
        <div style={wideCardStyle}>
          <p style={eyebrowStyle}>For Hospitality Partners</p>
          <h2 style={sectionTitleStyle}>Bring local art into guest-facing spaces.</h2>
          <p style={bodyTextStyle}>
            Curated artwork installations, artist-led events, and cultural
            programming shaped around the character of each setting.
          </p>
          <Link to="/partners" style={primaryButtonStyle}>
            Explore Partnership Opportunities
          </Link>
        </div>
      </section>

      <section id="projects" style={sectionStyle}>
        <p style={eyebrowStyle}>Selected Project</p>
        <h2 style={sectionTitleStyle}>Threshold</h2>
        <p style={bodyTextStyle}>
          A contemporary art and cultural gathering in downtown Gainesville,
          bringing together original work, local artists, and community.
        </p>
        <Link to="/contact?type=collaboration" style={secondaryButtonStyle}>
          Discuss a Cultural Collaboration
        </Link>
      </section>

      <section id="contact" style={sectionStyle}>
        <div style={wideCardStyle}>
          <p style={eyebrowStyle}>Contact</p>
          <h2 style={sectionTitleStyle}>Start the conversation.</h2>
          <p style={bodyTextStyle}>
            Whether you are considering an artwork, a hospitality partnership,
            or a cultural collaboration, begin with a direct inquiry.
          </p>

          <Link
            to="/contact"
            style={primaryButtonStyle}
          >
            Contact Artanumis
          </Link>
        </div>
      </section>
    </main>
  );
}

const eyebrowStyle = {
  color: "#d4af37",
  textTransform: "uppercase",
  letterSpacing: "0.16em",
  fontSize: "12px",
  marginBottom: "14px",
};

const heroStyle = {
  maxWidth: "1180px",
  margin: "0 auto",
  padding: "84px 24px 72px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "56px",
  alignItems: "center",
};

const heroTitleStyle = {
  fontSize: "clamp(48px, 8vw, 96px)",
  lineHeight: "0.95",
  letterSpacing: "-0.06em",
  margin: "0 0 28px",
};

const sectionStyle = {
  maxWidth: "1180px",
  margin: "0 auto",
  padding: "72px 24px",
};

const sectionTitleStyle = {
  fontSize: "clamp(34px, 5vw, 64px)",
  lineHeight: "1",
  letterSpacing: "-0.05em",
  margin: "0 0 22px",
};

const cardTitleStyle = {
  fontSize: "clamp(30px, 5vw, 56px)",
  lineHeight: "1",
  letterSpacing: "-0.04em",
  margin: "0 0 28px",
};

const bodyTextStyle = {
  maxWidth: "720px",
  color: "rgba(247,241,229,0.76)",
  fontSize: "18px",
  lineHeight: "1.7",
  marginBottom: "32px",
};

const mutedTextStyle = {
  color: "rgba(247,241,229,0.7)",
  fontSize: "16px",
  lineHeight: "1.7",
};

const smallTextStyle = {
  color: "rgba(247,241,229,0.62)",
  fontSize: "14px",
  lineHeight: "1.6",
};

const primaryButtonStyle = {
  display: "inline-block",
  color: "#080808",
  background: "#f7f1e5",
  textDecoration: "none",
  padding: "13px 20px",
  borderRadius: "999px",
  fontWeight: 700,
  marginTop: "14px",
};

const secondaryButtonStyle = {
  display: "inline-block",
  color: "#f7f1e5",
  border: "1px solid rgba(247,241,229,0.28)",
  textDecoration: "none",
  padding: "13px 20px",
  borderRadius: "999px",
  fontWeight: 700,
};

/** @type {import('react').CSSProperties} */
const heroCardStyle = {
  borderRadius: "36px",
  minHeight: "430px",
  border: "1px solid rgba(247,241,229,0.14)",
  background:
    "linear-gradient(145deg, rgba(247,241,229,0.08), rgba(212,175,55,0.06)), #111",
  boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
  padding: "32px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "24px",
  marginTop: "34px",
};

const artCardStyle = {
  border: "1px solid rgba(247,241,229,0.12)",
  borderRadius: "28px",
  padding: "22px",
  background: "rgba(255,255,255,0.045)",
};

const artistCardStyle = {
  border: "1px solid rgba(247,241,229,0.12)",
  borderRadius: "28px",
  padding: "28px",
  background: "rgba(255,255,255,0.045)",
};

const itemTitleStyle = {
  fontSize: "24px",
  margin: "0 0 8px",
};

const chalkBoxStyle = {
  marginTop: "18px",
  padding: "16px",
  borderRadius: "18px",
  background: "rgba(212,175,55,0.08)",
  border: "1px solid rgba(212,175,55,0.18)",
};

const wideCardStyle = {
  border: "1px solid rgba(247,241,229,0.12)",
  borderRadius: "32px",
  padding: "40px",
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.07), rgba(212,175,55,0.04))",
  boxShadow: "0 30px 80px rgba(0,0,0,0.32)",
};
