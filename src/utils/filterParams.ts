import type { RunStatus, SortOption, StatusFilterValue } from '@/types/run'
import { STATUS_LABELS } from './runStatus'
import { SORT_LABELS } from './sortRuns'

type Filters = {
  statusFilter: StatusFilterValue
  searchQuery: string
  sortOption: SortOption
}

function isRunStatus(value: string): value is RunStatus {
  return Object.hasOwn(STATUS_LABELS, value)
}

function isSortOption(value: string): value is SortOption {
  return Object.hasOwn(SORT_LABELS, value)
}

// Anyone can edit the URL, so unknown values fall back to the defaults
export function readFilterParams(search: string): Filters {
  const params = new URLSearchParams(search)
  const status = params.get('status') ?? ''
  const sort = params.get('sort') ?? ''

  return {
    statusFilter: isRunStatus(status) ? status : 'all',
    searchQuery: params.get('q') ?? '',
    sortOption: isSortOption(sort) ? sort : 'newest',
  }
}

// Default values are left out to keep the URL short, other params stay as they are
export function updateFilterParams(search: string, filters: Filters): string {
  const params = new URLSearchParams(search)
  const query = filters.searchQuery.trim()

  params.delete('status')
  params.delete('q')
  params.delete('sort')

  if (filters.statusFilter !== 'all') params.set('status', filters.statusFilter)
  if (query) params.set('q', query)
  if (filters.sortOption !== 'newest') params.set('sort', filters.sortOption)

  const nextSearch = params.toString()
  return nextSearch ? `?${nextSearch}` : ''
}
