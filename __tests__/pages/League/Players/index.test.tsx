import {describe, expect, it, vi} from 'vitest'
import {screen} from '@testing-library/react'
import LeaguePlayers from '@/components/Pages/League/Players'
import {renderWithIntl} from '../../../test-utils'

const mocks = vi.hoisted(() => ({useLeaguePlayers: vi.fn()}))

vi.mock('@/hooks/useLeaguePlayers', () => ({default: mocks.useLeaguePlayers}))

describe('LeaguePlayers', () => {
  it('renders the loading skeleton while fetching', () => {
    mocks.useLeaguePlayers.mockReturnValue({players: [], isLoading: true, hasError: false})
    renderWithIntl(<LeaguePlayers id="25" />)

    expect(document.querySelector('[aria-busy="true"]')).toBeInTheDocument()
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it('shows a message when there are no standings', () => {
    mocks.useLeaguePlayers.mockReturnValue({players: [], isLoading: false, hasError: false})
    renderWithIntl(<LeaguePlayers id="25" />)

    expect(screen.getByText('No standings available')).toBeInTheDocument()
  })

  it('renders player rows and the participants footer', () => {
    mocks.useLeaguePlayers.mockReturnValue({
      players: [{name: 'Ada Lovelace', results: []}],
      isLoading: false,
      hasError: false
    })
    renderWithIntl(<LeaguePlayers id="25" />)

    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('Showing 1 of 1 participants')).toBeInTheDocument()
  })
})
