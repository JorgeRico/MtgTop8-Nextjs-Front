import {beforeEach, describe, expect, it, vi} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import Contact from '@/components/Pages/Contact'
import ContactSuccessToast from '@/components/Pages/Contact/SuccessToast'
import {renderWithIntl} from '../test-utils'

const emailjsSendMock = vi.hoisted(() => vi.fn())

vi.mock('@emailjs/browser', () => ({
  default: {send: emailjsSendMock}
}))

describe('Contact page', () => {
  beforeEach(() => {
    emailjsSendMock.mockReset()
    emailjsSendMock.mockResolvedValue({status: 200, text: 'OK'})
  })

  it('renders the breadcrumb, hero, form and social channels', () => {
    renderWithIntl(<Contact />)

    expect(screen.getByRole('navigation', {name: 'contact'})).toBeInTheDocument()
    expect(screen.getByText('Contact & Inquiries')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: 'Contact the Catalan Legacy Circuit'})
    ).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Send Message'})).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {name: 'Follow Catalan Legacy Online'})
    ).toBeInTheDocument()
  })

  it('shows validation errors and focuses the first invalid field on empty submit', () => {
    renderWithIntl(<Contact />)

    fireEvent.click(screen.getByRole('button', {name: 'Send Message'}))

    expect(screen.getByText('Your name is required.')).toBeInTheDocument()
    expect(screen.getByText('Your email address is required.')).toBeInTheDocument()
    expect(screen.getByText('Please choose an inquiry topic.')).toBeInTheDocument()
    expect(screen.getByText('A message is required.')).toBeInTheDocument()
    expect(screen.getByLabelText(/Full Name/)).toHaveFocus()
  })

  it('shows the success toast after submitting valid data', async () => {
    renderWithIntl(<Contact />)

    fireEvent.change(screen.getByLabelText(/Full Name/), {
      target: {value: 'Ada Lovelace'}
    })
    fireEvent.change(screen.getByLabelText(/Email Address/), {
      target: {value: 'ada@example.com'}
    })
    fireEvent.change(screen.getByLabelText(/Inquiry Topic/), {
      target: {value: 'standings'}
    })
    fireEvent.change(screen.getByLabelText(/Message & Match Details/), {
      target: {value: 'Question about league standings.'}
    })

    fireEvent.click(screen.getByRole('button', {name: 'Send Message'}))

    expect(await screen.findByText('Inquiry Dispatched Successfully')).toBeInTheDocument()
    expect(emailjsSendMock).toHaveBeenCalledTimes(1)
  })
})

describe('ContactSuccessToast', () => {
  it('renders nothing when not visible', () => {
    const {container} = renderWithIntl(<ContactSuccessToast visible={false} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the dispatch confirmation when visible', () => {
    renderWithIntl(<ContactSuccessToast visible />)
    expect(screen.getByText('Inquiry Dispatched Successfully')).toBeInTheDocument()
    expect(screen.getByText(/Ticket #CAT-8942/)).toBeInTheDocument()
  })
})
