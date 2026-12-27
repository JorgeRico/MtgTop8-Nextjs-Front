import {describe, expect, it} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import ContactForm from '@/components/Pages/Contact/BodyForm'
import {renderWithIntl} from '../../test-utils'

describe('ContactForm (BodyForm)', () => {
  it('renders all contact fields, submit button and response time note', () => {
    renderWithIntl(<ContactForm />)

    expect(screen.getByLabelText(/Full Name/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Email Address/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Inquiry Topic/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Target Circuit Stage/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Message & Match Details/)).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Send Message'})).toBeInTheDocument()
    expect(screen.getByText('Typical response within 24 hours')).toBeInTheDocument()
  })

  it('shows validation errors and focuses the first invalid field on empty submit', () => {
    renderWithIntl(<ContactForm />)

    fireEvent.click(screen.getByRole('button', {name: 'Send Message'}))

    expect(screen.getByText('Your name is required.')).toBeInTheDocument()
    expect(screen.getByText('Your email address is required.')).toBeInTheDocument()
    expect(screen.getByText('Please choose an inquiry topic.')).toBeInTheDocument()
    expect(screen.getByText('A message is required.')).toBeInTheDocument()
    expect(screen.getByLabelText(/Full Name/)).toHaveFocus()
  })
})
