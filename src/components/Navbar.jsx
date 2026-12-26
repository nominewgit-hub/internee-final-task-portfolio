import { useEffect, useRef, useState } from 'react'
import { Menu, X, Braces } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeId, setActiveId] = useState(NAV_LINKS[0].href.slice(1))
  const toggleRef = useRef(null)
  const progressRef = useRef(null)

  // One rAF-throttled scroll handler drives the header background, the reading
  // progress bar and the active-section highlight (scroll-spy).
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setIsScrolled(y > 12)

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${maxScroll > 0 ? Math.min(1, y / maxScroll) : 0})`
      }

      // The active section is the last one whose top has passed a line 35% down the viewport
      const marker = y + window.innerHeight * 0.35
      let current = NAV_LINKS[0].href.slice(1)
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.href.slice(1))
        if (section && section.getBoundingClientRect().top + y <= marker) current = link.href.slice(1)
      }
      // At the very bottom, the last section wins even if it is too short to reach the marker
      if (maxScroll > 0 && y >= maxScroll - 2) current = NAV_LINKS[NAV_LINKS.length - 1].href.slice(1)
      setActiveId(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // While the drawer is open: Escape closes it (and returns focus to the toggle),
  // and widening the window past the desktop breakpoint closes it too.
  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpoint = (event) => {
      if (event.matches) setIsOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [isOpen])

  const handleNavClick = () => setIsOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-ink/90 backdrop-blur-md border-b border-line' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Primary">
        <a
          href="#home"
          className="flex items-center gap-2 whitespace-nowrap font-display text-base font-semibold tracking-tight text-paper sm:text-lg"
        >
          <Braces className="h-5 w-5 text-cobalt" aria-hidden="true" />
          Muhammad Noman
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 hover:text-paper ${
                    isActive ? 'text-paper' : 'text-paper/70'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-cobalt transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-cobalt px-4 py-2 text-sm font-semibold text-paper transition-colors duration-200 hover:bg-cobalt-dim lg:inline-block"
        >
          Contact me
        </a>

        {/* Mobile toggle */}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          className="inline-flex items-center justify-center rounded-md p-2 text-paper lg:hidden"
        >
          {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="drawer-open max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-ink px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium transition-colors duration-150 hover:bg-ink-soft hover:text-paper ${
                      isActive ? 'bg-ink-soft text-paper' : 'text-paper/80'
                    }`}
                  >
                    {link.label}
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cobalt" aria-hidden="true" />}
                  </a>
                </li>
              )
            })}
          </ul>
          <a
            href="#contact"
            onClick={handleNavClick}
            className="mt-3 block rounded-full bg-cobalt px-5 py-3 text-center text-sm font-semibold text-paper transition-colors duration-200 hover:bg-cobalt-dim"
          >
            Contact me
          </a>
        </nav>
      )}

      {/* Reading progress */}
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-cobalt to-sage"
      />
    </header>
  )
}

export default Navbar
