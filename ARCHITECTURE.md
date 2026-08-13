# Architecture

## MVP system

```text
synthetic fixture
      |
      v
domain validation and risk score
      |
      +--> region/type/severity filters
      |
      +--> shared map and timeline selection
      |
      v
evidence drawer --> owned action --> Markdown decision brief
```

The application is a static React + TypeScript bundle. It has no backend, authentication, cookies, telemetry, service worker, runtime environment variables, or external fetch. This is a deliberate proof boundary, not a mock claim of a production ingestion system.

## Module ownership

| Area | Responsibility |
| --- | --- |
| `src/domain/types.ts` | Stable signal, evidence, filter, and action contracts |
| `src/domain/risk.ts` | Deterministic score, risk bands, and ranked filtering |
| `src/domain/actions.ts` | Owner normalization, action creation, and decision briefs |
| `src/data/synthetic-signals.ts` | Explicitly fictional pharmaceutical scenarios |
| `src/components/FilterRail.tsx` | Region/type/severity scope controls |
| `src/components/RadarMap.tsx` | Non-political schematic map and marker selection |
| `src/components/EvidenceDrawer.tsx` | Evidence, score inputs, recommendation, and action state |
| `src/components/SignalTimeline.tsx` | Ranked chronological queue sharing map selection |
| `src/App.tsx` | Composition and local UI state only |

## Risk contract

The demo score is transparent and deterministic:

```text
severity * 12
+ exposure * 0.25
+ confidence * 15
- min(freshness hours, 24) * 0.5
```

The result is rounded and clamped to 0-100. This is a product interaction model, not a validated pharmaceutical risk model. A production model requires governance, versioning, calibration evidence, human override, and an audit trail.

## Production ingestion boundary

A production system should add adapters behind the existing `Signal` contract:

```text
approved source adapters
      |
      v
license + provenance gate
      |
      v
normalization / dedupe / entity resolution
      |
      v
source-specific cache and freshness policy
      |
      v
evidence store + scoring version
      |
      v
authenticated tenant API
```

Required properties:

- every source has documented commercial-use, caching, retention, attribution, and redistribution rights;
- the evidence object retains source identity, observation time, retrieval time, confidence, and immutable provenance;
- cache keys include all request-varying parameters and tenant scope;
- source failures are distinguished from empty results;
- negative caching and exponential backoff prevent retry storms;
- stale-if-error is allowed only when users can see source age and stale state;
- authorization, entitlement, and tenant isolation fail closed;
- actions and exports use append-only audit records.

## Deployment

`npm run build` produces `dist/`. The included multi-stage Dockerfile builds with a locked dependency graph and serves static files through unprivileged nginx on port 8080. `nginx.conf` adds a single-page fallback, immutable asset caching, security headers, and a `/healthz` response.

## Deliberate exclusions

- no copied World Monitor source modules, assets, source inventories, or topology data;
- no live provider integrations or implied redistribution rights;
- no customer, patient, supplier, SKU, or company-confidential data;
- no AI model, model weight, prompt service, or model API key;
- no billing, authentication, database, or notification delivery;
- no automated compliance or medical decision.
