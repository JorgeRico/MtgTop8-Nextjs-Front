import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import DecklistBreadcrumb from '@/components/Pages/Decklist/Breadcrumb'
import {renderWithIntl} from '../../test-utils'

describe('DecklistBreadcrumb', () => {
  it('renders the home link and current generator page', () => {
    renderWithIntl(<DecklistBreadcrumb />)

    expect(screen.getByRole('navigation', {name: 'Decklist Generator'})).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'Home'})).toHaveAttribute('href', '/')
    expect(screen.getByText('Decklist Generator')).toHaveAttribute('aria-current', 'page')
  })
})
