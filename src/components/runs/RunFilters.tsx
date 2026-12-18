import styles from './RunFilters.module.css'
import { SearchInput } from './SearchInput'
import { StatusFilter } from './StatusFilter'

export function RunFilters() {
  return (
    <search className={styles.filters}>
      <StatusFilter />
      <SearchInput />
    </search>
  )
}
