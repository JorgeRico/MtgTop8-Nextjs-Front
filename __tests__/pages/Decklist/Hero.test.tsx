import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import DecklistHero from '@/components/Pages/Decklist/Hero'
import {renderWithIntl} from '../../test-utils'

describe('DecklistHero', () => {
  it('renders the title, badges and feature pills', () => {
    renderWithIntl(<DecklistHero />)

    expect(
      screen.getByRole('heading', {name: 'Official MTG Tournament Decklist Generator'})
    ).toBeInTheDocument()
    expect(screen.getByText('Official Circuit Tool')).toBeInTheDocument()
    expect(screen.getByText('Catalonia Legacy League & Open Cup')).toBeInTheDocument()
    expect(screen.getByText('Wizards Event System Compliant')).toBeInTheDocument()
    expect(screen.getByText('Auto Card Name Validation')).toBeInTheDocument()
    expect(screen.getByText('Instant 60/15 Count Verification')).toBeInTheDocument()
    expect(screen.getByText('Print-Ready A4 PDF')).toBeInTheDocument()
  })
})
