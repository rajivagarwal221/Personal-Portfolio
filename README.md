# Rajiv Agarwal: Portfolio

Personal portfolio of Rajiv Agarwal, software engineer focused on machine learning. Live at **[rajiv-agarwal-portfolio.vercel.app](https://rajiv-agarwal-portfolio.vercel.app/)**.

## Highlights

- 3D hero scene with React Three Fiber and a custom cursor, grain and magnetic buttons
- Scroll-driven project showcase with featured work (Rocket Land, Yojana Sarthi and more)
- Experience timeline, stats and a scrolling tech marquee
- Contact form that emails you through Gmail SMTP (`/api/contact`)
- SEO: generated Open Graph image, `sitemap.xml` and `robots.txt`
- Smooth scrolling with Lenis and animation with Framer Motion

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Three.js / React Three Fiber / Drei, Framer Motion, Lenis, Nodemailer.

## Getting started

```bash
git clone https://github.com/rajivagarwal221/Personal-Portfolio.git
cd Personal-Portfolio
npm install
cp .env.example .env.local   # GMAIL_USER and GMAIL_APP_PASSWORD for the contact form
npm run dev                  # http://localhost:3000
```

## Editing content

All text lives in [`src/data/portfolioData.ts`](src/data/portfolioData.ts): stats, experience, projects and links. Project images go in `public/`.

## Project structure

```text
src/app/              page, layout, contact API route, OG image, sitemap, robots
src/components/canvas 3D scene
src/components/ui     hero, navbar, project scroll, contact, footer and effects
src/data/             portfolio content
public/               portrait and project images
```

## Deploy

Deployed on Vercel. Add `GMAIL_USER` and `GMAIL_APP_PASSWORD` in the project's environment variables.
