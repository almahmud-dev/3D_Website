'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  { num: '01', title: 'Flame Grilled', desc: 'Every burger patty double-smashed on a 300°C flat top for that perfect crust.', color: 'text-accent', bar: 'bg-accent shadow-[0_0_8px_#ff6b00]', icon: '🔥' },
  { num: '02', title: 'Fresh Daily', desc: 'All ingredients sourced fresh every morning. Zero frozen shortcuts.', color: 'text-accent2', bar: 'bg-accent2 shadow-[0_0_8px_#ffb347]', icon: '🌿' },
  { num: '03', title: '12 Min Delivery', desc: 'Our riders guarantee hot food at your door in under 12 minutes.', color: 'text-accent3', bar: 'bg-accent3 shadow-[0_0_8px_#c8440a]', icon: '⚡' },
  { num: '04', title: 'Build Your Own', desc: 'Customise every item — sauces, toppings, size. Your way, every time.', color: 'text-accent', bar: 'bg-accent shadow-[0_0_8px_#ff6b00]', icon: '🛠️' },
]

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: titleRef.current, start: 'top 80%' } }
      )
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        gsap.fromTo(card,
          { opacity: 0, y: 70, rotateX: 12 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.9, ease: 'power3.out', delay: i * 0.1, scrollTrigger: { trigger: card, start: 'top 88%' } }
        )
        card.addEventListener('mousemove', (e: MouseEvent) => {
          const rect = card.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width - 0.5
          const y = (e.clientY - rect.top) / rect.height - 0.5
          gsap.to(card, { rotateY: x * 10, rotateX: -y * 10, transformPerspective: 800, ease: 'power1.out', duration: 0.4 })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' })
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 lg:py-40 px-6 sm:px-10 lg:px-16"
    >
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <div ref={titleRef} className="opacity-0 text-center mb-16 sm:mb-20">
          <p className="font-body text-[10px] sm:text-[11px] tracking-[0.3em] text-accent uppercase mb-4">
            Why Blaze
          </p>
          <h2 className="font-display font-black tracking-tighter leading-none text-cream
                         text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            Built for{' '}
            <span className="text-accent drop-shadow-[0_0_20px_rgba(255,107,0,0.4)]">Flavour</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              ref={el => { cardsRef.current[i] = el }}
              className="opacity-0 bg-card border border-accent/10 rounded-xl p-6 sm:p-7
                         cursor-default
                         transition-all duration-300
                         hover:border-accent/30 hover:shadow-[0_0_30px_rgba(255,107,0,0.08)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="text-3xl sm:text-4xl mb-4">{f.icon}</div>
              <div className={`font-body text-[11px] tracking-[0.2em] opacity-55 mb-3 ${f.color}`}>{f.num}</div>
              <div className={`w-7 h-px mb-4 ${f.bar}`} />
              <h3 className="font-display font-bold text-cream mb-2 text-base sm:text-lg lg:text-xl">{f.title}</h3>
              <p className="font-body text-muted leading-relaxed tracking-wide text-[11px] sm:text-xs">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
