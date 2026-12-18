import { useEffect } from 'react'
import { RunList } from '@/components/runs/RunList'
import { useRunsStore } from '@/store/runsStore'
import styles from './RunsPage.module.css'

export function RunsPage() {
  const runs = useRunsStore((state) => state.runs)
  const loadStatus = useRunsStore((state) => state.loadStatus)
  const errorMessage = useRunsStore((state) => state.errorMessage)
  const loadRuns = useRunsStore((state) => state.loadRuns)

  useEffect(() => {
    loadRuns()
  }, [loadRuns])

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

      {loadStatus === 'loading' && <p>Loading runs…</p>}
      {loadStatus === 'error' && <p role="alert">{errorMessage}</p>}
      {loadStatus === 'success' && <RunList runs={runs} />}
    </section>
  )
}
