# Release gates
| Gate | Required evidence | Failure treatment |
|---|---|---|
| Scope | diff + list of preserved constraints | revert unintended business/auth/API/brand changes |
| Primary journeys | actual test or documented manual exercise | P0 block |
| States | route-state matrix with evidence | P1 for important missing state |
| Visual | reviewed screenshots of key pages at representative widths | unverified if unavailable; not a visual pass |
| Responsive | no document overflow, appropriate reflow and accessible internal scrolling | P1 |
| A11y | automated subset plus manual focus, zoom, contrast, semantics | P0/P1 depending impact |
| Performance | actual baseline and after where available, no unjustified heavy dependencies | report regression and tradeoff |
| Engineering | build/lint/types/tests applicable to stack | report and fix attributable failure |
| Evidence | source URLs/dates, exact test outcomes, open risks | no fabricated results |
Suggested design readiness 85/100 with complete evidence and no P0/P1. Do not use the score as a substitute for scope or acceptance. A design-only delivery has different evidence than a working site; mark inapplicable gates with reason. No merge/deploy without user authorization.
