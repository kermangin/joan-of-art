# The Joan of Art — Recommended Tech Stack

## Summary Recommendation

The best technical direction for **The Joan of Art** is to build it as a **custom web app plus AI-powered client portal**, not as a pure no-code website.

Recommended stack:

```txt
Next.js + TypeScript
Tailwind CSS + shadcn/ui
Supabase
Sanity
Stripe Billing
OpenAI API + Vercel AI SDK
Cal.com
Resend + React Email
Trigger.dev
Vercel
Sentry
```

This stack supports the full business model described in the brand strategy:

1. A premium public-facing brand and sales funnel.
2. A private client dashboard for Cocoon Consult™, Winged in a Week™, and In Full Flight™.
3. An AI-powered post-launch website maintenance system.
4. Recurring subscription revenue through In Full Flight™.
5. Human escalation for more complex requests.

---

## Why This Should Be a Custom Web App

The Joan of Art is not just a marketing website. The offer structure includes:

- **Cocoon Consult™** as a paid brand audit and strategy entry point.
- **Winged in a Week™** as the done-for-you website build.
- **In Full Flight™** as an AI-powered post-launch subscription.
- A client dashboard from day one.
- Questionnaires, scheduling, audit delivery, website blueprints, build tracking, edit requests, and subscription management.

That makes this a hybrid of:

- service business
- productized agency
- client portal
- AI-assisted operations platform
- lightweight SaaS

A no-code website builder could launch the brand quickly, but it will become limiting once the business needs gated dashboards, AI edit workflows, structured content updates, permissions, subscriptions, and client-specific automation.

The technical foundation should be built around the long-term product value: **the portal and AI-powered post-launch edit system**.

---

## Recommended Stack by Layer

| Layer | Recommended Tool | Purpose |
|---|---|---|
| Frontend and app framework | **Next.js + TypeScript** | Public site, client dashboard, API routes, protected portal, AI workflows |
| Styling and UI | **Tailwind CSS + shadcn/ui** | Fast, premium, editorial interface design |
| Database | **Supabase Postgres** | Clients, projects, questionnaires, audits, build tracker, edit requests, subscriptions |
| Authentication | **Supabase Auth** | Secure login and client-specific dashboard access |
| File storage | **Supabase Storage** | Client uploads, brand assets, audit files, blueprints, deliverables |
| CMS | **Sanity** | Structured website content that AI can safely update |
| AI layer | **OpenAI API + Vercel AI SDK** | Audit assistance, copy generation, edit classification, structured AI actions |
| Payments | **Stripe Billing** | Cocoon payments, Winged in a Week™ payments, In Full Flight™ subscriptions |
| Scheduling | **Cal.com** | Cocoon Consult™ booking flow |
| Email | **Resend + React Email** | Transactional emails and automated client updates |
| Background jobs | **Trigger.dev** | AI jobs, webhook processing, follow-ups, retries, scheduled workflows |
| Hosting | **Vercel** | Deployment and hosting for the Next.js app |
| Monitoring | **Sentry** | Error tracking, performance monitoring, production stability |

---

## Core Architecture

The platform should be organized around three main surfaces:

```txt
1. Public website
   - Marketing pages
   - Cocoon landing page
   - Winged in a Week™ page
   - Qualifier form
   - Offer-specific thank-you pages

2. Client dashboard
   - Login
   - Questionnaire
   - Consultation scheduler
   - Audit delivery
   - Brand direction brief
   - Website blueprint
   - Build tracker
   - Files and deliverables
   - In Full Flight™ edit requests
   - Billing and subscription management

3. Studio admin
   - Client overview
   - Project status
   - Audit workspace
   - AI-generated notes
   - Build tracker management
   - Edit request review
   - Human escalation queue
```

---

## Public Website

Build the public site in **Next.js**.

Recommended pages:

```txt
/
 /cocoon-consult
 /winged-in-a-week
 /in-full-flight
 /apply
 /thank-you/cocoon
 /thank-you/winged-in-a-week
 /login
```

The public site should handle:

- brand storytelling
- offer education
- Cocoon Consult™ purchase flow
- Winged in a Week™ application flow
- qualifier form
- thank-you page logic
- offer incentives
- SEO pages
- founder-facing thought leadership

The key funnel mechanics should be controlled in code, especially:

- Cocoon Credit
- 30 days free In Full Flight™
- Winged in a Week™ qualifier flow
- dashboard access after booking
- In Full Flight™ add-on logic

---

## Client Dashboard

The client dashboard is central to the promise that “handing it off feels like handing it off.”

Recommended dashboard sections:

