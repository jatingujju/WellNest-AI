# Project memory

## Product intent & audience

- WellNest AI — consumer wellness & lifestyle web app; tagline "Your Personal AI Wellness Companion."
- Phase 1 is frontend-only and complete: public marketing site, auth screens, and a mock-data dashboard preview. Backend phases (auth wiring, AI APIs, payments) were deferred; backend work now beginning.
- Positioned as a general wellness tool, not medical: no diagnoses, treatment claims, or medicine recommendations; disclaimers required throughout.
- Audience: consumers building daily wellness habits (mood, sleep, habits, journaling, AI guidance).

## Brand personality & voice

- Premium, calm, supportive wellness-tech tone — encouraging, never clinical or hype-driven.
- AI framed as a "reflective companion," explicitly not a doctor or therapist.
- Dashboard data labeled as demonstration data until real backend data is live.

## Visual design & UX direction

- Palette: Deep Navy #101D2D, Dark Teal #163D42, Mint Accent #6FE0C1, Warm Background #F5F7F5, Lavender #E8DDF5, Text #263B45, White.
- Typography: Sora (headings) + Inter (body).
- Style: rounded cards, subtle shadows, spacious layouts, hover states, fade-in animations, mobile-first responsive, accessible contrast.
- Reusable component system: Navbar, Footer, Buttons, Cards, dashboard widgets, charts, forms, Sidebar.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + lucide-react only (per `.bolt/prompt`); no extra UI/icon packages. `@/` alias (= `src/`) for imports.
- Routing: react-router with public pages, auth pages (frontend-only for now), and dashboard routes (Overview, Mood, Sleep, Habits, Journal, AI Assistant, Reports, Settings).
- Pricing uses placeholder prices with monthly/annual toggle; no payment integration. Sign up / login currently open the demo dashboard.
- AI assistant replies are scripted demo responses; Reports downloads locked behind Premium framing.
- Tailwind 3.4.17 + PostCSS 8.5.30 installed and compatible — do not change/downgrade for CSS issues. Known `@apply` limitation with custom `DEFAULT`-shade aliases (e.g. `bg-warm`, `text-ink`): replace those aliases in `@apply` with plain CSS. This fixed a prior blank-preview / PostCSS error.
- Production build, typecheck, and lint pass; remaining non-blocker: three Fast Refresh warnings in the router utility file (acceptable).
- User has an existing self-created Supabase project named `wellnest-ai` and wants it connected via the official flow. Constraints: no Bolt-managed database creation, no file modifications by the assistant, no secrets requested/exposed in chat.
- Guidance given for the official connect flow (Bolt Pro/Teams): Project settings → Applications → Supabase Connect → authorize via Supabase OAuth → Database icon → Advanced → Connect → select `wellnest-ai` → Connect project. Avoid "Claim" (only for moving a Bolt-managed DB); note that connecting replaces any existing Bolt DB connection. Availability is confirmed by the user seeing Database → Advanced → Connect.

## Open questions & assumptions

- Assumed user is on a Bolt Pro/Teams plan (integration availability not directly verifiable by the assistant); awaiting confirmation that Connect flow succeeded.
- Real brand assets, actual pricing values, legal-reviewed privacy text, and disclaimers still pending.
- Fast Refresh warnings in the router utility: suppress or refactor later.
- Next steps after successful connection: wire auth + data persistence to `wellnest-ai`, then AI integration — awaiting user confirmation.