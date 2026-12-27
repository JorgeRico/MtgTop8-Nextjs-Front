import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import Footer from '@/components/Layout/Footer'
import {renderWithIntl} from '../test-utils'

describe('Footer', () => {
  it('renders the logo, translated description, legal copy and social channels', () => {
    renderWithIntl(<Footer />)

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'MTG Legacy Stats home'})).toHaveAttribute(
      'href',
      '/'
    )
    expect(screen.getByText('MTG LEGACY STATS')).toBeInTheDocument()
    expect(
      screen.getByText(/official match tracker, meta analytics/i)
    ).toBeInTheDocument()
    expect(screen.getByText(/© 2025 MTG Legacy Stats Catalunya/i)).toBeInTheDocument()
    expect(
      screen.getByText(/Wizards of the Coast, Magic: The Gathering/i)
    ).toBeInTheDocument()

    const socialNav = screen.getByRole('navigation', {
      name: 'MTG Legacy Stats social channels'
    })
    expect(socialNav).toBeInTheDocument()
    expect(screen.getAllByRole('link', {name: /^(Instagram|X|YouTube|Twitch)$/})).toHaveLength(4)
  })
})
