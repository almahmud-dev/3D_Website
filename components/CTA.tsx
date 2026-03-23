'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 80, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: textRef.current, start: 'top 80%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative z-10 min-h-screen flex items-center justify-center
                 py-24 sm:py-32 px-6 sm:px-10 lg:px-16
                 bg-[radial-gradient(ellipse_at_center,rgba(255,107,0,0.06)_0%,transparent_70%)]"
    >
      <div
        ref={textRef}
        className="opacity-0 text-center max-w-2xl mx-auto w-full"
      >
        <p className="font-body text-[10px] sm:text-[11px] tracking-[0.3em] text-accent2 uppercase mb-8">
          Ready to Order?
        </p>

        <h2 className="font-display font-black tracking-tighter leading-[0.88] mb-10
                       text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
          HUNGRY<br />
          <span
            className="text-transparent"
            style={{ WebkitTextStroke: '1px rgba(255,107,0,0.65)' }}
          >
            RIGHT
          </span>
          <br />
          NOW?
        </h2>

        <p className="font-body text-muted tracking-wide leading-loose mb-12
                      text-xs sm:text-sm">
          Hot food. Fast delivery. No compromises.
        </p>

        <button
          className="font-body font-bold uppercase tracking-widest
                     text-xs sm:text-sm
                     text-white bg-gradient-to-br from-accent to-accent3
                     px-12 sm:px-16 py-4 sm:py-5 rounded
                     shadow-[0_0_40px_rgba(255,107,0,0.25)]
                     transition-all duration-300
                     hover:scale-105 hover:shadow-[0_0_60px_rgba(255,107,0,0.45)]
                     active:scale-95"
        >
          Order Now 🔥
        </button>

        {/* Footer bar */}
        <div className="mt-28 sm:mt-36 pt-6 border-t border-accent/8
                        flex justify-between items-center flex-wrap gap-4">
          <span className="font-display font-black text-accent tracking-tight text-lg sm:text-xl">
            BLAZE 🔥
          </span>
          <span className="font-body text-muted tracking-widest text-[9px] sm:text-[10px] uppercase">
            © 2024 — Hot by Design
          </span>
        </div>
      </div>
    </section>
  )
}
