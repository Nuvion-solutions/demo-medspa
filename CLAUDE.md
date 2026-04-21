# Lumina Aesthetics — Demo Site

## Purpose
Standalone demo site for Nuvion Solutions portfolio. Showcases AI automation
capabilities in a luxury med spa context. Deployed at medspa.nuvion-solutions.com.
This is a fictional business — Lumina Aesthetics, Miami FL.

## Parent portfolio
Nuvion Solutions (nuvion-solutions.com) — AI automation for small businesses.

## Stack
Next.js App Router + TypeScript + Tailwind + shadcn/ui + Framer Motion +
Three.js (react-three-fiber) + Anthropic SDK (hardcoded mock responses for demo)

## Aesthetic — Dark Luxury
Colors in tailwind.config.ts. Background always dark. Gold accents sparingly.
Cormorant Garamond for headings, Inter for body. Luxury breathes — use space.
Slow, smooth animations only. Never rushed.

## AI Features
All AI widgets use hardcoded mock responses (no live API calls).
To enable real calls: add ANTHROPIC_API_KEY to .env.local and update route handlers.
Model to use when live: claude-sonnet-4-5

## Conventions
- Server Components default, "use client" only for interactivity
- All AI logic in app/api/ route handlers, never client-side
- Animation variants in lib/animations.ts
- Color tokens only from tailwind.config.ts — never hardcoded
