import { useState, useEffect, useRef, useMemo, useCallback } from 'react'

import { fetchTransactions } from './data/mockApi'
import Header from './components/Header'
import SummaryCards from './components/SummaryCards'
import CategoryBreakdown from './components/CategoryBreakdown'
import TransactionList from './components/TransactionList'
import AddTransaction from './components/AddTransaction'
import Toast from './components/Toast'

import styles from './App.module.css'

let nextId = 100

export default function App() {
  // ─── useState ─────────────────────────────────────────────────────────────
  // Manages the full list of transactions, loading state, filter, and toast msg
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterType, setFilterType] = useState('all')
  const [toastMsg, setToastMsg] = useState('')
  const toastKey = useRef(0) // used to re-trigger Toast on repeated messages

  // ─── useRef ───────────────────────────────────────────────────────────────
  // Keeps a stable reference to the toast timeout so we can clear it
  const toastTimer = useRef(null)

  // ─── useEffect ────────────────────────────────────────────────────────────
  // Simulates fetching initial transactions from a mock API on mount
  useEffect(() => {
    let cancelled = false

    fetchTransactions().then(data => {
      if (!cancelled) {
        setTransactions(data)
        setLoading(false)
      }
    })

    return () => { cancelled = true } // cleanup on unmount
  }, []) // empty dep array → runs once on mount

  // ─── useMemo ──────────────────────────────────────────────────────────────
  // Computes income/expense totals — only recalculates when transactions change
  const { income, expense, balance } = useMemo(() => {
    let income = 0
    let expense = 0
    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount
      else expense += t.amount
    })
    return { income, expense, balance: income - expense }
  }, [transactions])

  // ─── useMemo ──────────────────────────────────────────────────────────────
  // Computes sorted category totals — only recalculates when transactions change
  const categoryTotals = useMemo(() => {
    const map = {}
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => { map[t.cat] = (map[t.cat] || 0) + t.amount })
    return Object.entries(map).sort((a, b) => b[1] - a[1])
  }, [transactions])

  // ─── useCallback ──────────────────────────────────────────────────────────
  // Stable reference for the "add transaction" handler — won't recreate on every render
  const handleAdd = useCallback((newTx) => {
    const tx = { ...newTx, id: nextId++ }
    setTransactions(prev => [...prev, tx])
    showToast(newTx.type === 'income' ? '💵 Income added!' : '💸 Expense added!')
  }, [])

  // ─── useCallback ──────────────────────────────────────────────────────────
  // Stable reference for the "delete transaction" handler
  const handleDelete = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id))
    showToast('Transaction removed')
  }, [])

  // ─── useCallback ──────────────────────────────────────────────────────────
  // Stable reference for filter change — passed to TransactionList
  const handleFilterChange = useCallback((f) => {
    setFilterType(f)
  }, [])

  function showToast(msg) {
    clearTimeout(toastTimer.current)
    toastKey.current += 1
    setToastMsg(msg + '\u200B'.repeat(toastKey.current)) // force re-trigger
    toastTimer.current = setTimeout(() => setToastMsg(''), 2500)
  }

  if (loading) {
    return (
      <div className={styles.loader}>
        <div className={styles.loaderDot} />
        <span>Loading your finances...</span>
      </div>
    )
  }

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.content}>
        <SummaryCards income={income} expense={expense} balance={balance} />

        <div className={styles.twoCol}>
          <CategoryBreakdown categoryTotals={categoryTotals} />
          <TransactionList
            transactions={transactions}
            filterType={filterType}
            onFilterChange={handleFilterChange}
            onDelete={handleDelete}
          />
        </div>

        <AddTransaction onAdd={handleAdd} />
      </main>

      <Toast message={toastMsg} />
    </div>
  )
}
