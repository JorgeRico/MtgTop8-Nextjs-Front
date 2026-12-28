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
    expect(screen.getByText('6 Tournaments').closest('.league-meta')).toHaveClass('flex-wrap', 'text-size-11', 'sm:flex-nowrap', 'sm:text-size-12')

    expect(screen.getByRole('article')).toHaveClass('flex-col', 'sm:flex-row')
    expect(screen.getByRole('button', {name: 'Tournaments'}).parentElement).toHaveClass('mb-2', 'mt-2', 'justify-start', 'pl-13', 'sm:mb-0', 'sm:mt-0', 'sm:justify-end', 'sm:pl-0')
    expect(screen.getByRole('button', {name: 'Tournaments'})).not.toHaveClass('w-full')

    fireEvent.click(screen.getByRole('button', {name: 'Tournaments'}))
    expect(navigationMocks.push).toHaveBeenCalledWith('/leagues/25')
  })

  it('blurs and disables cards while loading', () => {
    renderWithIntl(<PastLeagues isBlured leagues={[leagueFixture]} />)

    expect(screen.getByRole('article')).toHaveClass('blink', 'blured')
    expect(screen.getByRole('button', {name: 'Tournaments'})).toBeDisabled()
  })
})
