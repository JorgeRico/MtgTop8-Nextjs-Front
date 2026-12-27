import {describe, expect, it, vi} from 'vitest'
import {screen} from '@testing-library/react'
import CurrentEvents from '@/components/Pages/Home/Events/Current'
import {leagueFixture} from '../../../../fixtures'
import {renderWithIntl} from '../../../../test-utils'

vi.mock('@/types/schemas/stats', () => ({MIN_LOADING_MS: 0}))
vi.mock('@/hooks/useApi', () => ({
  getAxiosEndpoint: vi.fn(async () => ({data: [leagueFixture]}))
}))

describe('CurrentEvents', () => {
  it('shows loading cards first and renders the fetched current league', async () => {
    renderWithIntl(<CurrentEvents title="Current Leagues - Legacy" />)

    expect(
      screen.getByRole('heading', {name: 'Current Leagues - Legacy'})
    ).toBeInTheDocument()
    expect(screen.getAllByText('Loading league... 2026')).toHaveLength(3)
    expect(screen.getAllByRole('button', {name: 'View league'})[0]).toBeDisabled()

    expect(
      await screen.findByRole('heading', {name: 'Lliga del Vallès 2026'})
    ).toBeInTheDocument()
    expect(screen.queryByText('Loading league... 2026')).not.toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'View league'})).toBeEnabled()
  })
})
