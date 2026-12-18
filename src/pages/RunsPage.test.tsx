import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { RunsPage } from './RunsPage'

test('renders the page heading', () => {
  render(<RunsPage />)

  expect(screen.getByRole('heading', { name: 'Runs' })).toBeInTheDocument()
})
