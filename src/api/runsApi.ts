import type { Run } from '@/types/run'
import { mockRuns } from './mockRuns'

const RESPONSE_DELAY_MS = 800

// Open the page with ?fail=1 to see the error state.
// Only the first request fails, so a retry succeeds.
let shouldFailNextRequest = new URLSearchParams(window.location.search).get('fail') === '1'

export async function fetchRuns(): Promise<Run[]> {
  await new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY_MS))

  if (shouldFailNextRequest) {
    shouldFailNextRequest = false
    throw new Error('The server did not respond.')
  }

  return mockRuns
}
