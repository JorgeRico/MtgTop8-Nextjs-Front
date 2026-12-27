import {describe, expect, it, vi} from 'vitest'
import {screen} from '@testing-library/react'
import PastLeaguesHeader from '@/components/Pages/Home/Events/Past/Header'
import {renderWithIntl} from '../../../../test-utils'

describe('PastLeaguesHeader', () => {
  it('shows a spinner when there is no pagination data', () => {
    renderWithIntl(
      <PastLeaguesHeader
        title="Past Leagues - Legacy"
        totalPastLeagues={0}
        numItems={5}
        currentPage={1}
        setCurrentPage={vi.fn()}
      />
    )

    expect(
      screen.getByRole('heading', {name: 'Past Leagues - Legacy'})
    ).toHaveAttribute('id', 'past-leagues-title')
    expect(
      screen.getByText('Explore past leagues, view standings and decks')
    ).toBeInTheDocument()
    expect(screen.getByText('Old Leagues:')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('renders the season pagination when leagues are available', () => {
    renderWithIntl(
      <PastLeaguesHeader
        title="Past Leagues - Legacy"
        totalPastLeagues={10}
        numItems={5}
        currentPage={1}
        setCurrentPage={vi.fn()}
      />
    )

    expect(screen.getAllByRole('button', {name: 'Current page'})).toHaveLength(2)
    expect(screen.getAllByRole('button', {name: 'Current page'})[0]).toBeDisabled()
    expect(screen.getAllByRole('button', {name: 'Current page'})[1]).toBeEnabled()
  })
})
