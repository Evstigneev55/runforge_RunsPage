import styles from './StateMessage.module.css'

type StateMessageProps = {
  role: 'alert' | 'status'
  title: string
  description: string | null
  actionLabel: string
  onAction: () => void
}

export function StateMessage({ role, title, description, actionLabel, onAction }: StateMessageProps) {
  return (
    <div className={styles.message} role={role}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      <button type="button" className={styles.action} onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  )
}
