import styles from './RunsPage.module.css'

export function RunsPage() {
  return (
    <section className={styles.page} aria-labelledby="runs-title">
      <header className={styles.header}>
        <p className={styles.breadcrumb}>
          <span className={styles.breadcrumbLabel}>Project</span> / web-platform
        </p>
        <h1 id="runs-title" className={styles.title}>
          Runs
        </h1>
        <p className={styles.subtitle}>Agent runs in isolated workspaces: status, logs and results.</p>
      </header>
    </section>
  )
}
