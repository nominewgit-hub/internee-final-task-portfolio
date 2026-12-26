// Shared eyebrow + title + description block, so every section opens the same way.
function SectionHeading({ eyebrow, title, description, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="inline-flex items-center gap-2 text-sm font-medium text-accent">
        <span className="h-px w-6 bg-accent/60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-3 text-balance font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-paper/65">{description}</p>}
    </div>
  )
}

export default SectionHeading
