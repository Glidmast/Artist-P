import { Helmet } from 'react-helmet-async'

export default function StudioS() {
  return (
    <>
      <Helmet>
        <title>Studio S | Artist P</title>
        <meta
          name="description"
          content="Enter Studio S, the founder's studio space within Artist P."
        />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '760px' }}>
          <p className="eyebrow">Studio S</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            The founder’s studio
          </h1>
          <p className="page-copy">
            A dedicated space for the personal practice behind the platform. Here,
            reflection, material, and vision gather before they become exhibition.
          </p>

          <div className="simple-card">
            <p className="page-copy">
              Studio S can hold your artist bio, manifesto, selected works,
              process notes, and collector-facing writing.
            </p>
            <p className="page-copy">
              This is where your own practice breathes inside Artist P without
              dissolving into the larger platform.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}