# Interaction contracts
For each action specify trigger, precondition, pending state, success, failure, cancellation, permissions, focus and data persistence. Build this matrix before visual polish.
| Component/flow | Behavior requirements |
|---|---|
| Search | labeled field, debounced/explicit query as appropriate, cancel stale response, loading and results count, clear/reset, empty state |
| Filter | applied criteria visible, reset, URL persistence when appropriate, no unexpected loss on navigation |
| Form | native labels, field-specific help/errors, validation at meaningful time, preserve values, busy state, server errors, focus summary |
| Dialog | accessible name, initial focus, escape where safe, return focus, prevent background interaction, no accidental destructive action |
| Tabs | selected state, correct keyboard behavior, deep link if needed; don't use tabs for unrelated links |
| Menu | real buttons/links, keyboard navigation when menu semantics apply, close and restore focus |
| Data mutation | explicit scope, prevent duplicate action, report outcome, recover on network errors, optimistic UI only with rollback |
| File upload | supported types and limits, progress, failure/retry, keyboard alternative, no fake success |
| AI output | streaming state, stop/retry, partial output, sources where warranted, explicit tool/permission state |
| Auth | preserve redirects and context; error message without sensitive data; do not alter auth logic during design-only task |
Use native elements before recreating semantics. ARIA is a contract, not decoration. Reference https://www.w3.org/WAI/ARIA/apg/ and https://design-system.service.gov.uk/patterns/validation/ . Test real keyboard, pointer, touch, screen reader when available.
