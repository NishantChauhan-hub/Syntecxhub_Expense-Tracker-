import { CAT_COLORS } from '../data/mockApi'
import styles from './CategoryBreakdown.module.css'

function fmt(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

export default function CategoryBreakdown({ categoryTotals }) {
  const maxAmt = categoryTotals.length ? categoryTotals[0][1] : 1

  return (
    <div className={styles.panel}>
      <div className={styles.head}>By Category</div>

      {categoryTotals.length === 0 ? (
        <div className={styles.empty}>No expenses yet</div>
      ) : (
        <ul className={styles.list}>
          {categoryTotals.map(([name, amt]) => (
            <li key={name} className={styles.row}>
              <span
                className={styles.dot}
                style={{ background: CAT_COLORS[name] || '#888' }}
              />
              <span className={styles.name}>{name}</span>
              <div className={styles.barWrap}>
                <div
                  className={styles.bar}
                  style={{
                    width: `${Math.round((amt / maxAmt) * 100)}%`,
                    background: CAT_COLORS[name] || '#888',
                  }}
                />
              </div>
              <span className={styles.amt}>{fmt(amt)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
