'use client'

import { useRef, useState } from 'react'

type Sparkle = {
  id: number
  x: number
  y: number
  size: number
}

export function HeroSparkleTrail({ children }: { children: React.ReactNode }) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])
  const lastEmitRef = useRef(0)
  const idRef = useRef(0)

  const spawn = (clientX: number, clientY: number, rect: DOMRect) => {
    const now = performance.now()
    if (now - lastEmitRef.current < 45) return
    lastEmitRef.current = now

    const id = ++idRef.current
    const newSparkle: Sparkle = {
      id,
      x: clientX - rect.left,
      y: clientY - rect.top,
      size: 6 + Math.random() * 8,
    }

    setSparkles((prev) => [...prev.slice(-14), newSparkle])
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== id))
    }, 600)
  }

  return (
    <div
      className="relative w-full h-full"
      onPointerMove={(e) => {
        spawn(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect())
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0]
        if (touch) {
          spawn(touch.clientX, touch.clientY, e.currentTarget.getBoundingClientRect())
        }
      }}
    >
      {children}

      {/* Sparkle Overlay */}
      <div className="pointer-events-none absolute inset-0 z-25 overflow-hidden">
        {sparkles.map((s) => (
          <span
            key={s.id}
            style={{
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-cosmo-teal/80 shadow-[0_0_8px_rgba(20,184,166,0.9)] animate-hero-sparkle"
          />
        ))}
      </div>
    </div>
  )
}
