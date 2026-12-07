# Project memory

## Product intent & audience

- WellNest AI — consumer wellness & lifestyle web app; tagline "Your Personal AI Wellness Companion."
- Phase 1 is frontend-only and now complete (7/7 tasks): public marketing site, auth screens, and a mock-data dashboard preview. All backend phases (Supabase, auth, AI APIs, payments) explicitly deferred.
- Positioned as a general wellness tool, not medical: no diagnoses, treatment claims, or medicine recommendations; disclaimers required throughout.
- Audience: consumers building daily wellness habits (mood, sleep, habits, journaling, AI guidance).

## Brand personality & voice

- Premium, calm, supportive wellness-tech startup tone — encouraging, never clinical or hype-driven.
- AI framed as a "reflective companion," explicitly not a doctor or therapist.
- All dashboard data labeled as demonstration data.

## Visual design & UX direction

- Palette: Deep Navy #101D2D, Dark Teal #163D42, Mint Accent #6FE0C1, Warm Background #F5F7F5, Lavender #E8DDF5, Text #263B45, White.
- Typography: Sora (headings) + Inter (body).
- Style: rounded cards, subtle shadows, spacious layouts, hover states, fade-in animations, mobile-first responsive, accessible contrast.
- Reusable component system: Navbar, Footer, Buttons, Cards, dashboard widgets, charts, forms, Sidebar.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + lucide-react only (per `.bolt/prompt`); no extra UI/icon packages.
- `@/` path alias (= `src/`) for module imports.
- Routing: react-router with public pages (Home, Features, How It Works, Pricing, Privacy placeholder), auth pages (Sign Up, Login, Forgot Password — frontend only), and dashboard routes (Overview, Mood, Sleep, Habits, Journal, AI Assistant, Reports, Settings).
- Pricing uses placeholder prices with monthly/annual toggle; no payment integration. Sign up / login open the demo dashboard (no real auth).
- AI assistant replies are scripted demo responses with suggested prompts.
- Reports page: weekly/monthly summaries, downloads locked behind Premium framing.
- Tailwind 3.4.17 + PostCSS 8.5.30 are the installed versions and are compatible — do not change/downgrade dependencies for CSS issues.
- Known Tailwind 3 limitation: `@apply` fails on custom `DEFAULT`-shade aliases (e.g. `bg-warm`, `text-ink`) at base level; fix pattern is replacing those aliases in `@apply` with equivalent plain CSS. This resolved the prior blank preview / PostCSS compile error.
- Prior interrupted build (unwired app entry, stale CSS error) fully fixed; production build and typechecking pass, lint clean after removing unused imports.
- Remaining known non-blockers: three Fast Refresh warnings in the router utility file (acceptable).

## Open questions & assumptions

- Real brand assets (logo, illustrations) still needed; currently icons/graphics only.
- Actual pricing values, legal-reviewed privacy policy text, and real disclaimers pending.
- Fast Refresh warnings in the router utility are unresolved but non-blocking; decide whether to suppress or refactor later.
- Next likely phase: real accounts + data persistence, then AI integration — awaiting user confirmation.