# Architecture Decisions

## Phase 1 MVP Shell

- Keep integrations mocked until the public funnel and dashboard shell are stable.
- Preserve the existing Next.js App Router, TypeScript, Tailwind, shadcn/ui, and Supabase-ready foundation.
- Use reusable presentation components for marketing pages and dashboard surfaces.
- Treat dashboard data as local mock data in `lib/mock-data` so future Supabase records can replace it cleanly.
- Do not introduce Stripe, Sanity, OpenAI, Resend, Trigger.dev, or Cal.com in Phase 1.

## Initial Supabase Schema

- Store the client portal foundation in Supabase Postgres tables for clients, projects, questionnaire responses, build tasks, edit requests, and subscriptions.
- Use `auth.users` ownership through `clients.user_id`; service-role studio/admin workflows can create and manage records later.
- Enable Row Level Security on all portal tables so authenticated clients can only read or create records tied to their own client record.
- Keep subscription records provider-neutral for now. Stripe-specific customer IDs, checkout sessions, webhooks, invoices, and billing portal logic are intentionally deferred.
