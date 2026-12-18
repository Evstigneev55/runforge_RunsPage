import { useRunsStore } from '@/store/runsStore'
import styles from './SearchInput.module.css'

export function SearchInput() {
  const searchQuery = useRunsStore((state) => state.searchQuery)
  const setSearchQuery = useRunsStore((state) => state.setSearchQuery)

  return (
    <input
      type="search"
      className={styles.input}
      aria-label="Search runs"
      placeholder="Search by name or repository"
      value={searchQuery}
      onChange={(event) => setSearchQuery(event.target.value)}
    />
  )
}
