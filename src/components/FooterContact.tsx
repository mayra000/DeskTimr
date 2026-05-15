import { type FormEvent, useState } from 'react'

const CONTACT_EMAIL = 'buenistudios@gmail.com'

export function FooterContact() {
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const body = message.trim()
    if (!body) return
    const subj = subject.trim() || 'DeskTimr contact'
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`
    window.location.href = href
  }

  return (
    <section className="footer-contact" aria-labelledby="footer-contact-heading">
      <h2 className="footer-contact__title" id="footer-contact-heading">
        Contact us
      </h2>
      <form className="footer-contact__form" onSubmit={handleSubmit}>
        <label className="footer-contact__field">
          <span className="footer-contact__label">Subject</span>
          <input
            className="footer-contact__input"
            type="text"
            name="subject"
            autoComplete="off"
            value={subject}
            onChange={(ev) => setSubject(ev.target.value)}
            maxLength={200}
            placeholder="Optional"
          />
        </label>
        <label className="footer-contact__field">
          <span className="footer-contact__label">Message</span>
          <textarea
            className="footer-contact__textarea"
            name="message"
            required
            rows={2}
            value={message}
            onChange={(ev) => setMessage(ev.target.value)}
            maxLength={4000}
            placeholder="Your message…"
          />
        </label>
        <div className="footer-contact__actions">
          <button type="submit" className="footer-contact__send">
            Send
          </button>
          <span className="footer-contact__hint">Opens your email app</span>
        </div>
      </form>
    </section>
  )
}
