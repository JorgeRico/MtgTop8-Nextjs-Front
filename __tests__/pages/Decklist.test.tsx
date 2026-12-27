import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import Decklist from '@/components/Pages/Decklist'
import {renderWithIntl} from '../test-utils'

describe('Decklist page', () => {
  it('renders the breadcrumb, hero, form, rules footer and social channels', () => {
    renderWithIntl(<Decklist />)

    expect(
      screen.getByRole('navigation', {name: 'Decklist Generator'})
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', {name: 'Competitive Regulation & Penalty Guidelines (MTR Reminder)'})).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: 'Official MTG Tournament Decklist Generator'})
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', {name: 'Competitor Details'})).toBeInTheDocument()
    expect(screen.getByRole('heading', {name: 'Mainboard Registration'})).toBeInTheDocument()
    expect(screen.getByRole('heading', {name: 'Sideboard Cards'})).toBeInTheDocument()
    expect(screen.getByRole('heading', {name: 'Follow Catalan Legacy Online'})).toBeInTheDocument()
  })
})
