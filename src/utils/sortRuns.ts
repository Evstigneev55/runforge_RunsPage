import type { Run, SortOption } from '@/types/run'

export const SORT_LABELS: Record<SortOption, string> = {
  newest: 'Newest first',
  oldest: 'Oldest first',
  longest: 'Longest first',
  shortest: 'Shortest first',
}

export function sortRuns(runs: Run[], sortOption: SortOption): Run[] {
  if (sortOption === 'newest' || sortOption === 'oldest') {
    const direction = sortOption === 'oldest' ? 1 : -1

    return runs.toSorted(
      (a, b) => direction * (Date.parse(a.createdAt) - Date.parse(b.createdAt)),
    )
  }

  const direction = sortOption === 'shortest' ? 1 : -1

  return runs.toSorted((a, b) => {
    if (a.durationSeconds === b.durationSeconds) return 0

    // Runs without a duration go last in both directions
    if (a.durationSeconds === undefined) return 1
    if (b.durationSeconds === undefined) return -1

    return direction * (a.durationSeconds - b.durationSeconds)
  })
}
