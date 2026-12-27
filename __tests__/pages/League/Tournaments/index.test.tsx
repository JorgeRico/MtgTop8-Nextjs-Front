import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {act, screen} from '@testing-library/react'
import LeagueVenueTournaments from '@/components/Pages/League/Tournaments'
import {tournamentFixture} from '../../../fixtures'
import {renderWithIntl} from '../../../test-utils'

describe('LeagueVenueTournaments', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('shows loading placeholders then the season schedule', () => {
    renderWithIntl(<LeagueVenueTournaments tournaments={[tournamentFixture]} />)

    expect(screen.getByRole('heading', {name: 'Season schedule'})).toBeInTheDocument()
    expect(screen.getByText('stages')).toBeInTheDocument()

    act(() => vi.advanceTimersByTime(1500))

    expect(screen.getByText('1 stages')).toBeInTheDocument()
    expect(screen.getByText('Stage 1')).toBeInTheDocument()
    expect(screen.getByText(/Finals • 2026-05-12 • 32 players/)).toBeInTheDocument()
  })
})
