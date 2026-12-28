import {describe, expect, it, vi} from 'vitest'
import {fireEvent, screen} from '@testing-library/react'
import StatsPanel from '@/components/Pages/Stats'
import {renderWithIntl} from '../test-utils'

vi.mock('@/hooks/useApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/hooks/useApi')>()
  return {
    ...actual,
    getAxiosEndpoint: vi.fn(async () => ({
      data: {stats: [{name: 'Brainstorm', num: 42}]}
    }))
  }
})

describe('StatsPanel page', () => {
  it('renders all stat sections and loads the default section', async () => {
    renderWithIntl(<StatsPanel id="101" />)

    const topCards = screen.getByRole('button', {name: 'Top Cards'})
    expect(topCards).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', {name: 'Top Mainboard Cards'})).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Top Sideboard Cards'})).toBeInTheDocument()

    expect((await screen.findAllByText('Brainstorm')).length).toBeGreaterThan(1)
    expect(screen.getByText('42')).toBeInTheDocument()
    expect(topCards).toHaveTextContent('1')
    expect(screen.getByRole('heading', {name: 'Results breakdown'})).toBeInTheDocument()
    expect(screen.getByRole('img', {name: 'Results pie chart for Top Cards'})).toBeInTheDocument()
    expect(screen.getByText('42 (100.0%)')).toBeInTheDocument()

    const slice = document.querySelector('[data-card-slice="Brainstorm"]')
    expect(slice).toBeInTheDocument()

    fireEvent.mouseEnter(slice!)
    expect(screen.getByText('42').closest('[data-highlighted]')).toHaveAttribute('data-highlighted', 'true')
    expect(document.querySelectorAll('[data-highlighted="true"]')).toHaveLength(3)

    fireEvent.mouseLeave(slice!)
    expect(document.querySelectorAll('[data-highlighted="true"]')).toHaveLength(0)
  })

  it('switches to another section when its header is clicked', async () => {
    renderWithIntl(<StatsPanel id="101" isLeague />)

    const mainboard = screen.getByRole('button', {name: 'Top Mainboard Cards'})
    fireEvent.click(mainboard)

    expect(mainboard).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', {name: 'Top Cards'})).toHaveAttribute(
      'aria-pressed',
      'false'
    )
    expect((await screen.findAllByText('Brainstorm')).length).toBeGreaterThan(1)
    expect(screen.getByRole('img', {name: 'Results pie chart for Top Mainboard Cards'})).toBeInTheDocument()
  })
})
