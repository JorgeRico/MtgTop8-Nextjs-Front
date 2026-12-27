import {describe, expect, it, vi} from 'vitest'
import {screen} from '@testing-library/react'
import LeagueStages from '@/components/Pages/League/Stages'
import {renderWithIntl} from '../../../test-utils'

const mocks = vi.hoisted(() => ({useLeagueChampions: vi.fn()}))

vi.mock('@/hooks/useLeagueChampions', () => ({default: mocks.useLeagueChampions}))

describe('LeagueStages', () => {
  it('shows the empty message when no champions are registered', () => {
    mocks.useLeagueChampions.mockReturnValue({champions: [], isLoading: false, hasError: false})
    renderWithIntl(<LeagueStages id="25" />)

    expect(
      screen.getByText('No tournaments registered for this league')
    ).toBeInTheDocument()
  })

  it('renders the loading skeleton while champions are loading', () => {
    mocks.useLeagueChampions.mockReturnValue({champions: [], isLoading: true, hasError: false})
    renderWithIntl(<LeagueStages id="25" />)

    expect(document.querySelector('[aria-busy="true"]')).toBeInTheDocument()
    expect(screen.queryByText('No tournaments registered for this league')).not.toBeInTheDocument()
  })

  it('renders the champions list once loaded', () => {
    mocks.useLeagueChampions.mockReturnValue({
      champions: [
        {
          playerName: 'Ada Lovelace',
          deckName: 'Tempo Thalia',
          tournamentDate: '2026-05-12',
          numPlayers: 32
        }
      ],
      isLoading: false,
      hasError: false
    })
    renderWithIntl(<LeagueStages id="25" />)

    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('Tempo Thalia')).toBeInTheDocument()
  })
})
