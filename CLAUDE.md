# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start dev server at http://localhost:5173
npm run build     # Production build
npm run lint      # Run ESLint
npm run preview   # Preview production build
```

## Architecture

There is no router, no state management library. `App.jsx` owns the `transactions` state and passes it down to three child components:

- **`Summary.jsx`** — receives `transactions`, computes and displays `totalIncome`, `totalExpenses`, and `balance`
- **`TransactionForm.jsx`** — owns its own form state (`description`, `amount`, `type`, `category`), calls `onAdd(transaction)` prop when submitted
- **`TransactionList.jsx`** — receives `transactions`, owns its own filter state (`filterType`, `filterCategory`), renders the filtered table

Transaction shape: `{ id, description, amount, type, category, date }` where `amount` is a number, `type` is `"income"` or `"expense"`, and `category` is one of `["food", "housing", "utilities", "transport", "entertainment", "salary", "other"]`.

**Known intentional issues (part of the course):**
- `"Freelance Work"` is seeded as `type: "expense"` but `category: "salary"` — mismatched data
- UI styling is minimal/rough by design
