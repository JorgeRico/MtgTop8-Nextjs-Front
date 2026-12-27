import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import ContactHero from '@/components/Pages/Contact/Hero'
import {renderWithIntl} from '../../test-utils'

describe('ContactHero', () => {
  it('renders the helpdesk title, description and badge', () => {
    renderWithIntl(<ContactHero />)

    expect(
      screen.getByRole('heading', {name: 'Contact the Catalan Legacy Circuit'})
    ).toBeInTheDocument()
    expect(screen.getByText('Organizer Helpdesk & Comms')).toBeInTheDocument()
    expect(
      screen.getByText(/Have inquiries about tournament classifications/i)
    ).toBeInTheDocument()
  })
})
