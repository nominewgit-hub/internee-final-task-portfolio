import { useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Bot,
  ChevronDown,
  CloudSun,
  Code2,
  Cpu,
  FileUp,
  FileUser,
  Gamepad2,
  MessageCircle,
  RefreshCw,
  ScanEye,
} from 'lucide-react'
import useFetchJson from '../hooks/useFetchJson'
import { GitHubIcon } from './BrandIcons'

// Project data lives in public/data/projects.json and is loaded at runtime
const PROJECTS_URL = `${import.meta.env.BASE_URL}data/projects.json`

// Cards shown before "Show all" (two full rows on desktop)
const INITIAL_COUNT = 6

const ICONS = {
  scan: ScanEye,
  cpu: Cpu,
  bot: Bot,
  weather: CloudSun,
  cv: FileUser,
  upload: FileUp,
  chat: MessageCircle,
  code: Code2,
  game: Gamepad2,
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'ai', label: 'AI & vision' },
  { id: 'embedded', label: 'Embedded' },
  { id: 'cpp', label: 'C++' },
]

function ProjectCard({ project }) {
  const Icon = ICONS[project.icon] ?? Code2

  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-line bg-ink-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/60 hover:shadow-[0_22px_45px_-24px_rgba(61,90,255,0.55)]">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cobalt/15 text-cobalt-light transition-colors duration-300 group-hover:bg-cobalt group-hover:text-paper">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        {project.status && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/15 px-2.5 py-1 text-xs font-medium text-sage">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" aria-hidden="true" />
            {project.status}
          </span>
        )}
        {project.badge && (
          <span className="rounded-full border border-cobalt/40 bg-cobalt/10 px-2.5 py-1 text-xs font-medium text-cobalt-light">
            {project.badge}
          </span>
        )}
      </div>

      <p className="mt-5 text-xs font-medium text-sage">{project.category}</p>
      <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-paper">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/65">{project.description}</p>

      {project.topics?.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.topics.map((topic) => (
            <li key={topic} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-paper/70">
              {topic}
            </li>
          ))}
        </ul>
      )}

      {(project.live || project.repo) && (
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-cobalt-light transition-colors hover:text-paper"
            >
              Live demo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">of {project.title} (opens in a new tab)</span>
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-paper/70 transition-colors hover:text-paper"
            >
              <GitHubIcon className="h-4 w-4" />
              Code
              <span className="sr-only">for {project.title} on GitHub (opens in a new tab)</span>
            </a>
          )}
        </div>
      )}
    </article>
  )
}

function SkeletonGrid() {
  return (
    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <li key={index} className="rounded-xl border border-line bg-ink-soft p-6">
          <div className="skeleton h-11 w-11 rounded-xl" />
          <div className="skeleton mt-5 h-3 w-24 rounded" />
          <div className="skeleton mt-3 h-5 w-3/4 rounded" />
          <div className="skeleton mt-4 h-3 w-full rounded" />
          <div className="skeleton mt-2 h-3 w-5/6 rounded" />
          <div className="mt-5 flex gap-2">
            <div className="skeleton h-6 w-16 rounded-full" />
            <div className="skeleton h-6 w-20 rounded-full" />
          </div>
        </li>
      ))}
    </ul>
  )
}

function ErrorPanel({ onRetry }) {
  return (
    <div className="mt-8 flex flex-col items-center rounded-xl border border-red-400/40 bg-ink-soft p-10 text-center">
      <AlertCircle className="h-8 w-8 text-red-400" aria-hidden="true" />
      <p className="mt-3 font-display text-lg font-semibold text-paper">The projects couldn’t be loaded.</p>
      <p className="mt-1 text-sm text-paper/65">Check your connection and try again.</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-200 hover:bg-cobalt-dim"
      >
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Try again
      </button>
    </div>
  )
}

function DataGrid() {
  const { data, status, retry } = useFetchJson(PROJECTS_URL)
  const [filter, setFilter] = useState('all')
  const [showAll, setShowAll] = useState(false)

  const projects = useMemo(() => data ?? [], [data])
  const counts = useMemo(() => {
    const result = { all: projects.length }
    for (const project of projects) result[project.group] = (result[project.group] ?? 0) + 1
    return result
  }, [projects])
  const visible = filter === 'all' ? projects : projects.filter((project) => project.group === filter)

  const shown = showAll ? visible : visible.slice(0, INITIAL_COUNT)
  const hiddenCount = visible.length - shown.length

  const selectFilter = (id) => {
    setFilter(id)
    setShowAll(false)
  }

  const statusMessage =
    status === 'loading'
      ? 'Loading projects…'
      : status === 'success'
        ? `Showing ${shown.length} of ${visible.length} projects`
        : ''

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {FILTERS.map((option) => {
          const isActive = filter === option.id
          return (
            <button
              key={option.id}
              type="button"
              data-filter={option.id}
              aria-pressed={isActive}
              disabled={status !== 'success'}
              onClick={() => selectFilter(option.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                isActive
                  ? 'border-cobalt bg-cobalt text-paper shadow-[0_8px_24px_-12px_rgba(61,90,255,0.9)]'
                  : 'border-line text-paper/75 hover:border-paper/40 hover:text-paper'
              }`}
            >
              {option.label}
              {status === 'success' && (
                <span className={`text-xs tabular-nums ${isActive ? 'text-paper/80' : 'text-paper/60'}`}>
                  {counts[option.id] ?? 0}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <p role="status" className="sr-only">
        {statusMessage}
      </p>

      {status === 'loading' && <SkeletonGrid />}
      {status === 'error' && <ErrorPanel onRetry={retry} />}
      {status === 'success' && (
        <>
          <ul id="project-list" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((project, index) => (
              <li
                key={`${filter}-${project.id}`}
                className="card-enter"
                // Stagger each batch from zero, so cards added by "Show all" don't wait behind the first six
                style={{ animationDelay: `${(index % INITIAL_COUNT) * 60}ms` }}
              >
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>

          {visible.length > INITIAL_COUNT && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                aria-expanded={showAll}
                aria-controls="project-list"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-200 hover:border-cobalt hover:text-cobalt-light"
              >
                {showAll ? 'Show fewer projects' : `Show all ${visible.length} projects (${hiddenCount} more)`}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default DataGrid
