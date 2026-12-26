import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Layers, Pause, Play } from 'lucide-react'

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
const SWIPE_THRESHOLD = 40

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  // Autoplay is the user's choice (pause/play button); off by default for reduced-motion users
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion())
  // Hover and keyboard focus pause temporarily without changing the user's choice
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const touchStartX = useRef(null)

  const goTo = (index) => setActiveIndex((index + SLIDES.length) % SLIDES.length)
  const goNext = () => goTo(activeIndex + 1)
  const goPrev = () => goTo(activeIndex - 1)

  // A timeout keyed on activeIndex restarts the countdown after every manual change
  useEffect(() => {
    if (!isPlaying || isHovered || hasFocus) return undefined
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length)
    }, AUTO_INTERVAL)
    return () => clearTimeout(timer)
  }, [activeIndex, isPlaying, isHovered, hasFocus])

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const deltaX = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(deltaX) < SWIPE_THRESHOLD) return
    if (deltaX < 0) goNext()
    else goPrev()
  }

  const handleBlur = (event) => {
    // Only resume when focus leaves the carousel entirely, not when it moves between its buttons
    if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
  }

  const slide = SLIDES[activeIndex]

  return (
    <section
      className="relative rounded-2xl border border-line bg-ink-soft p-6 sm:p-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setHasFocus(true)}
      onBlur={handleBlur}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Portfolio project notes"
    >
      <Layers className="h-7 w-7 text-cobalt" aria-hidden="true" />

      <div aria-live={isPlaying ? 'off' : 'polite'} aria-atomic="true">
        <div
          key={activeIndex}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${SLIDES.length}`}
          className="slide-enter mt-5 min-h-[9rem] sm:min-h-[7rem]"
        >
          <p className="font-display text-lg leading-relaxed text-paper sm:text-xl">
            {slide.quote}
          </p>
          <p className="mt-4 text-sm text-paper/60">
            <span className="font-medium text-sage">{slide.name}</span> — {slide.role}
          </p>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {SLIDES.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Go to slide ${index + 1} of ${SLIDES.length}`}
              aria-current={index === activeIndex ? 'true' : undefined}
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
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper transition-colors duration-200 hover:border-cobalt hover:text-cobalt-light"
          >
            {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper transition-colors duration-200 hover:border-cobalt hover:text-cobalt-light"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper transition-colors duration-200 hover:border-cobalt hover:text-cobalt-light"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Carousel
