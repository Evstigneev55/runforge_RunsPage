import styles from './RunFilters.module.css'
import { SearchInput } from './SearchInput'
import { SortSelect } from './SortSelect'
import { StatusFilter } from './StatusFilter'

export function RunFilters() {
  return (
    <div role="search" className={styles.filters}>
      <StatusFilter />
      <div className={styles.controls}>
        <SearchInput />
        <SortSelect />
      </div>
    </div>
  )
}
