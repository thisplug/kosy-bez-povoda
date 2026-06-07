import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

type SplitTextProps = {
  text: string
  className?: string
  delay?: number
  duration?: number
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

export function SplitText({
  text,
  className = '',
  delay = 50,
  duration = 0.6,
  tag: Tag = 'h1',
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const words = text.split(' ')
    el.innerHTML = words
      .map(
        (word, i) =>
          `<span class="inline-block overflow-hidden"><span class="split-word inline-block" style="transform: translateY(100%)">${word}${i < words.length - 1 ? '&nbsp;' : ''}</span></span>`
      )
      .join(' ')

    const wordEls = el.querySelectorAll('.split-word')
    gsap.to(wordEls, {
      y: 0,
      duration,
      stagger: delay / 1000,
      ease: 'power3.out',
    })
  }, [text, delay, duration])

  return <Tag ref={ref as never} className={className} />
}
