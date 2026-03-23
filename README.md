# NOVA — 3D Landing Page

Next.js + GSAP + Three.js দিয়ে তৈরি ফুলি অ্যানিমেটেড ল্যান্ডিং পেজ।

## 🚀 Features
- **Three.js** — Real-time 3D scene (glowing sphere, orbital rings, particles, stars)
- **GSAP** — Cinematic scroll animations, text reveals, hover effects, marquee
- **React Three Fiber** — Declarative Three.js in React
- **Custom Cursor** — GSAP-powered magnetic cursor
- **Mouse Parallax** — Camera follows mouse in 3D scene
- **Scroll Triggers** — Elements animate as you scroll

## 📦 Setup

```bash
# ১. ফোল্ডারে প্রবেশ করুন
cd landing-3d

# ২. Dependencies install করুন
npm install

# ৩. Dev server চালু করুন
npm run dev

# ৪. ব্রাউজারে যান
# http://localhost:3000
```

## 📁 Project Structure
```
landing-3d/
├── app/
│   ├── layout.tsx      → Root layout + Google Fonts
│   ├── page.tsx        → Main page
│   └── globals.css     → Global styles + CSS variables
├── components/
│   ├── Scene3D.tsx     → Three.js 3D background scene
│   ├── Hero.tsx        → GSAP animated hero section
│   ├── Features.tsx    → Scroll-triggered feature cards
│   ├── Marquee.tsx     → GSAP infinite scrolling text
│   ├── CTA.tsx         → Call to action section
│   └── Cursor.tsx      → Custom magnetic cursor
└── package.json
```

## 🎨 Customization

### Colors পরিবর্তন করুন — `globals.css`:
```css
:root {
  --color-bg: #050510;        /* Background */
  --color-accent: #00f5ff;    /* Cyan accent */
  --color-accent2: #ff006e;   /* Pink accent */
  --color-accent3: #7b2fff;   /* Purple accent */
}
```

### 3D Object পরিবর্তন — `components/Scene3D.tsx`
### Animation speed পরিবর্তন — `components/Hero.tsx` এর `gsap.timeline`

## 🔧 Build করুন
```bash
npm run build
npm start
```
