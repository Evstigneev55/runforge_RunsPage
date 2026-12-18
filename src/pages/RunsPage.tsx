import { useEffect } from 'react'
import { RunFilters } from '@/components/runs/RunFilters'
import { RunList } from '@/components/runs/RunList'
import { useRunsStore } from '@/store/runsStore'
import { filterRuns } from '@/utils/filterRuns'
import styles from './RunsPage.module.css'

export function RunsPage() {
  const runs = useRunsStore((state) => state.runs)
  const loadStatus = useRunsStore((state) => state.loadStatus)
  const errorMessage = useRunsStore((state) => state.errorMessage)
  const statusFilter = useRunsStore((state) => state.statusFilter)
  const searchQuery = useRunsStore((state) => state.searchQuery)
  const loadRuns = useRunsStore((state) => state.loadRuns)

  useEffect(() => {
    loadRuns()
  }, [loadRuns])

  const visibleRuns = filterRuns(runs, statusFilter, searchQuery)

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

      <RunFilters />

      {loadStatus === 'loading' && <p>Loading runs…</p>}
      {loadStatus === 'error' && <p role="alert">{errorMessage}</p>}
      {loadStatus === 'success' && <RunList runs={visibleRuns} />}
    </section>
  )
}
