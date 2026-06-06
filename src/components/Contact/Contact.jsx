import { useState, useEffect } from 'react'
import './Contact.css'

// Centralized endpoint configuration
const ENDPOINT_URL = 'https://whitebricks.com/tsacademy.php'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState(null)
  const [submitError, setSubmitError] = useState(null)
  const [isDelivered, setIsDelivered] = useState(false)

  // Listen to the URL hash to toggle between the form and confirmation view
  useEffect(() => {
    const handleHashChange = () => {
      setIsDelivered(window.location.hash === '#delivered')
    }

    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setSubmitMessage(null)
    setSubmitError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setIsSubmitting(true)
    setSubmitMessage(null)
    setSubmitError(null)

    try {
      const response = await fetch(ENDPOINT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData).toString(),
      })

      if (response.ok) {
        // Set the success message before switching views
        setSubmitMessage(`✓ Your message has been sent successfully.`)
        
        // Reset form inputs
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
        })
        
        // Trigger the hash change to display the confirmation view
        window.location.hash = '#delivered'
      } else {
        const text = await response.text().catch(() => '')
        const errText = text || response.statusText || 'Unknown error'
        const msg = `Failed to submit to ${ENDPOINT_URL}: ${response.status} ${errText}`
        console.error(msg)
        setSubmitError(msg)
      }
    } catch (error) {
      const msg = `Network error submitting to ${ENDPOINT_URL}: ${error?.message || error}`
      console.error(msg)
      setSubmitError(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBackToForm = () => {
    window.location.hash = ''
    setSubmitMessage(null)
    setSubmitError(null)
  }

  // --- SCREEN 1: SUCCESS / DELIVERED VIEW ---
  if (isDelivered) {
    return (
      <div className="contact" id="contact">
        <section className="main-section">
          <div className="header-section">
            <h3>Form Delivered</h3>
            <p>
              Thank you for reaching out! We will respond as soon as possible.
            </p>
          </div>

          {/* FIXED: The success banner is now displayed directly here on the success screen */}
          {submitMessage && (
            <div className="message success-message" aria-live="polite">
              {submitMessage}
            </div>
          )}

          <button className="submit-button" type="button" onClick={handleBackToForm}>
            Back to form
          </button>
        </section>
      </div>
    )
  }

  // --- SCREEN 2: INTAKE FORM VIEW ---
  return (
    <div className="contact" id="contact">
      <section className="main-section">
        <div className="header-section">
          <h3>Have Questions About Planetary Science?</h3>
          <p>
            Interested in learning more about space, astronomy, or how planetary
            data is collected and analyzed? Reach out and we'll get back to you
          </p>
        </div>

        {submitError && (
          <div className="message error-message" aria-live="assertive">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label htmlFor="name">
              Full Name<span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              minLength="2"
              maxLength="50"
              placeholder="Full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email<span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              maxLength="50"
              placeholder="example@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">
              Phone number<span className="required">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              maxLength="15"
              pattern="[0-9xX+\-\s()]*"
              placeholder="Enter a valid phone number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">
              Message<span className="required">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              minLength="10"
              maxLength="100"
              placeholder="Enter your message"
              required
            />
            <span className="char-count">
              {formData.message.length}/100 characters
            </span>
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </section>
    </div>
  )
}

export default Contact
