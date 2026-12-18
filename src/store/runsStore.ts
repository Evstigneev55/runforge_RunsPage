import { create } from 'zustand'
import { fetchRuns } from '@/api/runsApi'
import type { Run, SortOption, StatusFilterValue } from '@/types/run'

type LoadStatus = 'idle' | 'loading' | 'success' | 'error'

type RunsState = {
  runs: Run[]
  loadStatus: LoadStatus
  errorMessage: string | null
  statusFilter: StatusFilterValue
  searchQuery: string
  sortOption: SortOption
  selectedRunId: string | null
  loadRuns: () => Promise<void>
  setStatusFilter: (statusFilter: StatusFilterValue) => void
  setSearchQuery: (searchQuery: string) => void
  resetFilters: () => void
  setSortOption: (sortOption: SortOption) => void
  openRun: (runId: string) => void
  closeRun: () => void
}

export const useRunsStore = create<RunsState>()((set, get) => ({
  runs: [],
  loadStatus: 'idle',
  errorMessage: null,
  statusFilter: 'all',
  searchQuery: '',
  sortOption: 'newest',
  selectedRunId: null,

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

  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  resetFilters: () => set({ statusFilter: 'all', searchQuery: '' }),
  setSortOption: (sortOption) => set({ sortOption }),

  openRun: (runId) => set({ selectedRunId: runId }),
  closeRun: () => set({ selectedRunId: null }),
}))
