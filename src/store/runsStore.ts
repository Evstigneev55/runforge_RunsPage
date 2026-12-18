import { create } from 'zustand'
import { fetchRuns } from '@/api/runsApi'
import type { Run, SortOption, StatusFilterValue } from '@/types/run'
import { readFilterParams, updateFilterParams } from '@/utils/filterParams'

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
  ...readFilterParams(window.location.search),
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

// Keeps the URL in sync, so a reload or a shared link opens the same list
useRunsStore.subscribe((state) => {
  const { pathname, search, hash } = window.location
  const nextSearch = updateFilterParams(search, state)

  if (nextSearch !== search) {
    window.history.replaceState(null, '', `${pathname}${nextSearch}${hash}`)
  }
})
