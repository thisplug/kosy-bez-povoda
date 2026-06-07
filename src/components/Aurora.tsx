import { useEffect, useRef } from 'react'

type AuroraProps = {
  className?: string
}

export function Aurora({ className = '' }: AuroraProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      const gradients = [
        { x: w * 0.3 + Math.sin(time * 0.001) * 100, y: h * 0.3, r: w * 0.5, color: 'rgba(232, 164, 184, 0.15)' },
        { x: w * 0.7 + Math.cos(time * 0.0008) * 80, y: h * 0.5, r: w * 0.4, color: 'rgba(212, 165, 116, 0.12)' },
        { x: w * 0.5 + Math.sin(time * 0.0012) * 60, y: h * 0.7, r: w * 0.45, color: 'rgba(201, 123, 148, 0.1)' },
      ]

      for (const g of gradients) {
        const gradient = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r)
        gradient.addColorStop(0, g.color)
        gradient.addColorStop(1, 'transparent')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, w, h)
      }

      time += 16
      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden
    />
  )
}
