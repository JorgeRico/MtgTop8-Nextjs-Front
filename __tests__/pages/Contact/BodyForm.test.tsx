import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {fireEvent, screen, waitFor} from '@testing-library/react'
import ContactForm from '@/components/Pages/Contact/BodyForm'
import {renderWithIntl} from '../../test-utils'

const emailjsSendMock = vi.hoisted(() => vi.fn())

vi.mock('@emailjs/browser', () => ({
  default: {send: emailjsSendMock}
}))

const fillValidForm = () => {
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
}

describe('ContactForm (BodyForm)', () => {
  beforeEach(() => {
    emailjsSendMock.mockReset()
    emailjsSendMock.mockResolvedValue({status: 200, text: 'OK'})
    vi.stubEnv('NEXT_PUBLIC_MAIL_SERVICE_ID', 'service_test')
    vi.stubEnv('NEXT_PUBLIC_MAIL_TEMPLATE', 'template_test')
    vi.stubEnv('NEXT_PUBLIC_MAIL_PUBLIC_ID', 'public_test')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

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

  it('shows validation errors and focuses the first invalid field on empty submit without sending', () => {
    renderWithIntl(<ContactForm />)

    fireEvent.click(screen.getByRole('button', {name: 'Send Message'}))

    expect(screen.getByText('Your name is required.')).toBeInTheDocument()
    expect(screen.getByText('Your email address is required.')).toBeInTheDocument()
    expect(screen.getByText('Please choose an inquiry topic.')).toBeInTheDocument()
    expect(screen.getByText('A message is required.')).toBeInTheDocument()
    expect(screen.getByLabelText(/Full Name/)).toHaveFocus()
    expect(emailjsSendMock).not.toHaveBeenCalled()
  })

  it('sends the inquiry through EmailJS and shows the success toast', async () => {
    renderWithIntl(<ContactForm />)
    fillValidForm()

    fireEvent.click(screen.getByRole('button', {name: 'Send Message'}))

    await waitFor(() => {
      expect(emailjsSendMock).toHaveBeenCalledWith(
        'service_test',
        'template_test',
        {
          name: 'Ada Lovelace',
          message: [
            'Email Address: ada@example.com',
            'Inquiry Topic: League Standings & Points Audit',
            'Target Circuit Stage: All Circuits / Circuit-Wide Inquiry',
            'Message & Match Details: Question about league standings.'
          ].join('\n'),
          reply_to: 'ada@example.com'
        },
        'public_test'
      )
    })
    expect(await screen.findByText('Inquiry Dispatched Successfully')).toBeInTheDocument()
    expect(document.getElementById('formErrorToast')).not.toBeInTheDocument()
    expect(screen.getByLabelText(/Full Name/)).toHaveValue('')
  })

  it('includes the selected league stage in the EmailJS message', async () => {
    renderWithIntl(<ContactForm />)
    fillValidForm()
    fireEvent.change(screen.getByLabelText(/Target Circuit Stage/), {
      target: {value: 'valles'}
    })

    fireEvent.click(screen.getByRole('button', {name: 'Send Message'}))

    await waitFor(() => {
      expect(emailjsSendMock).toHaveBeenCalledWith(
        'service_test',
        'template_test',
        expect.objectContaining({
          message: expect.stringContaining(
            'Target Circuit Stage: Lliga del Vallès (Sabadell / Terrassa)'
          )
        }),
        'public_test'
      )
    })
  })

  it('shows the error toast when EmailJS fails', async () => {
    emailjsSendMock.mockRejectedValue(new Error('EmailJS failure'))
    renderWithIntl(<ContactForm />)
    fillValidForm()

    fireEvent.click(screen.getByRole('button', {name: 'Send Message'}))

    expect(await screen.findByText('Could Not Send Inquiry')).toBeInTheDocument()
    expect(screen.getByText('Please try again in a few moments.')).toBeInTheDocument()
    expect(document.getElementById('formSuccessToast')).not.toBeInTheDocument()
  })

  it('disables the submit button while the EmailJS request is pending', async () => {
    let resolveSend!: (value: {status: number; text: string}) => void
    emailjsSendMock.mockReturnValue(
      new Promise((resolve) => {
        resolveSend = resolve
      })
    )
    renderWithIntl(<ContactForm />)
    fillValidForm()

    fireEvent.click(screen.getByRole('button', {name: 'Send Message'}))

    expect(screen.getByRole('button', {name: 'Sending...'})).toBeDisabled()

    resolveSend({status: 200, text: 'OK'})

    expect(await screen.findByText('Inquiry Dispatched Successfully')).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Send Message'})).toBeEnabled()
  })
})
