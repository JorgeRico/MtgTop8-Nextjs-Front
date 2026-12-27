import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import LeagueHero from '@/components/Pages/League/Hero'
import {leagueFixture} from '../../fixtures'
import {renderWithIntl} from '../../test-utils'

describe('LeagueHero', () => {
  it('renders the league title, active status, format, season and venue badges', () => {
    renderWithIntl(<LeagueHero league={leagueFixture} />)

    expect(screen.getByRole('heading', {name: 'Lliga del Vallès'})).toBeInTheDocument()
    expect(screen.getAllByText('Active circuit')).toHaveLength(2)
    expect(screen.getByText('Legacy')).toBeInTheDocument()
    expect(screen.getByText('Season 2026')).toBeInTheDocument()
    expect(screen.getAllByText('Lliga del Vallès')).toHaveLength(2)
    expect(
      screen.getByText('Barcelona central hub monthly championship series with direct qualification to the Catalan Final.')
    ).toBeInTheDocument()
  })

  it('shows the archived badge for a non-current league', () => {
    renderWithIntl(<LeagueHero league={{...leagueFixture, current: false}} />)

    expect(screen.getAllByText('Archived league')).toHaveLength(2)
    expect(screen.queryByText('Active circuit')).not.toBeInTheDocument()
  })
})
