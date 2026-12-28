import {beforeEach, describe, expect, it, vi} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import TournamentDetail from '@/components/Pages/Tournament'
import {playerFixture, tournamentFixture} from '../fixtures'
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

describe('TournamentDetail page', () => {
  beforeEach(() => {
    apiMocks.getCachedAxiosEndpoint.mockResolvedValue({data: [playerFixture]})
    apiMocks.getAxiosEndpoint.mockResolvedValue({
      data: {stats: [{name: 'Brainstorm', num: 8}]}
    })
  })

  it('renders the tournament hero, tabs, rulebook and Top 8 players', async () => {
    renderWithIntl(
      <TournamentDetail currentId="101" tournament={tournamentFixture} />
    )

    expect(
      screen.getByRole('heading', {name: 'Lliga del Vallès — Finals'})
    ).toBeInTheDocument()
    expect(screen.getByRole('tab', {name: 'Top 8 Standings'})).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(
      screen.getByRole('heading', {name: 'Circuit rulebook & competition notes'})
    ).toBeInTheDocument()

    expect((await screen.findAllByText('Ada Lovelace')).length).toBeGreaterThan(0)
    expect(screen.getAllByText('Tempo Thalia').length).toBeGreaterThan(0)
    expect(screen.getByText('Champion')).toBeInTheDocument()
    expect(screen.getByText('1 players')).toBeInTheDocument()
  })

  it('shows a loading skeleton until players have loaded', () => {
    apiMocks.getCachedAxiosEndpoint.mockReturnValue(new Promise(() => {}))

    renderWithIntl(
      <TournamentDetail currentId="101" tournament={tournamentFixture} />
    )

    expect(screen.getByRole('tabpanel').querySelector('[aria-busy="true"]')).toBeInTheDocument()
    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument()
  })

  it('switches between Top 8 and Stats tabs', async () => {
    renderWithIntl(
      <TournamentDetail currentId="101" tournament={tournamentFixture} />
    )

    const statsTab = screen.getByRole('tab', {name: 'Stats'})
    const top8Tab = screen.getByRole('tab', {name: 'Top 8 Standings'})

    fireEvent.click(statsTab)
    expect(statsTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('button', {name: 'Top Cards'})).toBeInTheDocument()
    expect((await screen.findAllByText('Brainstorm')).length).toBeGreaterThan(0)

    fireEvent.click(top8Tab)
    expect(top8Tab).toHaveAttribute('aria-selected', 'true')
    expect((await screen.findAllByText('Ada Lovelace')).length).toBeGreaterThan(0)
  })
})
