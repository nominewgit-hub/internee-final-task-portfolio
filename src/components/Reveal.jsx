import { useEffect, useRef, useState } from 'react'

/**
 * Fades and lifts its children into view the first time they scroll on screen.
 * Content is shown immediately where IntersectionObserver is unavailable, and
 * the CSS keeps everything static for users who prefer reduced motion.
 */
function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (!element || isVisible) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={`${className} ${isVisible ? 'is-visible' : ''}`.trim()}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default Reveal
