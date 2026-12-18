import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { mockRuns } from '@/api/mockRuns'
import { fetchRuns } from '@/api/runsApi'
import { useRunsStore } from '@/store/runsStore'
import { RunsPage } from './RunsPage'

vi.mock('@/api/runsApi')

beforeEach(() => {
  vi.mocked(fetchRuns).mockReset().mockResolvedValue(mockRuns)
  useRunsStore.setState(useRunsStore.getInitialState(), true)
})

async function renderLoadedPage() {
  render(<RunsPage />)
  await screen.findByRole('table')
}

function getVisibleRunNames() {
  const [, ...runRows] = screen.getAllByRole('row')
  return runRows.map((row) => within(row).getByRole('rowheader').textContent)
}

test('loads runs when the page opens', async () => {
  render(<RunsPage />)

  expect(screen.getByText('Loading runs…')).toBeInTheDocument()
  expect(await screen.findByText('Auth refactor')).toBeInTheDocument()
  expect(screen.queryByText('Loading runs…')).not.toBeInTheDocument()
})

test('filters runs by status', async () => {
  const user = userEvent.setup()
  await renderLoadedPage()

  await user.click(screen.getByRole('button', { name: 'Failed' }))

  expect(screen.getByRole('button', { name: 'Failed' })).toHaveAttribute('aria-pressed', 'true')
  expect(getVisibleRunNames()).toEqual(['Migrate orders table', 'Refund webhook retries'])
})

test('searches runs by name or repository', async () => {
  const user = userEvent.setup()
  await renderLoadedPage()
  const searchInput = screen.getByRole('searchbox', { name: 'Search runs' })

  await user.type(searchInput, 'AUTH')
  expect(getVisibleRunNames()).toEqual(['Auth refactor'])

  await user.clear(searchInput)
  await user.type(searchInput, 'payments')
  expect(getVisibleRunNames()).toEqual(['Fix checkout tests', 'Refund webhook retries'])
})

test('applies the status filter and the search together', async () => {
  const user = userEvent.setup()
  await renderLoadedPage()

  await user.click(screen.getByRole('button', { name: 'Failed' }))
  await user.type(screen.getByRole('searchbox', { name: 'Search runs' }), 'payments')

  expect(getVisibleRunNames()).toEqual(['Refund webhook retries'])
})

test('sorts runs by duration and keeps runs without duration last', async () => {
  const user = userEvent.setup()
  await renderLoadedPage()
  const sortSelect = screen.getByRole('combobox', { name: 'Sort runs' })
  const runsWithoutDuration = ['Update dependencies', 'Auth refactor', 'Refund webhook retries']

  await user.selectOptions(sortSelect, 'Longest first')
  expect(getVisibleRunNames()[0]).toBe('Add dark theme tokens')
  expect(getVisibleRunNames().slice(-3)).toEqual(runsWithoutDuration)

  await user.selectOptions(sortSelect, 'Shortest first')
  expect(getVisibleRunNames()[0]).toBe('Clean up feature flags')
  expect(getVisibleRunNames().slice(-3)).toEqual(runsWithoutDuration)
})

test('keeps the filter, search and sorting in the URL', async () => {
  const user = userEvent.setup()
  await renderLoadedPage()

  await user.click(screen.getByRole('button', { name: 'Failed' }))
  await user.type(screen.getByRole('searchbox', { name: 'Search runs' }), 'payments')
  await user.selectOptions(screen.getByRole('combobox', { name: 'Sort runs' }), 'Oldest first')
  expect(window.location.search).toBe('?status=failed&q=payments&sort=oldest')

  await user.click(screen.getByRole('button', { name: 'All' }))
  expect(window.location.search).toBe('?q=payments&sort=oldest')
})

test('shows an error and loads runs after a retry', async () => {
  vi.mocked(fetchRuns).mockRejectedValueOnce(new Error('Network down'))
  const user = userEvent.setup()
  render(<RunsPage />)

  expect(await screen.findByRole('alert')).toHaveTextContent('Network down')

  await user.click(screen.getByRole('button', { name: 'Try again' }))

  expect(await screen.findByRole('table')).toBeInTheDocument()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

test('offers to reset the search and filter when nothing is found', async () => {
  const user = userEvent.setup()
  await renderLoadedPage()

  await user.click(screen.getByRole('button', { name: 'Queued' }))
  await user.type(screen.getByRole('searchbox', { name: 'Search runs' }), 'payments')
  expect(screen.getByText('No runs found')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Reset search and filter' }))

  expect(getVisibleRunNames()).toHaveLength(mockRuns.length)
  expect(screen.getByRole('searchbox', { name: 'Search runs' })).toHaveValue('')
  expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true')
})

test('opens run details and returns to the list', async () => {
  const user = userEvent.setup()
  await renderLoadedPage()

  await user.click(screen.getByText('fix/checkout-tests'))

  const details = screen.getByRole('dialog', { name: 'Fix checkout tests' })
  expect(within(details).getByText('Tests passed: 58 / 58')).toBeInTheDocument()
  expect(within(details).getByText(/Fixed 3 flaky checkout tests/)).toBeInTheDocument()

  await user.click(within(details).getByRole('button', { name: 'Back to runs' }))

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('opens details of a run without duration and result from the keyboard', async () => {
  const user = userEvent.setup()
  await renderLoadedPage()

  screen.getByRole('button', { name: 'Refund webhook retries' }).focus()
  await user.keyboard('{Enter}')

  const details = screen.getByRole('dialog', { name: 'Refund webhook retries' })
  expect(within(details).getByText('—')).toBeInTheDocument()
  expect(within(details).queryByRole('heading', { name: 'Result' })).not.toBeInTheDocument()
})
