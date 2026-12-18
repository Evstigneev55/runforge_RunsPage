import { useEffect } from 'react'
import { RunDetails } from '@/components/runs/RunDetails'
import { RunFilters } from '@/components/runs/RunFilters'
import { RunList } from '@/components/runs/RunList'
import { RunListSkeleton } from '@/components/runs/RunListSkeleton'
import { StateMessage } from '@/components/runs/StateMessage'
import { useRunsStore } from '@/store/runsStore'
import { filterRuns } from '@/utils/filterRuns'
import { sortRuns } from '@/utils/sortRuns'
import styles from './RunsPage.module.css'

export function RunsPage() {
  const runs = useRunsStore((state) => state.runs)
  const loadStatus = useRunsStore((state) => state.loadStatus)
  const errorMessage = useRunsStore((state) => state.errorMessage)
  const statusFilter = useRunsStore((state) => state.statusFilter)
  const searchQuery = useRunsStore((state) => state.searchQuery)
  const sortOption = useRunsStore((state) => state.sortOption)
  const selectedRunId = useRunsStore((state) => state.selectedRunId)
  const loadRuns = useRunsStore((state) => state.loadRuns)
  const resetFilters = useRunsStore((state) => state.resetFilters)
  const closeRun = useRunsStore((state) => state.closeRun)

  useEffect(() => {
    loadRuns()
  }, [loadRuns])

  const filteredRuns = filterRuns(runs, statusFilter, searchQuery)
  const visibleRuns = sortRuns(filteredRuns, sortOption)
  const selectedRun = runs.find((run) => run.id === selectedRunId)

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

      {loadStatus !== 'error' && <RunFilters />}

      {(loadStatus === 'idle' || loadStatus === 'loading') && <RunListSkeleton />}

      {loadStatus === 'error' && (
        <StateMessage
          role="alert"
          title="Could not load runs"
          description={errorMessage}
          actionLabel="Try again"
          onAction={loadRuns}
        />
      )}

      {loadStatus === 'success' && visibleRuns.length > 0 && <RunList runs={visibleRuns} />}

      {loadStatus === 'success' && visibleRuns.length === 0 && (
        <StateMessage
          role="status"
          title="No runs found"
          description="Nothing matches the current search and status filter."
          actionLabel="Reset search and filter"
          onAction={resetFilters}
        />
      )}

      {selectedRun && <RunDetails run={selectedRun} onClose={closeRun} />}
    </section>
  )
}
