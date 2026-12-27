import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import PastEventsFooter from '@/components/Pages/Home/Events/Past/Footer'
import {renderWithIntl} from '../../../../test-utils'

describe('PastEventsFooter', () => {
  it('renders the historical archives note', () => {
    renderWithIntl(<PastEventsFooter />)

    expect(
      screen.getByText(/Historical archives available from 2016 through 2024/i)
    ).toBeInTheDocument()
  })
})
