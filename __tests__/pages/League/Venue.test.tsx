import {describe, expect, it, vi} from 'vitest'
import {act, screen} from '@testing-library/react'
import LeagueVenue from '@/components/Pages/League/Venue'
import {leagueFixture, tournamentFixture} from '../../fixtures'
import {renderWithIntl} from '../../test-utils'

describe('LeagueVenue', () => {
  it('renders both the location and the schedule columns', () => {
    vi.useFakeTimers()
    try {
      renderWithIntl(
        <LeagueVenue
          league={leagueFixture}
          numTournaments={1}
          tournaments={[tournamentFixture]}
          average={24}
          isLoading={false}
        />
      )

      expect(screen.getByText('League headquarters')).toBeInTheDocument()
      expect(screen.getByText('24 Average attendance')).toBeInTheDocument()
      expect(screen.getByRole('heading', {name: 'Season schedule'})).toBeInTheDocument()
      act(() => vi.advanceTimersByTime(1500))
      expect(screen.getByText('Stage 1')).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })
})
