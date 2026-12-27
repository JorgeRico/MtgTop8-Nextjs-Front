import {describe, expect, it, vi} from 'vitest'
import {fireEvent, screen, waitFor} from '@testing-library/react'
import Home from '@/components/Pages/Home'
import {leagueFixture} from '../fixtures'
import {navigationMocks} from '../mocks/next-navigation'
import {renderWithIntl} from '../test-utils'

vi.mock('@/types/schemas/stats', () => ({MIN_LOADING_MS: 0}))

vi.mock('@/hooks/useApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/hooks/useApi')>()
  return {
    ...actual,
    getAxiosEndpoint: vi.fn(async (url: string) => {
      if (url.includes('/summary')) {
        return {
          data: {activeLeagues: 3, totalDecks: 120, totalPlayers: 45}
        }
      }
      if (url.includes('/past')) {
        return {data: {leagues: [leagueFixture], total: 1}}
      }
      return {data: [leagueFixture]}
    })
  }
})

describe('Home page', () => {
  it('renders the circuit hero and section headings', () => {
    renderWithIntl(<Home />)

    expect(
      screen.getByRole('heading', {name: 'MTG Leagues — Legacy'})
    ).toBeInTheDocument()
    expect(screen.getByText('Catalan competitive circuit 2026')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: 'Current Leagues - Legacy'})
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: 'Past Leagues - Legacy'})
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: 'Follow Catalan Legacy Online'})
    ).toBeInTheDocument()
  })

  it('loads quick stats and lets the user toggle a stat card', async () => {
    renderWithIntl(<Home />)

    const activeLeagues = await screen.findByRole('button', {name: 'Active leagues'})
    expect(activeLeagues).toHaveTextContent('3')
    expect(screen.getByRole('button', {name: 'Tracked decks'})).toHaveTextContent('120')
    expect(screen.getByRole('button', {name: 'Circuit players'})).toHaveTextContent('45')
    expect(activeLeagues).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(activeLeagues)
    expect(activeLeagues).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(activeLeagues)
    expect(activeLeagues).toHaveAttribute('aria-pressed', 'false')
  })

  it('renders current and past leagues from the API and navigates on click', async () => {
    renderWithIntl(<Home />)

    await waitFor(() => {
      expect(
        screen.getAllByRole('heading', {name: 'Lliga del Vallès 2026'}).length
      ).toBeGreaterThanOrEqual(2)
    })

    const viewLeagueButtons = screen.getAllByRole('button', {name: 'View league'})
    fireEvent.click(viewLeagueButtons[0])
    expect(navigationMocks.push).toHaveBeenCalledWith('/leagues/25')
  })
})
