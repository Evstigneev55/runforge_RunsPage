import type { ReactNode } from 'react'
import styles from './AppLayout.module.css'

const NAV_ITEMS = ['Runs', 'Projects', 'Devboxes', 'Previews', 'Snapshots', 'Settings']
const ACTIVE_ITEM = 'Runs'

type AppLayoutProps = {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">
            <svg viewBox="0 0 32 32" width="28" height="28">
              <rect width="32" height="32" rx="8" fill="currentColor" />
              <path
                d="M10.5 22a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.6-1.04A5 5 0 0 1 21 22z"
                fill="var(--color-navy)"
              />
            </svg>
          </span>
          Runforge
        </div>

        <nav aria-label="Workspace">
          <p className={styles.navTitle}>Workspace</p>
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <span
                  className={item === ACTIVE_ITEM ? styles.navItemActive : styles.navItem}
                  aria-current={item === ACTIVE_ITEM ? 'page' : undefined}
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className={styles.main}>{children}</main>
    </div>
  )
}
