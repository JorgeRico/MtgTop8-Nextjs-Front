import {describe, expect, it, vi} from 'vitest'
import {screen} from '@testing-library/react'
import PastEvents from '@/components/Pages/Home/Events/Past'
import {leagueFixture} from '../../../../fixtures'
import {renderWithIntl} from '../../../../test-utils'

vi.mock('@/types/schemas/stats', () => ({MIN_LOADING_MS: 0}))
vi.mock('@/hooks/useApi', () => ({
  addUrlPaginationParams: (url: string) => url,
  getAxiosEndpoint: vi.fn(async () => ({data: {leagues: [leagueFixture], total: 12}}))
}))

describe('PastEvents', () => {
  it('shows placeholder cards then renders fetched past leagues, pagination and footer', async () => {
    renderWithIntl(<PastEvents title="Past Leagues - Legacy" />)

    expect(
      screen.getByRole('heading', {name: 'Past Leagues - Legacy'})
    ).toBeInTheDocument()
    expect(
      screen.getByText('Historical archives available from 2016 through 2024 (over 48 completed league stages).')
    ).toBeInTheDocument()
    expect(screen.getAllByRole('button', {name: 'Tournaments'})[0]).toBeDisabled()

    expect(
      await screen.findByRole('heading', {name: 'Lliga del Vallès 2026'})
    ).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Tournaments'})).toBeEnabled()
    expect(screen.getByRole('navigation', {name: 'Filter leagues by season'})).toBeInTheDocument()
  })
})
