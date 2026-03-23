'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { val: '4.9★', label: 'Avg Rating' },
  { val: '12min', label: 'Avg Delivery' },
  { val: '50+', label: 'Menu Items' },
]

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo(badgeRef.current,
        { opacity: 0, y: -20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.3 }
      )

      const words = headlineRef.current?.querySelectorAll('.word')
      if (words) {
        tl.fromTo(words,
          { opacity: 0, y: 110, skewY: 5 },
          { opacity: 1, y: 0, skewY: 0, duration: 1, stagger: 0.08 },
          '-=0.4'
        )
      }

      tl.fromTo(lineRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.8 }, '-=0.5'
      )
      tl.fromTo(subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 }, '-=0.4'
      )
      tl.fromTo(ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 }, '-=0.3'
      )
      tl.fromTo(statsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 }, '-=0.2'
      )

      // Scroll parallax
      gsap.to(containerRef.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative z-10 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 w-full text-center">

        {/* Badge */}
        <div
          ref={badgeRef}
          className="opacity-0 inline-flex items-center gap-2 mb-10 sm:mb-14 px-4 py-2 rounded-full border border-accent/20 bg-accent/5"
        >
          <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_#ff6b00] animate-blink" />
          <span className="font-body text-[10px] sm:text-[11px] tracking-[0.2em] text-accent uppercase">
            Hot & Fresh — Order Now
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-display font-black leading-[0.88] tracking-tighter mb-6
                     text-[3.5rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9rem] xl:text-[10rem]"
        >
          <div className="overflow-hidden">
            <span className="word inline-block text-cream">TASTE </span>
            <span className="word inline-block text-accent drop-shadow-[0_0_30px_rgba(255,107,0,0.5)]">THE</span>
          </div>
          <div className="overflow-hidden">
            <span className="word inline-block text-cream">BLAZE</span>
          </div>
          <div className="overflow-hidden">
            <span
              className="word inline-block
                         text-[2rem] sm:text-[3rem] md:text-[4rem] lg:text-[5rem] xl:text-[6rem]
                         tracking-widest"
              style={{ WebkitTextStroke: '1px rgba(255,107,0,0.7)', color: 'transparent' }}
            >
              EXPERIENCE
            </span>
          </div>
        </h1>

        {/* Divider line */}
        <div
          ref={lineRef}
          className="h-px max-w-sm mx-auto my-8 bg-gradient-to-r from-transparent via-accent to-accent2"
          style={{ transform: 'scaleX(0)' }}
        />

        {/* Subtitle */}
        <p
          ref={subRef}
          className="opacity-0 font-body text-muted tracking-wide leading-loose max-w-md mx-auto mb-10 sm:mb-14
                     text-xs sm:text-sm md:text-base"
        >
          Flame-grilled perfection, crafted for speed.<br />
          Every bite hits different.
        </p>

        {/* CTA buttons */}
        <div
          ref={ctaRef}
          className="opacity-0 flex flex-wrap gap-3 justify-center mb-14 sm:mb-20"
        >
          <button
            className="font-body font-bold uppercase tracking-widest text-[11px] sm:text-xs
                       bg-accent text-black rounded px-6 sm:px-10 py-3 sm:py-4
                       shadow-[0_0_24px_rgba(255,107,0,0.35)]
                       transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,107,0,0.55)]"
          >
            Order Now 🔥
          </button>
          <button
            className="font-body font-bold uppercase tracking-widest text-[11px] sm:text-xs
                       bg-transparent text-cream border border-cream/15 rounded px-6 sm:px-10 py-3 sm:py-4
                       transition-all duration-300 hover:border-accent/60 hover:text-accent"
          >
            View Menu
          </button>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="opacity-0 flex justify-center gap-10 sm:gap-16 lg:gap-24 flex-wrap"
        >
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display font-black text-accent tracking-tight
                              text-2xl sm:text-3xl lg:text-4xl">
                {s.val}
              </div>
              <div className="font-body text-muted uppercase tracking-[0.18em] mt-1
                              text-[8px] sm:text-[10px]">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-body text-muted uppercase tracking-[0.2em] text-[9px]">Scroll</span>
          <div className="w-px h-11 bg-gradient-to-b from-accent to-transparent animate-scroll-pulse" />
        </div>
      </div>
    </section>
  )
}
