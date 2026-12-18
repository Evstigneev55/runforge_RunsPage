import type { Run } from '@/types/run'
import { formatDate, formatDuration } from '@/utils/format'
import styles from './RunList.module.css'
import { StatusBadge } from './StatusBadge'

type RunRowProps = {
  run: Run
}

export function RunRow({ run }: RunRowProps) {
  return (
    <tr className={styles.row}>
      <th scope="row" className={styles.name}>
        {run.name}
      </th>
      <td className={styles.source}>
        <span className={styles.repository}>{run.repository}</span>
        <span className={styles.branch}>{run.branch}</span>
      </td>
      <td className={styles.status}>
        <StatusBadge status={run.status} />
      </td>
      <td className={styles.created} data-label="Created">
        <time dateTime={run.createdAt}>{formatDate(run.createdAt)}</time>
      </td>
      <td className={styles.duration} data-label="Duration">
        {formatDuration(run.durationSeconds)}
      </td>
    </tr>
  )
}
