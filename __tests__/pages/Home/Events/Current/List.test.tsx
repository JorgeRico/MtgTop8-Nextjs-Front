import {describe, expect, it} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import CurrentComponent from '@/components/Pages/Home/Events/Current/List'
import {leagueFixture} from '../../../../fixtures'
import {navigationMocks} from '../../../../mocks/next-navigation'
import {renderWithIntl} from '../../../../test-utils'

describe('CurrentComponent (league card)', () => {
  it('renders the league details and navigates to its page', () => {
    renderWithIntl(<CurrentComponent league={leagueFixture} />)

    expect(
      screen.getByRole('heading', {name: 'Lliga del Vallès 2026'})
    ).toBeInTheDocument()
    expect(screen.getByText('Lliga del Vallès')).toBeInTheDocument()
    expect(screen.getByText('Last: 2026-05-12')).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()

    const viewButton = screen.getByRole('button', {name: 'View league'})
    expect(viewButton).toBeEnabled()
    fireEvent.click(viewButton)
    expect(navigationMocks.push).toHaveBeenCalledWith('/leagues/25')
  })

  it('disables the button and blurs the card when loading', () => {
    renderWithIntl(<CurrentComponent isBlured league={leagueFixture} />)

    expect(screen.getByRole('button', {name: 'View league'})).toBeDisabled()
    expect(screen.getByRole('article')).toHaveClass('blink', 'blured')
  })
})
