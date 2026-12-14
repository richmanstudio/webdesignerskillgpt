# Design Intelligence 2026 — 1.0.0

An open, evidence-led Agent Skill for senior web design, art direction, product UX, frontend delivery and visual QA. Russian and global reference traditions; no mandatory paid tools, design framework or MCP server. Designed for capable coding agents including Codex; not a model fine-tune.

## Install (Codex)

Clone this repository, then copy the entire `skills/design-intelligence` directory to your project's `.agents/skills/design-intelligence` or to your user-level `~/.agents/skills/design-intelligence`. Restart/reload the agent if needed. On Windows use the equivalent user home directory.

```sh
git clone https://github.com/richmanstudio/webdesignerskillgpt.git
mkdir -p .agents/skills
cp -R webdesignerskillgpt/skills/design-intelligence .agents/skills/
```

PowerShell, from the target project:
```powershell
git clone https://github.com/richmanstudio/webdesignerskillgpt.git
New-Item -ItemType Directory -Force .agents/skills | Out-Null
Copy-Item -Recurse webdesignerskillgpt/skills/design-intelligence .agents/skills/
```

Invoke: `$design-intelligence Redesign this dashboard, preserve all functional flows, and verify in the browser.`
Russian: `$design-intelligence Проведи редизайн сайта на уровне ведущих российских и международных продуктов. Сохрани функциональность, проверь все состояния и адаптивность.`

Other agents: import the complete directory according to their Agent Skills instructions. Chat-only use: provide SKILL.md and relevant references; browser/terminal tasks require those capabilities.

## What it does
Research → design strategy → art direction → UX and system → implementation → evidence-based visual review → correction. Four modes: Designer, Art Director, Frontend Engineer, Auditor. It never imposes one aesthetic on every product.

## Verification
```sh
python3 skills/design-intelligence/scripts/validate.py
python3 -m unittest discover -s tests -v
```
Browser audit (optional, using Playwright already installed in the target project): copy `scripts/audit-browser.cjs` into that project, then run `node audit-browser.cjs http://localhost:3000/ ./design-audit`. Install compatible Playwright and its browsers if absent; see official docs. The script is diagnostic, not proof of WCAG compliance.

Read [evaluation protocol](evals/README.md) and [coverage](docs/coverage.md). Version 1.0 is a feature-complete skill package; comparative model benchmark results are not yet established. Source links are a curated research starting point, not copied brand manuals. Verify current versions and live interfaces during each project.

MIT license for original content; third-party sources and trademarks retain their respective rights.

## Advanced resources
- [Documented design atlas](skills/design-intelligence/references/atlas.md) and [December 2026 evidence](skills/design-intelligence/references/research-2026.md).
- [Original working examples](skills/design-intelligence/examples/README.md): open gallery.html locally.
- [Release and visual QA](skills/design-intelligence/references/release-gates.md).
- [Evaluation guide](skills/design-intelligence/references/evaluation.md).

## Optional advanced diagnostics
Use a disposable test workspace with compatible Node.js and installed Playwright browsers. No tools below are needed for loading the skill.

```sh
npm install --no-save playwright@1.58.2 axe-core@4.10.3 pngjs@7.0.0
npx playwright install chromium firefox webkit
DI_BROWSERS=chromium,firefox,webkit DI_THEMES=both DI_AXE=1 node skills/design-intelligence/scripts/audit-browser.cjs http://localhost:3000 ./design-audit
node skills/design-intelligence/scripts/compare-images.cjs before.png after.png diff.png
python3 skills/design-intelligence/scripts/benchmark.py reviewed-trials.json
node --test tests/scripts.test.cjs
node tests/gallery-browser.cjs
```
PowerShell: set environment variables with `$env:DI_AXE = '1'`, `$env:DI_BROWSERS = 'chromium,firefox,webkit'` before the command. Audit only authorized URLs; screenshots can contain private information. The theme matrix sets the browser preference, not the application's own theme switch. Pixel diff measures change, not quality. For benchmark input see [trial template](evals/trial-template.json); replace all placeholders with measured reviews. CI pins Ubuntu 24.04 for the selected Playwright version.
