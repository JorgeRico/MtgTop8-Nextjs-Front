import {describe, expect, it} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import ListStandings from '@/components/Pages/League/Players/List'
import type {LeaguePlayerGroup} from '@/types/schemas/stats'
import {renderWithIntl} from '../../../test-utils'

const row: LeaguePlayerGroup = {
  name: 'Ada Lovelace',
  results: [
    {
      id: 1,
      name: 'Ada Lovelace',
      position: 1,
      tournament: 'Stage 1',
      idDeck: 10,
      tournamentDate: '2026-05-12',
      deckName: 'Tempo Thalia'
    },
    {
      id: 2,
      name: 'Ada Lovelace',
      position: 3,
      tournament: 'Stage 2',
      idDeck: 10,
      tournamentDate: '2026-06-02',
      deckName: 'Tempo Thalia'
    }
  ]
}

describe('ListStandings', () => {
  it('renders rank, champion badge, stage and win counts, then expands results on click', () => {
    renderWithIntl(
      <table>
        <tbody>
          <ListStandings row={row} index={0} />
        </tbody>
      </table>
    )

    const tableRow = screen.getByRole('row')
    expect(screen.getByText('#1')).toBeInTheDocument()
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('1x Champion')).toBeInTheDocument()
    expect(screen.queryByText('Stage 1')).not.toBeInTheDocument()

    fireEvent.click(tableRow)
    expect(screen.getByText('Position')).toBeInTheDocument()
    expect(screen.getByText('Tournament')).toBeInTheDocument()
    expect(screen.getByText('Date')).toBeInTheDocument()
    expect(screen.getByText('Deck')).toBeInTheDocument()
    expect(screen.getByText('Stage 1')).toBeInTheDocument()
    expect(screen.getByText('Stage 2')).toBeInTheDocument()
    expect(screen.getAllByText('Tempo Thalia')).toHaveLength(2)

    fireEvent.click(tableRow)
    expect(screen.queryByText('Stage 1')).not.toBeInTheDocument()
  })
})
