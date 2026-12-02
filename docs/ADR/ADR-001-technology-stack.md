# ADR-001 — Initial technology stack

- Status: Accepted for MVP implementation; deployment and authentication decisions remain open
- Date: 2026-12-02
- Decision owner: Project Owner
- Engineering analysis: AIDE

## Context

IceLab Pro is a private, single-owner responsive web application. It needs interactive recipe design, server-side persistence, deterministic scientific calculations, versioned recipes and production batches, Arabic/English localization, and portability between hosting providers. Core formulation must not depend on an AI service. No paid provider is authorized by the PRD.

## Application framework comparison

| Criterion | Next.js App Router | React + Vite SPA |
|---|---|---|
| Application shape | Integrated React framework with server and client components | Client-side app and build tool; backend must be added separately |
| Server-side data access and secrets | Built into the application model | Requires a separate API/server or backend service |
| Interactive recipe designer | Supported through client components | Supported directly |
| Deployment portability | Portable Node.js deployment; platform-specific features are optional | Static frontend is highly portable; backend remains separate |
| Fit for IceLab Pro | One application boundary can host UI and server operations | Two application boundaries unless paired with a backend |

Decision: Next.js App Router with TypeScript. Its integrated server/client model fits a private data-oriented application and avoids introducing a separate backend service in the first release. Vite remains a strong option for a frontend-only SPA, but is less compelling when secure server-side data access is required.

## Database comparison

| Criterion | PostgreSQL | SQLite |
|---|---|---|
| Integrity and transactions | Strong relational database with constraints and transactions | Strong relational capabilities for embedded/local workloads |
| Concurrent server access | Designed for concurrent server workloads | Write concurrency is more constrained |
| Backup and portability | Standard logical backup and portable SQL workflows | Simple file portability, with care around live backups |
| Hosting | Requires a PostgreSQL service | Embedded, but persistent disk and deployment topology matter |
| Fit for product | Strong fit for cloud-persisted records across devices | Attractive for local-first or single-machine deployment |

Decision: PostgreSQL. Although the owner is the only user, the product is a browser-accessed web application expected to retain recipe history and batches reliably across devices. PostgreSQL offers robust constraints and transaction semantics while remaining provider-neutral. No hosted database vendor is selected.

## Data access comparison

| Criterion | Drizzle ORM | Prisma ORM |
|---|---|---|
| Query model | TypeScript-first, SQL-like and relational APIs | Schema-first ORM with generated client |
| SQL visibility | Explicit SQL-oriented model | Higher-level model abstraction |
| Migrations | Drizzle Kit generates SQL migrations | Prisma Migrate manages schema migrations |
| Fit for product | Inspectable SQL and explicit data boundaries | Strong schema-driven developer workflow |

Decision: Drizzle ORM with PostgreSQL. Its SQL-oriented approach keeps persistence behavior inspectable. Migrations must be committed artifacts; production schema changes require a controlled release procedure.

## Selected MVP baseline

- Next.js App Router
- React and TypeScript
- PostgreSQL
- Drizzle ORM and Drizzle Kit
- Zod for validation at trust boundaries
- Vitest for deterministic domain tests
- Playwright for browser acceptance tests when the first end-to-end workflow is added
- Accessible semantic components and CSS design tokens; no paid UI service dependency
- Node.js runtime; deployment provider undecided

## Decisions deliberately left open

- Authentication/session implementation and secret management
- Hosting provider and deployment topology
- Managed PostgreSQL provider
- Backup destination, retention and restore cadence
- AI provider (not required for MVP)
- External equipment integrations

These require separate decisions and must not be inferred from this ADR.

## Consequences and controls

1. Keep domain calculations in pure TypeScript modules with no framework, database or AI imports.
2. Keep database access behind repository/service boundaries.
3. Store recipe and batch quantities in canonical mass units (grams internally); localize display units only at the UI boundary.
4. Use database transactions for recipe-version creation and batch snapshots.
5. Record formula/model version and input provenance for scientific results.
6. Run migrations in CI against a disposable PostgreSQL service where available.
7. This ADR does not authorize deployment or infrastructure purchases.

## References

- Next.js App Router: https://nextjs.org/docs/app
- Next.js server/client components: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Vite guide (alternative): https://vite.dev/guide/
- PostgreSQL documentation: https://www.postgresql.org/docs/current/
- Drizzle PostgreSQL setup: https://orm.drizzle.team/docs/get-started/postgresql-new
- Drizzle overview: https://orm.drizzle.team/docs/overview
