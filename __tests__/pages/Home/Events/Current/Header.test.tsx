import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import CurrentLeaguesHeader from '@/components/Pages/Home/Events/Current/Header'
import {renderWithIntl} from '../../../../test-utils'

describe('CurrentLeaguesHeader', () => {
  it('renders the title, description and in-progress status', () => {
    renderWithIntl(<CurrentLeaguesHeader title="Current Leagues" />)

    expect(screen.getByRole('heading', {name: 'Current Leagues'})).toHaveAttribute(
      'id',
      'current-leagues-title'
    )
    expect(
      screen.getByText('Explore current leagues, view standings, round pairings, and decklists')
    ).toBeInTheDocument()
    expect(screen.getByText('In Progress')).toBeInTheDocument()
  })
})
