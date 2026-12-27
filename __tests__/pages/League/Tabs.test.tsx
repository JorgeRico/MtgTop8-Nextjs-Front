import {describe, expect, it, vi} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import LeagueTabs from '@/components/Pages/League/Tabs'
import {leagueFixture, tournamentFixture} from '../../fixtures'
import {renderWithIntl} from '../../test-utils'

vi.mock('@/components/Pages/League/Venue', () => ({default: () => <div>Venue panel</div>}))
vi.mock('@/components/Pages/Stats', () => ({default: () => <div>Stats panel</div>}))
vi.mock('@/components/Pages/League/Stages', () => ({default: () => <div>Stages panel</div>}))
vi.mock('@/components/Pages/League/Players', () => ({default: () => <div>Players panel</div>}))

describe('LeagueTabs', () => {
  it('renders all four tabs, the last sync date and switches panels', () => {
    const setActive = vi.fn()
    renderWithIntl(
      <LeagueTabs
        active="venue"
        setActive={setActive}
        tournaments={[tournamentFixture]}
        currentId="25"
        league={leagueFixture}
        average={24}
      />
    )

    const tabs = screen.getAllByRole('tab')
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      'Venue',
      'Stats',
      'Winners',
      'Players'
    ])
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('Synced 2026-05-12')).toBeInTheDocument()
    expect(screen.getByText('Venue panel')).toBeInTheDocument()

    fireEvent.click(tabs[2])
    expect(setActive).toHaveBeenCalledWith('tournaments')

    renderWithIntl(
      <LeagueTabs
        active="stats"
        setActive={setActive}
        tournaments={[tournamentFixture]}
        currentId="25"
        league={leagueFixture}
        average={24}
      />
    )
    expect(screen.getByText('Stats panel')).toBeInTheDocument()
  })
})
