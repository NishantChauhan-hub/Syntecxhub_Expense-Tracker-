import styles from './SummaryCards.module.css'

function fmt(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

export default function SummaryCards({ income, expense, balance }) {
  const pct = income > 0 ? Math.min(100, Math.round((expense / income) * 100)) : 0
  const isOverBudget = balance < 0

  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        {/* Balance — featured card */}
        <div className={`${styles.card} ${styles.featured}`}>
          <div className={styles.label}>Balance</div>
          <div
            className={styles.value}
            style={{ color: isOverBudget ? 'var(--red-soft)' : 'var(--amber)' }}
          >
            {fmt(balance)}
          </div>
          <div className={styles.delta}>
            {isOverBudget ? '⚠ over budget' : 'remaining this month'}
          </div>
        </div>

        {/* Income */}
        <div className={styles.card}>
          <div className={styles.label}>Income</div>
          <div className={styles.value} style={{ color: 'var(--teal)' }}>
            {fmt(income)}
          </div>
          <div className={styles.delta}>this month</div>
        </div>

        {/* Spent */}
        <div className={styles.card}>
          <div className={styles.label}>Spent</div>
          <div className={styles.value} style={{ color: 'var(--red-soft)' }}>
            {fmt(expense)}
          </div>
          <div className={styles.delta}>total expenses</div>
        </div>
      </div>

      {/* Budget progress bar */}
      <div className={styles.progressWrap}>
        <div className={styles.pbHeader}>
          <span className={styles.pbTitle}>Budget used</span>
          <span className={styles.pbPct} style={{ color: pct > 80 ? 'var(--red-soft)' : 'var(--amber)' }}>
            {pct}%
          </span>
        </div>
        <div className={styles.pbTrack}>
          <div
            className={styles.pbFill}
            style={{
              width: `${pct}%`,
              background: pct > 80
                ? 'linear-gradient(90deg, #ff6b6b, #ff9a9a)'
                : 'linear-gradient(90deg, var(--amber), var(--amber-glow))',
            }}
          />
        </div>
        <div className={styles.pbLabels}>
          <span>{fmt(expense)} spent</span>
          <span>of {fmt(income)} earned</span>
        </div>
      </div>
    </div>
  )
}
