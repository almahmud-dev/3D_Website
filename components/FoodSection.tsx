'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const foodItems = [
  {
    emoji: '🍔',
    name: 'Blaze Smash Burger',
    desc: 'Double smashed patty, secret sauce, caramelized onions',
    price: '৳ 320',
    tag: 'Best Seller',
    tagColor: 'text-accent border-accent/30 bg-accent/10',
    cal: '680 kcal',
  },
  {
    emoji: '🍟',
    name: 'Inferno Fries',
    desc: 'Crispy shoestring fries with fiery chili dust & aioli',
    price: '৳ 150',
    tag: 'Spicy 🌶️',
    tagColor: 'text-accent3 border-accent3/30 bg-accent3/10',
    cal: '380 kcal',
  },
  {
    emoji: '🌮',
    name: 'Crunch Taco Stack',
    desc: 'Triple crunchy shell, pulled chicken, slaw & chipotle',
    price: '৳ 280',
    tag: 'New',
    tagColor: 'text-accent2 border-accent2/30 bg-accent2/10',
    cal: '520 kcal',
  },
  {
    emoji: '🍗',
    name: 'Fire Wings x6',
    desc: 'Glazed in our signature blaze sauce, crisp skin',
    price: '৳ 380',
    tag: 'Fan Fav',
    tagColor: 'text-accent border-accent/30 bg-accent/10',
    cal: '590 kcal',
  },
  {
    emoji: '🥪',
    name: 'Crispy Chicken Sub',
    desc: 'Fried chicken fillet, pickles, sriracha mayo, toasted bun',
    price: '৳ 260',
    tag: 'Popular',
    tagColor: 'text-accent3 border-accent3/30 bg-accent3/10',
    cal: '610 kcal',
  },
  {
    emoji: '🍕',
    name: 'BBQ Blaze Pizza',
    desc: 'Thin crust, smoky BBQ base, triple cheese, jalapeños',
    price: '৳ 450',
    tag: 'Sharing',
    tagColor: 'text-accent2 border-accent2/30 bg-accent2/10',
    cal: '780 kcal',
  },
  {
    emoji: '🥤',
    name: 'Blaze Shake',
    desc: 'Thick milkshake — salted caramel, Oreo or strawberry',
    price: '৳ 180',
    tag: 'Sweet',
    tagColor: 'text-accent border-accent/30 bg-accent/10',
    cal: '440 kcal',
  },
]

export default function FoodSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: titleRef.current, start: 'top 85%' }
        }
      )

      const mm = gsap.matchMedia()

      // Desktop: pinned horizontal scroll
      mm.add('(min-width: 768px)', () => {
        const track = trackRef.current
        const section = sectionRef.current
        if (!track || !section) return

        const totalScroll = track.scrollWidth - window.innerWidth

        gsap.to(track, {
          x: -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${totalScroll + 200}`,
            pin: true,
            scrub: 1.2,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
      })

      // Mobile: stagger reveal
      mm.add('(max-width: 767px)', () => {
        cardsRef.current.forEach((card, i) => {
          if (!card) return
          gsap.fromTo(card,
            { opacity: 0, y: 60 },
            {
              opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: i * 0.06,
              scrollTrigger: { trigger: card, start: 'top 90%' }
            }
          )
        })
      })

      // Hover 3D tilt — all screens
      cardsRef.current.forEach((card) => {
        if (!card) return
        card.addEventListener('mousemove', (e: MouseEvent) => {
          const rect = card.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width - 0.5
          const y = (e.clientY - rect.top) / rect.height - 0.5
          gsap.to(card, { rotateY: x * 10, rotateX: -y * 10, transformPerspective: 700, duration: 0.35, ease: 'power1.out' })
        })
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' })
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* Section heading — always visible above pinned area */}
      <div
        ref={titleRef}
        className="opacity-0 text-center relative z-10
                   pt-24 sm:pt-32 pb-10 sm:pb-14
                   px-6 sm:px-10 lg:px-16"
      >
        <p className="font-body text-[10px] sm:text-[11px] tracking-[0.3em] text-accent uppercase mb-3">
          Our Menu
        </p>
        <h2 className="font-display font-black tracking-tighter leading-none text-cream
                       text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
          Scroll to{' '}
          <span className="text-accent drop-shadow-[0_0_20px_rgba(255,107,0,0.4)]">Explore</span>
          {' '}→
        </h2>
        <p className="font-body text-muted mt-3 tracking-wide text-xs sm:text-sm">
          Scroll down to browse our flame-crafted menu
        </p>
      </div>

      {/* Horizontal scroll wrapper */}
      <div ref={sectionRef} className="overflow-hidden relative">
        {/* Track — flex row on desktop, wrap on mobile */}
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-5
                     px-6 sm:px-10 lg:px-16
                     py-6 sm:py-10
                     w-max md:flex-nowrap
                     flex-wrap justify-center md:justify-start"
        >
          {foodItems.map((item, i) => (
            <div
              key={i}
              ref={el => { cardsRef.current[i] = el }}
              className="flex-shrink-0 flex flex-col gap-3 rounded-xl cursor-pointer
                         bg-card border border-accent/10
                         transition-all duration-300
                         hover:border-accent/40 hover:shadow-[0_0_40px_rgba(255,107,0,0.12),0_20px_60px_rgba(0,0,0,0.5)]
                         p-5 sm:p-6
                         w-[calc(100vw-3rem)] xs:w-72 sm:w-72 md:w-72 lg:w-80"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Emoji food visual */}
              <div className="w-full aspect-[4/3] rounded-lg flex items-center justify-center relative overflow-hidden
                              bg-gradient-to-br from-accent/8 to-accent3/5 border border-accent/10
                              text-6xl sm:text-7xl lg:text-8xl">
                {item.emoji}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/5 h-10
                                bg-[radial-gradient(ellipse,rgba(255,107,0,0.25),transparent)]
                                blur-xl" />
              </div>

              {/* Tag + calories */}
              <div className="flex items-center justify-between">
                <span className={`font-body text-[9px] sm:text-[10px] tracking-[0.18em] uppercase
                                  px-2.5 py-1 rounded-full border ${item.tagColor}`}>
                  {item.tag}
                </span>
                <span className="font-body text-[9px] sm:text-[10px] text-muted tracking-wide">
                  {item.cal}
                </span>
              </div>

              {/* Name */}
              <h3 className="font-display font-bold text-cream leading-tight tracking-tight
                             text-base sm:text-lg lg:text-xl">
                {item.name}
              </h3>

              {/* Description */}
              <p className="font-body text-muted leading-relaxed tracking-wide flex-grow
                            text-[11px] sm:text-xs">
                {item.desc}
              </p>

              {/* Price + Add button */}
              <div className="flex items-center justify-between pt-3 mt-auto border-t border-accent/10">
                <span className="font-display font-black text-accent tracking-tight
                                 text-lg sm:text-xl lg:text-2xl">
                  {item.price}
                </span>
                <button
                  className="font-body font-bold uppercase tracking-widest
                             text-[10px] sm:text-[11px]
                             bg-accent text-black rounded px-3 sm:px-4 py-2
                             transition-all duration-200
                             hover:bg-accent2 hover:scale-105 active:scale-95"
                >
                  Add +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
