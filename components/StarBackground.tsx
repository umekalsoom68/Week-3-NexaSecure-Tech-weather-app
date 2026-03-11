'use client'

import { useEffect, useRef } from 'react'

export default function StarBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    for (let i = 0; i < 130; i++) {
      const star = document.createElement('div')
      star.className = 'star'
      const size = Math.random() * 2.5 + 0.4
      star.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        --d: ${(Math.random() * 5 + 2).toFixed(1)}s;
        animation-delay: ${(Math.random() * 6).toFixed(1)}s;
      `
      container.appendChild(star)
    }

    return () => {
      container.innerHTML = ''
    }
  }, [])

  return (
    <>
      {/* Animated background */}
      <div className="bg-animated">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>
      {/* Stars */}
      <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none" />
    </>
  )
}
