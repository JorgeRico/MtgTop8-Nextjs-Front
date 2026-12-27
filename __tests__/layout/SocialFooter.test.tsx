import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import SocialLinks from '@/components/Layout/Social/Footer'
import {socialLinks} from '@/types/constants/website/social'
import {renderWithIntl} from '../test-utils'

describe('SocialLinks (footer)', () => {
  it('renders every social platform as an external link with its label', () => {
    renderWithIntl(<SocialLinks />)

    for (const link of socialLinks) {
      const anchor = screen.getByRole('link', {name: link.label})
      expect(anchor).toHaveAttribute('href', link.href)
      expect(anchor).toHaveAttribute('target', '_blank')
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
      expect(anchor).toHaveTextContent(link.label)
    }
  })
})
