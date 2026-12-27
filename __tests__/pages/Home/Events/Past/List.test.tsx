import {describe, expect, it} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import PastLeagues from '@/components/Pages/Home/Events/Past/List'
import {leagueFixture} from '../../../../fixtures'
import {navigationMocks} from '../../../../mocks/next-navigation'
import {renderWithIntl} from '../../../../test-utils'

describe('PastLeagues list', () => {
  it('renders league metadata and navigates to the league on click', () => {
    renderWithIntl(<PastLeagues leagues={[leagueFixture]} />)

    expect(
      screen.getByRole('heading', {name: 'Lliga del Vallès 2026'})
    ).toBeInTheDocument()
    expect(screen.getByText('Winner: Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('6 Tournaments')).toBeInTheDocument()
    expect(screen.getByText('32 Competitors')).toBeInTheDocument()
    expect(screen.getByText('Completed')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', {name: 'Tournaments'}))
    expect(navigationMocks.push).toHaveBeenCalledWith('/leagues/25')
  })

  it('blurs and disables cards while loading', () => {
    renderWithIntl(<PastLeagues isBlured leagues={[leagueFixture]} />)

    expect(screen.getByRole('article')).toHaveClass('blink', 'blured')
    expect(screen.getByRole('button', {name: 'Tournaments'})).toBeDisabled()
  })
})
