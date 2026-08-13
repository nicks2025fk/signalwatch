# Fidelity and Browser QA Ledger

Baseline: `docs/superpowers/specs/2026-08-11-signalwatch-design.md`
Desktop render: `docs/demo-desktop.png`
Action render: `docs/demo-action.png`
Mobile render: `docs/demo-mobile.png`

Image Gen was attempted twice and failed because the built-in service returned a network error. No CLI/API-key fallback was used. The written design system is the accepted baseline; there is no generated concept image to compare. Browser screenshots were inspected with `view_image` at original resolution.

| Check | Baseline | Render evidence | Result |
| --- | --- | --- | --- |
| App anatomy | Quiet header, filter rail, map, evidence drawer, timeline | All five regions fit in the 1536×1024 viewport | Match |
| Container model | Open canvas and rails, no bento grid or glass cards | One framed map, hairline-divided rails, one purposeful action frame | Match |
| Palette | Deep ink, cool white, cyan/amber/coral semantics | Tokens remain distinct at desktop and mobile | Match |
| Typography | 12-14px controls, 24-29px title, tabular scores | Control text is deliberate; scores and times align | Match |
| Map treatment | Schematic, non-political, six markers, selected pulse | Six visible markers, routes, legend, zoom controls, selected label | Match |
| Evidence | Score inputs, source rows, thesis, recommendation | Three source rows and inputs visible for default signal | Match |
| Core state | Signal selection and action ownership | `demo-action.png` shows Vietnam selected and `Open · QA Team` | Match |
| Responsive | Filters collapse to horizontal rail; drawer stacks below map | 390×844 capture has no document-level horizontal overflow | Match |
| Motion/accessibility | Restrained marker/sweep cue; reduced-motion support | CSS animations are scoped and disabled by media query | Match |

## Above-the-fold copy lock

Allowed copy from the user brief and accepted written design: `SignalWatch`, `Pharma intelligence`, `Radar`, `Signals`, `Watchlists`, `Synthetic demo data`, `Export brief`, `Scope`, `Risk lens`, `Region`, `Signal type`, `Severity`, `Reset filters`, `Live workspace`, `Pharma policy & supply radar`, `Policy`, `Supply`, `Logistics`, `Decision evidence`, the selected synthetic signal title, source rows, score inputs, recommendation, owner control, `Create action`, and the AGPL source link.

Diff result: no extra marketing claim, vanity metric, customer proof, pricing, real-time claim, hero eyebrow, decorative badge, or unrelated product area was added.

## Material issues fixed

- Replaced the IAB high-level screenshot output, which returned a tiled JPEG with a `.png` extension, with CDP PNG capture from the same verified tab.
- Reduced native horizontal scrollbar weight on the mobile filter and timeline rails.
- Confirmed the document itself has no mobile horizontal overflow.

## Intentional deviations

- No Image Gen concept image exists because the built-in service failed twice. The CLI fallback was not authorized and would require an API credential.
- The map is intentionally schematic rather than geographically exact, avoiding an external topology asset and political-boundary claims.