```txt
/dashboard
/dashboard/questionnaire
/dashboard/bookings
/dashboard/cocoon-audit
/dashboard/brand-brief
/dashboard/website-blueprint
/dashboard/build-tracker
/dashboard/files
/dashboard/edit-requests
/dashboard/billing
```

### Dashboard Features

The dashboard should include:

- client onboarding
- questionnaire submission
- Cocoon Consult™ booking details
- audit delivery
- brand direction brief
- website blueprint
- Winged in a Week™ build tracker
- project milestone visibility
- file uploads and deliverables
- In Full Flight™ edit request submission
- Stripe billing portal access

### Why This Matters

The brand strategy promises clarity, fewer revision loops, and a stronger handoff experience. The dashboard is where that promise becomes operational.

Instead of clients chasing emails or asking for status updates, everything lives in one place.

---

## AI-Powered Edit System

The most important product feature is **In Full Flight™**.

Do **not** let AI freely edit live websites in version one.

Instead, use a controlled workflow:

```txt
1. Client submits an edit request.
2. AI classifies the request.
3. AI checks the request against the client’s brand brief.
4. AI creates a structured edit proposal.
5. The system generates a preview.
6. Human review happens when needed.
7. Approved changes are published to the CMS.
8. Complex requests escalate to the studio.
```

### Edit Request Categories

AI should classify requests into categories such as:

```txt
minor_copy_edit
image_swap
content_update
seo_metadata_update
testimonial_update
faq_update
pricing_update
complex_section_change
new_page_request
strategy_review_required
studio_escalation
```

### Risk Levels

Each AI edit should receive a risk level:

```txt
low
medium
high
```

Recommended rules:

| Risk Level | Example | Action |
|---|---|---|
| Low | Fix typo, update small copy, swap approved image | AI draft + quick approval |
| Medium | Rewrite headline, change CTA, update positioning copy | Human review required |
| High | Add new section, restructure page, change offer, new page | Studio escalation |

---

## Why Sanity Is Important

The AI edit system should not update raw code.

It should update structured CMS fields.

For example, a homepage should be stored like this:

```txt
Homepage
- hero.headline
- hero.subheadline
- hero.ctaLabel
- hero.ctaUrl
- problemSection.heading
- problemSection.body
- offers[]
- testimonials[]
- faq[]
- seo.title
- seo.description
```

Then AI can propose precise changes like:

```json
{
  "request_type": "minor_copy_edit",
  "risk_level": "low",
  "requires_human_review": true,
  "target": {
    "page": "homepage",
    "field": "hero.headline"
  },
  "current_value": "Your wellness brand deserves better.",
  "proposed_value": "Your transformation deserves a presence that matches it.",
  "reason": "The proposed copy is more aligned with the approved brand messaging."
}
```

This keeps the system safer, more predictable, and easier to approve.

The design remains controlled by the studio. The content becomes flexible enough for AI-assisted updates.

---

## Suggested Database Model

Use **Supabase Postgres** for the application database.

Recommended core tables:

```txt
users
organizations
clients
projects
offers
bookings
questionnaire_responses
audit_reports
brand_briefs
website_blueprints
build_tasks
edit_requests
edit_request_messages
ai_edit_patches
subscriptions
invoices
files
notifications
```

### Permissions Model

Use organization-based permissions:

```txt
organization
  -> clients
  -> projects
  -> files
  -> edit requests
  -> subscriptions
```

Each client should only be able to see their own:

- dashboard
- files
- questionnaire
- audit
- blueprint
- build tracker
- edit requests
- subscription information

Use Supabase Row Level Security to enforce these rules.

---

## Stripe Billing Structure

Use **Stripe Billing** for:

```txt
Cocoon Consult™
- one-time payment

Winged in a Week™
- deposit, invoice, or custom checkout flow
- pricing may remain hidden until application approval

In Full Flight™
- monthly subscription
- optional add-on
- first month free incentive
```

### Stripe Events to Handle

Use webhooks for:

```txt
checkout.session.completed
customer.subscription.created
customer.subscription.updated
customer.subscription.deleted
invoice.paid
invoice.payment_failed
```

### What Stripe Should Trigger

When a client buys Cocoon Consult™:

```txt
1. Create client account.
2. Create project record.
3. Send dashboard invite.
4. Unlock questionnaire.
5. Send booking link.
6. Display Cocoon thank-you offer.
```

When a client starts Winged in a Week™:

```txt
1. Create build project.
2. Activate build tracker.
3. Notify studio.
4. Send week-ahead overview.
5. Offer or activate In Full Flight™.
```

