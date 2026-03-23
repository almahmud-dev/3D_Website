'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    const move = (e: MouseEvent) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power1.out' })
      gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.35, ease: 'power2.out' })
    }
    const onIn = () => {
      gsap.to(cursor, { scale: 2.5, duration: 0.3 })
      gsap.to(follower, { scale: 1.8, opacity: 0.5, duration: 0.3 })
    }
    const onOut = () => {
      gsap.to(cursor, { scale: 1, duration: 0.3 })
      gsap.to(follower, { scale: 1, opacity: 1, duration: 0.3 })
    }

    window.addEventListener('mousemove', move)
    document.querySelectorAll('button, a').forEach(el => {
      el.addEventListener('mouseenter', onIn)
      el.addEventListener('mouseleave', onOut)
    })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      {/* Dot cursor */}
      <div
        ref={cursorRef}
        className="cursor bg-accent shadow-[0_0_14px_#ff6b00]"
      />
      {/* Ring follower */}
      <div
        ref={followerRef}
        className="cursor-follower border border-accent/40"
      />
    </>
  )
}
