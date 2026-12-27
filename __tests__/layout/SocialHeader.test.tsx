import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import SocialLinks from '@/components/Layout/Social/Header'
import {socialLinks} from '@/types/constants/website/social'
import {renderWithIntl} from '../test-utils'

describe('SocialLinks (header)', () => {
  it('renders icon-only external links inside the Social media nav', () => {
    renderWithIntl(<SocialLinks />)

    const nav = screen.getByRole('navigation', {name: 'Social media'})
    expect(nav).toBeInTheDocument()

    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(socialLinks.length)

    for (const [index, link] of socialLinks.entries()) {
      expect(links[index]).toHaveAttribute('aria-label', link.label)
      expect(links[index]).toHaveAttribute('href', link.href)
      expect(links[index]).toHaveAttribute('target', '_blank')
      expect(links[index]).toHaveAttribute('rel', 'noreferrer')
    }
  })
})
