import { render, screen } from '@testing-library/react'
import { beforeEach, expect, test, vi } from 'vitest'
import { mockRuns } from '@/api/mockRuns'
import { fetchRuns } from '@/api/runsApi'
import { useRunsStore } from '@/store/runsStore'
import { RunsPage } from './RunsPage'

vi.mock('@/api/runsApi')

beforeEach(() => {
  vi.mocked(fetchRuns).mockReset().mockResolvedValue(mockRuns)
  useRunsStore.setState(useRunsStore.getInitialState(), true)
})

test('loads runs when the page opens', async () => {
  render(<RunsPage />)

  expect(screen.getByText('Loading runs…')).toBeInTheDocument()
  expect(await screen.findByText('Auth refactor')).toBeInTheDocument()
  expect(screen.queryByText('Loading runs…')).not.toBeInTheDocument()
})
