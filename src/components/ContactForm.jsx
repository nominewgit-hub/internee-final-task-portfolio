import { useEffect, useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, ChevronDown, GraduationCap, Mail, Send, User } from 'lucide-react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_MESSAGE_LENGTH = 20

// Where a visitor can send a message. Both addresses are already shown on the page.
const RECIPIENTS = [
  { id: 'university', label: 'University email (official)', address: 'FA23-BCE-094@cuiatd.edu.pk' },
  { id: 'personal', label: 'Personal email', address: 'nomanmarwat1028@gmail.com' },
]

const INITIAL_VALUES = { name: '', email: '', recipient: '', message: '' }
const INITIAL_ERRORS = { name: '', email: '', recipient: '', message: '' }
const FIELDS = ['name', 'email', 'recipient', 'message']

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

  if (field === 'recipient') {
    if (!value) return 'Choose where to send your message.'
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

function buildMailto({ name, email, message, recipient }) {
  const address = RECIPIENTS.find((item) => item.id === recipient)?.address ?? ''
  const subject = `Portfolio message from ${name.trim()}`
  const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const fieldClass = (hasError) =>
  `mt-2 w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-paper placeholder:text-paper/50 transition-colors duration-200 ${
    hasError ? 'border-red-500' : 'border-line focus:border-brand'
  }`

function ErrorText({ id, children }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  )
}

function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [touched, setTouched] = useState({ name: false, email: false, recipient: false, message: false })
  // The validated message, kept so the confirmation can hand it to the visitor's email app
  const [sentMessage, setSentMessage] = useState(null)
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const recipientRef = useRef(null)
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

    const nextErrors = Object.fromEntries(FIELDS.map((field) => [field, validateField(field, values[field])]))
    setErrors(nextErrors)
    setTouched({ name: true, email: true, recipient: true, message: true })

    // Send focus to the first field that needs fixing
    const firstInvalid = FIELDS.find((field) => nextErrors[field])
    if (firstInvalid) {
      const fieldRefs = { name: nameRef, email: emailRef, recipient: recipientRef, message: messageRef }
      fieldRefs[firstInvalid].current?.focus()
      return
    }

    // This site has no server: the validated message is handed to the visitor's email app instead
    setSentMessage(values)
    setValues(INITIAL_VALUES)
    setTouched({ name: false, email: false, recipient: false, message: false })
    setErrors(INITIAL_ERRORS)
  }

  const handleSendAnother = () => setSentMessage(null)

  if (isSubmitted) {
    const chosen = RECIPIENTS.find((item) => item.id === sentMessage.recipient)
    return (
      <div role="status" className="card-enter flex flex-col items-center rounded-2xl border border-accent/40 bg-white p-8 text-center shadow-sm sm:p-10">
        <CheckCircle2 className="h-10 w-10 text-accent" aria-hidden="true" />
        <h3 ref={successHeadingRef} tabIndex={-1} className="mt-4 font-display text-xl font-semibold text-paper">
          Message ready to send
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper/70">
          Thanks, {sentMessage.name.trim()}. Your message is ready for{' '}
          <strong className="font-semibold text-paper">{chosen.address}</strong>. The button below opens it in your email app.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={buildMailto(sentMessage)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-dim"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in email app
          </a>
          <button
            type="button"
            onClick={handleSendAnother}
            className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-200 hover:border-brand hover:text-brand-light"
          >
            Write another message
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-white p-6 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.25)] sm:p-8"
    >
      <div className="grid gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-paper/90">
            Name
          </label>
          <input
            ref={nameRef}
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={fieldClass(errors.name)}
            placeholder="Your name"
          />
          {errors.name && <ErrorText id="name-error">{errors.name}</ErrorText>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-paper/90">
            Your email
          </label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass(errors.email)}
            placeholder="you@example.com"
          />
          {errors.email && <ErrorText id="email-error">{errors.email}</ErrorText>}
        </div>

        <div>
          <label htmlFor="recipient" className="block text-sm font-medium text-paper/90">
            Send to
          </label>
          <div className="relative">
            <select
              ref={recipientRef}
              id="recipient"
              name="recipient"
              value={values.recipient}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.recipient)}
              aria-describedby={errors.recipient ? 'recipient-error' : undefined}
              className={`${fieldClass(errors.recipient)} appearance-none pr-10 ${values.recipient ? '' : 'text-paper/50'}`}
            >
              <option value="" disabled>
                Choose an email address
              </option>
              {RECIPIENTS.map((item) => (
                <option key={item.id} value={item.id} className="text-paper">
                  {item.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-paper/60" aria-hidden="true" />
          </div>
          {/* Show the address under the chosen option so the visitor can see where it goes */}
          {values.recipient && !errors.recipient && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-paper/60">
              {values.recipient === 'university' ? (
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <User className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {RECIPIENTS.find((item) => item.id === values.recipient).address}
            </p>
          )}
          {errors.recipient && <ErrorText id="recipient-error">{errors.recipient}</ErrorText>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-paper/90">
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
            className={`${fieldClass(errors.message)} resize-none`}
            placeholder="Write your message here..."
          />
          <div className="mt-1.5 flex items-start justify-between gap-3">
            {errors.message ? <ErrorText id="message-error">{errors.message}</ErrorText> : <span />}
            {/* Live length counter so the minimum is visible before submitting */}
            <span
              className={`shrink-0 text-xs tabular-nums ${
                values.message.trim().length >= MIN_MESSAGE_LENGTH ? 'text-accent' : 'text-paper/60'
              }`}
              aria-hidden="true"
            >
              {values.message.trim().length} / {MIN_MESSAGE_LENGTH}+
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-dim hover:shadow-[0_12px_30px_-12px_rgba(37,99,235,0.8)] active:scale-[0.98]"
        >
          Send message
          <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}

export default ContactForm
