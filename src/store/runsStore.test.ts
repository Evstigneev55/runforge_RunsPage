import { beforeEach, expect, test, vi } from 'vitest'
import { mockRuns } from '@/api/mockRuns'
import { fetchRuns } from '@/api/runsApi'
import { useRunsStore } from './runsStore'

vi.mock('@/api/runsApi')

beforeEach(() => {
  vi.mocked(fetchRuns).mockReset()
  useRunsStore.setState(useRunsStore.getInitialState(), true)
})

test('loads runs', async () => {
  vi.mocked(fetchRuns).mockResolvedValue(mockRuns)

  const request = useRunsStore.getState().loadRuns()
  expect(useRunsStore.getState().loadStatus).toBe('loading')
  await request

  expect(useRunsStore.getState().loadStatus).toBe('success')
  expect(useRunsStore.getState().runs).toEqual(mockRuns)
})

test('stores the error and recovers after a retry', async () => {
  vi.mocked(fetchRuns).mockRejectedValueOnce(new Error('Network down'))
  vi.mocked(fetchRuns).mockResolvedValueOnce(mockRuns)

  await useRunsStore.getState().loadRuns()
  expect(useRunsStore.getState().loadStatus).toBe('error')
  expect(useRunsStore.getState().errorMessage).toBe('Network down')

  await useRunsStore.getState().loadRuns()
  expect(useRunsStore.getState().loadStatus).toBe('success')
  expect(useRunsStore.getState().errorMessage).toBeNull()
})

test('does not send a second request while the first one is loading', async () => {
  vi.mocked(fetchRuns).mockResolvedValue(mockRuns)

  await Promise.all([useRunsStore.getState().loadRuns(), useRunsStore.getState().loadRuns()])

  expect(fetchRuns).toHaveBeenCalledTimes(1)
})
