import { beforeEach, expect, test, vi } from 'vitest'
import { mockRuns } from '@/api/mockRuns'
import { fetchRuns } from '@/api/runsApi'
import { useRunsStore } from './runsStore'

vi.mock('@/api/runsApi')

beforeEach(() => {
  vi.mocked(fetchRuns).mockReset()
  useRunsStore.setState(useRunsStore.getInitialState(), true)
})

test('does not send a second request while the first one is loading', async () => {
  vi.mocked(fetchRuns).mockResolvedValue(mockRuns)

  await Promise.all([useRunsStore.getState().loadRuns(), useRunsStore.getState().loadRuns()])

  expect(fetchRuns).toHaveBeenCalledTimes(1)
})
