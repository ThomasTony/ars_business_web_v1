import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  value: number
  className?: string
}

export default function CountUp({ value, className }: CountUpProps) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return value
    }

    return 0
  })

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    let frameId: number | undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    if (typeof IntersectionObserver === 'undefined') {
      frameId = window.requestAnimationFrame(() => setCount(value))
      return () => {
        if (frameId !== undefined) window.cancelAnimationFrame(frameId)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        observer.disconnect()
        const startTime = performance.now()
        const duration = 1500

        const animate = (currentTime: number) => {
          const progress = Math.min((currentTime - startTime) / duration, 1)
          const easedProgress = 1 - (1 - progress) ** 3
          setCount(Math.round(value * easedProgress))

          if (progress < 1) {
            frameId = window.requestAnimationFrame(animate)
          }
        }

        frameId = window.requestAnimationFrame(animate)
      },
      { threshold: 0.25 },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      if (frameId !== undefined) window.cancelAnimationFrame(frameId)
    }
  }, [value])

  return (
    <span ref={elementRef} className={className} data-count={value}>
      {count}
    </span>
  )
}
