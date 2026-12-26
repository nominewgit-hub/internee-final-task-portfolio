import { AlertCircle, ArrowUpRight, Award, Brain, Network, RefreshCw, Sparkles, Users } from 'lucide-react'
import useFetchJson from '../hooks/useFetchJson'

// Certificate data lives in public/data/certificates.json and is loaded at runtime
const CERTIFICATES_URL = `${import.meta.env.BASE_URL}data/certificates.json`

const ICONS = { network: Network, ai: Brain, people: Users, spark: Sparkles }

function Certificates() {
  const { data, status, retry } = useFetchJson(CERTIFICATES_URL)

  if (status === 'loading') {
    return (
      <>
        <p role="status" className="sr-only">Loading certificates…</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <li key={index} className="flex gap-4 rounded-xl border border-line bg-ink-soft p-5">
              <div className="skeleton h-10 w-10 shrink-0 rounded-lg" />
              <div className="flex-1">
                <div className="skeleton h-4 w-4/5 rounded" />
                <div className="skeleton mt-3 h-3 w-1/2 rounded" />
              </div>
            </li>
          ))}
        </ul>
      </>
    )
  }

  if (status === 'error') {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-red-500/40 bg-ink-soft p-8 text-center sm:flex-row sm:text-left">
        <AlertCircle className="h-6 w-6 shrink-0 text-red-600" aria-hidden="true" />
        <p className="flex-1 text-sm text-paper/75">The certificates couldn’t be loaded.</p>
        <button
          type="button"
          onClick={retry}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-paper transition-colors hover:border-brand hover:text-brand-light"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try again
        </button>
      </div>
    )
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((certificate, index) => {
        const Icon = ICONS[certificate.icon] ?? Award
        return (
          <li
            key={certificate.id}
            className="card-enter group flex gap-4 rounded-xl border border-line bg-ink-soft p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-base font-semibold leading-snug text-paper">{certificate.title}</h3>
              <p className="mt-1 text-sm text-paper/65">{certificate.issuer}</p>
              <div className="mt-3 flex items-center justify-between gap-3 text-xs">
                <span className="font-medium text-paper/60">{certificate.date}</span>
                {certificate.verify && (
                  <a
                    href={certificate.verify}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-brand-light transition-colors hover:text-paper"
                  >
                    Verify
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">{certificate.title} on Coursera (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default Certificates
