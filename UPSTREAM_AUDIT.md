# World Monitor Upstream Audit

Audit date: 2026-08-11
Snapshot: `snapshots/worldmonitor`
Decision: build a clean, narrow MVP; do not transplant the upstream runtime or provider inventory.

## Executive conclusion

World Monitor is an advanced, broad situational-awareness platform, not a small vertical starter kit. Its strongest reusable product lesson is the chain from heterogeneous observations to spatial context, alerting, convergence, freshness, and evidence. Its largest commercialization risk for this task is source scope: the upstream data catalog records 530 active hosts and explicitly leaves 516 in `terms-review`. That is incompatible with claiming a commercially cleared pharmaceutical feed without provider-by-provider review.

SignalWatch therefore reimplements only the product workflow with synthetic data. No upstream source code, dataset, generated code, `.git`, environment file, build cache, topology file, model weight, or provider credential is copied.

## Repository and architecture

Evidence:

- `AGENTS.md` describes a Vite/TypeScript SPA, 183 top-level component files, 229 service modules/domain directories, 80+ Edge endpoint entries, a Tauri desktop app, and Railway relay/seed services.
- `ARCHITECTURE.md` and `docs/architecture.mdx` describe browser panels, Proto-first APIs, seed jobs, adaptive polling, cache hydration, map engines, and multiple deployment surfaces.
- `package.json` identifies version 2.10.0, `AGPL-3.0-only`, and a large test/build/deployment toolchain.

Assessment: the upstream system is feature-rich but far beyond the minimum vertical proof. Trimming it would leave high operational and compliance complexity and obscure the core paid workflow.

## Data sources

Evidence:

- `docs/data-sources.mdx` spans real-time layers, Telegram, rocket alerts, GPS interference, security advisories, aviation, conflict, protests, climate, displacement, infrastructure, news, prediction markets, provider credits, and an observed-host inventory.
- The catalog states 530 active upstream hosts: 290 structured/API, 268 feed, and 30 operational-status hosts.
- The same catalog states 516 entries remain `terms-review` and should be confirmed before redistribution or commercial-use claims.
- `AGENTS.md` reports 35 freshness-tracked source groups and seed processes that write canonical and bootstrap cache keys.

Assessment: engineering reachability and upstream attribution are not the same as commercial-use clearance. No live source is imported into SignalWatch. A production pharmaceutical product requires a much smaller approved registry with legal receipts per provider.

## Map chain

Evidence:

- `src/components/MapContainer.ts` is a 1,600+ line renderer orchestrator that chooses DeckGL on desktop, D3/SVG on mobile, or globe.gl, lazy-loads renderers, preserves data across renderer switches, applies entitlement gates, and coordinates many domain overlays.
- `src/components/Map.ts` is a 4,400+ line D3/TopoJSON implementation with extensive marker, layer, popup, clustering, time-range, and performance logic.
- `src/components/DeckGLMap.ts`, `src/components/GlobeMap.ts`, and `src/config/map-layer-definitions.ts` add WebGL/globe paths and variant/entitlement layer configuration.

Assessment: the map implementation is mature but tightly coupled to the broad upstream domain model. SignalWatch uses a code-native schematic SVG with no external map tile or boundary dataset. It proves selection and evidence context without inheriting political-boundary, asset-license, bundle, or WebGL complexity.

## Alert chain

Evidence:

- `src/services/breaking-news-alerts.ts` gates RSS alerts by importance, recency, source tier, startup grace, per-event cooldown, global cooldown, and local-storage deduplication; OREF alerts follow a separate urgent path.
- The service dispatches `wm:breaking-news` events and can forward notification payloads.
- `src/components/BreakingNewsBanner.ts` caps concurrent alerts, prioritizes critical alerts, supports dismiss timers, and reveals the source panel.

Assessment: the upstream alert UX has useful anti-noise patterns, but its alert origins and delivery paths are not appropriate to copy into a pharmaceutical demo. SignalWatch exposes ranked signals and owned actions only; real notifications remain a production gate.

## Aggregation and evidence chain

Evidence:

