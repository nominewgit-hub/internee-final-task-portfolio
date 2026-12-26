import { useEffect, useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_MESSAGE_LENGTH = 20

const INITIAL_VALUES = { name: '', email: '', message: '' }
const INITIAL_ERRORS = { name: '', email: '', message: '' }

function validateField(field, value) {
  const trimmed = value.trim()

  if (field === 'name') {
    if (!trimmed) return 'Enter your name.'
    if (trimmed.length < 2) return 'Name must be at least 2 characters.'
    return ''
  }

  if (field === 'email') {
    if (!trimmed) return 'Enter your email address.'
    if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address.'
    return ''
  }

  if (field === 'message') {
    if (!trimmed) return 'Write a short message.'
    if (trimmed.length < MIN_MESSAGE_LENGTH) {
      return `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`
    }
    return ''
  }

  return ''
}

function buildMailto(recipient, { name, email, message }) {
  const subject = `Portfolio message from ${name.trim()}`
  const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function ContactForm({ recipient }) {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [touched, setTouched] = useState({ name: false, email: false, message: false })
  // The validated message, kept so the confirmation can hand it to the visitor's email app
  const [sentMessage, setSentMessage] = useState(null)
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)
  const successHeadingRef = useRef(null)
  const isSubmitted = sentMessage !== null

  // Move focus to the confirmation so keyboard and screen-reader users know the form went through
  useEffect(() => {
    if (isSubmitted) successHeadingRef.current?.focus()
  }, [isSubmitted])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    // Re-validate live once a field has been touched, so errors clear as soon as they're fixed
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    }
    setErrors(nextErrors)
    setTouched({ name: true, email: true, message: true })

    // Send focus to the first field that needs fixing
    const fieldRefs = { name: nameRef, email: emailRef, message: messageRef }
    const firstInvalid = ['name', 'email', 'message'].find((field) => nextErrors[field])
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus()
      return
    }

    // This site has no server: the validated message is handed to the visitor's email app instead
    setSentMessage(values)
    setValues(INITIAL_VALUES)
    setTouched({ name: false, email: false, message: false })
    setErrors(INITIAL_ERRORS)
  }

  const handleSendAnother = () => setSentMessage(null)

  if (isSubmitted) {
    return (
      <div role="status" className="card-enter flex flex-col items-center rounded-2xl border border-sage/40 bg-ink-soft p-8 text-center sm:p-10">
        <CheckCircle2 className="h-10 w-10 text-sage" aria-hidden="true" />
        <h3 ref={successHeadingRef} tabIndex={-1} className="mt-4 font-display text-xl font-semibold text-paper">
          Message ready to send
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper/65">
          Thanks, {sentMessage.name.trim()}. Your message passed validation. This site has no server,
          so the last step opens it in your email app, ready to send.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={buildMailto(recipient, sentMessage)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-200 hover:bg-cobalt-dim"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in email app
          </a>
          <button
            type="button"
            onClick={handleSendAnother}
            className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-200 hover:border-cobalt hover:text-cobalt-light"
          >
            Write another message
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-ink-soft p-6 sm:p-8">
      <div className="grid gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-paper/85">
            Name
          </label>
          <input
            ref={nameRef}
            id="name"
            name="name"
            autoComplete="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={`mt-2 w-full rounded-lg border bg-ink px-4 py-2.5 text-sm text-paper placeholder:text-paper/50 transition-colors duration-200 ${
              errors.name ? 'border-red-400' : 'border-line focus:border-cobalt'
            }`}
            placeholder="Your name"
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-paper/85">
            Email
          </label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            autoComplete="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`mt-2 w-full rounded-lg border bg-ink px-4 py-2.5 text-sm text-paper placeholder:text-paper/50 transition-colors duration-200 ${
              errors.email ? 'border-red-400' : 'border-line focus:border-cobalt'
            }`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-paper/85">
            Message
          </label>
          <textarea
            ref={messageRef}
            id="message"
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`mt-2 w-full resize-none rounded-lg border bg-ink px-4 py-2.5 text-sm text-paper placeholder:text-paper/50 transition-colors duration-200 ${
              errors.message ? 'border-red-400' : 'border-line focus:border-cobalt'
            }`}
            placeholder="Write your message here..."
          />
          <div className="mt-1.5 flex items-start justify-between gap-3">
            {errors.message ? (
              <p id="message-error" className="flex items-center gap-1.5 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.message}
              </p>
            ) : (
              <span />
            )}
            {/* Live length counter so the 20-character minimum is visible before submitting */}
            <span
              className={`shrink-0 text-xs tabular-nums ${
                values.message.trim().length >= MIN_MESSAGE_LENGTH ? 'text-sage' : 'text-paper/60'
              }`}
              aria-hidden="true"
            >
              {values.message.trim().length} / {MIN_MESSAGE_LENGTH}+
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-6 py-3 text-sm font-semibold text-paper transition-all duration-200 hover:bg-cobalt-dim hover:shadow-[0_12px_30px_-12px_rgba(61,90,255,0.9)] active:scale-[0.98]"
        >
          Send message
          <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}

export default ContactForm
