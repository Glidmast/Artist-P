import { Helmet } from 'react-helmet-async'

export default function StudioS() {
  return (
    <>
      <Helmet>
        <title>Founder’s Studio | Artanumis</title>
        <meta
          name="description"
          content="Explore the founder’s studio and artistic practice within Artanumis."
        />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '760px' }}>
          <p className="eyebrow">Founder’s Studio</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            The founder’s studio
          </h1>
          <p className="page-copy">
            A dedicated space for the personal practice behind the platform. Here,
            reflection, material, and vision gather before they become exhibition.
          </p>

          <div className="simple-card">
            <p className="page-copy">
              The founder’s studio brings together selected works, artistic
              process, and collector-facing conversations.
            </p>
            <p className="page-copy">
              Pascal Coulibaly’s personal artistic practice remains distinct
              within the wider Artanumis platform.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
