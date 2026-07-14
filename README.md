# plenum-samba

Reusable SambaSafety integration scaffolding for Plenum products.

This repo is intentionally provider-specific at the edge and provider-neutral at the consumer boundary. The first planned consumer is Drive by Plenum for SEC transactional MVR work, but the library should stay reusable for other Plenum clients that use SambaSafety.

## Current Scope

- Documentation inventory from the exported Postman collection.
- TypeScript request-descriptor scaffolding for SambaSafety capabilities.
- No live calls, no credentials, no environment assumptions.

## Source Collection

The copied Postman collection lives at `docs/sambasafety-postman-collection.json`.

## Local Commands

```bash
npm install
npm run typecheck
```

