'use client'

const tags = ['Smash Burgers', 'Fire Wings', 'Crispy Fries', 'Loaded Tacos', 'BBQ Pizza', 'Blaze Shakes', 'Chicken Subs', 'Fresh Daily', 'Order Fast', 'Eat Hot']
const doubled = [...tags, ...tags]

export default function Marquee() {
  return (
    <div className="py-16 sm:py-20 overflow-hidden border-y border-accent/8 relative z-10
                    bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent">

      {/* Row 1 — left */}
      <div className="overflow-hidden mb-3">
        <div className="flex w-max animate-marquee-left">
          {doubled.map((tag, i) => (
            <span
              key={i}
              className={`font-display font-black uppercase whitespace-nowrap mr-10 sm:mr-14 tracking-tight
                          text-2xl sm:text-3xl md:text-4xl lg:text-5xl
                          ${i % 3 === 0 ? 'text-accent' : i % 3 === 1 ? 'text-cream/[0.06]' : 'text-accent2'}`}
            >
              {tag}
              {i % 2 === 0 && (
                <span className="text-accent3 ml-4 text-[0.4em] align-middle">✦</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2 — right */}
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee-right">
          {[...doubled].reverse().map((tag, i) => (
            <span
              key={i}
              className="font-display font-semibold uppercase whitespace-nowrap mr-8 sm:mr-10
                         tracking-[0.1em] text-cream/[0.04]
                         text-lg sm:text-xl md:text-2xl"
            >
              {tag} —
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
