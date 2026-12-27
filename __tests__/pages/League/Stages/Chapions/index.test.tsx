import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import LeagueChampions from '@/components/Pages/League/Stages/Chapions'
import {renderWithIntl} from '../../../../test-utils'

const champions = [
  {
    playerName: 'Ada Lovelace',
    deckName: 'Tempo Thalia',
    tournamentDate: '2026-05-12',
    numPlayers: 32
  }
]

describe('LeagueChampions', () => {
  it('renders loading skeletons when isLoading is true', () => {
    const {container} = renderWithIntl(<LeagueChampions champions={[]} isLoading />)

    expect(container.querySelector('[aria-busy="true"]')).toBeInTheDocument()
    expect(screen.queryByText('Ada Lovelace')).not.toBeInTheDocument()
  })

  it('renders the stage details and champion item', () => {
    renderWithIntl(<LeagueChampions champions={champions} isLoading={false} />)

    expect(screen.getByText('Stage 1')).toBeInTheDocument()
    expect(screen.getByText('2026-05-12')).toBeInTheDocument()
    expect(screen.getByText('32')).toBeInTheDocument()
    expect(screen.getByText('Completed')).toBeInTheDocument()
    expect(screen.getByText('Champion')).toBeInTheDocument()
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('Tempo Thalia')).toBeInTheDocument()
  })
})
