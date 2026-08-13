# SignalWatch

SignalWatch is an evidence-backed pharmaceutical policy and supply-chain action radar. It turns a material signal into a traceable decision: filter the radar, inspect evidence, assign a response, and export a brief.

![SignalWatch desktop radar](docs/demo-desktop.png)

> **Demo boundary:** every event, source, organization, score, timestamp, and recommendation in this repository is synthetic. This repository does not provide live monitoring, medical advice, legal advice, or a compliance determination.

## Why this product

Generic monitoring tools optimize for more feeds. Pharmaceutical risk teams need a smaller decision loop: what changed, why it matters to an exposed product or route, what evidence supports it, who owns the next action, and what was decided.

The paid product thesis is a team workspace for regulatory affairs, procurement, and overseas-risk functions:

- licensed/public policy and operational sources normalized into one evidence contract;
- customer-approved supplier, SKU, route, and market exposure;
- risk ranking with visible inputs and freshness;
- shared action ownership and audit history;
- exportable briefs and governed integrations.

The local MVP proves the interaction and domain model only. Live source licensing, customer data integrations, authentication, durable audit history, and production alert delivery remain gated work.

## Run locally

Requirements: Node.js 22.12 or newer.

```bash
npm ci --ignore-scripts
npm run dev
```

Open the local URL printed by Vite. For production output:

```bash
npm run typecheck
npm test
npm run build
npm run preview
```

## Core demo flow

1. Filter by region, signal type, or high severity.
2. Select a marker or timeline item.
3. Review the score inputs and source-level evidence.
4. Enter an owner and create the recommended action.
5. Export a Markdown decision brief.

The product is keyboard accessible, responsive, and performs no network requests or telemetry calls.

## Architecture and boundaries

- [Architecture](ARCHITECTURE.md)
- [Product and security boundaries](BOUNDARIES.md)
- [World Monitor upstream audit](UPSTREAM_AUDIT.md)
- [Attribution and modifications](NOTICE.md)
- [Design specification](docs/superpowers/specs/2026-08-11-signalwatch-design.md)
- [Fidelity ledger](docs/FIDELITY_LEDGER.md)

## Deployment

The app is static after `npm run build` and can be served from any static host. A container option is included:

```bash
docker build -t signalwatch .
docker run --rm -p 8080:8080 signalwatch
```

No environment variables or secrets are required for the synthetic MVP.

## License and upstream disclosure

SignalWatch is released under **AGPL-3.0-only**. Commercial use is permitted under that license, but the copyleft and source-availability requirements still apply. In particular, operators who modify the program and let users interact with it over a network must offer the corresponding source as required by AGPL section 13.

SignalWatch is an independent clean implementation created after studying the AGPL-licensed [World Monitor](https://github.com/koala73/worldmonitor) project by Elie Habib. It is not an official World Monitor product, does not claim upstream authorship, and does not copy upstream runtime code or datasets. See [NOTICE.md](NOTICE.md) for attribution and the modification statement.

Copyright (C) 2026 SignalWatch contributors.