When a client subscribes to In Full Flight™:

```txt
1. Activate edit request access.
2. Set subscription status.
3. Start first-month-free logic if applicable.
4. Send onboarding email.
```

---

## AI Use Cases

Use AI for:

- Cocoon audit first drafts
- positioning summary generation
- story gap analysis
- website blueprint generation
- copy suggestions
- SEO title and description drafts
- client edit request classification
- minor content edits
- internal studio handoff notes
- client-facing progress summaries
- escalation summaries

Do not use AI as the final decision-maker for:

- brand strategy
- creative direction
- offer architecture
- major page restructuring
- high-stakes client communication
- publishing risky edits without approval

The brand strategy says AI is the engine, not the identity. The product should reflect that.

---

## Background Jobs and Automation

Use **Trigger.dev** for longer-running and retryable workflows.

Recommended jobs:

```txt
generate-cocoon-audit-summary
generate-brand-brief
generate-website-blueprint
process-edit-request
create-ai-edit-patch
send-dashboard-invite
send-booking-reminder
send-post-consult-followup
sync-stripe-status
publish-approved-cms-change
notify-studio-of-escalation
```

This avoids overloading the main app and makes automations easier to monitor.

---

## Email System

Use **Resend + React Email**.

Recommended email templates:

```txt
Cocoon booking confirmation
Dashboard invite
Questionnaire reminder
Consultation reminder
Audit ready
Brand brief ready
Website blueprint ready
Winged in a Week™ approved
Build started
Build progress update
Site launched
In Full Flight™ activated
Edit request received
Edit request completed
Edit request escalated
Payment failed
Subscription cancelled
```

The emails should sound like the brand: direct, warm, sharp, and confident.

---

## MVP Build Plan

### Phase 1 — Sales Engine

Build first:

```txt
Next.js marketing site
Cocoon Consult™ landing page
Winged in a Week™ page
Qualifier form
Stripe checkout for Cocoon
Cal.com booking integration
Cocoon thank-you page
Dashboard invite automation
```

Goal:

> Turn visitors into paid Cocoon clients and qualified Winged in a Week™ leads.

---

### Phase 2 — Client Dashboard

Build next:

```txt
Client login
Questionnaire
Booking details
Audit delivery
Brand direction brief
Website blueprint
Build tracker
File uploads
Basic notifications
```

Goal:

> Make the client experience feel organized, premium, and low-maintenance.

---

### Phase 3 — In Full Flight™ V1

Build next:

```txt
Stripe subscription
Edit request form
AI request classification
AI edit draft
Human approval
Sanity content patch
Preview link
Publish button
Escalation queue
```

Goal:

> Deliver the AI-powered post-launch maintenance promise safely.

---

### Phase 4 — Advanced Automation

Add later:

```txt
AI audit assistant
AI copy assistant
Brand-trained client chatbot
Automatic edit previews
Usage limits by subscription tier
More granular edit permissions
Team member roles
Internal analytics dashboard
```

Goal:

> Increase scale without weakening creative quality or client trust.

---

## What to Avoid

### Avoid Building the Whole Platform on WordPress

WordPress can work for brochure sites, but it is not ideal for this business model because the platform needs:

- premium dashboard UX
- client-specific permissions
- AI workflows
- structured edit approvals
- subscription access
- project tracking
- clean escalation logic

Too much of the system would depend on plugins and workarounds.

### Avoid Letting AI Edit Live Sites Directly

In the beginning, AI should generate proposed edits, not instantly publish them.

Use:

```txt
AI draft
preview
approval
publish
```

not:

```txt
client asks
AI edits live site immediately
```

This protects the brand, the client, and the studio.

### Avoid Treating In Full Flight™ Like a Simple Support Retainer

In Full Flight™ should feel like a product.

That means:

- clear subscription access
- dashboard-based requests
- visible request status
- AI classification
- clear escalation rules
- structured turnaround expectations
- recurring value

---

## Final Recommendation

The best stack for The Joan of Art is:

```txt
Next.js
TypeScript
Tailwind CSS
shadcn/ui
Supabase
Sanity
OpenAI API
Vercel AI SDK
Stripe Billing
Cal.com
Resend
Trigger.dev
Vercel
Sentry
```

This stack is strong because it supports the full promise:

> Show the founder what is missing, build it if they want the studio to take over, then keep the website moving without making them dependent on an agency for every small change.

The technical strategy should be:

```txt
Structured content
controlled AI edits
human escalation
subscription access
premium client dashboard
```

That gives The Joan of Art the foundation to become both a high-conviction transformation studio and an AI-powered post-launch website management product.
