# CLAUDE.md – Power House Gym Ramallah

## Tech Stack
- Next.js 15 (App Router), TypeScript strict, Tailwind CSS 4, Framer Motion
- Sanity.io (headless CMS), next-intl (i18n + RTL)
- React Hook Form + Zod, Resend (email), Vercel hosting

## Non-negotiable
- Mobile-first, RTL using logical properties, all text from translation files
- Performance: FCP<1.5s, LCP<2.5s, CLS<0.1
- Images: next/image with WebP/AVIF
- WhatsApp fixed bottom bar (mobile) + floating button (desktop)

## Folder Structure
- `/src/app/[locale]/` – pages
- `/src/components/ui` – buttons, cards
- `/src/components/sections` – hero, gender selector, etc.
- `/src/lib/sanity` – client and queries
- `/src/messages` – en.json, ar.json
- `/sanity/schemas` – all document types (trainer, classSession, etc.)

## First Task (from spec)
Implement Hero section + gender selection cards (Men, Women, Mixed) with accent colors, RTL, bilingual, tests.
