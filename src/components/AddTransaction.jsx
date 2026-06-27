import { useState, useRef } from 'react'
import { CATEGORIES } from '../data/mockApi'
import styles from './AddTransaction.module.css'

const today = new Date().toISOString().split('T')[0]

export default function AddTransaction({ onAdd }) {
  const [type, setType] = useState('expense')
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState('')
  const [cat, setCat] = useState('Food')
  const [date, setDate] = useState(today)

  // useRef: focus the description field on mount and after each add
  const descRef = useRef(null)

  function handleTypeChange(newType) {
    setType(newType)
    setCat(newType === 'income' ? 'Salary' : 'Food')
    // useRef in action: keep focus on desc when switching type chips
    descRef.current?.focus()
  }

  function handleSubmit() {
    const trimmed = desc.trim()
    if (!trimmed) {
      descRef.current?.focus()
      return
    }
    const parsed = parseFloat(amount)
    if (!parsed || parsed <= 0) return
    if (!date) return

    onAdd({ type, desc: trimmed, amount: parsed, cat, date })

    // Reset form
    setDesc('')
    setAmount('')
    setDate(today)

    // useRef: snap focus back to description after adding
    descRef.current?.focus()
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className={styles.panel}>
      <h3 className={styles.title}>Add transaction</h3>

      {/* Type toggle chips */}
      <div className={styles.chipRow}>
        {['expense', 'income'].map(t => (
          <button
            key={t}
            className={`${styles.chip} ${type === t ? styles.active : ''}`}
            onClick={() => handleTypeChange(t)}
            aria-pressed={type === t}
          >
            {t === 'expense' ? '💸 Expense' : '💵 Income'}
          </button>
        ))}
      </div>

      <div className={styles.formGrid}>
        {/* Description — ref attached here */}
        <div className={`${styles.field} ${styles.span2}`}>
          <label className={styles.label} htmlFor="f-desc">Description</label>
          <input
            id="f-desc"
            ref={descRef}
            className={styles.input}
            type="text"
            placeholder="e.g. Zomato order"
            value={desc}
            onChange={e => setDesc(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
          />
        </div>

        {/* Amount */}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="f-amt">Amount (₹)</label>
          <input
            id="f-amt"
            className={styles.input}
            type="number"
            placeholder="0"
            min="0"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
      </div>

      <div className={styles.formGrid}>
        {/* Category */}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="f-cat">Category</label>
          <select
            id="f-cat"
            className={styles.input}
            value={cat}
            onChange={e => setCat(e.target.value)}
          >
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="f-date">Date</label>
          <input
            id="f-date"
            className={styles.input}
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>
      </div>

      <button className={styles.addBtn} onClick={handleSubmit}>
        + Add Transaction
      </button>
    </div>
  )
}
