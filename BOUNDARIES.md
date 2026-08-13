# Product and Security Boundaries

## Data

- All bundled signal and evidence records are fictional synthetic examples.
- No files, state, or credentials from unrelated projects, private user directories, or customer directories are used.
- The application makes no network requests after its static assets load.
- There are no cookies, local-storage records, analytics events, or third-party scripts.

## Source licensing

The World Monitor catalog records 530 active upstream hosts and says 516 entries remain `terms-review`. SignalWatch therefore does **not** copy that catalog into a commercial feed product and does not claim those providers are cleared for commercial ingestion or redistribution.

Before any provider is connected, a human owner must record:

1. provider and dataset identity;
2. API/feed terms and license version;
3. commercial-use permission;
4. caching, derived-data, retention, and redistribution rights;
5. required attribution and link behavior;
6. geographic or field-of-use restrictions;
7. credential owner, rate limit, and deletion obligations.

Unknown or conflicting rights fail closed: the source stays disabled.

## Security

- No secrets are required, accepted, or documented as sample values.
- `.env*` files, logs, build output, dependency folders, and local reports are ignored.
- User-entered action owners are normalized and React escapes rendered text.
- Export is generated locally as Markdown; no content is transmitted.
- The schematic map avoids political-boundary claims and external map tiles.
- CI runs typecheck, tests, build, and a high-severity dependency audit.

## Production gates

The MVP must not be marketed as production-ready until all of the following exist and are independently verified:

- licensed live sources and provenance receipts;
- tenant authentication and authorization;
- encrypted durable storage and tenant isolation tests;
- append-only action/audit history;
- source health, freshness, gap, and stale-data indicators;
- rate limiting, abuse controls, backup/restore, and incident response;
- privacy review and retention/deletion controls;
- validated scoring governance and human override;
- accessibility, browser, load, and disaster-recovery testing;
- AGPL corresponding-source offer for the exact network-deployed version.

## Claims

Allowed: “interactive synthetic MVP”, “evidence-to-action workflow”, “local static demo”.

Not allowed: “live intelligence”, “real-time coverage”, “validated compliance”, “production alerting”, “customer-proven”, or any real outcome metric without fresh external evidence.
