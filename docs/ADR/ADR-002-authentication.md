# ADR-002 — Owner authentication strategy

- Status: PROPOSED — pending security review and owner confirmation before implementation
- Date: 2026-12-02
- Scope: Single-owner email/password authentication for a private web application

## Context

PRD V1.0 requires a secure personal account, non-public recipes, limited access and protection of credentials. IceLab Pro is not a public-registration SaaS. The selected application stack is Next.js + PostgreSQL + Drizzle, and no paid authentication provider has been authorized.

## Alternatives

| Criterion | Better Auth + Drizzle | Auth.js Credentials | Supabase Auth |
|---|---|---|---|
| Deployment model | Self-hosted library in the app | Self-hosted library in the app | Managed auth service or self-hosted Supabase |
| PostgreSQL/Drizzle fit | Official Drizzle adapter | Database adapters; Credentials flow itself does not persist users | Strong Supabase/Postgres integration; RLS is available |
| Email/password | Built-in email/password support | Custom authorize logic | Built-in password and other methods |
| Password handling | Built-in scrypt hashing; configurable alternative | Application must implement password storage/verification for Credentials | Provider-managed |
| Session storage | Database-backed sessions supported | JWT by default; database sessions with adapter for supported flows | JWT-based sessions |
| Owner-only restriction | Sign-up can be disabled; initial owner provisioning must be designed | Custom authorization and account provisioning | Signup settings can be restricted; project configuration is provider-specific |
| Provider coupling | Low; application owns its database and auth runtime | Low; application owns credential verification | Higher if using hosted Supabase Auth |
| Operational responsibility | Application team owns configuration, updates and security controls | Application team owns more credential-specific logic | Provider or self-hosted Supabase operations |

## Evidence reviewed

- Better Auth email/password and scrypt behavior: https://better-auth.com/docs/authentication/email-password
- Better Auth PostgreSQL/Drizzle integration: https://better-auth.com/docs/installation
- Better Auth database schema and session storage: https://better-auth.com/docs/concepts/database
- Auth.js Credentials provider: https://authjs.dev/getting-started/authentication/credentials
- Auth.js session strategies: https://authjs.dev/concepts/session-strategies
- Supabase Auth and JWT/RLS integration: https://supabase.com/docs/guides/auth

## Recommendation

Prefer Better Auth with its Drizzle adapter, using the existing PostgreSQL database. It offers a built-in email/password implementation, scrypt password hashing and database-backed session support without requiring a hosted identity vendor. This is the best initial fit for a self-hosted, single-owner app.

## Required controls before activation

1. Disable public sign-up in normal operation.
2. Define a one-time, owner-only account bootstrap procedure; do not leave an open registration endpoint.
3. Use database-backed sessions with explicit expiry and revocation.
4. Enforce generic login failure messages and server-side input validation.
5. Apply login rate limiting and abuse controls at the application or edge layer.
6. Use secure, HttpOnly, SameSite cookies and HTTPS in production.
7. Keep secrets outside Git and rotate them through the deployment environment.
8. Protect every data query and mutation with a server-side authenticated-owner check.
9. Define account recovery without introducing a paid email provider until the owner approves one.
10. Add authentication, authorization, session revocation and unauthenticated-access tests.
11. Request an independent cybersecurity review before production exposure.

## Open implementation questions

- Owner bootstrap method and whether an email address is available for account recovery.
- Whether account recovery will use a no-email recovery code, owner-managed reset, or a mail provider later.
- Session lifetime and idle timeout.
- Rate-limiting mechanism and hosting support.

No authentication package has been installed and no login route has been implemented under this proposal. No provider account or paid service has been created.
