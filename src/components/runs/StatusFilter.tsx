import { useRunsStore } from '@/store/runsStore'
import type { StatusFilterValue } from '@/types/run'
import { STATUS_LABELS } from '@/utils/runStatus'
import styles from './StatusFilter.module.css'

const FILTER_VALUES: StatusFilterValue[] = ['all', 'queued', 'running', 'succeeded', 'failed']

export function StatusFilter() {
  const statusFilter = useRunsStore((state) => state.statusFilter)
  const setStatusFilter = useRunsStore((state) => state.setStatusFilter)

  return (
    <div className={styles.group} role="group" aria-label="Filter by status">
      {FILTER_VALUES.map((value) => (
        <button
          key={value}
          type="button"
          className={styles.option}
          aria-pressed={value === statusFilter}
          onClick={() => setStatusFilter(value)}
        >
          {value === 'all' ? 'All' : STATUS_LABELS[value]}
        </button>
      ))}
    </div>
  )
}
