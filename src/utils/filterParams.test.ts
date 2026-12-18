import { expect, test } from 'vitest'
import { readFilterParams } from './filterParams'

test('reads filters from the URL', () => {
  expect(readFilterParams('?status=failed&q=payments&sort=longest')).toEqual({
    statusFilter: 'failed',
    searchQuery: 'payments',
    sortOption: 'longest',
  })
})

test('ignores unknown values in the URL', () => {
  expect(readFilterParams('?status=broken&sort=toString')).toEqual({
    statusFilter: 'all',
    searchQuery: '',
    sortOption: 'newest',
  })
})
