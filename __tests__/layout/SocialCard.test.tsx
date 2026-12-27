import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import SocialCard from '@/components/Layout/Social/Home/Item'
import {socialLinks} from '@/types/constants/website/social'
import {renderWithIntl} from '../test-utils'

describe('SocialCard', () => {
  it('renders the link with its node id, external attributes and platform details', () => {
    const link = socialLinks[0]
    renderWithIntl(<SocialCard link={link} />)

    const anchor = screen.getByRole('link', {
      name: `Visit ${link.name}: ${link.detail}`
    })
    expect(anchor).toHaveAttribute('href', link.href)
    expect(anchor).toHaveAttribute('data-node-id', link.nodeId)
    expect(anchor).toHaveAttribute('target', '_blank')
    expect(anchor).toHaveAttribute('rel', 'noreferrer')
    expect(screen.getByText(link.name)).toBeInTheDocument()
    expect(screen.getByText(link.detail)).toBeInTheDocument()
    expect(screen.getByText(link.label_footer)).toHaveStyle({
      color: link.accent,
      backgroundColor: link.tint
    })
  })
})
