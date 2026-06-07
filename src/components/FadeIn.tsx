import { useEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'

type FadeInProps = {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
}

export function FadeIn({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const offsets = {
      up: { y: 40, x: 0 },
      down: { y: -40, x: 0 },
      left: { y: 0, x: 40 },
      right: { y: 0, x: -40 },
      none: { y: 0, x: 0 },
    }

    const offset = offsets[direction]

    gsap.fromTo(
      el,
      { opacity: 0, y: offset.y, x: offset.x },
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.8,
        delay,
        ease: 'power3.out',
        scrollTrigger: undefined,
      }
    )

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.8,
            delay,
            ease: 'power3.out',
          })
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )

    gsap.set(el, { opacity: 0, y: offset.y, x: offset.x })
    observer.observe(el)

    return () => observer.disconnect()
  }, [delay, direction])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
