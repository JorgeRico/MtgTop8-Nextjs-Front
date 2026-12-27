import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import LeagueBreadcrumb from '@/components/Pages/League/Breadcrumb'
import {leagueFixture} from '../../fixtures'
import {renderWithIntl} from '../../test-utils'

describe('LeagueBreadcrumb', () => {
  it('renders the home link, league crumb and league name with year', () => {
    renderWithIntl(<LeagueBreadcrumb league={leagueFixture} />)

    expect(screen.getByRole('navigation', {name: 'league'})).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'home'})).toHaveAttribute('href', '/')
    expect(screen.getByText('Lliga del Vallès 2026')).toHaveAttribute(
      'aria-current',
      'page'
    )
  })
})
