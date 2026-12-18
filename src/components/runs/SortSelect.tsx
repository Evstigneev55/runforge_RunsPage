import { useRunsStore } from '@/store/runsStore'
import type { SortOption } from '@/types/run'
import styles from './SortSelect.module.css'

const SORT_LABELS: Record<SortOption, string> = {
  newest: 'Newest first',
  oldest: 'Oldest first',
  longest: 'Longest first',
  shortest: 'Shortest first',
}

export function SortSelect() {
  const sortOption = useRunsStore((state) => state.sortOption)
  const setSortOption = useRunsStore((state) => state.setSortOption)

  return (
    <select
      className={styles.select}
      aria-label="Sort runs"
      value={sortOption}
      onChange={(event) => setSortOption(event.target.value as SortOption)}
    >
      {Object.entries(SORT_LABELS).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  )
}
