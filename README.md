# SpendWise — Expense Tracker

A responsive expense tracker built with **Vite + React**, created as Project 1 for the Syntecxhub Web Development Internship.

## Features

- Add income and expense transactions with category, amount, and date
- View a live balance summary with budget progress bar
- Category breakdown with proportional bars
- Filter transactions by type (all / income / expense)
- Delete individual transactions
- Data seeded from a simulated async mock API

## React Hooks Used

| Hook | Where | Purpose |
|---|---|---|
| `useState` | `App.jsx` | Manages `transactions`, `loading`, `filterType`, `toastMsg` |
| `useEffect` | `App.jsx` | Fetches initial data from mock API on mount (simulates async API call) |
| `useRef` | `App.jsx`, `AddTransaction.jsx` | Stable toast timer reference; auto-focus on description input after each add |
| `useMemo` | `App.jsx` | Derives `income`, `expense`, `balance`, and `categoryTotals` — recalculates only when `transactions` changes |
| `useCallback` | `App.jsx` | Memoizes `handleAdd`, `handleDelete`, `handleFilterChange` so child components receive stable function references |

## Project Structure

```
src/
├── data/
│   └── mockApi.js          ← Simulated async API + constants
├── components/
│   ├── Header.jsx/.css
│   ├── SummaryCards.jsx/.css
│   ├── CategoryBreakdown.jsx/.css
│   ├── TransactionList.jsx/.css
│   ├── AddTransaction.jsx/.css   ← useRef for focus management
│   └── Toast.jsx/.css
├── App.jsx                 ← All 5 hooks live here
├── App.module.css
├── index.css               ← Global design tokens (CSS custom properties)
└── main.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Tech Stack

- React 18
- Vite 5
- CSS Modules (no external UI library)
