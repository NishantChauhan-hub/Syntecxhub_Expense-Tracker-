import styles from './Header.module.css'

export default function Header() {
  const now = new Date()
  const monthLabel = now.toLocaleString('en-IN', { month: 'long', year: 'numeric' })

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <div className={styles.logoMark}>₹</div>
        <div>
          <div className={styles.logoText}>SpendWise</div>
          <div className={styles.logoSub}>expense tracker</div>
        </div>
      </div>
      <div className={styles.monthBadge}>{monthLabel}</div>
    </header>
  )
}
