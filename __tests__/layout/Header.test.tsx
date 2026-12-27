import {describe, expect, it, vi} from 'vitest'
import {screen} from '@testing-library/react'
import Header from '@/components/Layout/Header'
import {renderWithIntl} from '../test-utils'

vi.mock('@/components/Language/Language', () => ({
  default: () => <div data-testid="language-switcher" />
}))

describe('Header', () => {
  it('renders the logo, social links and language switcher', () => {
    renderWithIntl(<Header />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'MTG Legacy Stats home'})).toHaveAttribute(
      'href',
      '/'
    )
    expect(screen.getByRole('navigation', {name: 'Social media'})).toBeInTheDocument()
    expect(screen.getAllByRole('link', {name: /^(Instagram|X|YouTube|Twitch)$/})).toHaveLength(4)
    expect(screen.getByTestId('language-switcher')).toBeInTheDocument()
  })
})
