import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react'

const SLIDES = [
  {
    quote: 'This portfolio is built with React, Vite and Tailwind CSS, with separate components for navigation, project cards and the contact form.',
    name: 'Frontend project',
    role: 'React · Vite · Tailwind CSS',
  },
  {
    quote: 'The contact form validates its fields in the browser. It currently shows a demo confirmation and does not send messages to a server.',
    name: 'Contact form',
    role: 'Client-side validation',
  },
  {
    quote: 'My Final Year Project is titled Real-Time Vision-Based Trajectory Prediction of Moving Objects.',
    name: 'Academic work',
    role: 'Final Year Project',
  },
  {
    quote: 'The project uses a responsive navigation menu, keyboard-visible focus states and reduced-motion styling.',
    name: 'Interface details',
    role: 'Responsive and accessible UI',
  },
]

const AUTO_INTERVAL = 6000

function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const timerRef = useRef(null)

  const goTo = useCallback((index) => {
    setActiveIndex((index + SLIDES.length) % SLIDES.length)
  }, [])

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo])
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo])

  useEffect(() => {
    if (isPaused) return undefined
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length)
    }, AUTO_INTERVAL)
    return () => clearInterval(timerRef.current)
  }, [isPaused])

  const slide = SLIDES[activeIndex]

  return (
    <div
      className="relative rounded-2xl border border-line bg-ink-soft p-6 sm:p-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Portfolio project notes"
    >
      <Layers className="h-7 w-7 text-cobalt" aria-hidden="true" />

      <div key={activeIndex} className="slide-enter mt-5 min-h-[9rem] sm:min-h-[7rem]">
        <p className="font-display text-lg leading-relaxed text-paper sm:text-xl">
          {slide.quote}
        </p>
        <p className="mt-4 text-sm text-paper/60">
          <span className="font-medium text-sage">{slide.name}</span> — {slide.role}
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
          {SLIDES.map((item, index) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show slide ${index + 1} of ${SLIDES.length}`}
              onClick={() => goTo(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-7 bg-cobalt' : 'w-2.5 bg-paper/25 hover:bg-paper/45'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper transition-colors duration-200 hover:border-cobalt hover:text-cobalt"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper transition-colors duration-200 hover:border-cobalt hover:text-cobalt"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Carousel
