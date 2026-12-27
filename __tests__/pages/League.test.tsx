import {beforeEach, describe, expect, it, vi} from 'vitest'
import {fireEvent, screen, waitFor} from '@testing-library/react'
import LeagueComponent from '@/components/Pages/League'
import {leagueFixture, tournamentFixture} from '../fixtures'
import {navigationMocks} from '../mocks/next-navigation'
import {renderWithIntl} from '../test-utils'

const apiMocks = vi.hoisted(() => ({
  getAxiosEndpoint: vi.fn(),
  getCachedAxiosEndpoint: vi.fn()
}))

vi.mock('@/hooks/useApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/hooks/useApi')>()
  return {
    ...actual,
    getAxiosEndpoint: apiMocks.getAxiosEndpoint,
    getCachedAxiosEndpoint: apiMocks.getCachedAxiosEndpoint
  }
})

vi.mock('@/components/Pages/League/Stages', () => ({
  default: () => <div data-testid="stages-view" />
}))

vi.mock('@/components/Pages/League/Players', () => ({
  default: () => <div data-testid="players-view" />
}))

describe('League page', () => {
  beforeEach(() => {
    navigationMocks.params = {id: '25'}
    apiMocks.getAxiosEndpoint.mockImplementation(async (url: string) => {
      if (url.includes('tournaments')) return {data: [tournamentFixture]}
      return {data: {stats: [{name: 'Brainstorm', num: 12}]}}
    })
    apiMocks.getCachedAxiosEndpoint.mockResolvedValue({data: {average: 28}})
  })

  it('renders the league hero, rulebook and venue tab', async () => {
    renderWithIntl(<LeagueComponent id="25" initialLeague={leagueFixture} />)

    expect(screen.getByRole('heading', {name: 'Lliga del Vallès'})).toBeInTheDocument()
    expect(screen.getAllByText('Active circuit').length).toBeGreaterThan(0)
    expect(screen.getByText('League headquarters')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: 'Circuit rulebook & competition notes'})
    ).toBeInTheDocument()

    const venueTab = screen.getByRole('tab', {name: 'Venue'})
    expect(venueTab).toHaveAttribute('aria-selected', 'true')

    await waitFor(() => {
      expect(screen.getByText('Synced 2026-05-12')).toBeInTheDocument()
    })
    expect(screen.getByText('28 Average attendance')).toBeInTheDocument()
    expect(screen.getByText('1 stages')).toBeInTheDocument()
  })

  it('switches between Stats, Winners and Players tabs', async () => {
    renderWithIntl(<LeagueComponent id="25" initialLeague={leagueFixture} />)

    const statsTab = screen.getByRole('tab', {name: 'Stats'})
    const winnersTab = screen.getByRole('tab', {name: 'Winners'})
    const playersTab = screen.getByRole('tab', {name: 'Players'})

    fireEvent.click(statsTab)
    expect(statsTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('button', {name: 'Top Cards'})).toBeInTheDocument()

    fireEvent.click(winnersTab)
    expect(winnersTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByTestId('stages-view')).toBeInTheDocument()

    fireEvent.click(playersTab)
    expect(playersTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByTestId('players-view')).toBeInTheDocument()
  })

  it('reloads the average attendance when returning to the Venue tab', async () => {
    renderWithIntl(<LeagueComponent id="25" initialLeague={leagueFixture} />)

    await waitFor(() => {
      expect(screen.getByText('28 Average attendance')).toBeInTheDocument()
    })

    const initialCalls = apiMocks.getCachedAxiosEndpoint.mock.calls.length
    fireEvent.click(screen.getByRole('tab', {name: 'Stats'}))
    fireEvent.click(screen.getByRole('tab', {name: 'Venue'}))

    expect(apiMocks.getCachedAxiosEndpoint.mock.calls.length).toBe(initialCalls + 1)
  })
})
