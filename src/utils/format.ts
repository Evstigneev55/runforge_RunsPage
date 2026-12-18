const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

// Shows the date in the viewer's time zone
export function formatDate(isoDate: string): string {
  const date = new Date(isoDate)

  // Intl throws on an invalid date, which would break the whole page
  if (Number.isNaN(date.getTime())) return 'Unknown date'

  return dateFormatter.format(date)
}

export function formatDuration(durationSeconds?: number): string {
  if (durationSeconds === undefined) return '—'

  const totalSeconds = Math.round(durationSeconds)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (hours > 0) return `${hours}h ${minutes}m`
  if (minutes > 0) return `${minutes}m ${seconds}s`
  return `${seconds}s`
}
