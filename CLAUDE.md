# Agent Guidance

## Project Intent

This repository contains Plenum's reusable SambaSafety integration library. It should provide a typed, provider-specific adapter that Plenum products can consume through provider-neutral interfaces.

## Engineering Rules

- Use TypeScript for all product and integration code.
- Follow the provider-neutral boundary pattern used in Trace's VerifyFirst-style integrations: SambaSafety-specific request/response mapping belongs here, while consuming products should depend on stable Plenum-facing interfaces.
- Do not commit credentials, API keys, tokens, customer data, MVR documents, or example secrets.
- Secrets must come from environment variables and 1Password-managed deployment secrets in consuming apps.
- Keep request builders typed and explicit. Avoid hiding PII handling behind loose `any` payloads where practical.
- No live calls in this scaffold until credentials, environment, pricing, and PII handling are confirmed.
- MVR documents and report payloads can contain sensitive personal data. Treat them with the same private-storage discipline as Drive evidence files.

## Current Consumer Context

- First consumer: Drive by Plenum for Southeast Connections.
- Initial use case: Transactional MVR ordering and report retrieval to backfill unknown MVR data.
- Future use cases: License Monitoring, webhooks, License Verification, CDLIS, and continuous-monitoring workflows.
- Many Plenum clients may use SambaSafety, so do not bake SEC-only assumptions into core modules.

## Local Commands

```bash
npm install
npm run typecheck
```

