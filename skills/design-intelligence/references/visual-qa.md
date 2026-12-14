# Visual QA procedure
1. Build a route/state/viewport matrix, include at least representative 320/390/768/1440/1920 widths for substantial work. Use realistic fixtures and stable dates. Capture baseline and candidate under same browser/OS/font/locale/zoom/state; mask only documented nondeterministic regions.
2. Inspect screenshots at actual pixel size and thumbnail: focal point, hierarchy, alignment, margins, rhythm, type, density, color and page silhouette. Review before reading code to reduce bias. Look at transitions and long content.
3. Compare image differences using local tooling if available. A changed pixel is not a defect by itself. A no-diff result does not prove accessibility or behavior. Review visual diff regions, not just percentage.
4. Exercise primary flows, keyboard tab/shift-tab/escape/enter, focus visibility, dialogs, mobile navigation, error/empty/loading/success and permissions. Test reduced motion and text zoom.
5. Run available browser diagnostics, axe and project tests. Record exact commands, browser version, viewport, state, exit and artifact path. For performance record lab vs field distinction. No invented measurements.
6. Classify issues P0/P1/P2 and fix highest risk first; recapture after correction. Use [quality](quality.md) score only with evidence. Stop when scope gates pass or real blocker is documented.
Use scripts/audit-browser.cjs for viewport screenshots and diagnostics, scripts/compare-images.cjs for optional local pixel diff using pngjs. See [release gates](release-gates.md).
