import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import BreadcrumbNav from '@/components/Layout/Breadcrumb'
import {renderWithIntl} from '../test-utils'

describe('BreadcrumbNav', () => {
  it('renders links for intermediate items and marks the last item as current', () => {
    renderWithIntl(
      <BreadcrumbNav
        ariaLabel="Breadcrumb trail"
        items={[
          {label: 'Home', href: '/', icon: 'home'},
          {label: 'Leagues', href: '/leagues/25'},
          {label: 'Lliga del Vallès'}
        ]}
      />
    )

    const nav = screen.getByRole('navigation', {name: 'Breadcrumb trail'})
    expect(nav).toBeInTheDocument()

    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(2)
    expect(links[0]).toHaveAttribute('href', '/')
    expect(links[0]).toHaveTextContent('Home')
    expect(links[1]).toHaveAttribute('href', '/leagues/25')
    expect(links[1]).toHaveTextContent('Leagues')

    const current = screen.getByText('Lliga del Vallès')
    expect(current).toHaveAttribute('aria-current', 'page')
    expect(screen.getAllByText('/', {selector: 'span'})).toHaveLength(2)
  })

  it('uses the default aria-label and renders a single item without separators', () => {
    renderWithIntl(<BreadcrumbNav items={[{label: 'Contact'}]} />)

    expect(screen.getByRole('navigation', {name: 'Breadcrumb'})).toBeInTheDocument()
    expect(screen.getByText('Contact')).toHaveAttribute('aria-current', 'page')
    expect(screen.queryByText('/')).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('applies a custom className to the nav element', () => {
    renderWithIntl(
      <BreadcrumbNav className="custom-crumb" items={[{label: 'Home'}]} />
    )

    expect(screen.getByRole('navigation', {name: 'Breadcrumb'})).toHaveClass(
      'custom-crumb'
    )
  })
})
