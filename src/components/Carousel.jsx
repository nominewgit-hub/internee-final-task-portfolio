import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Bot, ChevronLeft, ChevronRight, Code2, Cpu, Network, Pause, Play, ScanEye } from 'lucide-react'

const SLIDES = [
  {
    quote: 'Completed the Internee.pk frontend internship tasks: an introduction page, a weather app and a drag-and-drop image picker. This portfolio is the final task.',
    name: 'Internee.pk frontend internship',
    role: '2026 · HTML, CSS, JavaScript, React',
    icon: Code2,
  },
  {
    quote: 'My SMS spam classifier catches 87.5% of spam and rarely flags a normal message.',
    name: 'Machine learning',
    role: 'Python · scikit-learn · Streamlit',
    icon: Bot,
    link: { label: 'View the code', href: 'https://github.com/nominewgit-hub/Identify-Spam-SMS-Messages-Using-Artificial-Intelligence-AI-' },
  },
  {
    quote: 'Fused a flex sensor and an MPU6050 on an Arduino to track bend, roll, pitch and yaw in real time.',
    name: 'Embedded systems',
    role: 'Arduino · C++ · sensor fusion',
    icon: Cpu,
    link: { label: 'View the code', href: 'https://github.com/nominewgit-hub/Flex-Sensor-MPU6050-Orientation-Tracking-System' },
  },
  {
    quote: 'Studying for the CCNA in online classes with Saylani Welfare, after three Cisco Networking Academy certificates in 2026.',
    name: 'Networking',
    role: 'CCNA in progress',
    icon: Network,
  },
  {
    quote: 'My final year project uses computer vision to follow moving objects in video. Details will follow when it is complete.',
    name: 'Final year project',
    role: 'Computer vision · in progress',
    icon: ScanEye,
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
  const SlideIcon = slide.icon

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-line bg-ink-soft p-6 sm:p-10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setHasFocus(true)}
      onBlur={handleBlur}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Highlights"
    >
      {/* Soft glow behind the slide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cobalt/20 blur-3xl"
      />

      <div aria-live={isPlaying ? 'off' : 'polite'} aria-atomic="true" className="relative">
        <div
          key={activeIndex}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${SLIDES.length}`}
          className="slide-enter min-h-[15rem] sm:min-h-[12rem]"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/15 text-cobalt-light">
              <SlideIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm">
              <span className="block font-semibold text-paper">{slide.name}</span>
              <span className="text-paper/60">{slide.role}</span>
            </p>
          </div>
          <p className="mt-6 font-display text-xl leading-relaxed text-paper sm:text-2xl">
            {slide.quote}
          </p>
          {slide.link && (
            <a
              href={slide.link.href}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-light transition-colors hover:text-paper"
            >
              {slide.link.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">on GitHub (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>

      <div className="relative mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-4">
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
