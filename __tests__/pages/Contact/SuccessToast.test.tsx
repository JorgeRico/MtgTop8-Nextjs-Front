import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import ContactSuccessToast from '@/components/Pages/Contact/SuccessToast'
import {renderWithIntl} from '../../test-utils'

describe('ContactSuccessToast', () => {
  it('renders nothing when not visible', () => {
    const {container} = renderWithIntl(<ContactSuccessToast visible={false} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the dispatch confirmation when visible', () => {
    renderWithIntl(<ContactSuccessToast visible />)

    expect(document.getElementById('formSuccessToast')).toHaveClass('bg-mana-green/15')
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByText('Inquiry Dispatched Successfully')).toBeInTheDocument()
    expect(screen.getByText(/Ticket #CAT-8942 assigned/i)).toBeInTheDocument()
  })
})
