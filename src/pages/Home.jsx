import { Helmet } from 'react-helmet-async'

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
      medium: 'Acrylic + pastel on BFK paper',
      size: 'Available upon request',
      note: 'A dynamic study of myth, movement, and cultural memory.',
    },
    {
      title: 'Untitled Study I',
      artist: 'Studio Coulibaly',
      medium: 'Mixed media',
      size: 'Available upon request',
      note: 'A developing work exploring rhythm, ancestry, and visual structure.',
    },
  ];

  const artists = [
    {
      name: 'Pascal Coulibaly',
      role: 'Founder / Artist',
      bio: 'A West African-born artist working through painting, mixed media, performance, and cultural memory. His practice explores presence, transformation, identity, and the spiritual force carried by visual language.',
    },
    {
      name: 'Studio Coulibaly',
      role: 'Founder’s Studio',
      bio: 'The personal studio branch of Artist P, presenting works, studies, and evolving projects rooted in reflection, heritage, and refined visual storytelling.',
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
        <title>Artist P | Where culture meets curation</title>
        <meta
          name="description"
          content="Artist P presents contemporary art, studio practice, and curated collector experiences with clarity and intention."
        />
        <script type="application/ld+json">
          {`{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Artist P",
            "url": "https://example.com",
            "description": "A refined preview site for contemporary art practice, collector inquiry, and creative partnership exploration."
          }`}
        </script>
      </Helmet>

      <nav
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '28px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '18px',
        }}
      >
        <strong style={{ letterSpacing: '0.12em' }}>ARTIST P</strong>

        <div
          style={{
            display: 'flex',
            gap: '18px',
            flexWrap: 'wrap',
            fontSize: '14px',
          }}
        >
          <a href="#gallery" style={linkStyle}>Gallery</a>
          <a href="#artists" style={linkStyle}>Artists</a>
          <a href="#collectors" style={linkStyle}>Collectors</a>
          <a href="#contact" style={linkStyle}>Contact</a>
        </div>
      </nav>

      <section style={heroStyle}>
        <div>
          <p style={eyebrowStyle}>Artist P</p>
          <h1 style={heroTitleStyle}>Where culture meets curation.</h1>
          <p style={bodyTextStyle}>
            A refined art platform and production brand for culturally rooted
            works, collector experiences, hospitality partnerships, and future
            commerce.
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a href="#gallery" style={primaryButtonStyle}>View Works</a>
            <a href="#contact" style={secondaryButtonStyle}>Inquire</a>
          </div>
        </div>

        <div style={heroCardStyle}>
          <p style={eyebrowStyle}>Launch Preview</p>
          <h2 style={cardTitleStyle}>Built for elegant discovery.</h2>
          <p style={mutedTextStyle}>
            Artist P is being shaped as a premium front door for artists,
            collectors, cultural partners, and hospitality spaces.
          </p>
        </div>
      </section>

      <section id="gallery" style={sectionStyle}>
        <p style={eyebrowStyle}>Gallery</p>
        <h2 style={sectionTitleStyle}>Featured Works</h2>
        <p style={bodyTextStyle}>
          A focused preview of works available for collector inquiry.
        </p>

        <div style={gridStyle}>
          {artworks.map((work) => (
            <article key={work.title} style={artCardStyle}>
              <div style={imagePlaceholderStyle}>
                <span>Artwork Image</span>
              </div>

              <h3 style={itemTitleStyle}>{work.title}</h3>
              <p style={mutedTextStyle}>{work.artist}</p>
              <p style={smallTextStyle}>{work.medium}</p>
              <p style={smallTextStyle}>{work.size}</p>

              <div style={chalkBoxStyle}>
                <strong>Smart Chalk</strong>
                <p style={smallTextStyle}>{work.note}</p>
              </div>

              <a
                href={`mailto:coulibalypascal505@gmail.com?subject=Artwork Inquiry: ${work.title}`}
                style={primaryButtonStyle}
              >
                Inquire
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="artists" style={sectionStyle}>
        <p style={eyebrowStyle}>Artists</p>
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
          <h2 style={sectionTitleStyle}>Collect with context, not confusion.</h2>
          <p style={bodyTextStyle}>
            Artist P is designed to make collecting feel considered, personal,
            and culturally meaningful. Every featured work should carry clarity:
            artist, medium, story, availability, and inquiry path.
          </p>
        </div>
      </section>

      <section id="contact" style={sectionStyle}>
        <div style={wideCardStyle}>
          <p style={eyebrowStyle}>Contact</p>
          <h2 style={sectionTitleStyle}>Start the conversation.</h2>
          <p style={bodyTextStyle}>
            For artwork inquiries, artist consideration, hospitality
            partnerships, or collector previews, contact Artist P directly.
          </p>

          <a
            href="mailto:coulibalypascal505@gmail.com?subject=Artist P Inquiry"
            style={primaryButtonStyle}
          >
            Email Artist P
          </a>
        </div>
      </section>
    </main>
  );
}

const linkStyle = {
  color: "rgba(247,241,229,0.78)",
  textDecoration: "none",
};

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

const imagePlaceholderStyle = {
  height: "280px",
  borderRadius: "22px",
  background:
    "linear-gradient(135deg, rgba(212,175,55,0.18), rgba(247,241,229,0.08))",
  border: "1px solid rgba(247,241,229,0.12)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "rgba(247,241,229,0.5)",
  marginBottom: "20px",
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