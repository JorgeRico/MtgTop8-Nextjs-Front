import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import Rulebook from '@/components/Layout/Footer/Rulebook'
import {renderWithIntl} from '../test-utils'

describe('Rulebook', () => {
  it('renders the translated competition notes and a contact link', () => {
    renderWithIntl(<Rulebook />)

    expect(
      screen.getByRole('heading', {name: 'Circuit rulebook & competition notes'})
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Deck registration sheets are binding/i)
    ).toBeInTheDocument()
    expect(screen.getByText('MTR 3.9 · Decklist discrepancies · Game Loss')).toBeInTheDocument()

    const contact = screen.getByRole('link', {name: 'Contact organizers'})
    expect(contact).toHaveAttribute('href', '/contact')
  })
})
