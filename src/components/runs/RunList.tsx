import type { Run } from '@/types/run'
import styles from './RunList.module.css'
import { RunRow } from './RunRow'

type RunListProps = {
  runs: Run[]
}

export function RunList({ runs }: RunListProps) {
  return (
    <div className={styles.container}>
      <div className={styles.panel}>
        <table className={styles.table} aria-label="Agent runs">
          <thead className={styles.head}>
            <tr>
              <th scope="col">Run</th>
              <th scope="col">Repository</th>
              <th scope="col">Status</th>
              <th scope="col">Created</th>
              <th scope="col">Duration</th>
            </tr>
          </thead>
          <tbody className={styles.body}>
            {runs.map((run) => (
              <RunRow key={run.id} run={run} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
