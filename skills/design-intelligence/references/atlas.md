# Design intelligence: transferable patterns
Dated source review: 2026-12-15. These observations refer to public documentation, not undocumented internal decisions or a pixel-level audit of every consumer product. For actual client work compare current product screenshots and journeys.

| Reference / observed practice | Transferable decision | Do not transfer blindly | Test |
|---|---|---|---|
| Gravity UI: spacing tokens, separate table package in v8 | unify spacing semantics; select data primitive by workload | adopting library in unrelated stack; deprecated UIKit table | dense rows, widths, scrolling, keyboard |
| Taiga UI: table filters and pagination as separate modules | make search, filtering, page size and result count predictable | Angular syntax in React; filtering only visible page when server owns dataset | combined filters, reset, no results, page changes |
| Plasma: semantic tokens and adaptive typography | maintain named type roles; change values by context and theme | bundling proprietary fonts or assuming system values suit another brand | long Cyrillic, zoom, dark theme, compact display |
| Geist: high-contrast color roles and typographic modifiers | restrained surfaces, repeatable type hierarchy, semantic numeric treatment | monochrome-only identity for every company | state contrast, status labels, variable content |
| Apple HIG: layout adapts to safe areas and direction; text size influences layouts | reflow and prioritize content; stack labels when needed | native platform typography and controls as literal web spec | enlarged text, safe area, landscape, RTL |
| GOV.UK: answer review and linked validation recovery | let users verify consequential data and fix errors in place | long government flows for low-risk quick actions | return to field, preserve input, clear focus |
| Carbon: distinct table toolbar and batch actions | one visible selection state and scope, explicit batch feedback | enterprise density on promotional pages | select all meaning, undo, empty/error |
| Ant Design: shared layout scales and adaptable sider | shared geometry, responsive navigation without squeezing content | copying fixed-size example indiscriminately | sidebar open/close at intermediate width |

Sources:
- https://gravity-ui.com/design/branding/module
- https://gravity-ui.com/libraries/uikit
- https://gravity-ui.com/libraries/table
- https://taiga-ui.dev/components/table-filters/
- https://taiga-ui.dev/components/table-pagination/
- https://plasma.sberdevices.ru/ui/design/typography/
- https://plasma.sberdevices.ru/ui/design/tokens/
- https://vercel.com/geist/colors
- https://vercel.com/geist/typography
- https://developer.apple.com/design/human-interface-guidelines/layout
- https://developer.apple.com/design/human-interface-guidelines/typography
- https://design-system.service.gov.uk/patterns/check-answers/
- https://design-system.service.gov.uk/patterns/validation/
- https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines
- https://ant.design/components/layout/

## Synthesis by job
Transactional UI: focus on error prevention, meaningful values, predictable navigation, confirmation and recovery; draw from GOV.UK and fintech patterns.
Operational UI: use compact but legible rows, filters, stable shell, tokens and functional empty states; draw from Gravity, Taiga, Carbon, Geist and Ant.
Storytelling: use editorial hierarchy, intentional image crop, meaningful rhythm and brand identity; apply Apple layout principles without mimicking the brand.
Do not declare a design successful because its reference looks expensive. Test the new product's tasks, content and devices.
