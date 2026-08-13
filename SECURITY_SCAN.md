# Security and release preflight receipt

Initial scan: 2026-08-11

Publication rescan: 2026-08-13

Scope: the clean-room SignalWatch product repository only. The scan did not read or copy unrelated workspaces, private company data, browser state, credentials, or the upstream `.git` directory.

## Result

The public source package passed the local release preflight. No tracked secrets, credential-like files, external symlinks, model weights, build caches, or unknown dependency licenses were found. The npm advisory database reported zero known vulnerabilities.

This receipt covers a synthetic-data frontend. It does not approve any live third-party data feed for commercial use.

## Checks performed

- Reviewed all 41 tracked publication paths, the staged diff, and the reachable commit tree.
- `git diff --cached --check`: passed.
- Tracked symlink mode scan: zero results.
- Absolute local-path scan: zero results.
- Cross-project provenance scan: no files or content from unrelated projects, private user directories, or customer directories.
- Sensitive filename scan for environment files, private keys, cookies, credentials, wallets, proxy material, activation keys, and common key containers: zero results.
- Content scan for PEM private-key blocks and common GitHub, OpenAI, AWS, Slack, Google, and related credential formats: zero results.
- Artifact scan for nested `.git`, `node_modules`, `dist`, caches, generated TypeScript build metadata, model weights, and binary checkpoints: zero tracked results.
- Unexpected tracked files larger than 5 MB: zero results.
- Commit author and committer use the authenticated GitHub account's `users.noreply.github.com` privacy address; no personal email address is reachable from the publication branch.
- `npm audit --audit-level=high`: zero vulnerabilities.
- Dependency metadata review: 163 packages, zero unknown licenses. Declared licenses were MIT, MIT-0, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC, MPL-2.0, BlueOak-1.0.0, and CC0-1.0.
- `npm run typecheck`: passed.
- `npm test`: 13 tests passed across 3 files.
- `npm run build`: passed; a production bundle was generated locally.
- Browser verification: desktop and mobile layouts loaded, timeline selection updated the evidence drawer, and an action was created with a synthetic owner. No browser console warnings or errors were observed.

## License boundary

SignalWatch is published under `AGPL-3.0-only`. The upstream WorldMonitor attribution and the network-service source obligation are documented in `NOTICE.md`, `README.md`, and `BOUNDARIES.md`. No live upstream provider catalog or provider payload was copied. Source-by-source rights review remains mandatory before a live commercial integration is enabled.

## Tool limitations and non-blocking deviations

- Gitleaks was not installed, so the repository was checked with focused filename and content-pattern scans plus manual staged-diff review.
- During the 2026-08-13 publication rescan, the bundled runtime did not provide npm, so the advisory service was not queried again. `package-lock.json` was unchanged from the 2026-08-11 zero-vulnerability audit.
- Docker CLI was present, but the local Docker daemon was not running. The container image therefore was not built or started during this preflight. The production web build and real browser preview were independently verified.
- ImageGen was attempted for the initial concept exploration but its service call failed. The implemented written design became the baseline, and the checked-in screenshots were captured from the real application.

These deviations do not introduce an unresolved license or secret-exposure concern. They are recorded so local completion is not confused with container or cloud deployment validation.
