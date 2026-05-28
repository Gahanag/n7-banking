# N7 Banking — Frontend Assignment

Pixel-perfect responsive implementation of the N7 Banking landing page built with **Next.js 14 + Tailwind CSS**.

## Live Demo
🌐 [Live on Vercel](#)

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)

## Features
- ✅ Pixel-perfect implementation of Figma design
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Smooth scroll-triggered fade-in animations
- ✅ Sticky navbar with backdrop blur on scroll
- ✅ Infinite marquee animation
- ✅ Interactive mobile phone mockup
- ✅ AML Dashboard UI mockup
- ✅ Clean component architecture
- ✅ TypeScript throughout

## Project Structure
```
src/
├── app/
│   ├── layout.tsx       # Root layout + metadata
│   ├── page.tsx         # Main page (assembles all sections)
│   └── globals.css      # Global styles + Tailwind
├── components/
│   ├── Navbar.tsx       # Sticky navbar with mobile menu
│   ├── Button.tsx       # Reusable button (primary/outline)
│   ├── FadeIn.tsx       # Scroll-triggered animation wrapper
│   └── CTABanner.tsx    # Reusable CTA banner
└── sections/
    ├── Hero.tsx          # Hero with floating bank card
    ├── Marquee.tsx       # Infinite scrolling ticker
    ├── Solutions.tsx     # 6 service cards grid
    ├── CloudBanking.tsx  # Cloud banking + AML dashboard
    ├── Features.tsx      # Features list + table
    ├── DigitalBanking.tsx # Phone mockup + feature cols
    ├── Insights.tsx      # Article cards
    ├── CaseStudies.tsx   # Case study carousel
    └── Footer.tsx        # Footer with N7 logo
```

## Setup & Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Open http://localhost:3000

# Build for production
npm run build
npm start
```

## Deploy on Vercel
```bash
npm i -g vercel
vercel
```
