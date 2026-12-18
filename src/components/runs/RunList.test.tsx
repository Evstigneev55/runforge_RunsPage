import { render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import type { Run } from '@/types/run'
import { RunList } from './RunList'

const finishedRun: Run = {
  id: 'run_1',
  name: 'Fix checkout tests',
  repository: 'payments',
  branch: 'fix/checkout-tests',
  status: 'succeeded',
  createdAt: new Date(2026, 11, 18, 9, 15).toISOString(),
  durationSeconds: 372,
  logs: [],
}

const queuedRun: Run = {
  ...finishedRun,
  id: 'run_2',
  name: 'Update dependencies',
  status: 'queued',
  durationSeconds: undefined,
}

test('shows the main data of a run', () => {
  render(<RunList runs={[finishedRun]} />)

  const row = screen.getByRole('row', { name: /Fix checkout tests/ })
  expect(within(row).getByText('payments')).toBeInTheDocument()
  expect(within(row).getByText('fix/checkout-tests')).toBeInTheDocument()
  expect(within(row).getByText('Succeeded')).toBeInTheDocument()
  expect(within(row).getByText('18 Dec 2026, 09:15')).toBeInTheDocument()
  expect(within(row).getByText('6m 12s')).toBeInTheDocument()
})

test('shows a dash when the duration is unknown', () => {
  render(<RunList runs={[queuedRun]} />)

  const row = screen.getByRole('row', { name: /Update dependencies/ })
  expect(within(row).getByText('—')).toBeInTheDocument()
})
