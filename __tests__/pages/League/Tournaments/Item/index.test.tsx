import {describe, expect, it, vi} from 'vitest'
import {fireEvent, screen, waitFor} from '@testing-library/react'
import TournamentItem from '@/components/Pages/League/Tournaments/Item'
import {tournamentFixture} from '../../../../fixtures'
import {navigationMocks} from '../../../../mocks/next-navigation'
import {renderWithIntl} from '../../../../test-utils'

vi.mock('@/types/schemas/stats', () => ({MIN_LOADING_MS: 0}))

describe('TournamentItem', () => {
  it('renders a link and navigates to the tournament on click', async () => {
    renderWithIntl(<TournamentItem id={1} tournament={tournamentFixture} isFake={false} />)

    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/tournaments/101')
    expect(screen.getByText('Stage 1')).toBeInTheDocument()

    fireEvent.click(link)
    await waitFor(() => {
      expect(navigationMocks.push).toHaveBeenCalledWith('/tournaments/101')
    })
  })

  it('renders a non-interactive fake item while loading', () => {
    renderWithIntl(<TournamentItem id={0} tournament={tournamentFixture} isFake />)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByText('Stage 0')).toBeInTheDocument()
  })
})
