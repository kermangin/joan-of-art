# MVP Build Brief — The Joan of Art

## Goal

Create the first working MVP shell for The Joan of Art.

This should not be the final app. It should be a clean, beautiful, extendable foundation.

## Build these routes first

### Public pages

- `/`
  - Brand homepage
  - Introduce The Joan of Art
  - Explain the transformation studio positioning
  - Lead toward Cocoon Consult™

- `/cocoon`
  - Landing page for Cocoon Consult™
  - Explain the audit, blueprint, DIY/DFY paths, and dashboard access

- `/winged-in-a-week`
  - Landing page for Winged in a Week™
  - Explain the one-week DFY website build
  - Include placeholder CTA for application/sign-up

- `/qualifier`
  - Six-question qualifier form UI
  - No backend yet; store state locally or mock submit

- `/thank-you/cocoon`
  - Confirmation page after Cocoon booking
  - Explain dashboard access
  - Present Cocoon Credit and 30 days free In Full Flight™ offer

- `/thank-you/winged-in-a-week`
  - Confirmation page for website build
  - Explain build tracker and next steps

### Dashboard pages

- `/dashboard`
  - Client dashboard overview
  - Show mock project status, next step, files, and build progress

- `/dashboard/questionnaire`
  - Questionnaire UI placeholder

- `/dashboard/audit`
  - Cocoon audit delivery placeholder

- `/dashboard/blueprint`
  - Website blueprint placeholder

- `/dashboard/build-tracker`
  - Winged in a Week build tracker placeholder

- `/dashboard/edit-requests`
  - In Full Flight™ edit request UI placeholder

- `/dashboard/billing`
  - Subscription/billing placeholder

## UI requirements

Use a premium editorial layout.

Use Tailwind and shadcn/ui components.

Create reusable components for:

- Site header
- Footer
- Hero section
- Offer card
- CTA block
- Dashboard sidebar
- Dashboard card
- Status badge
- Progress tracker
- Form field wrapper

## Important

Use mock data only.

Do not connect Stripe, OpenAI, Sanity, or Trigger.dev yet.

Do not overbuild.

The goal is a polished foundation that can later receive real auth, database, CMS, AI edits, and billing.
