import { CAT_COLORS, CAT_ICONS } from '../data/mockApi'
import styles from './TransactionList.module.css'

function fmt(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

const FILTERS = ['all', 'income', 'expense']

export default function TransactionList({ transactions, filterType, onFilterChange, onDelete }) {
  const shown = filterType === 'all'
    ? transactions
    : transactions.filter(t => t.type === filterType)

  const sorted = [...shown].reverse()

  return (
    <div className={styles.panel}>
      <div className={styles.head}>
        <span>Transactions</span>
        <div className={styles.filters}>
          {FILTERS.map(f => (
            <button
              key={f}
              className={`${styles.chip} ${filterType === f ? styles.active : ''}`}
              onClick={() => onFilterChange(f)}
              aria-pressed={filterType === f}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <ul className={styles.list}>
        {sorted.length === 0 ? (
          <li className={styles.empty}>
            <span className={styles.emptyIcon}>🧾</span>
            <span>No transactions yet</span>
          </li>
        ) : (
          sorted.map(t => (
            <li key={t.id} className={styles.item}>
              <div
                className={styles.icon}
                style={{ background: `${CAT_COLORS[t.cat] || '#888'}22` }}
              >
                {CAT_ICONS[t.cat] || '📦'}
              </div>
              <div className={styles.info}>
                <div className={styles.name}>{t.desc}</div>
                <div className={styles.meta}>{t.cat} · {t.date}</div>
              </div>
              <div
                className={styles.amt}
                style={{ color: t.type === 'income' ? 'var(--teal)' : 'var(--red-soft)' }}
              >
                {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
              </div>
              <button
                className={styles.delBtn}
                onClick={() => onDelete(t.id)}
                aria-label={`Delete ${t.desc}`}
              >
                ✕
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
