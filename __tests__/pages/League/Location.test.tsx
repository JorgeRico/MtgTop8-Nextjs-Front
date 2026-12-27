import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import LeagueVenueLocation from '@/components/Pages/League/Location'
import {leagueFixture} from '../../fixtures'
import {renderWithIntl} from '../../test-utils'

describe('LeagueVenueLocation', () => {
  it('renders the venue link, season, external links and stats', () => {
    renderWithIntl(
      <LeagueVenueLocation
        league={leagueFixture}
        numTournaments={6}
        average={24}
        isLoading={false}
      />
    )

    expect(screen.getByText('League headquarters')).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'Lliga del Vallès'})).toHaveAttribute(
      'href',
      'https://maps.app.goo.gl/Sabadell'
    )
    expect(screen.getByText('Season 2026')).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'Open in Maps'})).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'Contact venue'})).toHaveAttribute(
      'href',
      'https://instagram.com/legacy.cat'
    )
    expect(screen.getByText('6 stages')).toBeInTheDocument()
    expect(screen.getByText('24 Average attendance')).toBeInTheDocument()
  })

  it('shows loading placeholders instead of counts while loading', () => {
    renderWithIntl(
      <LeagueVenueLocation
        league={leagueFixture}
        numTournaments={6}
        average={24}
        isLoading
      />
    )

    expect(screen.queryByText('6 stages')).not.toBeInTheDocument()
    expect(screen.getByText('stages')).toBeInTheDocument()
    expect(screen.getByText('Average attendance')).toBeInTheDocument()
  })
})
