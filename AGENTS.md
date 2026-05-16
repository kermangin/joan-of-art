# AGENTS.md

## Project

This is The Joan of Art, a premium brand transformation studio and AI-powered client portal.

The product has three core offers:

1. Cocoon Consult™
   - Paid brand audit and strategy entry offer
   - Includes questionnaire, consultation scheduling, audit delivery, brand direction brief, and website blueprint

2. Winged in a Week™
   - High-ticket done-for-you website build
   - Includes build tracker and client dashboard experience

3. In Full Flight™
   - Recurring AI-powered post-launch website edit subscription
   - Minor edits are AI-assisted
   - Complex edits escalate to the studio

## Tech direction

Use:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase Auth
- Supabase Postgres
- Supabase Storage
- Stripe later
- Sanity later
- OpenAI API later
- Trigger.dev later
- Resend later

## MVP rules

Build the MVP in phases.

Do not build all integrations at once.

Phase 1 should focus only on:

- Public marketing layout
- Cocoon landing page
- Winged in a Week page
- Qualifier form UI
- Thank-you page UI
- Auth-ready dashboard shell
- Client dashboard placeholder pages
- Clean component structure
- Responsive premium editorial design

Use mock data first.

Do not implement Stripe, Sanity, OpenAI, or Trigger.dev until the base app structure is stable.

## Design direction

The visual identity should feel:

- editorial
- elegant
- bold
- refined
- strategic
- medieval-inspired but not fantasy
- premium but not generic luxury

Avoid:

- generic SaaS look
- soft pastel coaching aesthetic
- overly corporate design
- fake luxury
- cluttered dashboards

## Code standards

- Use TypeScript.
- Use reusable components.
- Keep pages clean and composed from components.
- Prefer server components unless client-side behavior is needed.
- Run lint/build checks after major changes.
- Keep copy aligned with docs/brand-positioning.md.
- Document important architecture decisions in docs/.
