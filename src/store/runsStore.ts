import { create } from 'zustand'
import { fetchRuns } from '@/api/runsApi'
import type { Run } from '@/types/run'

type LoadStatus = 'idle' | 'loading' | 'success' | 'error'

type RunsState = {
  runs: Run[]
  loadStatus: LoadStatus
  errorMessage: string | null
  loadRuns: () => Promise<void>
}

export const useRunsStore = create<RunsState>()((set, get) => ({
  runs: [],
  loadStatus: 'idle',
  errorMessage: null,

  loadRuns: async () => {
    // StrictMode runs effects twice in development, so skip a duplicate request
    if (get().loadStatus === 'loading') return

    set({ loadStatus: 'loading', errorMessage: null })

    try {
      const runs = await fetchRuns()
      set({ runs, loadStatus: 'success' })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      set({ loadStatus: 'error', errorMessage })
    }
  },
}))
