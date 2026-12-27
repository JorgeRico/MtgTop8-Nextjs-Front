import {describe, expect, it} from 'vitest'
import {screen} from '@testing-library/react'
import HeroBadges from '@/components/Layout/Hero/Badges'
import {renderWithIntl} from '../test-utils'

describe('HeroBadges', () => {
  it('renders label badges with leading content, tone classes and mono styling', () => {
    renderWithIntl(
      <HeroBadges
        badges={[
          {
            key: 'status',
            label: 'Active circuit',
            leading: <span data-testid="status-dot" />,
            tone: 'gold'
          },
          {key: 'year', label: '2026', mono: true, tone: 'secondary'}
        ]}
      />
    )

    const status = screen.getByText('Active circuit')
    expect(status).toHaveClass('bg-surface-container-high', 'text-gold')
    expect(screen.getByTestId('status-dot')).toBeInTheDocument()

    const year = screen.getByText('2026')
    expect(year).toHaveClass('font-mono', 'bg-surface-container-high', 'text-secondary')
  })

  it('renders custom node badges and applies a custom className', () => {
    renderWithIntl(
      <HeroBadges
        badges={[{key: 'share', node: <button type="button">Share</button>}]}
        className="contents"
      />
    )

    expect(screen.getByRole('button', {name: 'Share'})).toBeInTheDocument()
    expect(screen.getByRole('button', {name: 'Share'}).parentElement?.parentElement).toHaveClass(
      'contents'
    )
  })
})
