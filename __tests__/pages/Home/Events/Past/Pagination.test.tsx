import {describe, expect, it, vi} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import Pagination from '@/components/Pages/Home/Events/Past/Pagination'
import {renderWithIntl} from '../../../../test-utils'

describe('Past events Pagination', () => {
  it('renders one button per page and calls setCurrentPage with the selected page', () => {
    const setCurrentPage = vi.fn()
    renderWithIntl(
      <Pagination
        total={12}
        itemsPerPage={5}
        currentPage={1}
        setCurrentPage={setCurrentPage}
      />
    )

    const buttons = screen.getAllByRole('button', {name: 'Current page'})
    expect(buttons[0].parentElement).toHaveClass('flex-wrap', 'justify-center', 'sm:justify-start')
    expect(buttons).toHaveLength(3)
    expect(buttons[0]).toBeDisabled()
    fireEvent.click(buttons[2])
    expect(setCurrentPage).toHaveBeenCalledWith(3)
  })

  it('renders nothing when disabled', () => {
    const {container} = renderWithIntl(
      <Pagination
        total={12}
        itemsPerPage={5}
        currentPage={1}
        setCurrentPage={vi.fn()}
        isDisabled
      />
    )

    expect(container).toBeEmptyDOMElement()
  })
})
