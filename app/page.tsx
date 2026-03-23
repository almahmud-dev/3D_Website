'use client'

import dynamic from 'next/dynamic'
import Hero from '@/components/Hero'
import FoodSection from '@/components/FoodSection'
import Marquee from '@/components/Marquee'
import Features from '@/components/Features'
import CTA from '@/components/CTA'
import Cursor from '@/components/Cursor'

// Dynamic import to avoid SSR issues with Three.js
const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false })

export default function Home() {
  return (
    <main>
      <Cursor />

      {/* Fixed 3D background */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(40,12,0,1)_0%,#0f0a06_100%)]">
        <Scene3D />
      </div>

      {/* Scrollable content above background */}
      <div className="relative z-10">
        <Hero />
        <FoodSection />
        <Marquee />
        <Features />
        <CTA />
      </div>
    </main>
  )
}
