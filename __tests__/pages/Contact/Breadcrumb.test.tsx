import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import ContactBreadcrumb from '@/components/Pages/Contact/Breadcrumb'
import {renderWithIntl} from '../../test-utils'

describe('ContactBreadcrumb', () => {
  it('renders the home link and current contact page', () => {
    renderWithIntl(<ContactBreadcrumb />)

    expect(screen.getByRole('navigation', {name: 'contact'})).toBeInTheDocument()
    expect(screen.getByRole('link', {name: 'home'})).toHaveAttribute('href', '/')
    expect(screen.getByText('Contact & Inquiries')).toHaveAttribute('aria-current', 'page')
  })
})
