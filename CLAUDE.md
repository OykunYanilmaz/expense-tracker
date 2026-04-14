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

This is a single-file React app — all logic lives in `src/App.jsx`. There is no router, no state management library, and no component hierarchy beyond `App`.

**State in App.jsx:**
- `transactions` — array of `{ id, description, amount, type, category, date }`. Note: `amount` is stored as a string, not a number — this is an intentional bug in the starter.
- Form state: `description`, `amount`, `type`, `category`
- Filter state: `filterType`, `filterCategory`

**Known intentional issues (part of the course):**
- `amount` stored as string causes incorrect totals (`reduce` concatenates instead of summing)
- `"Freelance Work"` is seeded as `type: "expense"` but `category: "salary"` — mismatched data
- UI styling is minimal/rough by design
