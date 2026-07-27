# NetPath

NetPath is an English networking learning platform built around a simple loop:
learn the concept, solve focused problems, verify hands-on labs, and test exam
readiness. The current development milestone covers CCNA 200-301 v1.1; the
content model is designed to extend to CCNP and CCIE.

## Read this before changing the product

[`docs/NETPATH_PRODUCT.md`](docs/NETPATH_PRODUCT.md) is the source of truth for
product decisions, content quality, information architecture, data design, and
future webpage work. Read it before making product or interface changes.

## Current development scope

- 24 English beginner guides across six CCNA domains.
- 58 plain-English networking vocabulary definitions for new learners.
- 100 classified problems with hints, explanations, and exact guide links.
- 12 external Packet Tracer, CML, or real-device labs with pasted-output checks.
- 3 timed mock exams.
- Public learning content and optional ChatGPT sign-in for saved progress.
- D1-backed users, progress, submissions, exams, and English editorial content.
- Draft, review, publish, archive, and revision workflow for editors.

This repository is currently development-first. Do not publish a production
deployment until the content and core workflows have completed review.

## Local development

Requirements:

- Node.js 22.13 or newer.
- npm.

Install and start:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

After a production build, `npm start` runs the Cloudflare-compatible output
locally through Wrangler.

Useful targeted commands:

```bash
npm run check
npm run lint
npm run db:generate
```

Run `npm run build` only when a stable milestone needs a full production-build
verification. Routine development should use focused checks.

## Data and authentication

- `.openai/hosting.json` declares the logical `DB` D1 binding.
- `db/schema.ts` defines the application schema.
- `drizzle/` contains generated SQL migrations.
- Public pages work anonymously.
- Dashboard, saved progress, submissions, and editorial actions use ChatGPT
  sign-in helpers in `app/chatgpt-auth.ts`.
- Authorization is enforced on the server; a client-visible role is never
  treated as proof of access.

## Content standards

Networking content must be checked against the current Cisco exam blueprint,
official Cisco documentation, applicable RFCs, or other primary standards.
Learner-facing guides show their sources and last technical review date. NetPath
is independent and is not sponsored or endorsed by Cisco.
