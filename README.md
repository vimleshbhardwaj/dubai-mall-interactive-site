# The Dubai Mall — Cinematic Interactive Sales Deck

This is an ultra-premium, cinematic interactive sales deck web application built for The Dubai Mall. It serves as an investor-grade presentation tool designed to emotionally convince prospective luxury brands, retail tenants, sponsors, and event organizers of the scale, prestige, and commercial opportunity of the mall.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (customized for luxury dark theme)
- **Animation Engine:** Framer Motion (page transitions, UI interactions) & GSAP ScrollTrigger (complex scroll-pinned animations)
- **Smooth Scrolling:** Lenis (high-performance scroll manipulation)
- **UI Components:** Shadcn/ui (configured with custom `components.json`)

## Architecture & Expandability
The application is built using a modular section-based architecture. All storytelling modules are isolated into their respective files within `/sections`:
- `HeroSection`: Fullscreen cinematic video entry with Framer Motion delays.
- `WhyPropertySection`: Scroll-triggered data presentation.
- `RetailExperienceSection`: Custom GSAP-pinned horizontal scrolling gallery.
- `LuxuryDistrictSection`: High-contrast editorial layout.
- `DiningLifestyleSection`: Hover-driven grid layout.
- `EntertainmentSection`: Immersive video storytelling for attractions.
- `SponsorshipSection`: Final conversion CTA platform.

This modularity ensures that the codebase can easily be expanded with a CMS integration (like Sanity or Contentful) in the future to handle dynamic content, entirely fulfilling "Phase 2" of the project brief.

## Design Decisions
- **Video-First Approach:** Implemented autoplaying, looping HTML5 `<video>` tags with fallback posters in the Hero and Entertainment sections to immediately capture emotional buy-in.
- **Luxury UI:** Designed with minimal chrome, deep blacks (`#0a0a0a`), strict white typography (`Inter` & `Playfair Display`), and warm gold accents (`#dfb02c`). This deliberately invokes the aesthetic of Apple and Hermès.
- **Non-linear Navigation:** A floating fullscreen menu allows users to seamlessly jump to sections that matter to their specific business goals (e.g., a sponsor skipping straight to Events).

## AI Integration & Asset Generation
As per project requirements, we heavily utilized AI to accelerate and elevate this project:
1. **AI Image Generation:** Cinematic assets (hero architecture, luxury retail corridors, aquarium, dining, and events) were generated using high-end AI models (Google DeepMind Antigravity `generate_image`) in 8k resolution to compensate for missing real-world assets. 
2. **AI Development:** AI was used to orchestrate complex GSAP pinned animations, architect the Next.js routing, and ensure flawless responsive behavior under time constraints.

## Setup Instructions

1. **Install Dependencies**
   Since this is a fresh Next.js setup, you need to install all packages first:
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Run Development Server**
   Start the application locally:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser.

## Performance Optimization Strategy
- **Smooth Scrolling:** Lenis handles scroll jank by intercepting native scroll events.
- **Animation Triggers:** Animations are strictly viewport-triggered using `useScroll`, `whileInView` and `ScrollTrigger` to minimize background computation.
- **Image Handling:** Next.js native `<Image>` component is currently simulated via standard tags for demo layout, but the architecture fully supports `next/image` lazy loading.

## Deployment
This project is heavily optimized for **Vercel**.
1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com) and import the repository.
3. The framework preset will automatically be detected as Next.js.
4. Deploy!
