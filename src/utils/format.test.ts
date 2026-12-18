import { expect, test } from 'vitest'
import { formatDate, formatDuration } from './format'

test('formats a date in the local time zone', () => {
  const isoDate = new Date(2026, 11, 18, 9, 5).toISOString()

  expect(formatDate(isoDate)).toBe('18 Dec 2026, 09:05')
})

test('does not throw on an invalid date', () => {
  expect(formatDate('not a date')).toBe('Unknown date')
})

test.each([
  [undefined, '—'],
  [0, '0s'],
  [45, '45s'],
  [372, '6m 12s'],
  [4210, '1h 10m'],
])('formats a duration of %s seconds as %s', (durationSeconds, expected) => {
  expect(formatDuration(durationSeconds)).toBe(expected)
})
