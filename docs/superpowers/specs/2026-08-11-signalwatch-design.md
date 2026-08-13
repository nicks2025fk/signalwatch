# SignalWatch Product Design

## Decision

Build SignalWatch as a clean, independent React application for pharmaceutical policy and supply-chain teams. The MVP uses synthetic data and a simplified logistics map to prove one paid workflow: detect a material signal, inspect its evidence, and convert it into an owned action.

The delegated brief already authorizes implementation and gives discretion to choose one of three vertical scenarios. This document records that decision rather than asking for another approval gate.

## Options considered

1. **Trim the World Monitor fork.** Fastest path to feature volume, but it would retain a very large architecture, broad source risk, deployment complexity, and extensive AGPL-derived surface.
2. **Clean implementation with explicit attribution (selected).** Rebuild only the workflow needed for the vertical MVP, retain the upstream attribution and AGPL-3.0-only posture, and avoid copying runtime code, secrets, caches, weights, or source datasets.
3. **Static sales prototype.** Lowest effort, but it would not prove filters, evidence review, action creation, export, or testable risk logic.

## Commercial position

SignalWatch sells decision speed and accountability, not a generic news map. The initial buyer is a pharmaceutical regulatory, procurement, or overseas-risk team. A paid deployment would combine licensed/public policy feeds with customer-approved supplier and route exposure, then deliver evidence-backed alerts, a shared risk queue, action ownership, audit history, and exportable briefs.

The local MVP proves the product loop with synthetic events only. It makes no claim that live monitoring, customer integrations, automated compliance decisions, or production-grade source licensing are already available.

## Primary workflow

1. A user filters the radar by region, signal type, and severity.
2. The user selects a marker or timeline row.
3. The evidence drawer shows the signal thesis, score components, sources, timestamps, and confidence.
4. The user creates a recommended action and assigns an owner.
5. The action state is reflected in the drawer and exported decision brief.

## Information architecture

- **Quiet header:** SignalWatch, product context, synthetic-data disclosure, export action.
- **Filter rail:** region, signal type, and severity controls plus reset.
- **Radar canvas:** simplified, non-political world silhouette, routes, markers, legend, zoom affordance, and an accessible marker list.
- **Evidence drawer:** risk score, impact thesis, evidence list, recommendation, owner, and action status.
- **Signal timeline:** chronological ranked queue that shares selection state with the map.

On narrow screens, filters become a horizontal bar, the map remains the first visual, and the evidence drawer stacks below it as a sheet-like section.

## Visual system

- Background: deep ink `#071018`; surfaces `#0d1923` and `#11222e`.
- Text: cool white `#edf5f7`; muted `#94a9b3`.
- Policy: cyan `#55c6d9`; high risk: amber `#f1b657`; urgent disruption: coral `#ff776d`.
- Typography: system grotesk stack with tabular numerals for scores and timestamps.
- Container model: one open map canvas, rails, lists, and hairline dividers; no bento grid or glassmorphism.
- Controls: 12-14px deliberate UI typography, 8px radius, visible focus ring, no decorative pills.

The Image Gen concept step was attempted twice and failed with a service network error. No CLI fallback or API credential was used. This written system is therefore the accepted implementation baseline, and the browser render becomes the visual reference artifact.

## Architecture

- `src/domain/`: pure types, risk scoring, filtering, action creation, and brief generation.
- `src/data/`: synthetic pharmaceutical policy, supply, and logistics fixtures with explicit disclosure.
- `src/components/`: focused UI modules for shell, filters, map, evidence, and timeline.
- `src/App.tsx`: state composition only.
- `tests/`: domain and user-flow tests using real components.

The MVP has no server, authentication, telemetry, external fetch, cookies, or local secret handling. Static hosting is sufficient. A future backend adapter may implement ingestion and cache contracts without changing the domain model.

## Data flow and caching boundary

Synthetic fixture -> validation/domain model -> filters and risk ranking -> shared selected signal -> evidence/action state -> exported brief.

No production cache is included. The documented production boundary is: source adapters normalize licensed inputs; ingestion uses source-specific freshness and negative-cache windows; immutable evidence references are retained; user-facing reads may use stale-if-error only when freshness is visible; auth and entitlement checks fail closed. This is intentionally not simulated as a fake backend.

## Error handling

- Empty filter results show an explicit empty state and reset action.
- Unknown signal identifiers do not create actions.
- Brief generation requires a known signal and escapes user-controlled owner text.
- Synthetic status is always visible in the product and exports.
- Network failures do not exist in the MVP because it performs no network requests.

## Test strategy

- Unit tests cover deterministic risk scoring, severity thresholds, filter combinations, action creation validation, and brief output.
- Component tests cover selecting a signal, filtering the queue, creating an action, and the synthetic-data disclosure.
- Build, TypeScript, lint, dependency audit, secret scanning, symlink checks, and browser screenshots gate publication.

## License and attribution

The repository is distributed as `AGPL-3.0-only`. It preserves the upstream World Monitor copyright and links in `NOTICE.md`, identifies SignalWatch modifications and their date, and explains that operators who make a modified network service available must offer the corresponding source as required by AGPL section 13. SignalWatch does not claim to be the original World Monitor project or an official upstream product.
