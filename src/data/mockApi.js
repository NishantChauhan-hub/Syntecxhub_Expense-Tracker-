// Simulates a mock API response for useEffect to "fetch"
const MOCK_TRANSACTIONS = [
  { id: 1, type: 'income',  desc: 'Salary',              amount: 45000, cat: 'Salary',        date: '2026-06-01' },
  { id: 2, type: 'expense', desc: 'Zomato order',         amount: 380,   cat: 'Food',           date: '2026-06-03' },
  { id: 3, type: 'expense', desc: 'Metro card recharge',  amount: 500,   cat: 'Transport',      date: '2026-06-05' },
  { id: 4, type: 'expense', desc: 'Amazon order',         amount: 1299,  cat: 'Shopping',       date: '2026-06-07' },
  { id: 5, type: 'expense', desc: 'Electricity bill',     amount: 1850,  cat: 'Bills',          date: '2026-06-10' },
  { id: 6, type: 'expense', desc: 'Gym membership',       amount: 1200,  cat: 'Health',         date: '2026-06-12' },
  { id: 7, type: 'income',  desc: 'Freelance project',    amount: 12000, cat: 'Salary',         date: '2026-06-15' },
  { id: 8, type: 'expense', desc: 'Movie + dinner',       amount: 960,   cat: 'Entertainment',  date: '2026-06-18' },
]

// Returns a Promise to simulate async API fetch
export function fetchTransactions() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...MOCK_TRANSACTIONS]), 600)
  })
}

export const CAT_COLORS = {
  Food:          '#f5a623',
  Transport:     '#0acf97',
  Shopping:      '#a78bfa',
  Bills:         '#60a5fa',
  Health:        '#f472b6',
  Entertainment: '#fb923c',
  Salary:        '#34d399',
  Other:         '#94a3b8',
}

export const CAT_ICONS = {
  Food:          '🍔',
  Transport:     '🚌',
  Shopping:      '🛍',
  Bills:         '💡',
  Health:        '💊',
  Entertainment: '🎮',
  Salary:        '💰',
  Other:         '📦',
}

export const CATEGORIES = Object.keys(CAT_COLORS)
