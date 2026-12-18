import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import type { Run } from '@/types/run'
import { formatDate, formatDuration } from '@/utils/format'
import styles from './RunDetails.module.css'
import { StatusBadge } from './StatusBadge'

type RunDetailsProps = {
  run: Run
  onClose: () => void
}

export function RunDetails({ run, onClose }: RunDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    // StrictMode runs the effect twice, the second showModal() may throw
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  // Closing through the dialog returns focus to the list, then onClose removes the component
  function closeDialog() {
    dialogRef.current?.close()
  }

  // The content covers the whole dialog, so the dialog itself is a target only on the backdrop
  function handleMouseDown(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) closeDialog()
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.drawer}
      aria-labelledby="run-details-title"
      onClose={onClose}
      onMouseDown={handleMouseDown}
    >
      <article className={styles.content}>
        <button type="button" className={styles.backButton} onClick={closeDialog}>
          <span aria-hidden="true">←</span> Back to runs
        </button>

        <header className={styles.header}>
          <StatusBadge status={run.status} />
          <h2 id="run-details-title" className={styles.title}>
            {run.name}
          </h2>
        </header>

        <dl className={styles.facts}>
          <div>
            <dt>Repository</dt>
            <dd>{run.repository}</dd>
          </div>
          <div>
            <dt>Branch</dt>
            <dd className={styles.code}>{run.branch}</dd>
          </div>
          <div>
            <dt>Created</dt>
            <dd>
              <time dateTime={run.createdAt}>{formatDate(run.createdAt)}</time>
            </dd>
          </div>
          <div>
            <dt>Duration</dt>
            <dd>{formatDuration(run.durationSeconds)}</dd>
          </div>
        </dl>

        {run.result && (
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Result</h3>
            <p className={styles.result}>{run.result}</p>
          </section>
        )}

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Logs</h3>
          {run.logs.length > 0 ? (
            <ol className={styles.logs}>
              {run.logs.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ol>
          ) : (
            <p>No logs yet</p>
          )}
        </section>
      </article>
    </dialog>
  )
}
