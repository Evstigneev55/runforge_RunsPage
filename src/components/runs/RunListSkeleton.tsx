import styles from './RunListSkeleton.module.css'

const ROW_COUNT = 6

export function RunListSkeleton() {
  return (
    <div className={styles.container} role="status">
      <span className={styles.label}>Loading runs…</span>
      <div className={styles.panel} aria-hidden="true">
        {Array.from({ length: ROW_COUNT }, (_, index) => (
          <div key={index} className={styles.row}>
            <span className={styles.name} />
            <span className={styles.source} />
            <span className={styles.status} />
          </div>
        ))}
      </div>
    </div>
  )
}
