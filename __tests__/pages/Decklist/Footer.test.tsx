import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import DecklistFooter from '@/components/Pages/Decklist/Footer'
import {renderWithIntl} from '../../test-utils'

describe('DecklistFooter', () => {
  it('renders the MTR reminder and all four regulation rules', () => {
    renderWithIntl(<DecklistFooter />)

    expect(
      screen.getByRole('heading', {
        name: 'Competitive Regulation & Penalty Guidelines (MTR Reminder)'
      })
    ).toBeInTheDocument()
    expect(screen.getByText(/Deck registration sheets are legally binding/i)).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
    expect(screen.getByText(/Spelling must clearly disambiguate/i)).toBeInTheDocument()
    expect(screen.getByText(/Discrepancies between submitted list/i)).toBeInTheDocument()
  })
})
