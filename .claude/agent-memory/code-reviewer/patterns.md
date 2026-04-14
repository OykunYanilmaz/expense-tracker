---
name: Codebase Patterns & Anti-patterns
description: Recurring issues, conventions, and architectural decisions found across the expense tracker components. Last confirmed on full-codebase review 2026-04-14.
type: project
---

## Confirmed conventions
- Event handler definitions named `handle*`, props named `on*` — consistently followed
- Form state is owned locally in TransactionForm (separate useState per field, not a single object)
- `transactions` state lives in App.jsx and is passed down; no state management library
- Seeded transactions use hardcoded dates (2025-01-xx); new transactions use `new Date().toISOString()`
- Category list is a plain string array duplicated in TransactionForm and TransactionList — no shared constants file exists
- `CATEGORY_COLORS` map duplicated in TransactionList and SpendingChart — no shared constants file

## Open anti-patterns (confirmed still present as of 2026-04-14 full review)
- `categories` array copy-pasted verbatim between TransactionForm.jsx and TransactionList.jsx — DRY violation
- `CATEGORY_COLORS` map copy-pasted verbatim between TransactionList.jsx and SpendingChart.jsx — DRY violation
- No PropTypes on any component (App, Summary, TransactionForm, TransactionList, SpendingChart)
- No `<label>` elements on any form inputs in TransactionForm — accessibility blocker
- Expensive computations run on every render without useMemo: totals in Summary, filter chain in TransactionList, reduce in SpendingChart
- `window.confirm` used for delete confirmation inline in JSX (TransactionList) — not testable, inaccessible
- `handleAdd` in App.jsx uses spread `[...transactions, transaction]` not functional updater — stale-closure risk
- Amount formatting options object recreated inline on every render in TransactionList (minor)
- No empty-state message in TransactionList when filtered results are zero
- No NaN guard on `parseFloat(amount)` in TransactionForm; negative amounts not blocked
- `fmt` helper defined inside Summary render body every render; should be module-level constant
- `id: Date.now()` in TransactionForm is collision-prone under rapid submission
- `handleDelete` in App.jsx uses non-functional updater form (same stale-closure risk as handleAdd)
- Inline style objects in SpendingChart (tooltipStyle at module level is fine; empty-state p tag has inline style)
- SpendingChart empty-state paragraph uses inline style instead of a CSS class

## Performance summary
- Summary.jsx: two separate filter+reduce passes could be one reduce; no useMemo
- TransactionList.jsx: two sequential .filter() calls on every render; no useMemo
- SpendingChart.jsx: filter+reduce on every render; no useMemo

**Why:** Full codebase review pass — use as baseline for incremental PR reviews going forward.
**How to apply:** When reviewing individual files, cross-reference these patterns to avoid re-flagging already-known issues unless they have been fixed.
