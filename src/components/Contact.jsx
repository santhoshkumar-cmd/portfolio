import { useState } from 'react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { portfolioConfig } from '../config/portfolioConfig'
import { getWhatsAppUrl, personalInfo } from '../data/portfolioData'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './SocialIcons'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateContactForm(values) {
  const errors = {}
  const name = values.fullName.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) {
    errors.fullName = 'Full Name is required.'
  } else if (name.length < 2) {
    errors.fullName = 'Please enter at least 2 characters for your name.'
  }

  if (!email) {
    errors.email = 'Email Address is required.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!subject) {
    errors.subject = 'Subject is required.'
  } else if (subject.length < 3) {
    errors.subject = 'Please enter a subject of at least 3 characters.'
  }

  if (!message) {
    errors.message = 'Message is required.'
  } else if (message.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.'
  }

  return errors
}

function buildMailtoHref(values) {
  const subject = encodeURIComponent(values.subject.trim())
  const body = encodeURIComponent(
    `From: ${values.fullName.trim()} (${values.email.trim()})\n\n${values.message.trim()}`
  )
  return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
}

export default function Contact({ isSwitching }) {
  const { ref, isVisible } = useRevealOnScroll()
  const [formValues, setFormValues] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [copiedTarget, setCopiedTarget] = useState('')
  const [draftSnapshot, setDraftSnapshot] = useState(null)

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleCopyText = async (text, targetKey) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedTarget(targetKey)
      window.setTimeout(() => setCopiedTarget(''), 2200)
    } catch {
      // Clipboard access may be restricted in non-HTTPS contexts
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitStatus(null)

    const validationErrors = validateContactForm(formValues)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmitStatus({
        type: 'error',
        title: 'Please check the form fields',
        text: 'Fix the highlighted validation errors before sending your message.',
      })
      return
    }

    const endpoint = portfolioConfig.contactForm.endpoint
    const cleanPayload = {
      name: formValues.fullName.trim(),
      email: formValues.email.trim(),
      subject: formValues.subject.trim(),
      message: formValues.message.trim(),
    }

    if (!endpoint) {
      setDraftSnapshot(formValues)
      setSubmitStatus({
        type: 'info',
        title: 'No form backend endpoint configured',
        text: 'Your message passed validation, but automatic email delivery requires setting VITE_CONTACT_FORM_ENDPOINT. You can send your message directly via your email app below.',
        showFallbackActions: true,
      })
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(cleanPayload),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setFormValues(INITIAL_FORM)
      setDraftSnapshot(null)
      setErrors({})
      setSubmitStatus({
        type: 'success',
        title: 'Message sent successfully',
        text: `Thank you, ${cleanPayload.name}. Your message has been delivered to ${personalInfo.fullName}.`,
      })
    } catch {
      setDraftSnapshot(formValues)
      setSubmitStatus({
        type: 'error',
        title: 'Unable to send message automatically',
        text: 'The form delivery endpoint could not be reached. Please try again or send your message directly using your email client.',
        showFallbackActions: true,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}${isSwitching ? ' is-module-entering' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <header className="section-header" data-scroll-reveal>
          <span className="section-eyebrow">Contact</span>
          <h2 id="contact-heading" className="section-title">
            Get in Touch
          </h2>
          <p className="section-subtitle">
            Interested in discussing software development, n8n workflow automation, or academic collaboration? Reach out
            directly or send a message below.
          </p>
        </header>

        <div className="contact-grid">
          <div className="surface-card contact-info-card" data-scroll-reveal style={{ '--reveal-delay': '60ms' }}>
            <h3 className="card-heading-sm">
              <Mail size={18} aria-hidden="true" />
              <span>Direct Contact</span>
            </h3>

            <div className="contact-item">
              <a href={`mailto:${personalInfo.email}`} className="contact-item-main">
                <span className="contact-item-icon">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <span className="contact-item-text">
                  <span className="contact-item-label">Email</span>
                  <span className="contact-item-value">{personalInfo.email}</span>
                </span>
              </a>
              <button
                type="button"
                className="icon-btn"
                aria-label="Copy email address"
                title="Copy email address"
                onClick={() => handleCopyText(personalInfo.email, 'email')}
              >
                {copiedTarget === 'email' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              </button>
            </div>

            <div className="contact-whatsapp-card">
              <div className="contact-whatsapp-header">
                <span className="contact-item-icon contact-item-icon--accent">
                  <WhatsAppIcon size={20} />
                </span>
                <div>
                  <h4 className="contact-whatsapp-title">WhatsApp Me</h4>
                  <p className="contact-whatsapp-desc">
                    Feel free to connect with me directly on WhatsApp.
                  </p>
                </div>
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-whatsapp"
              >
                <WhatsAppIcon size={18} />
                <span>Chat with me on WhatsApp</span>
              </a>
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-item-main">
                <span className="contact-item-icon">
                  <GitHubIcon size={18} />
                </span>
                <span className="contact-item-text">
                  <span className="contact-item-label">GitHub</span>
                  <span className="contact-item-value">github.com/santhoshkumar-cmd</span>
                </span>
              </span>
              <ExternalLink size={16} color="#A3A3A3" aria-hidden="true" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-item-main">
                <span className="contact-item-icon">
                  <LinkedInIcon size={18} />
                </span>
                <span className="contact-item-text">
                  <span className="contact-item-label">LinkedIn</span>
                  <span className="contact-item-value">linkedin.com/in/santhoshkumarss</span>
                </span>
              </span>
              <ExternalLink size={16} color="#A3A3A3" aria-hidden="true" />
            </a>

            <div className="contact-item">
              <div className="contact-item-main">
                <span className="contact-item-icon">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div className="contact-item-text">
                  <span className="contact-item-label">Location</span>
                  <span className="contact-item-value">{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="surface-card contact-form-card" data-scroll-reveal style={{ '--reveal-delay': '120ms' }}>
            <h3 className="card-heading-sm">
              <Send size={18} aria-hidden="true" />
              <span>Send a Message</span>
            </h3>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="fullName" className="form-label">
                    Name<span className="form-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    className={`form-input${errors.fullName ? ' is-invalid' : ''}`}
                    value={formValues.fullName}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    required
                  />
                  {errors.fullName && (
                    <span id="fullName-error" className="field-error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="email" className="form-label">
                    Email<span className="form-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={`form-input${errors.email ? ' is-invalid' : ''}`}
                    value={formValues.email}
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    required
                  />
                  {errors.email && (
                    <span id="email-error" className="field-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="subject" className="form-label">
                  Subject<span className="form-required" aria-hidden="true">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  className={`form-input${errors.subject ? ' is-invalid' : ''}`}
                  value={formValues.subject}
                  onChange={handleFieldChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  required
                />
                {errors.subject && (
                  <span id="subject-error" className="field-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="message" className="form-label">
                  Message<span className="form-required" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here..."
                  className={`form-textarea${errors.message ? ' is-invalid' : ''}`}
                  value={formValues.message}
                  onChange={handleFieldChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  required
                />
                {errors.message && (
                  <span id="message-error" className="field-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {submitStatus && (
                <div
                  className={`form-status-banner form-status-banner--${submitStatus.type}`}
                  role="status"
                  aria-live="polite"
                >
                  <div className="form-status-title">
                    {submitStatus.type === 'success' && <CheckCircle2 size={18} aria-hidden="true" />}
                    {submitStatus.type === 'error' && <AlertCircle size={18} aria-hidden="true" />}
                    {submitStatus.type === 'info' && <Info size={18} aria-hidden="true" />}
                    <span>{submitStatus.title}</span>
                  </div>
                  <p style={{ color: 'inherit', fontSize: '0.88rem' }}>{submitStatus.text}</p>

                  {submitStatus.showFallbackActions && draftSnapshot && (
                    <div className="form-fallback-actions">
                      <a href={buildMailtoHref(draftSnapshot)} className="btn btn-primary btn-sm">
                        <Mail size={14} aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                          handleCopyText(
                            `To: ${personalInfo.email}\nSubject: ${draftSnapshot.subject}\nFrom: ${draftSnapshot.fullName} <${draftSnapshot.email}>\n\n${draftSnapshot.message}`,
                            'draft'
                          )
                        }
                      >
                        {copiedTarget === 'draft' ? (
                          <Check size={14} aria-hidden="true" />
                        ) : (
                          <Copy size={14} aria-hidden="true" />
                        )}
                        <span>{copiedTarget === 'draft' ? 'Copied' : 'Copy Message'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  <Send size={16} aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending...' : 'Send'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
