import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams, Link } from 'react-router-dom'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const requestedType = searchParams.get('type')
  const selectedWork = searchParams.get('work')
  const initialInquiryType = requestedType === 'hospitality'
    ? 'Hospitality partnership'
    : requestedType === 'collaboration'
      ? 'Cultural collaboration'
      : 'Artwork inquiry'
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    inquiryType: initialInquiryType,
    message: selectedWork ? `I would like to inquire about ${selectedWork}.` : '',
    consent: false,
  })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  /** @type {import('react').CSSProperties} */
  const fieldStyle = {
    width: '100%',
    padding: '0.9rem 1rem',
    borderRadius: '0.35rem',
    border: '1px solid #444',
    background: '#111',
    color: '#f3efe7',
    resize: 'vertical',
    fontSize: '1rem',
    boxSizing: 'border-box',
  }

  const success = searchParams.get('success') === 'true'
  const failure = searchParams.get('error') === 'true'
  const responseError = failure
    ? 'We were unable to submit your message. Please try again.'
    : error
  const showStatus = success ? 'success' : failure ? 'error' : status

  /**
   * @param {import('react').ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>} event
   */
  function handleChange(event) {
    const { name, value, type } = event.target
    const checked = event.target instanceof HTMLInputElement ? event.target.checked : false
    setFormState((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  /** @param {string} email */
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  function handleSubmit(event) {
    if (!formState.name.trim()) {
      event.preventDefault()
      setError('Please provide your name.')
      setStatus('error')
      return
    }

    if (!validateEmail(formState.email)) {
      event.preventDefault()
      setError('Please enter a valid email address.')
      setStatus('error')
      return
    }

    if (!formState.message.trim()) {
      event.preventDefault()
      setError('Please include a message.')
      setStatus('error')
      return
    }

    if (!formState.consent) {
      event.preventDefault()
      setError('Please confirm that you agree to the privacy policy.')
      setStatus('error')
      return
    }

    setError('')
    setStatus('submitting')
  }

  return (
    <>
      <Helmet>
        <title>Contact | Artanumis</title>
        <meta
          name="description"
          content="Contact Artanumis for artwork inquiries, cultural collaborations, and hospitality partnerships."
        />
        <link rel="canonical" href="https://artanumis.com/contact" />
      </Helmet>

      <section className="page-section">
        <div className="page-wrap" style={{ maxWidth: '760px' }}>
          <p className="eyebrow">Contact</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', marginBottom: '1rem' }}>
            Begin a conversation
          </h1>
          <p className="page-copy">
            Tell us whether you are interested in an artwork, a hospitality
            partnership, or a cultural collaboration.
          </p>

          <div className="simple-card">
            <form
              name="contact"
              method="POST"
              action="/contact?success=true"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              style={{ display: 'grid', gap: '1rem' }}
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="hidden" name="source" value="contact page" />
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formState.name}
                onChange={handleChange}
                style={fieldStyle}
              />

              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formState.email}
                onChange={handleChange}
                style={fieldStyle}
              />

              <label htmlFor="inquiryType">Inquiry type</label>
              <select
                id="inquiryType"
                name="inquiryType"
                value={formState.inquiryType}
                onChange={handleChange}
                required
                style={fieldStyle}
              >
                <option value="Artwork inquiry">Artwork inquiry</option>
                <option value="Hospitality partnership">Hospitality partnership</option>
                <option value="Cultural collaboration">Cultural collaboration</option>
              </select>

              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                value={formState.message}
                onChange={handleChange}
                style={fieldStyle}
              />

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  checked={formState.consent}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="consent" style={{ margin: 0, color: '#c8bfae', fontSize: '0.95rem' }}>
                  I agree to the <Link to="/privacy-policy">privacy policy</Link>.
                </label>
              </div>

              <div style={{ display: 'none' }} aria-hidden="true">
                <label>
                  Don’t fill this out if you’re human: <input name="bot-field" />
                </label>
              </div>

              {status === 'submitting' && (
                <p role="status" style={{ color: '#d4af37' }}>
                  Sending your inquiry...
                </p>
              )}

              {showStatus === 'success' && (
                <p role="status" style={{ color: '#9fd3a4' }}>
                  Thank you. Your message was sent successfully.
                </p>
              )}

              {showStatus === 'error' && responseError && (
                <p role="alert" style={{ color: '#f28b82' }}>
                  {responseError}
                </p>
              )}

              <button type="submit" className="button button-primary">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