- `src/services/signal-aggregator.ts` normalizes multiple event types into `GeoSignal`, deduplicates, clusters by country, computes convergence scores from source-type diversity/count/severity, and rolls up regional convergence.
- `src/services/cross-source-signals.ts` calls a typed intelligence service behind a circuit breaker with a 15-minute persistent cache.
- `src/app/data-loader.ts` coordinates many panels and data domains.

Assessment: convergence is valuable, but count-based multi-source scoring does not by itself satisfy regulated evidence needs. SignalWatch makes source rows and scoring inputs visible, separates observation from recommendation, and keeps the synthetic caveat prominent.

## Cache and freshness chain

Evidence:

- `src/services/persistent-cache.ts` uses Tauri storage, IndexedDB, then localStorage fallbacks and retains update timestamps.
- `server/_shared/redis.ts` distinguishes cache hit, miss, and error; uses timeouts, environment prefixes, envelopes, atomic TTL writes, and pipeline operations.
- `server/gateway.ts` defines browser/CDN cache tiers from live/no-store through daily, plus stale-while-revalidate and stale-if-error behavior.
- `src/shared/public-rpc-cache.ts` restricts public shared caching to known paths and normalized query contracts.
- `docs/architecture.mdx` describes bootstrap hydration, negative sentinels, adaptive polling, circuit breakers, and seed metadata.

Assessment: the upstream cache strategy is sophisticated and operationally justified. The synthetic MVP has no runtime data cache because inventing one would create a fake production claim. `ARCHITECTURE.md` records the required future adapter/cache contract, including tenant scope and visible stale state.

## Deployment chain

Evidence:

- `vercel.json` maps the SPA, API, docs, MCP/A2A/OAuth, generated content, and host variants on Vercel.
- `Dockerfile` builds the frontend and Edge handlers, installs a reduced runtime dependency set, and serves nginx plus a Node sidecar under supervisord.
- `docker-compose.yml` adds Redis, an HTTP Redis proxy, relays, and credential-bearing environment configuration.
- `.github/workflows/`, `scripts/railway-services.json`, and Railway reconciliation scripts manage a broad fleet of seeds and services.
- `src-tauri/tauri.conf.json` packages the desktop application.

Assessment: these deployment modes are not copied. SignalWatch is one static build plus an optional unprivileged nginx container. Production ingestion, queues, durable actions, authentication, and source health require a separately designed backend.

## License

Evidence:

- `package.json` declares `AGPL-3.0-only`.
- `LICENSE` identifies World Monitor and preserves Copyright (C) 2024-2026 Elie Habib before the GNU AGPL v3 text.
- `README.md` states that commercial use and SaaS are permitted only when AGPL obligations are followed and highlights network source availability.

Assessment: there is no basis for a closed-source relicense. SignalWatch is released as `AGPL-3.0-only`, preserves upstream attribution in `NOTICE.md`, identifies the 2026-08-11 modification/implementation date, and exposes a source-code link in the UI. Operators must comply with AGPL section 13 for modified network deployments.

## Reuse ledger

| Category | Reused? | Treatment |
| --- | --- | --- |
| Runtime source modules | No | Clean React/TypeScript implementation |
| Map assets/topology | No | New schematic SVG, no boundaries or tiles |
| Source/provider data | No | Six fictional synthetic signals |
| Generated API/proto code | No | No backend in MVP |
| Environment/secrets | No | No runtime secrets or variables |
| Build cache/model weights | No | Excluded |
| Git history | No | Fresh repository |
| Product concepts | Studied | Upstream credited; modifications disclosed |
| AGPL text/posture | Yes | Full license and AGPL-3.0-only metadata |

## Go/no-go

- **Public source repository:** go, after clean-tree security and license checks.
- **Public synthetic demo:** go; every record is labeled synthetic and no external data is fetched.
- **Commercial live-feed deployment:** no-go until each enabled source has explicit terms review and the production security gates in `BOUNDARIES.md` are complete.
- **Closed-source SaaS fork:** no-go under the chosen AGPL-3.0-only posture.
