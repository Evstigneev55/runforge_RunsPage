import { useRunsStore } from '@/store/runsStore'
import type { Run } from '@/types/run'
import { formatDate, formatDuration } from '@/utils/format'
import styles from './RunList.module.css'
import { StatusBadge } from './StatusBadge'

type RunRowProps = {
  run: Run
}

export function RunRow({ run }: RunRowProps) {
  const openRun = useRunsStore((state) => state.openRun)

  // The button makes the row available from the keyboard,
  // its click bubbles up to the row
  return (
    <tr className={styles.row} onClick={() => openRun(run.id)}>
      <th scope="row" className={styles.name}>
        <button type="button" className={styles.openButton}>
          {run.name}
        </button>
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
