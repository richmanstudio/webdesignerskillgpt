# Evidence-based design rubric (100 points)
Score each category 0–5 (0 unusable, 1 severe, 2 weak, 3 adequate, 4 strong, 5 excellent with evidence); weighted points = weight * score / 5. Unknown is null, not 0 or 5. Do not normalize unknown into a fake 100. Record evidence and improvement per category.
| Category | Weight | Evidence |
|---|---:|---|
| UX/task completion | 20 | main journeys, error recovery, real controls |
| Composition/hierarchy | 15 | screenshots, focal point, rhythm, density |
| Typography/localization | 10 | actual fonts, Cyrillic, long copy |
| Visual identity/originality | 10 | rationale, brand coherence, anti-slop |
| System consistency | 10 | tokens, component states, cross-route screenshots |
| Responsive/input | 10 | viewport matrix, touch, keyboard |
| Accessibility | 10 | axe + manual contrast/focus/zoom checks |
| Performance | 10 | field or labeled lab metrics, regressions |
| Engineering fidelity | 5 | build/test, functional contracts, no fake interactions |
Score is subjective in visual categories, measured only where evidence exists. Suggested readiness: >=85/100 with all dimensions assessed, no P0/P1 defects in agreed scope and no critical regression. 95+ requires exceptional evidence, not optimism. User may choose other threshold.
## Hard gates
P0: broken primary journey, serious security/privacy regression, blocked keyboard task, data loss or inaccessible essential content. P1: relevant broken state, document overflow, substantial contrast failure, misleading content, major layout regression. P2: polish, minor spacing or stylistic consistency. Any unresolved P0/P1 blocks ready claim. Accessibility certification needs broader human testing; a passing script is not WCAG conformance.
## Checklist
Baseline and after same routes/state; screenshot visual review; mobile/tablet/desktop/wide, theme, reduced motion; loading/error/empty/success; keyboard focus/order/escape; labels, contrast, target sizes, text zoom, 320 reflow; real API/data flows; build/lint/type/test as relevant; inspect network and performance; compare source diff and approved scope. Label pass/fail/unverified/N/A individually with reasons.
Use scripts/audit-browser.cjs for optional viewport diagnostics and screenshots. Use scripts/score.py for weighted arithmetic. Neither can judge aesthetic quality or certify completion. Manual visual review must occur after automatic checks.

## Extended review
Use [visual QA](visual-qa.md) and [release gates](release-gates.md). For cross-market evidence see [atlas](atlas.md). Grade actual output, not how persuasive its rationale sounds. Separate manual reviewer score from automatic findings.
