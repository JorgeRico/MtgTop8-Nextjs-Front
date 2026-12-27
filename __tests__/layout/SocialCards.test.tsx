import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import SocialCards from '@/components/Layout/Social/Home/SocialCards'
import {socialLinks} from '@/types/constants/website/social'
import {renderWithIntl} from '../test-utils'

describe('SocialCards', () => {
  it('renders the broadcast hub heading, copy and a card for each platform', () => {
    renderWithIntl(<SocialCards />)

    expect(screen.getByRole('heading', {name: 'Follow Catalan Legacy Online'})).toHaveAttribute(
      'id',
      'broadcast-heading'
    )
    expect(screen.getByText('COMMUNITY BROADCAST HUB')).toBeInTheDocument()
    expect(
      screen.getByText(/Watch feature match replays with Catalan commentary/i)
    ).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', {name: 'Catalan Legacy social channels'})
    ).toBeInTheDocument()

    const cards = screen.getAllByRole('link')
    expect(cards).toHaveLength(socialLinks.length)
    for (const link of socialLinks) {
      expect(
        screen.getByRole('link', {name: `Visit ${link.name}: ${link.detail}`})
      ).toHaveAttribute('href', link.href)
    }
  })
})
