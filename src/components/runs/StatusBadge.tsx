import type { RunStatus } from '@/types/run'
import { STATUS_LABELS } from '@/utils/runStatus'
import styles from './StatusBadge.module.css'

type StatusBadgeProps = {
  status: RunStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`${styles.badge} ${styles[status]}`}>{STATUS_LABELS[status]}</span>
}
