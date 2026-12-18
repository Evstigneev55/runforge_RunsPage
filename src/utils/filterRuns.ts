import type { Run, StatusFilterValue } from '@/types/run'

export function filterRuns(
  runs: Run[],
  statusFilter: StatusFilterValue,
  searchQuery: string,
): Run[] {
  const query = searchQuery.trim().toLowerCase()

  return runs.filter((run) => {
    const matchesStatus = statusFilter === 'all' || run.status === statusFilter
    const matchesSearch =
      run.name.toLowerCase().includes(query) || run.repository.toLowerCase().includes(query)

    return matchesStatus && matchesSearch
  })
}
