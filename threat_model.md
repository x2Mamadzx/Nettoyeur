# Threat Model

## Project Overview

This project is a pnpm monorepo for Nettoyeur du Carrefour, a public-facing React/Vite website with a small Express 5 API deployed on Replit autoscale. The production deployment exposes a static web app from `artifacts/carrefour` and an API under `/api` from `artifacts/api-server`; the `artifacts/mockup-sandbox` artifact is a development-only design surface mounted at `/__mockup` and is not part of production service configuration.

Production assumptions for this scan:
- The deployment is public on the internet.
- `NODE_ENV` is `production` in production services.
- Replit terminates TLS for deployed traffic.
- The mockup sandbox is not deployed to production unless future artifact metadata changes make it reachable.

## Assets

- **Site integrity and availability** — the public web experience is the business storefront. Unauthorized content changes, malicious redirects, or prolonged outages would directly affect customers and reputation.
- **Customer contact information** — the quote/deposit flows collect names, business names, email addresses, phone numbers, and freeform notes in the browser. If these flows are later wired to a backend, those fields become sensitive customer data.
- **Application secrets and infrastructure credentials** — `DATABASE_URL`, any future API keys, and deployment configuration would allow direct access to backend systems if exposed.
- **Backend runtime and database access** — the API server imports the database package and will become a higher-value target once additional endpoints are added.

## Trust Boundaries

- **Browser to static web app** — all visitors can load the React app and interact with public routes. Client input is untrusted even when the site is informational.
- **Browser to API (`/api`)** — requests crossing into Express must be validated server-side. Today the documented production API surface is only `/api/healthz`.
- **API to PostgreSQL** — the backend has the ability to connect to Postgres through `lib/db`; any future query path must prevent injection and over-broad data access.
- **Production vs development-only artifacts** — `artifacts/mockup-sandbox` is a developer convenience environment and should normally be ignored during production scans unless artifact routing changes and makes `/__mockup` reachable in production.

## Scan Anchors

- Production web entry point: `artifacts/carrefour/src/main.tsx` with routes in `artifacts/carrefour/src/App.tsx`.
- Production API entry point: `artifacts/api-server/src/index.ts`, middleware in `artifacts/api-server/src/app.ts`, routes in `artifacts/api-server/src/routes/`.
- API contract source of truth: `lib/api-spec/openapi.yaml`.
- Shared data/network layers: `lib/api-client-react/` and `lib/db/`.
- Dev-only area to skip unless production-reachable: `artifacts/mockup-sandbox/` (`kind = "design"`, dev service only, preview path `/__mockup`).

## Threat Categories

### Tampering

The most likely tampering risks in this project are future input-handling flaws when the marketing forms are connected to backend processing. Any server endpoint added for quote submission, deposit intake, or contact workflows must validate request bodies server-side and must not trust client-side step logic, required flags, or displayed confirmation states.

Required guarantees:
- All production API endpoints MUST validate request bodies and query parameters on the server.
- Business decisions and side effects MUST be triggered only after successful server-side validation, not from client-only UI state.
- Any future database queries MUST use parameterized access through safe ORM/query-builder primitives.

### Information Disclosure

The application currently exposes a public storefront and a health endpoint. The main disclosure risks are accidental exposure of secrets, internal errors, customer-submitted contact details, or future database-backed responses that return more data than intended.

Required guarantees:
- Secrets such as `DATABASE_URL`, API keys, and auth material MUST never be embedded in client bundles or returned by API responses.
- Production errors and logs MUST avoid disclosing stack traces, cookies, bearer tokens, or other sensitive headers.
- Any future customer-submission endpoint MUST minimize stored fields and MUST not log freeform customer input unnecessarily.

### Denial of Service

The current backend surface is tiny, but any future public submission or search endpoints would be exposed to the internet because the deployment is public. Resource-intensive routes, file uploads, or third-party calls could be abused if added without limits.

Required guarantees:
- Public endpoints MUST enforce reasonable request size limits and timeouts.
- Any future unauthenticated submission endpoint MUST apply rate limiting or equivalent abuse controls.
- Server-side calls to external services MUST use bounded timeouts and fail safely.

### Elevation of Privilege

There is no current authenticated or admin production surface, so classic authorization issues are not presently in play. The main future risk is introducing privileged endpoints or database-backed features without enforcing authorization server-side.

Required guarantees:
- If authenticated or admin features are added, authorization MUST be enforced on the server for every sensitive route.
- Shared API client helpers MUST not encourage unsafe token handling in browser contexts.
- Development-only artifacts and tooling endpoints MUST remain unreachable from production routing unless intentionally promoted and reviewed.
