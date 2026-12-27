import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import ItemTournament from '@/components/Pages/League/Tournaments/Item/Block'
import {tournamentFixture} from '../../../../fixtures'
import {renderWithIntl} from '../../../../test-utils'

describe('ItemTournament block', () => {
  it('renders the stage number, tournament details and arrow', () => {
    renderWithIntl(<ItemTournament id={2} tournament={tournamentFixture} />)

    expect(screen.getByText('Stage 2')).toBeInTheDocument()
    expect(
      screen.getByText('Finals • 2026-05-12 • 32 players')
    ).toBeInTheDocument()
    expect(screen.getByRole('img', {hidden: true})).toBeInTheDocument()
  })
})
