import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import ContactErrorToast from '@/components/Pages/Contact/ErrorToast'
import {renderWithIntl} from '../../test-utils'

describe('ContactErrorToast', () => {
  it('renders nothing when not visible', () => {
    const {container} = renderWithIntl(<ContactErrorToast visible={false} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the dispatch error when visible', () => {
    renderWithIntl(<ContactErrorToast visible />)

    expect(document.getElementById('formErrorToast')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText('Could Not Send Inquiry')).toBeInTheDocument()
    expect(screen.getByText('Please try again in a few moments.')).toBeInTheDocument()
  })
})
