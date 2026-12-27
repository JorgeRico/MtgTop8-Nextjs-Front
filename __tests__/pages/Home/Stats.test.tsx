import {describe, expect, it, vi} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import HomeStats from '@/components/Pages/Home/Stats'
import {renderWithIntl} from '../../test-utils'

vi.mock('@/types/schemas/stats', () => ({MIN_LOADING_MS: 0}))
vi.mock('@/hooks/useApi', () => ({
  getAxiosEndpoint: vi.fn(async () => ({
    data: {activeLeagues: 3, totalDecks: 120, totalPlayers: 45}
  }))
}))

describe('Home Stats', () => {
  it('shows placeholder stats while loading and real values once loaded', async () => {
    renderWithIntl(<HomeStats />)

    expect(screen.getByRole('heading', {name: 'MTG Leagues — Legacy'})).toBeInTheDocument()
    expect(screen.getByText('Catalan competitive circuit 2026')).toBeInTheDocument()

    const quickStats = screen.getByLabelText('Circuit quick stats')
    expect(quickStats).toHaveAttribute('aria-busy', 'true')
    expect(screen.getAllByRole('button')).toHaveLength(3)
    expect(screen.getAllByRole('button')[0]).toBeDisabled()

    const activeLeagues = await screen.findByRole('button', {name: 'Active leagues'})
    expect(quickStats).toHaveAttribute('aria-busy', 'false')
    expect(activeLeagues).toHaveTextContent('3')
    expect(screen.getByRole('button', {name: 'Tracked decks'})).toHaveTextContent('120')
    expect(screen.getByRole('button', {name: 'Circuit players'})).toHaveTextContent('45')

    fireEvent.click(activeLeagues)
    expect(activeLeagues).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(activeLeagues)
    expect(activeLeagues).toHaveAttribute('aria-pressed', 'false')
  })
})
