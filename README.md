# Sri Khatu Naresh Plastics LLP

Corporate and B2B catalogue site running on React, TypeScript, Next.js App Router and Tailwind CSS. Figma Make provisioned Next.js/Payload for the server endpoint; the public pages are statically generated, and the site does not use Payload to store enquiries or expose a customer account. Manufacturing and material imagery is representative, not photography of the company's site or a promise of a specific grade.

## Enquiry delivery

The public site works without email credentials. The online submit button stays disabled when the server reports that email is not configured, and the official mail link remains usable.

To enable online sending, verify a sending domain in Resend and configure these **server-only** environment variables in Figma Make or your deployment environment:

- `RESEND_API_KEY` — sending access, scoped to the verified sending domain.
- `ENQUIRY_FROM_EMAIL` — verified sender address.

The API sends only to `info@srikhatunareshplastics.in` and uses the submitter's validated business email as Reply-To. A successful provider response means accepted for delivery, not confirmed inbox delivery. Verify with one real test to the business inbox before publication. The endpoint checks payload size, validates allowlisted fields, drops honeypot submissions and limits attempts per running instance. Configure provider/host-level limits on `/api/enquiry` before enabling public delivery for distributed abuse protection.

## Build and deployment

Use the Node and pnpm versions specified in `.mise.toml`. Install with `pnpm install --frozen-lockfile`. Verify types with `pnpm exec tsc --noEmit` and use `figma make verify-deploy` in an activated Make environment.

Use the connected Make publishing workflow, or on Vercel select the Next.js preset and `pnpm build` with the managed template's required platform environment available. Do not copy local secrets or replace the connected environment with dummy values. App Router handles direct route refreshes without SPA rewrites. Check the public route table, sitemap, 404, mobile navigation, material controls, reduced-motion fallback and email endpoint before attaching the official domain. No DNS or existing mail settings are changed by this repository.

Company review of legal copy and representative asset use is required before publication.

The India outline is derived from Natural Earth’s public-domain 1:110m country geometry. The map is illustrative and marks the company’s base, not claimed operating regions.
